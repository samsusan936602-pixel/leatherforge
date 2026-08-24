import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiClient } from '../src/lib/api/client.ts';

test('embedded checkout session posts cart items and receives a client secret', async () => {
  const originalFetch = globalThis.fetch;
  let requestUrl = '';
  let requestInit: RequestInit | undefined;

  globalThis.fetch = async (input, init) => {
    requestUrl = String(input);
    requestInit = init;
    return new Response(
      JSON.stringify({ clientSecret: 'cs_test_embedded_secret_123' }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      },
    );
  };

  try {
    const client = new ApiClient('https://api.example.com');
    const result = await client.createCheckoutSession({
      items: [{
        productId: '1',
        slug: 'tool-kit',
        name: 'Tool Kit',
        price: 49,
        image: '/tool.webp',
        quantity: 1,
      }],
    });

    assert.equal(requestUrl, 'https://api.example.com/checkout/session');
    assert.equal(requestInit?.method, 'POST');
    assert.equal(result.clientSecret, 'cs_test_embedded_secret_123');

    const body = JSON.parse(String(requestInit?.body));
    assert.deepEqual(Object.keys(body), ['items']);
    assert.equal('cardNumber' in body, false);
    assert.equal('cardCvv' in body, false);
    assert.equal('shippingAddress' in body, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('newsletter subscription posts the normalized email address', async () => {
  const originalFetch = globalThis.fetch;
  let requestUrl = '';
  let requestInit: RequestInit | undefined;

  globalThis.fetch = async (input, init) => {
    requestUrl = String(input);
    requestInit = init;
    return new Response(JSON.stringify({ message: 'Subscribed' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  try {
    const client = new ApiClient('https://api.example.com');
    await client.subscribeNewsletter('  Maker@Example.com  ');

    assert.equal(requestUrl, 'https://api.example.com/newsletter/subscribe');
    assert.equal(requestInit?.method, 'POST');
    assert.deepEqual(JSON.parse(String(requestInit?.body)), {
      email: 'maker@example.com',
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
});
