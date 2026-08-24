import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path: string) =>
  readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('header closes the global search panel after route changes and submission', () => {
  const source = read('src/components/layout/Header.tsx');

  assert.match(source, /usePathname/);
  assert.match(source, /useRouter/);
  assert.match(source, /toggleSearch\(false\)/);
});

test('product card actions are not nested inside product links', () => {
  const source = read('src/components/product/ProductCard.tsx');
  const buttonIndexes = [...source.matchAll(/<button/g)].map((match) => match.index!);

  assert.ok(buttonIndexes.length >= 2);
  for (const buttonIndex of buttonIndexes) {
    const nearestLinkStart = source.lastIndexOf('<Link', buttonIndex);
    const nearestLinkEnd = source.lastIndexOf('</Link>', buttonIndex);
    assert.ok(
      nearestLinkEnd > nearestLinkStart,
      `button at source offset ${buttonIndex} is nested in a Link`,
    );
  }
});

test('checkout embeds Stripe payment collection and leaves address fields to Stripe', () => {
  const checkout = read('src/app/checkout/page.tsx');

  assert.match(checkout, /createEmbeddedCheckoutPage/);
  assert.match(checkout, /clientSecret:\s*session\.clientSecret/);
  assert.doesNotMatch(checkout, /fetchClientSecret/);
  assert.match(checkout, /createCheckoutSession/);
  assert.match(checkout, /Your cart is empty/);
  assert.doesNotMatch(checkout, /checkout-address-1/);
  assert.doesNotMatch(checkout, /checkout-email/);
});

test('saved-address inputs have persistent associated labels', () => {
  const account = read('src/app/account/page.tsx');

  const accountIds = [
    'address-label',
    'address-first-name',
    'address-last-name',
    'address-line-1',
    'address-line-2',
    'address-city',
    'address-state',
    'address-zip',
    'address-phone',
  ];

  for (const id of accountIds) {
    assert.ok(account.includes(`htmlFor="${id}"`), `missing label for ${id}`);
    assert.ok(account.includes(`id="${id}"`), `missing input id ${id}`);
  }
});

test('motion honors the operating-system reduced-motion preference', () => {
  const layout = read('src/app/layout.tsx');
  const styles = read('src/styles/globals.css');
  const providerPath = new URL(
    '../src/components/providers/MotionProvider.tsx',
    import.meta.url,
  );

  assert.equal(existsSync(providerPath), true);
  const provider = read('src/components/providers/MotionProvider.tsx');
  assert.match(provider, /reducedMotion="user"/);
  assert.match(layout, /MotionProvider/);
  assert.match(styles, /prefers-reduced-motion:\s*reduce/);
});

test('newsletter form submits, exposes progress, and reports its result', () => {
  const footer = read('src/components/layout/Footer.tsx');

  assert.match(footer, /onSubmit=\{handleNewsletterSubmit\}/);
  assert.match(footer, /subscribeNewsletter/);
  assert.match(footer, /aria-live="polite"/);
  assert.match(footer, /disabled=\{newsletterStatus === 'submitting'\}/);
});

test('published contact details contain no placeholder 555 phone number', () => {
  const faq = read('src/app/faq/page.tsx');
  const layout = read('src/app/layout.tsx');

  assert.doesNotMatch(faq, /555[- )]/);
  assert.doesNotMatch(layout, /555[- )]/);
});

test('every page route has route-specific metadata', () => {
  const pages = [
    'src/app/page.tsx',
    'src/app/about/page.tsx',
    'src/app/account/page.tsx',
    'src/app/cart/page.tsx',
    'src/app/checkout/page.tsx',
    'src/app/community/page.tsx',
    'src/app/faq/page.tsx',
    'src/app/learn/page.tsx',
    'src/app/login/page.tsx',
    'src/app/order/[id]/page.tsx',
    'src/app/policies/cookie/page.tsx',
    'src/app/policies/privacy/page.tsx',
    'src/app/policies/returns/page.tsx',
    'src/app/policies/shipping/page.tsx',
    'src/app/policies/terms/page.tsx',
    'src/app/policies/warranty/page.tsx',
    'src/app/product/[slug]/page.tsx',
    'src/app/register/page.tsx',
    'src/app/shop/page.tsx',
    'src/app/shop/accessories/page.tsx',
    'src/app/shop/search/page.tsx',
    'src/app/shop/starter-kits/page.tsx',
    'src/app/shop/storage/page.tsx',
    'src/app/shop/tools/page.tsx',
    'src/app/shop/workspace/page.tsx',
  ];

  for (const page of pages) {
    const pageSource = read(page);
    const routeDirectory = page.slice(0, -'/page.tsx'.length);
    const layoutPath = `${routeDirectory}/layout.tsx`;
    const hasPageMetadata =
      /export (?:const metadata|function generateMetadata)/.test(pageSource);
    const hasLayoutMetadata =
      existsSync(new URL(`../${layoutPath}`, import.meta.url)) &&
      /export const metadata/.test(read(layoutPath));

    assert.ok(
      hasPageMetadata || hasLayoutMetadata,
      `${page} has no route-specific metadata`,
    );
  }
});

test('product titles rely on the root brand template exactly once', () => {
  const productPage = read('src/app/product/[slug]/page.tsx');

  assert.doesNotMatch(productPage, /\$\{product\.name\} \| LeatherForge/);
  assert.match(productPage, /title:\s*product\.name/);
});

test('sitemap creates canonical trailing-slash URLs without redirects', () => {
  const sitemap = read('src/app/sitemap.ts');
  const sitemapPaths = [...sitemap.matchAll(/url:\s*`\$\{baseUrl\}([^`]*)`/g)]
    .map((match) => match[1]);

  assert.ok(sitemapPaths.length > 0);
  for (const path of sitemapPaths) {
    assert.ok(path.endsWith('/'), `${path} does not end in a slash`);
  }
});
