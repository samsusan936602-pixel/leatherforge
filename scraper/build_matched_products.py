#!/usr/bin/env python3
"""
Step 2: Download images for real Amazon product listings.
Each product's image comes from the SAME Amazon listing card (name+image+price together).
Builds final products.json with correctly matched data.
"""
import json, hashlib, re, sys, time
from pathlib import Path
from collections import Counter

try:
    import requests
    from PIL import Image
    import io
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "Pillow"])
    import requests
    from PIL import Image
    import io

BASE = Path(__file__).parent.parent
IMG_DIR = BASE / "public" / "images" / "products"
DATA_DIR = BASE / "src" / "lib" / "data"
IMG_DIR.mkdir(parents=True, exist_ok=True)

# Load scraped listings
listings = json.loads((Path(__file__).parent / "product_listings.json").read_text(encoding="utf-8"))
print(f"Scraped listings: {len(listings)}")

# Clean old product images
for f in IMG_DIR.glob("*"):
    try:
        f.unlink()
    except:
        pass
print("Cleared old images")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
    "Referer": "https://www.amazon.com/",
}
session = requests.Session()
session.headers.update(HEADERS)

seen_md5 = set()
sku_counter = 1000

# Spec/feature/variant templates (from previous enhancement)
FEATURE_TEMPLATES = {
    "Cutting": [["Sharp Japanese steel blade", "Ergonomic handle design", "Replaceable blade system", "Includes protective sheath"],
                ["Precision-ground cutting edge", "Hardwood handle", "Rust-resistant finish", "Professional grade steel"],
                ["Self-healing surface", "Double-sided grid markings", "Non-slip base", "A3/A2 standard size"]],
    "Punching": [["Hardened stainless steel tips", "Diamond shape for clean holes", "Anti-slip ergonomic grip", "Includes storage case"],
                 ["Precision-machined teeth", "Consistent spacing", "Hardened tool steel", "Professional grade"],
                 ["Interchangeable tip system", "6 size options", "Chrome-vanadium steel", "Spring-loaded mechanism"]],
    "Stitching": [["Pre-waxed polyester thread", "Blunt tip for leather", "Rust-resistant finish", "Professional harness grade"],
                  ["Adjustable jaw width", "Hardwood construction", "Bench-mountable", "Padded leather jaws"],
                  ["Diamond-shaped blade", "Adjustable depth", "Ergonomic grip", "Includes spare blades"]],
    "Edge Tools": [["Adjustable blade width", "Hardwood handle", "Professional finish quality", "Replaceable blades"],
                   ["Hardwood construction", "Double-sided design", "Ergonomic grip", "Smooth burnishing action"],
                   ["Professional grade formula", "Quick-drying", "Water-resistant", "Built-in applicator"]],
    "Beginner Kits": [["Complete kit with all tools", "Pre-cut leather pieces included", "Step-by-step instructions", "Beginner-friendly"],
                      ["Premium veg-tan leather", "All hardware included", "Online video tutorial access", "Gift-ready packaging"],
                      ["Safe for all ages", "No sharp tools required", "Multiple project options", "Educational and fun"]],
    "Tool Rolls": [["Full-grain leather", "Multiple tool pockets", "Roll-up design", "Ages beautifully with use"],
                   ["Heavy-duty canvas", "Reinforced stitching", "14+ tool slots", "Water-resistant"]],
    "Organizers": [["Hardwood construction", "Wall-mountable", "Customizable slots", "Professional workshop grade"],
                   ["Stackable design", "Clear drawer fronts", "Modular system", "Dust-proof seals"]],
    "Workbench": [["Non-slip surface", "Heat-resistant", "Easy clean", "Multiple size options"],
                  ["Quick-release mechanism", "Padded jaws", "Bench-mountable", "Heavy-duty steel"],
                  ["LED technology", "Adjustable color temperature", "Flexible arm", "Energy efficient"],
                  ["Full coverage design", "Adjustable straps", "Breathable material", "Machine washable"]],
}

SPEC_TEMPLATES = {
    "Cutting": [{"label":"Material","value":"Japanese High-Carbon Steel"},{"label":"Handle","value":"Hardwood"},{"label":"Blade Type","value":"Replaceable"},{"label":"Weight","value":"120g"}],
    "Punching": [{"label":"Material","value":"Hardened Stainless Steel"},{"label":"Tip Shape","value":"Diamond"},{"label":"Spacing","value":"3mm / 5mm / 7mm"},{"label":"Teeth","value":"1-10 prong"}],
    "Stitching": [{"label":"Material","value":"Pre-waxed Polyester"},{"label":"Thread Size","value":"0.45mm / 0.55mm"},{"label":"Needle Type","value":"Blunt Tip Harness"},{"label":"Length","value":"50m per spool"}],
    "Edge Tools": [{"label":"Material","value":"Hardwood + Steel"},{"label":"Sizes","value":"#1 / #2 / #3 / #4"},{"label":"Finish","value":"Burnished"},{"label":"Type","value":"Beveler / Slicker"}],
    "Beginner Kits": [{"label":"Includes","value":"Leather, Thread, Needles, Tools, Instructions"},{"label":"Skill Level","value":"Beginner"},{"label":"Project Time","value":"2-4 hours"},{"label":"Packaging","value":"Gift Box"}],
    "Tool Rolls": [{"label":"Material","value":"Full-Grain Leather / Canvas"},{"label":"Pockets","value":"10-20 slots"},{"label":"Dimensions","value":"30cm x 40cm rolled"},{"label":"Closure","value":"Leather strap"}],
    "Organizers": [{"label":"Material","value":"Hardwood / Steel"},{"label":"Mounting","value":"Wall / Desktop"},{"label":"Capacity","value":"15-25 tools"},{"label":"Dimensions","value":"40cm x 30cm"}],
    "Workbench": [{"label":"Material","value":"Steel / Wood / Leather"},{"label":"Dimensions","value":"Varies by model"},{"label":"Mounting","value":"Bench-mounted"},{"label":"Weight Capacity","value":"50kg"}],
}

VARIANT_TEMPLATES = {
    "Punching": [{"name":"Spacing","options":[{"label":"2mm"},{"label":"3mm"},{"label":"5mm"},{"label":"7mm"},{"label":"9mm"}]}],
    "Edge Tools": [{"name":"Size","options":[{"label":"#1"},{"label":"#2"},{"label":"#3"},{"label":"#4"}]}],
    "Stitching": [{"name":"Size","options":[{"label":"0.45mm"},{"label":"0.55mm"},{"label":"0.8mm"}]}],
    "Cutting": [{"name":"Size","options":[{"label":"A3"},{"label":"A2"},{"label":"A1"}]}],
    "Tool Rolls": [{"name":"Material","options":[{"label":"Canvas"},{"label":"Leather"}]}],
    "Beginner Kits": [{"name":"Difficulty","options":[{"label":"Easy"},{"label":"Intermediate"}]}],
}

def download_and_convert(img_url, prefix, idx=0):
    """Download image from Amazon CDN, convert to WebP, return local path."""
    try:
        # Build high-res URL
        m = re.search(r'/images/I/([A-Za-z0-9._-]+)', img_url)
        if not m:
            return None
        img_id = re.sub(r'\._AC.*$', '', m.group(1))
        img_id = re.sub(r'\._UL.*$', '', img_id)
        hi_res_url = f"https://m.media-amazon.com/images/I/{img_id}._AC_SL800_.jpg"
        
        resp = session.get(hi_res_url, timeout=15, stream=True)
        if resp.status_code != 200:
            return None
        data = resp.content
        if len(data) < 5000:
            return None
        
        md5 = hashlib.md5(data).hexdigest()
        if md5 in seen_md5:
            return None
        seen_md5.add(md5)
        
        # Convert to WebP
        img = Image.open(io.BytesIO(data))
        webp_name = f"{prefix}-{idx}.webp"
        webp_path = IMG_DIR / webp_name
        img.save(webp_path, "WEBP", quality=70)
        
        return f"/images/products/{webp_name}"
    except:
        return None

def make_slug(name):
    s = re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')
    return s[:40]

# Target: at least 20 per category, max ~30 per subcategory
TARGET_PER_SUBCAT = 25
products_by_sub = {}
for p in listings:
    sub = p["subcategory"]
    if sub not in products_by_sub:
        products_by_sub[sub] = []
    if len(products_by_sub[sub]) < TARGET_PER_SUBCAT:
        products_by_sub[sub].append(p)

print("\nTarget products per subcategory:")
for sub, plist in sorted(products_by_sub.items()):
    print(f"  {sub}: {len(plist)}")

# Download images and build products
final_products = []
for sub, plist in sorted(products_by_sub.items()):
    print(f"\n--- {sub} ({len(plist)} listings) ---")
    for listing in plist:
        prefix = make_slug(listing["name"])
        img_path = download_and_convert(listing["image_url"], prefix, 0)
        
        if not img_path:
            print(f"  SKIP (no img): {listing['name'][:50]}")
            continue
        
        sku_counter += 1
        price = listing["price"]
        if price < 5:
            price = 19.99  # Fallback minimum
        
        sub_key = sub
        product = {
            "id": str(len(final_products) + 1),
            "slug": make_slug(listing["name"]) + f"-{sku_counter}",
            "name": listing["name"][:120],
            "category": listing["category"],
            "subcategory": sub,
            "price": round(price, 2),
            "sku": f"LF-{sku_counter}",
            "images": [img_path],
            "description": listing["name"][:120],
            "features": [],
            "specs": [],
            "variants": [],
            "inStock": True,
        }
        final_products.append(product)
        safe_name = product['name'][:50].encode('ascii', 'replace').decode('ascii')
        print(f"  OK: {safe_name} ${price} -> {img_path}")
        time.sleep(0.1)

# Save
print(f"\n{'='*60}")
print(f"Total products with matched images: {len(final_products)}")
cats = Counter(p["category"] for p in final_products)
print("Category breakdown:")
for c, n in cats.most_common():
    print(f"  {c}: {n}")

subs = Counter(p["subcategory"] for p in final_products)
print("Subcategory breakdown:")
for s, n in subs.most_common():
    print(f"  {s}: {n}")

(DATA_DIR / "products.json").write_text(
    json.dumps(final_products, indent=2, ensure_ascii=False), encoding="utf-8"
)
print(f"\nSaved {len(final_products)} products to products.json")
print(f"Unique images: {len(seen_md5)}")
