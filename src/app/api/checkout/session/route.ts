import Stripe from 'stripe';
import productsData from '@/lib/data/products.json';
import type { Product } from '@/lib/types';
import {
  buildCheckoutSessionParams,
  CheckoutCartError,
  resolveCheckoutCart,
} from '@/lib/stripe/checkout';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error('STRIPE_SECRET_KEY is not configured.');
  }

  return new Stripe(secretKey);
}

function resolveOrigin(request: Request): string {
  const configuredOrigin =
    process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || '';
  if (configuredOrigin) return configuredOrigin.replace(/\/$/, '');

  const requestOrigin = request.headers.get('origin');
  if (requestOrigin) return requestOrigin.replace(/\/$/, '');

  return new URL(request.url).origin.replace(/\/$/, '');
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const cart = resolveCheckoutCart(body?.items, productsData as Product[]);
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create(
      buildCheckoutSessionParams({
        cart,
        origin: resolveOrigin(request),
      }),
    );

    if (!session.client_secret) {
      return Response.json(
        { error: 'Stripe did not return an embedded checkout client secret.' },
        { status: 502 },
      );
    }

    return Response.json({ clientSecret: session.client_secret });
  } catch (error) {
    const message =
      error instanceof CheckoutCartError
        ? error.message
        : 'Unable to create checkout session.';
    const status = error instanceof CheckoutCartError ? error.status : 500;

    return Response.json({ error: message }, { status });
  }
}
