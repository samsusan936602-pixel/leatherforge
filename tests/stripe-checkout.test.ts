import test from 'node:test';
import assert from 'node:assert/strict';
import type { Product } from '../src/lib/types/index.ts';
import {
  buildCheckoutSessionParams,
  resolveCheckoutCart,
} from '../src/lib/stripe/checkout.ts';

const catalog: Product[] = [
  {
    id: 'awl-1',
    slug: 'walnut-awl',
    name: 'Walnut Awl',
    category: 'Tools',
    subcategory: 'Awls',
    price: 42.5,
    sku: 'LF-AWL-1',
    images: ['/images/products/awl.webp'],
    description: 'Awl',
    features: [],
    specs: [],
    variants: [],
    inStock: true,
  },
  {
    id: 'kit-1',
    slug: 'starter-kit',
    name: 'Starter Kit',
    category: 'Starter Kits',
    subcategory: 'Beginner Kits',
    price: 120,
    sku: 'LF-KIT-1',
    images: ['/images/products/kit.webp'],
    description: 'Kit',
    features: [],
    specs: [],
    variants: [],
    inStock: true,
  },
];

test('checkout cart is resolved from catalog prices and website shipping rules', () => {
  const cart = resolveCheckoutCart(
    [
      { productId: 'awl-1', price: 1, quantity: 2 },
      { productId: 'kit-1', price: 1, quantity: 1 },
    ],
    catalog,
  );

  assert.equal(cart.subtotalCents, 20500);
  assert.equal(cart.shippingCents, 0);
  assert.deepEqual(
    cart.items.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
      unitAmountCents: item.unitAmountCents,
    })),
    [
      { productId: 'awl-1', quantity: 2, unitAmountCents: 4250 },
      { productId: 'kit-1', quantity: 1, unitAmountCents: 12000 },
    ],
  );
});

test('checkout cart rejects empty, unknown, out-of-stock, and invalid quantities', () => {
  assert.throws(() => resolveCheckoutCart([], catalog), /empty/i);
  assert.throws(
    () => resolveCheckoutCart([{ productId: 'missing', quantity: 1 }], catalog),
    /unavailable/i,
  );
  assert.throws(
    () => resolveCheckoutCart([{ productId: 'awl-1', quantity: 0 }], catalog),
    /quantity/i,
  );
  assert.throws(
    () =>
      resolveCheckoutCart(
        [{ productId: 'awl-1', quantity: 1 }],
        [{ ...catalog[0], inStock: false }],
      ),
    /unavailable/i,
  );
});

test('embedded Stripe Checkout session collects US shipping, tax, and customer details', () => {
  const cart = resolveCheckoutCart([{ productId: 'awl-1', quantity: 1 }], catalog);
  const params = buildCheckoutSessionParams({
    cart,
    origin: 'https://christkoonce.com',
  });

  assert.equal(params.mode, 'payment');
  assert.equal(params.ui_mode, 'embedded');
  assert.deepEqual(params.automatic_tax, { enabled: true });
  assert.deepEqual(params.shipping_address_collection, { allowed_countries: ['US'] });
  assert.equal(params.billing_address_collection, 'auto');
  assert.equal(params.currency, undefined);
  assert.equal(params.return_url, 'https://christkoonce.com/checkout/return?session_id={CHECKOUT_SESSION_ID}');
  assert.equal(params.line_items?.[0]?.price_data?.currency, 'usd');
  assert.equal(params.shipping_options?.[0]?.shipping_rate_data?.fixed_amount?.amount, 1295);
});
