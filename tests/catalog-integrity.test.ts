import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getInitialPriceRange } from '../src/lib/data/catalog.ts';

type ProductRecord = {
  name: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  rating?: number;
  reviewCount?: number;
  badge?: string;
  features: string[];
  specs: unknown[];
  variants?: unknown[];
};

const products = JSON.parse(
  readFileSync(new URL('../src/lib/data/products.json', import.meta.url), 'utf8'),
) as ProductRecord[];

test('the initial catalog price range includes every product', () => {
  const range = getInitialPriceRange(products);
  const visible = products.filter(
    (product) => product.price >= range.min && product.price <= range.max,
  );

  assert.equal(products.length, 164);
  assert.equal(visible.length, products.length);
  assert.equal(range.min, 0);
  assert.ok(range.max >= Math.max(...products.map((product) => product.price)));
});

test('catalog contains no generated discounts, reviews, badges or template claims', () => {
  for (const product of products) {
    assert.equal(product.compareAtPrice, undefined);
    assert.equal(product.reviewCount, undefined);
    assert.equal(product.rating, undefined);
    assert.equal(product.badge, undefined);
    assert.equal(product.description, product.name);
    assert.deepEqual(product.features, []);
    assert.deepEqual(product.specs, []);
    assert.deepEqual(product.variants, []);
  }
});
