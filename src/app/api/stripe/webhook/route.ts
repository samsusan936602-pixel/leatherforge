import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import Stripe from 'stripe';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error('STRIPE_SECRET_KEY is not configured.');
  }

  return new Stripe(secretKey);
}

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatAmount(amount: number | null | undefined, currency = 'usd') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
  }).format((amount ?? 0) / 100);
}

function getOrderStorageDir() {
  return process.env.ORDER_STORAGE_DIR || path.join(process.cwd(), 'orders');
}

async function saveOrderSnapshot(session: Stripe.Checkout.Session) {
  const storageDir = getOrderStorageDir();
  await mkdir(storageDir, { recursive: true });

  const filename = `${new Date().toISOString().slice(0, 10)}-${session.id}.json`;
  const filePath = path.join(storageDir, filename);
  const orderSnapshot = {
    id: session.id,
    paymentStatus: session.payment_status,
    amountSubtotal: session.amount_subtotal,
    amountShipping: session.total_details?.amount_shipping,
    amountTax: session.total_details?.amount_tax,
    amountTotal: session.amount_total,
    currency: session.currency,
    customerDetails: session.customer_details,
    shippingDetails: (session as any).shipping_details,
    lineItems: session.line_items?.data.map((item) => ({
      description: item.description,
      quantity: item.quantity,
      amountSubtotal: item.amount_subtotal,
      amountTax: item.amount_tax,
      amountTotal: item.amount_total,
    })),
    createdAt: new Date().toISOString(),
  };

  await writeFile(filePath, JSON.stringify(orderSnapshot, null, 2), 'utf8');
}

function buildOrderEmail(session: Stripe.Checkout.Session) {
  const details = session.customer_details;
  const shippingDetails = (session as any).shipping_details;
  const lineItems = session.line_items?.data ?? [];
  const itemsHtml = lineItems
    .map(
      (item) =>
        `<li>${escapeHtml(item.description)} x ${escapeHtml(item.quantity)} - ${escapeHtml(
          formatAmount(item.amount_total, session.currency ?? 'usd'),
        )}</li>`,
    )
    .join('');

  return `
    <h2>New LeatherForge order paid</h2>
    <p><strong>Stripe session:</strong> ${escapeHtml(session.id)}</p>
    <p><strong>Customer:</strong> ${escapeHtml(details?.name)} &lt;${escapeHtml(
      details?.email,
    )}&gt;</p>
    <p><strong>Total:</strong> ${escapeHtml(
      formatAmount(session.amount_total, session.currency ?? 'usd'),
    )}</p>
    <p><strong>Tax:</strong> ${escapeHtml(
      formatAmount(session.total_details?.amount_tax, session.currency ?? 'usd'),
    )}</p>
    <p><strong>Shipping:</strong> ${escapeHtml(
      formatAmount(session.total_details?.amount_shipping, session.currency ?? 'usd'),
    )}</p>
    <h3>Items</h3>
    <ul>${itemsHtml}</ul>
    <h3>Ship to</h3>
    <pre>${escapeHtml(JSON.stringify(shippingDetails ?? details?.address ?? {}, null, 2))}</pre>
  `;
}

async function sendOrderNotification(session: Stripe.Checkout.Session) {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    throw new Error('BREVO_API_KEY is not configured.');
  }

  const toEmail = process.env.ORDER_NOTIFICATION_EMAIL || 'support@christkoonce.com';
  const fromEmail = process.env.ORDER_FROM_EMAIL || 'support@christkoonce.com';
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      accept: 'application/json',
      'api-key': apiKey,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: { email: fromEmail, name: 'LeatherForge Orders' },
      to: [{ email: toEmail }],
      subject: `New paid order ${session.id}`,
      htmlContent: buildOrderEmail(session),
    }),
  });

  if (!response.ok) {
    throw new Error(`Brevo order notification failed with ${response.status}.`);
  }
}

async function handleCompletedCheckout(sessionId: string) {
  const session = await getStripe().checkout.sessions.retrieve(sessionId, {
    expand: ['line_items'],
  });

  await saveOrderSnapshot(session);
  await sendOrderNotification(session);
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  const signature = request.headers.get('stripe-signature');
  const payload = await request.text();

  if (!webhookSecret || !signature) {
    return Response.json({ error: 'Webhook signature is not configured.' }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch {
    return Response.json({ error: 'Invalid Stripe webhook signature.' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    await handleCompletedCheckout(session.id);
  }

  return Response.json({ received: true });
}
