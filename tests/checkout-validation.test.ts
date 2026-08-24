import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isHostedCheckoutConfigured,
  validateShippingAddress,
} from '../src/lib/checkout/validation.ts';
import { calculateTax } from '../src/lib/utils/cn.ts';

const validAddress = {
  email: 'maker@example.com',
  firstName: 'Alex',
  lastName: 'River',
  address1: '100 Maker Lane',
  city: 'Denver',
  state: 'CO',
  zip: '80202',
  phone: '',
};

test('shipping validation rejects an entirely empty form', () => {
  const result = validateShippingAddress({
    email: '',
    firstName: '',
    lastName: '',
    address1: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
  });

  assert.equal(result.valid, false);
  assert.deepEqual(Object.keys(result.errors).sort(), [
    'address1',
    'city',
    'email',
    'firstName',
    'lastName',
    'state',
    'zip',
  ]);
});

test('shipping validation rejects malformed email, state and ZIP values', () => {
  const result = validateShippingAddress({
    ...validAddress,
    email: 'not-an-email',
    state: 'Colorado',
    zip: '12',
  });

  assert.equal(result.valid, false);
  assert.match(result.errors.email ?? '', /valid email/i);
  assert.match(result.errors.state ?? '', /2-letter/i);
  assert.match(result.errors.zip ?? '', /valid ZIP/i);
});

test('shipping validation accepts a complete US address', () => {
  const result = validateShippingAddress(validAddress);

  assert.equal(result.valid, true);
  assert.deepEqual(result.errors, {});
});

test('hosted checkout is enabled only for an explicit HTTP API URL', () => {
  assert.equal(isHostedCheckoutConfigured(undefined), false);
  assert.equal(isHostedCheckoutConfigured(''), false);
  assert.equal(isHostedCheckoutConfigured('/api'), false);
  assert.equal(isHostedCheckoutConfigured('https://api.leatherforge.com'), true);
});

test('tax is not estimated until a supported state is known', () => {
  assert.equal(calculateTax(100), 0);
  assert.equal(calculateTax(100, ''), 0);
  assert.equal(calculateTax(100, 'CO'), 2.9);
  assert.equal(calculateTax(100, 'CA'), 7.25);
});
