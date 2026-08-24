# LeatherForge Legal Entity Information Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Identify CHRISTKOONCE LLC as LeatherForge's operator across customer-facing legal information and site identity without exposing sensitive personal or tax data.

**Architecture:** Keep the storefront brand unchanged and centralize no new runtime state. Update existing footer, policies, metadata, structured data, sitemap and robots configuration with the approved public operator, contact, address and domain values. Add source-level regression tests that fail when legacy legal identity data remains.

**Tech Stack:** Next.js 14 App Router, TypeScript, Node test runner, static export.

---

### Task 1: Establish legal identity regression coverage

**Files:**
- Create: `tests/legal-identity.test.ts`
- Test: `tests/legal-identity.test.ts`

- [x] **Step 1: Write the failing test**

```ts
test('public legal surfaces identify the approved operator and domain', () => {
  assert.match(read('src/components/layout/Footer.tsx'), /CHRISTKOONCE LLC/);
  assert.match(read('src/app/layout.tsx'), /https:\/\/christkoonce\.com/);
  assert.match(read('src/app/layout.tsx'), /legalName: 'CHRISTKOONCE LLC'/);
  assert.doesNotMatch(publicSource, /LeatherForge LLC|Denver, CO|\+1 \(303\) 555-0123|@leatherforge\.com/);
});
```

- [x] **Step 2: Run the test to verify it fails**

Run: `npm test -- tests/legal-identity.test.ts`

Expected: FAIL because the old footer, organization data, policies, and metadata still contain the fictitious entity and Colorado contact details.

- [x] **Step 3: Implement the approved public identity**

```ts
legalName: 'CHRISTKOONCE LLC',
url: 'https://christkoonce.com',
email: 'support@christkoonce.com',
```

Update every approved legal surface to use the same public values and no sensitive identifier.

- [x] **Step 4: Run the regression test to verify it passes**

Run: `npm test -- tests/legal-identity.test.ts`

Expected: PASS.

### Task 2: Update public legal and brand surfaces

**Files:**
- Modify: `src/components/layout/Footer.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/about/page.tsx`
- Modify: `src/app/faq/page.tsx`
- Modify: `src/app/policies/privacy/page.tsx`
- Modify: `src/app/policies/terms/page.tsx`
- Modify: `src/app/policies/cookie/page.tsx`
- Modify: `src/app/policies/returns/page.tsx`
- Modify: `src/app/policies/shipping/page.tsx`
- Modify: `src/app/policies/warranty/page.tsx`

- [x] **Step 1: Replace the footer disclosure**

```tsx
LeatherForge is operated by CHRISTKOONCE LLC.
5152 N Edgewood Dr Ste 1000, Provo, UT 84604
```

- [x] **Step 2: Replace legal contacts and jurisdiction**

```tsx
LeatherForge is operated by CHRISTKOONCE LLC, a Utah company.
Email: support@christkoonce.com
```

Use Utah law and Utah County for terms venue and arbitration. Remove fictional telephones, departmental aliases, Colorado references, and old address values.

- [x] **Step 3: Confirm public copy contains no sensitive information**

Run: `rg -n -i "ssn|ein|date of birth|beluga|525-95" src`

Expected: no matches.

### Task 3: Normalize domain identity

**Files:**
- Modify: `src/app/layout.tsx`
- Modify: `src/app/sitemap.ts`
- Modify: `src/app/robots.ts`
- Modify: `src/lib/utils/metadata.ts`
- Modify: `src/app/product/[slug]/page.tsx`
- Modify: `HANDOFF.md`

- [x] **Step 1: Update canonical and structured-data host values**

```ts
const BASE_URL = 'https://christkoonce.com';
const baseUrl = 'https://christkoonce.com';
sitemap: 'https://christkoonce.com/sitemap.xml';
```

- [x] **Step 2: Validate the static identity contract**

Run: `rg -n -i "https://leatherforge\.com|@leatherforge\.com|LeatherForge LLC|Denver, CO|Colorado" src HANDOFF.md`

Expected: no matches except product brand references that do not identify a legal entity.

### Task 4: Full verification

**Files:**
- Modify: `docs/superpowers/plans/2026-08-10-legal-entity-information.md`

- [x] **Step 1: Run quality checks**

Run: `npm test; npm run lint; node node_modules/typescript/bin/tsc --noEmit; python scraper/code_audit.py; python scraper/verify_products.py; npm run build`

Expected: all tests, lint, type checking, audits, data validation, and the production static build succeed.

- [x] **Step 2: Record completed checks**

Mark each task checklist item complete after its command has passed.
