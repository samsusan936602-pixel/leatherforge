import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('checkout API creates embedded Stripe sessions server-side', () => {
  const route = read('src/app/api/checkout/session/route.ts');

  assert.match(route, /stripe\.checkout\.sessions\.create/);
  assert.match(route, /resolveCheckoutCart/);
  assert.match(route, /buildCheckoutSessionParams/);
  assert.match(route, /clientSecret/);
});

test('Stripe webhook verifies signatures and sends order notification email', () => {
  const route = read('src/app/api/stripe/webhook/route.ts');

  assert.match(route, /constructEvent/);
  assert.match(route, /checkout\.session\.completed/);
  assert.match(route, /api\.brevo\.com\/v3\/smtp\/email/);
  assert.match(route, /ORDER_NOTIFICATION_EMAIL/);
});

test('Next build is server-capable instead of static export', () => {
  const config = read('next.config.js');

  assert.match(config, /output:\s*'standalone'/);
  assert.doesNotMatch(config, /output:\s*'export'/);
});

test('checkout return page clears the local cart after Stripe redirects back', () => {
  const page = read('src/app/checkout/return/page.tsx');
  const client = read('src/app/checkout/return/CheckoutReturnClient.tsx');

  assert.match(page, /CheckoutReturnClient/);
  assert.match(client, /clearCart/);
  assert.match(client, /Payment received/);
});
