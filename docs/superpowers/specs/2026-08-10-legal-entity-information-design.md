# LeatherForge legal entity information

## Goal

Keep LeatherForge as the customer-facing brand while accurately identifying its operator, CHRISTKOONCE LLC, in the site locations where customers and search engines expect legal contact information.

## Public information

- Operator: CHRISTKOONCE LLC
- Brand: LeatherForge
- Business address: 5152 N Edgewood Dr Ste 1000, Provo, UT 84604, United States
- Support email: support@christkoonce.com
- Public website domain: christkoonce.com
- Registration: Utah, August 7, 2026

## Explicit exclusions

Do not publish any individual residential address, Social Security number, date of birth, or EIN. These are not required for storefront operation, customer support, legal notices, or structured data.

## Placement and behavior

### Footer

Replace the current fictional LeatherForge LLC / Colorado line with a compact, two-line legal disclosure. The brand treatment remains LeatherForge. The disclosure identifies LeatherForge as operated by CHRISTKOONCE LLC, lists the business address, and provides the support email as a mail link.

### Policies

Replace the fictitious legal entity, Colorado address, telephone number, and unverified departmental mailboxes throughout the privacy, terms, returns, shipping, warranty, cookie, and FAQ content. Legal contact is support@christkoonce.com. Privacy and terms identify LeatherForge as operated by CHRISTKOONCE LLC, based in Utah. Terms use Utah law and Utah County venue/arbitration language.

### SEO and domain identity

Keep `LeatherForge` as the Organization name and add `CHRISTKOONCE LLC` as its legal name. Use the business address and support email in Organization JSON-LD. Change `metadataBase`, canonical URLs, sitemap URLs, robots sitemap URL, and WebSite JSON-LD from the old LeatherForge domain to `https://christkoonce.com`.

## Validation

- Search source and built output for old fictional Colorado address, placeholder telephone number, and `@leatherforge.com` support addresses.
- Confirm the footer and policies include the operator and support email but no sensitive personal or tax identifiers.
- Confirm sitemap, robots, canonical tags, and JSON-LD refer to `christkoonce.com`.
- Run TypeScript, lint, project tests, product audit, and production static build.
