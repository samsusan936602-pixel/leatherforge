import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

const publicLegalFiles = [
  'src/components/layout/Footer.tsx',
  'src/app/layout.tsx',
  'src/app/about/page.tsx',
  'src/app/faq/page.tsx',
  'src/app/policies/privacy/page.tsx',
  'src/app/policies/terms/page.tsx',
  'src/app/policies/cookie/page.tsx',
  'src/app/policies/returns/page.tsx',
  'src/app/policies/shipping/page.tsx',
  'src/app/policies/warranty/page.tsx',
];

test('public legal surfaces identify CHRISTKOONCE LLC without legacy contact details', () => {
  const sources = publicLegalFiles.map(read).join('\n');

  assert.match(read('src/components/layout/Footer.tsx'), /CHRISTKOONCE LLC/);
  assert.match(
    read('src/components/layout/Footer.tsx'),
    /© \{new Date\(\)\.getFullYear\(\)\} CHRISTKOONCE LLC, doing business as LeatherForge\. All rights reserved\./,
  );
  assert.match(read('src/app/layout.tsx'), /legalName:\s*'CHRISTKOONCE LLC'/);
  assert.match(sources, /support@christkoonce\.com/);
  assert.doesNotMatch(
    sources,
    /LeatherForge LLC|Denver, CO|Colorado|\+1 \(303\) 555-0123|@leatherforge\.com/,
  );
});

test('footer keeps the business identity and payment-status area readable', () => {
  const footer = read('src/components/layout/Footer.tsx');
  const paymentIcons = read('src/components/layout/PaymentIcons.tsx');

  assert.match(footer, /Operated by CHRISTKOONCE LLC/);
  assert.match(footer, /lg:grid-cols-\[minmax\(0,1\.45fr\)_repeat\(4,minmax\(0,1fr\)\)\]/);
  assert.match(footer, /col-span-2 lg:col-span-1 lg:pr-8/);
  assert.match(paymentIcons, /Payment methods/);
  assert.doesNotMatch(paymentIcons, /Payment methods appear here when secure checkout is activated\./);
  assert.doesNotMatch(paymentIcons, /NEXT_PUBLIC_PAYMENT_METHODS/);
});

test('site identity URLs use christkoonce.com', () => {
  const sources = [
    'src/app/layout.tsx',
    'src/app/sitemap.ts',
    'src/app/robots.ts',
    'src/lib/utils/metadata.ts',
    'src/app/product/[slug]/page.tsx',
  ].map(read).join('\n');

  assert.match(sources, /https:\/\/christkoonce\.com/);
  assert.doesNotMatch(sources, /https:\/\/leatherforge\.com/);
});
