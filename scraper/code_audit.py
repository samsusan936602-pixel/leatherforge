#!/usr/bin/env python3
"""Code-level audit for LeatherForge site."""
import json, re
from pathlib import Path

BASE = Path(__file__).parent.parent
issues = []

# 1. Header search redirect URL
header = (BASE / "src/components/layout/Header.tsx").read_text(encoding="utf-8")
if "/shop?q=" in header and "/shop/search?q=" not in header:
    issues.append("Header search redirects to /shop?q= but search page is at /shop/search?q=")
elif "/shop/search?q=" in header:
    print("OK: Header search -> /shop/search?q=")
else:
    print("WARN: No search redirect in Header")

# 2. Order store
order_store = (BASE / "src/lib/store/orderStore.ts").read_text()
if "persist" not in order_store:
    issues.append("Order store missing persist")
elif "lf_orders" not in order_store:
    issues.append("Order store missing lf_orders name")
else:
    print("OK: Order store persisted as lf_orders")

# 3. Address store
addr_store = (BASE / "src/lib/store/addressStore.ts").read_text()
if "persist" not in addr_store:
    issues.append("Address store missing persist")
elif "lf_addresses" not in addr_store:
    issues.append("Address store missing lf_addresses name")
else:
    print("OK: Address store persisted as lf_addresses")

# 4. Footer links
footer = (BASE / "src/components/layout/Footer.tsx").read_text(encoding="utf-8")
links = re.findall(r'href="([^"]+)"', footer)
valid_routes = ["/", "/shop", "/shop/tools", "/shop/starter-kits", "/shop/storage",
                "/shop/accessories", "/shop/workspace", "/shop/search", "/learn", "/community",
                "/about", "/faq", "/policies/privacy", "/policies/terms", "/policies/returns",
                "/policies/shipping", "/policies/cookie", "/policies/warranty", "/account",
                "mailto:support@christkoonce.com"]
for link in links:
    if link == "#":
        continue
    if link not in valid_routes:
        issues.append(f"Footer broken link: {link}")
print(f"Footer links checked: {len(links)}")

# 5. Product generateStaticParams
pdp = (BASE / "src/app/product/[slug]/page.tsx").read_text(encoding="utf-8")
if "generateStaticParams" not in pdp:
    issues.append("Product page missing generateStaticParams")
else:
    print("OK: Product generateStaticParams present")

# 6. Order generateStaticParams
odp = (BASE / "src/app/order/[id]/page.tsx").read_text(encoding="utf-8")
if "generateStaticParams" not in odp:
    issues.append("Order page missing generateStaticParams")
else:
    print("OK: Order generateStaticParams present")

# 7. Search page Suspense
sp = (BASE / "src/app/shop/search/page.tsx").read_text(encoding="utf-8")
if "Suspense" not in sp:
    issues.append("Search page missing Suspense boundary")
else:
    print("OK: Search page has Suspense")

# 8. Product images exist
products = json.loads((BASE / "src/lib/data/products.json").read_text(encoding="utf-8"))
missing_imgs = 0
for p in products:
    for img in p["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if not fpath.exists():
            missing_imgs += 1
            issues.append(f"Missing image: {p['name']}: {img}")
if missing_imgs == 0:
    print(f"OK: All {len(products)} product records reference images on disk")

# 9. Checkout integration
checkout = (BASE / "src/app/checkout/page.tsx").read_text(encoding="utf-8")
api_client = (BASE / "src/lib/api/client.ts").read_text(encoding="utf-8")
if "createCheckoutSession" not in checkout:
    issues.append("Checkout does not call createCheckoutSession")
else:
    print("OK: Checkout calls createCheckoutSession")
if "createCheckoutSession" not in api_client or "/checkout/session" not in api_client:
    issues.append("API client missing hosted checkout session endpoint")
else:
    print("OK: API client has hosted checkout session endpoint")
if "validateShippingAddress" not in checkout:
    issues.append("Checkout missing shipping validation")
else:
    print("OK: Checkout validates shipping address")
for forbidden in ("cardNumber", "cardCvv", "mock-token", "useOrderStore"):
    if forbidden in checkout:
        issues.append(f"Checkout still contains unsafe or mock field: {forbidden}")
if "addressStore" not in checkout:
    issues.append("Checkout missing addressStore import")
else:
    print("OK: Checkout imports addressStore")

# 10. Account page
account = (BASE / "src/app/account/page.tsx").read_text(encoding="utf-8")
if "orderStore" not in account:
    issues.append("Account missing orderStore")
else:
    print("OK: Account imports orderStore")
if "addressStore" not in account:
    issues.append("Account missing addressStore")
else:
    print("OK: Account imports addressStore")
if "addrForm" not in account:
    issues.append("Account missing address form")
else:
    print("OK: Account has address form")
if "orders.map" not in account:
    issues.append("Account missing order list rendering")
else:
    print("OK: Account renders order list")

# 11. productService
ps = (BASE / "src/lib/data/productService.ts").read_text(encoding="utf-8")
if "queryProducts" not in ps:
    issues.append("productService missing queryProducts")
else:
    print("OK: productService has queryProducts")

# 11b. Product catalog trust and default visibility
unverified_fields = ("compareAtPrice", "reviewCount", "badge")
for product in products:
    for field in unverified_fields:
        if field in product:
            issues.append(f"Unverified product field remains: {field} on {product['sku']}")
    if product.get("features") or product.get("specs") or product.get("variants"):
        issues.append(f"Unverified product claims remain on {product['sku']}")
if not any(field in product for product in products for field in unverified_fields):
    print("OK: Product catalog has no generated discounts, reviews, or badges")

product_grid = (BASE / "src/components/product/ProductGrid.tsx").read_text(encoding="utf-8")
if "getInitialPriceRange" not in product_grid or "useState(200)" in product_grid:
    issues.append("Product grid still uses an incomplete default price range")
else:
    print(f"OK: Product grid default range covers all {len(products)} products")

# 12. Pagination component
pag = (BASE / "src/components/product/Pagination.tsx").read_text(encoding="utf-8")
if "Pagination" not in pag:
    issues.append("Pagination component issue")
else:
    print("OK: Pagination component exists")

# 13. Check all page imports resolve
pages = list((BASE / "src/app").rglob("page.tsx"))
for p in pages:
    content = p.read_text(encoding="utf-8")
    # Check for imports of non-existent local files
    imports = re.findall(r"from ['\"](\./[^'\"]+)['\"]", content)
    for imp in imports:
        target = p.parent / imp
        if not target.exists() and not target.with_suffix(".tsx").exists() and not target.with_suffix(".ts").exists():
            # Check if it's a directory index
            if not (target / "page.tsx").exists():
                issues.append(f"Dangling import in {p}: {imp}")

# 14. Check Header search form action
if "window.location.href" in header:
    # Find what URL it redirects to
    match = re.search(r"window\.location\.href\s*=\s*['\"]([^'\"]+)", header)
    if match:
        url = match.group(1)
        if "/shop/search" not in url and "/shop?" in url:
            issues.append(f"Header search goes to {url} instead of /shop/search?q=")
        else:
            print(f"OK: Header search goes to {url}")

# 15. Shared photographic hero
editorial_hero_path = BASE / "src/components/ui/EditorialHero.tsx"
if not editorial_hero_path.exists():
    issues.append("EditorialHero component missing")
else:
    editorial_hero = editorial_hero_path.read_text(encoding="utf-8")
    for required in ("next/image", "priority", "sizes", "marketingImageStyle", "marketing-image"):
        if required not in editorial_hero:
            issues.append(f"EditorialHero missing {required}")

# 16. Homepage promotional photography
hero = (BASE / "src/components/home/Hero.tsx").read_text(encoding="utf-8")
categories = (BASE / "src/components/home/FourCategories.tsx").read_text(encoding="utf-8")
process = (BASE / "src/components/home/ProcessTimeline.tsx").read_text(encoding="utf-8")
maker_gallery = (BASE / "src/components/home/MakerGallery.tsx").read_text(encoding="utf-8")

if "images.unsplash.com" in hero or "Hammer" in hero:
    issues.append("Homepage Hero still uses remote imagery or hammer placeholder")
for required in ("next/image", "marketingImages.home.hero", "priority", "sizes"):
    if required not in hero:
        issues.append(f"Homepage Hero missing {required}")

if "data:image/svg+xml" in categories or "lucide-react" in categories:
    issues.append("Category cards still use SVG/icon promotional visuals")
for required in ("next/image", "marketingImages.home.categories", "sizes"):
    if required not in categories:
        issues.append(f"Category cards missing {required}")

if "lucide-react" in process or "<step.Icon" in process:
    issues.append("Process timeline still uses icon placeholders")
for required in ("next/image", "marketingImages.home.process", "sizes"):
    if required not in process:
        issues.append(f"Process timeline missing {required}")

if "images.unsplash.com" in maker_gallery:
    issues.append("Maker Gallery still uses remote Unsplash images")
for forbidden in ("Mike R.", "Sarah K.", "Real creations from our community"):
    if forbidden in maker_gallery:
        issues.append(f"Maker Gallery still contains fabricated community claim: {forbidden}")

# 17. Secondary promotional pages
scoped_pages = {
    "About": BASE / "src/app/about/page.tsx",
    "Learn": BASE / "src/app/learn/page.tsx",
    "Community": BASE / "src/app/community/page.tsx",
}
for name, path in scoped_pages.items():
    content = path.read_text(encoding="utf-8")
    if "EditorialHero" not in content:
        issues.append(f"{name} missing EditorialHero")
    if "images.unsplash.com" in content:
        issues.append(f"{name} still uses remote Unsplash imagery")

community = scoped_pages["Community"].read_text(encoding="utf-8")
for forbidden in ("author:", "likes:", "Heart", "MessageCircle", "Real creations"):
    if forbidden in community:
        issues.append(f"Community still contains fabricated social metadata: {forbidden}")

# 18. Runtime image isolation
marketing_scope = [
    BASE / "src/components/home/Hero.tsx",
    BASE / "src/components/home/FourCategories.tsx",
    BASE / "src/components/home/ProcessTimeline.tsx",
    BASE / "src/components/home/MakerGallery.tsx",
    BASE / "src/app/about/page.tsx",
    BASE / "src/app/learn/page.tsx",
    BASE / "src/app/community/page.tsx",
]
for path in marketing_scope:
    content = path.read_text(encoding="utf-8")
    if re.search(r"https?://(?:images\.unsplash\.com|images\.pexels\.com)", content):
        issues.append(f"Remote runtime image remains in {path.relative_to(BASE)}")

if not (BASE / "public/og-image.jpg").exists():
    issues.append("Missing /og-image.jpg")
else:
    print("OK: Open Graph image exists")

# 19. Footer trust signals
footer = (BASE / "src/components/layout/Footer.tsx").read_text(encoding="utf-8")
payment_icons = (BASE / "src/components/layout/PaymentIcons.tsx").read_text(encoding="utf-8")

for forbidden in ("Instagram", "Youtube", "Facebook", 'href="#"'):
    if forbidden in footer:
        issues.append(f"Footer still contains placeholder social media UI: {forbidden}")

if "<svg" in payment_icons or "<text" in payment_icons:
    issues.append("PaymentIcons still contains hand-drawn payment brand approximations")
for required in ("next/image", "/images/payment/", "Accepted payment methods"):
    if required not in payment_icons:
        issues.append(f"PaymentIcons missing {required}")

for asset in (
    "visa.svg",
    "mastercard.svg",
    "american-express.svg",
    "discover.svg",
    "paypal.svg",
    "apple-pay.svg",
    "google-pay.svg",
):
    if not (BASE / "public/images/payment" / asset).exists():
        issues.append(f"Missing payment brand asset: {asset}")

# Summary
print("\n" + "=" * 60)
if issues:
    print(f"ISSUES FOUND: {len(issues)}")
    for issue in issues:
        print(f"  - {issue}")
else:
    print("ALL CHECKS PASSED - NO ISSUES FOUND")
print("=" * 60)
