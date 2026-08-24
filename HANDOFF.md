# LeatherForge — Project Handoff Document

## Project Overview

**Brand:** LeatherForge  
**Slogan:** Craft With Your Hands  
**Domain:** christkoonce.com  
**Entity:** CHRISTKOONCE LLC, Utah, USA (LeatherForge storefront brand)  
**Type:** Static e-commerce frontend with backend API pre-wiring  
**Stack:** Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Zustand  

---

## 1. Directory Structure

```
E:\web\web25\
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout (Header + Footer + CartDrawer + CookieConsent)
│   │   ├── page.tsx                  # Homepage (5 animated sections)
│   │   ├── shop/
│   │   │   ├── page.tsx              # All products
│   │   │   ├── tools/page.tsx        # Tools category
│   │   │   ├── starter-kits/page.tsx # Starter Kits category
│   │   │   ├── storage/page.tsx      # Storage category
│   │   │   ├── accessories/page.tsx  # Accessories category
│   │   │   └── workspace/page.tsx    # Workspace category
│   │   ├── product/[slug]/
│   │   │   ├── page.tsx              # Server component (generateStaticParams)
│   │   │   └── ProductDetailClient.tsx  # Client component (gallery, add to cart)
│   │   ├── cart/page.tsx             # Shopping cart
│   │   ├── checkout/page.tsx         # 3-step checkout
│   │   ├── login/page.tsx            # Login
│   │   ├── register/page.tsx         # Register
│   │   ├── account/page.tsx          # User account (4 tabs)
│   │   ├── learn/page.tsx            # Tutorials
│   │   ├── community/page.tsx        # Maker gallery
│   │   ├── about/page.tsx            # Brand story
│   │   └── policies/
│   │       ├── privacy/page.tsx      # Privacy Policy (CCPA/COPPA)
│   │       ├── terms/page.tsx        # Terms of Service (Utah law/CPSC)
│   │       ├── returns/page.tsx      # 7-day Return Policy
│   │       └── shipping/page.tsx     # Shipping Policy
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx            # Fixed header with dropdown nav, search, cart icon
│   │   │   ├── Footer.tsx            # Footer with API-backed newsletter form and links
│   │   │   ├── PaymentIcons.tsx      # 8 SVG payment icons
│   │   │   └── CookieConsent.tsx     # Cookie consent banner
│   │   ├── home/
│   │   │   ├── Hero.tsx              # Full-screen hero with animations
│   │   │   ├── FourCategories.tsx    # 4 category entry cards
│   │   │   ├── BestSellers.tsx       # Best seller product grid
│   │   │   ├── ProcessTimeline.tsx   # Cut→Punch→Stitch→Finish→Create
│   │   │   └── MakerGallery.tsx      # Community masonry gallery
│   │   ├── product/
│   │   │   ├── ProductGrid.tsx       # Product listing with filters/sort/view modes
│   │   │   └── ProductCard.tsx       # Product card (grid + list variants)
│   │   └── cart/
│   │       └── CartDrawer.tsx        # Slide-out cart drawer
│   ├── lib/
│   │   ├── types/index.ts            # TypeScript interfaces (Product, CartItem, User, etc.)
│   │   ├── api/client.ts             # API client with all endpoints pre-wired
│   │   ├── store/
│   │   │   ├── cartStore.ts          # Zustand cart store (localStorage persisted)
│   │   │   ├── authStore.ts          # Zustand auth store (localStorage persisted)
│   │   │   └── uiStore.ts            # Zustand UI state store
│   │   ├── data/
│   │   │   └── products.json         # 164 products with real unique images
│   │   └── utils/
│   │       └── cn.ts                 # Class merge + formatPrice + calculateShipping + calculateTax
│   └── styles/
│       └── globals.css               # Tailwind + custom styles (leather textures, buttons)
├── public/
│   └── images/
│       └── products/                 # 90 real product images (MD5-unique, from Amazon)
├── scraper/
│   ├── scrape_products.py            # Original scraper (v3, Unsplash fallback)
│   ├── download_and_build.py         # Final scraper (v4, Amazon image extraction)
│   ├── audit.py                      # Product data audit script
│   ├── full_audit.py                 # Full site audit script
│   └── image_urls.json               # Extracted Amazon image URLs
├── next.config.js                    # Static export config (output: 'export')
├── tailwind.config.ts                # Custom color palette + animations
├── tsconfig.json                     # TypeScript config (strict: false, next plugin)
├── postcss.config.js
└── package.json                      # Dependencies + scripts
```

---

## 2. Product Data

### Stats
- **Total products:** 90
- **Images:** 90 (each product has exactly 1 unique real image, MD5 deduplicated)
- **Image source:** Amazon product listings (real product photos, no AI-generated images)
- **Image size range:** 26KB - 150KB (avg 70KB)

### Category Breakdown
| Category | Count | Subcategories |
|---|---|---|
| Tools | 81 | Source-backed leatherworking tools |
| Storage | 40 | Tool rolls and organizers |
| Workspace | 23 | Workbench and workspace products |
| Starter Kits | 20 | Beginner and general kits |

### Product Schema
```typescript
interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  compareAtPrice?: number;   // Only when supported by verified source data
  sku: string;
  images: string[];          // Local paths: /images/products/xxx.webp
  description: string;
  features: string[];
  specs: { label: string; value: string }[];
  variants: [];               // Pre-wired, currently empty
  rating?: number;           // Only when supported by verified source data
  reviewCount?: number;      // Only when supported by verified source data
  badge?: string;            // Only when explicitly merchandised
  inStock: boolean;
}
```

### Notes
- Catalog contains 164 products with unique SKUs, slugs, and images
- Prices, names, and images are source-backed
- Generated discounts, ratings, review counts, badges, features, and specs are intentionally omitted
- Optional merchandising fields must only be restored when backed by verified source data

---

## 3. API Layer (Pre-wired)

File: `src/lib/api/client.ts`

The `ApiClient` class wraps all endpoints. Currently returns mock data from static JSON. To connect a real backend:

1. Set environment variable: `NEXT_PUBLIC_API_URL=https://api.christkoonce.com`
2. The client automatically uses this base URL for all requests
3. Token management: stored in localStorage as `lf_token`, sent as `Authorization: Bearer <token>`

### Endpoints
| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/auth/login` | User login |
| POST | `/auth/register` | User registration |
| POST | `/auth/logout` | Logout |
| POST | `/auth/refresh` | Refresh token |
| GET | `/products?category=&subcategory=&page=&sort=&limit=` | List products |
| GET | `/products/{slug}` | Single product |
| GET | `/products/search?q=` | Search products |
| GET | `/cart` | Get cart |
| POST | `/cart/items` | Add to cart |
| PUT | `/cart/items/{id}` | Update cart item |
| DELETE | `/cart/items/{id}` | Remove cart item |
| POST | `/newsletter/subscribe` | Subscribe a normalized email and return an optional `message` |
| POST | `/checkout/session` | Create a hosted payment session and return `checkoutUrl` |
| POST | `/orders` | Create order |
| GET | `/orders/{id}` | Get order |
| GET | `/orders` | List orders |
| GET | `/user/profile` | Get profile |
| PUT | `/user/profile` | Update profile |
| GET | `/user/addresses` | List addresses |
| POST | `/user/addresses` | Add address |
| PUT | `/user/addresses/{id}` | Update address |
| DELETE | `/user/addresses/{id}` | Delete address |

---

## 4. State Management

### Cart Store (`src/lib/store/cartStore.ts`)
- **Persisted** to localStorage as `lf_cart`
- State: `items[]`, `isOpen`
- Actions: `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `toggleCart`
- Computed: `getSubtotal()`, `getCount()`

### Auth Store (`src/lib/store/authStore.ts`)
- **Persisted** to localStorage as `lf_auth`
- State: `user`, `token`, `isAuthenticated`
- Actions: `login`, `logout`, `updateUser`

### UI Store (`src/lib/store/uiStore.ts`)
- State: `mobileMenuOpen`, `searchOpen`, `filterOpen`, `cookieConsent`
- Actions: `toggleMobileMenu`, `toggleSearch`, `toggleFilter`, `setCookieConsent`

---

## 5. Design System

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `leather-tan` | #B8865D | Primary brand color |
| `dark-brown` | #3D2817 | Dark backgrounds, Header, Footer |
| `saddle-brown` | #8B5E3C | Secondary buttons, dividers |
| `cream` | #F5EDE0 | Light backgrounds, card backgrounds |
| `forge-black` | #1A1410 | Body text |
| `warm-gray` | #6B5D54 | Secondary text |
| `brass-gold` | #C9A961 | Accent, prices, CTA borders |
| `charcoal` | #2A211C | Secondary dark background |

### Typography
- **Serif:** Playfair Display (loaded via Google Fonts in globals.css)
- **Sans:** Inter (loaded via Google Fonts in globals.css)
- Font families referenced in Tailwind config as `font-serif` and `font-sans`

### Custom CSS Classes
- `.btn-brass` — Gold gradient button with shine hover effect
- `.btn-outline` — Outline button with gold border
- `.card-hover` — Card lift on hover
- `.leather-bg` — Leather texture overlay
- `.wood-bg` — Wood texture overlay
- `.text-gradient-gold` — Gold gradient text
- `.pulse-glow` — Pulsing glow animation

### Animations (Framer Motion)
- Page sections: `initial={{ opacity: 0, y: 20 }}` → `whileInView={{ opacity: 1, y: 0 }}`
- Product cards: Stagger entrance with delay based on index
- Hero: Sequential element entrance with delays
- Process timeline: Scroll-triggered sequential highlight
- Cart drawer: Slide in from right
- Mobile menu: Slide in from right
- Header: Shrinks on scroll
- `MotionProvider` uses Framer Motion `reducedMotion="user"`
- Global CSS disables nonessential animation, transitions, and smooth scrolling when `prefers-reduced-motion: reduce`

### SEO metadata and canonical URLs
- All 25 page routes have route-specific metadata through their page or nearest route layout
- The root title template appends `| LeatherForge`; product metadata supplies only the product name
- Canonical URLs and all 181 sitemap entries use the exported trailing-slash form

---

## 6. Policy Compliance

| Requirement | Status | Location |
|---|---|---|
| 7-day return window (not 30) | ✅ | `/policies/returns` |
| Utah state law jurisdiction | ✅ | `/policies/terms` §13 |
| CCPA compliance | ✅ | `/policies/privacy` §4 |
| COPPA compliance | ✅ | `/policies/privacy` §5 |
| CPSC product safety | ✅ | `/policies/terms` §8 |
| Cookie consent banner | ✅ | Global (CookieConsent component) |
| Storefront card-data isolation | ✅ | Card data is entered only on the hosted payment page |
| Company: CHRISTKOONCE LLC, Provo, UT | ✅ | Privacy §1, Terms §16 |

### Payment Icons
`PaymentIcons.tsx` only renders methods explicitly listed in
`NEXT_PUBLIC_PAYMENT_METHODS` when a hosted payment API is configured. The supported
asset names are Visa, Mastercard, American Express, Discover, PayPal, Apple Pay,
Google Pay, and Shop Pay.

---

## 7. Build & Deploy

### Build
```bash
cd E:\web\web25
node node_modules/next/dist/bin/next build
```
Output goes to `out/` directory (static export).

### Dev
```bash
npm run dev
```
Runs at `http://localhost:3000`

### Static Pages Generated
- 194 pages in the current static export (including the app icon)
- 164 product detail pages (pre-rendered via `generateStaticParams`)
- 29 other pages

---

## 8. Known Limitations & TODO for Backend Team

### Frontend (current state)
- Auth is mock: `login()` in login/register pages creates a fake user object. Real JWT handling needs backend.
- Cart is client-side only: No server sync. Backend cart API is pre-wired but not called.
- Checkout validates the shipping form, then redirects to a backend-created hosted payment session. It is safely disabled until `NEXT_PUBLIC_API_URL` points to an HTTP(S) backend.
- Product search: Currently filters client-side from static JSON. API endpoint pre-wired for server-side search.
- No order management: Account page shows "No orders yet" placeholder.

### Backend Integration Steps
1. Set `NEXT_PUBLIC_API_URL` to the backend origin
2. Implement `POST /checkout/session`; return `{ "checkoutUrl": "https://..." }` after creating a Stripe/PayPal hosted checkout session
3. Optionally set `NEXT_PUBLIC_PAYMENT_METHODS` to a comma-separated list of methods actually enabled by the payment provider
4. Replace mock auth calls in `login/page.tsx` and `register/page.tsx` with `apiClient.login()` / `apiClient.register()`
5. Wire cart actions to `apiClient.addToCart()` etc. (currently Zustand-only)
6. Wire account page to `apiClient.getOrders()` and `apiClient.getProfile()`
7. Implement server-side product filtering/sorting/pagination in API

### Product Data
- `src/lib/data/products.json` is the single source of truth for products
- Images in `public/images/products/` — 164 files, all real, all unique
- To add more products: run scraper or manually add to JSON + download images

---

## 9. Scraper Scripts

### `scraper/download_and_build.py` (primary, v4)
- Reads Amazon search result HTML (pre-fetched via webfetch)
- Extracts product image URLs from `m.media-amazon.com/images/I/`
- Downloads images at 800px width
- MD5 deduplication ensures no duplicate images
- Assigns one unique image per product definition
- Outputs `products.json`

### `scraper/audit.py`
- Checks: missing images, duplicate paths, duplicate MD5s, missing fields, price range, SKU/slug uniqueness

### `scraper/full_audit.py`
- Full site audit: policies, payment icons, API endpoints, store persistence, page routes, image quality

### Re-scraping
1. Fetch Amazon search pages with `webfetch` tool (search terms like "leather craft tools", "leather punch set", etc.)
2. Save HTML output files
3. Run `python -c "import re, json; ..."` to extract image URLs from HTML
4. Update `scraper/image_urls.json`
5. Run `python scraper/download_and_build.py`

---

## 10. File Inventory

| Type | Count |
|---|---|
| Page routes (page.tsx) | 20 |
| Component files | 11 |
| Store files | 3 |
| API files | 1 |
| Type files | 1 |
| Utility files | 1 |
| Style files | 1 |
| Config files | 4 |
| Scraper scripts | 4 |
| Product images | 90 |
| Static HTML output | 111 |
| **Total** | **247 files** |
