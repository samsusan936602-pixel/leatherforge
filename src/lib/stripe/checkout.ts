import type Stripe from 'stripe';
import type { Product } from '../types/index.ts';

const MAX_ITEM_QUANTITY = 20;
const SHIPPING_RATES = [
  { minimumSubtotalCents: 15000, amountCents: 0, label: 'Free standard shipping' },
  { minimumSubtotalCents: 7500, amountCents: 895, label: 'Standard shipping' },
  { minimumSubtotalCents: 0, amountCents: 1295, label: 'Standard shipping' },
] as const;

export interface CheckoutCartInputItem {
  productId?: unknown;
  slug?: unknown;
  quantity?: unknown;
  variant?: unknown;
}

export interface ResolvedCheckoutItem {
  product: Product;
  quantity: number;
  variant?: string;
  unitAmountCents: number;
}

export interface ResolvedCheckoutCart {
  items: ResolvedCheckoutItem[];
  subtotalCents: number;
  shippingCents: number;
  shippingLabel: string;
}

export class CheckoutCartError extends Error {
  status = 400;
}

function toCents(price: number): number {
  return Math.round(price * 100);
}

function normalizeQuantity(quantity: unknown): number {
  const parsed = Number(quantity);

  if (!Number.isInteger(parsed) || parsed < 1 || parsed > MAX_ITEM_QUANTITY) {
    throw new CheckoutCartError('Invalid item quantity.');
  }

  return parsed;
}

function getVariantPriceDelta(product: Product, variant?: string): number {
  if (!variant) return 0;

  for (const group of product.variants ?? []) {
    const option = group.options.find((candidate) => candidate.label === variant);
    if (option) return option.priceDelta ?? 0;
  }

  throw new CheckoutCartError('Selected product variant is unavailable.');
}

function getShippingRate(subtotalCents: number) {
  const rate = SHIPPING_RATES.find(
    (candidate) => subtotalCents >= candidate.minimumSubtotalCents,
  );

  return rate ?? SHIPPING_RATES[SHIPPING_RATES.length - 1];
}

export function resolveCheckoutCart(
  inputItems: unknown,
  catalog: readonly Product[],
): ResolvedCheckoutCart {
  if (!Array.isArray(inputItems) || inputItems.length === 0) {
    throw new CheckoutCartError('Your cart is empty.');
  }

  const productsById = new Map(catalog.map((product) => [product.id, product]));
  const merged = new Map<string, ResolvedCheckoutItem>();

  for (const rawItem of inputItems as CheckoutCartInputItem[]) {
    const productId = typeof rawItem.productId === 'string' ? rawItem.productId : '';
    const product = productsById.get(productId);

    if (!product || !product.inStock) {
      throw new CheckoutCartError('One or more cart items are unavailable.');
    }

    const quantity = normalizeQuantity(rawItem.quantity);
    const variant = typeof rawItem.variant === 'string' ? rawItem.variant : undefined;
    const unitAmountCents = toCents(product.price + getVariantPriceDelta(product, variant));
    const key = `${product.id}:${variant ?? ''}`;
    const existing = merged.get(key);

    if (existing) {
      const nextQuantity = existing.quantity + quantity;
      if (nextQuantity > MAX_ITEM_QUANTITY) {
        throw new CheckoutCartError('Invalid item quantity.');
      }
      existing.quantity = nextQuantity;
    } else {
      merged.set(key, { product, quantity, variant, unitAmountCents });
    }
  }

  const items = Array.from(merged.values());
  const subtotalCents = items.reduce(
    (sum, item) => sum + item.unitAmountCents * item.quantity,
    0,
  );
  const shipping = getShippingRate(subtotalCents);

  return {
    items,
    subtotalCents,
    shippingCents: shipping.amountCents,
    shippingLabel: shipping.label,
  };
}

export function buildCheckoutSessionParams({
  cart,
  origin,
}: {
  cart: ResolvedCheckoutCart;
  origin: string;
}): Stripe.Checkout.SessionCreateParams {
  const sessionMetadata = {
    source: 'christkoonce.com',
    item_count: String(cart.items.reduce((sum, item) => sum + item.quantity, 0)),
    subtotal_cents: String(cart.subtotalCents),
    shipping_cents: String(cart.shippingCents),
  };

  return {
    mode: 'payment',
    ui_mode: 'embedded',
    billing_address_collection: 'auto',
    automatic_tax: { enabled: true },
    shipping_address_collection: { allowed_countries: ['US'] },
    phone_number_collection: { enabled: true },
    return_url: `${origin}/checkout/return?session_id={CHECKOUT_SESSION_ID}`,
    metadata: sessionMetadata,
    payment_intent_data: { metadata: sessionMetadata },
    line_items: cart.items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: 'usd',
        unit_amount: item.unitAmountCents,
        product_data: {
          name: item.variant
            ? `${item.product.name} - ${item.variant}`
            : item.product.name,
          metadata: {
            product_id: item.product.id,
            sku: item.product.sku,
            slug: item.product.slug,
            variant: item.variant ?? '',
          },
        },
        tax_behavior: 'exclusive',
      },
    })),
    shipping_options: [
      {
        shipping_rate_data: {
          type: 'fixed_amount',
          display_name: cart.shippingLabel,
          fixed_amount: {
            amount: cart.shippingCents,
            currency: 'usd',
          },
        },
      },
    ],
  };
}
