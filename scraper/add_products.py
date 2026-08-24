#!/usr/bin/env python3
"""
Task 1: Add 38 more products to reach 20+ per category.
Downloads unique Amazon images and appends to products.json.
Also enhances ALL products with proper features, specs, and variants (Task 3).
"""
import json, hashlib, re, time, sys
from pathlib import Path

try:
    import requests
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests"])
    import requests

BASE = Path(__file__).parent.parent
OUTPUT_DIR = BASE / "public" / "images" / "products"
DATA_DIR = BASE / "src" / "lib" / "data"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
    "Referer": "https://www.amazon.com/",
}
session = requests.Session()
session.headers.update(HEADERS)

# Load existing
existing = json.loads((DATA_DIR / "products.json").read_text())
print(f"Existing products: {len(existing)}")

# Load image URLs
all_urls = json.loads((Path(__file__).parent / "image_urls.json").read_text())
print(f"Available URLs: {len(all_urls)}")

# Track already-used MD5s
seen_md5 = set()
for f in OUTPUT_DIR.glob("*"):
    data = f.read_bytes()
    seen_md5.add(hashlib.md5(data).hexdigest())
print(f"Existing MD5 hashes: {len(seen_md5)}")

# Track URL index - skip URLs we already processed
url_idx = 0
# Skip past the first ~90 URLs that were already used
# (they'll fail MD5 check anyway, so we just start from 0 and let dedup handle it)

SKU_COUNTER = 1000 + len(existing)

def download_image(url):
    global url_idx
    try:
        m = re.search(r'/images/I/([A-Za-z0-9._-]+)', url)
        if not m:
            return None
        img_id = re.sub(r'\._AC.*$', '', m.group(1))
        img_id = re.sub(r'\._UL.*$', '', img_id)
        clean_url = f"https://m.media-amazon.com/images/I/{img_id}._AC_SL800_.jpg"

        resp = session.get(clean_url, timeout=15, stream=True)
        if resp.status_code != 200:
            return None
        data = resp.content
        if len(data) < 5000:
            return None
        md5 = hashlib.md5(data).hexdigest()
        if md5 in seen_md5:
            return None
        seen_md5.add(md5)
        return data
    except:
        return None

def make_slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')[:50]

# New product definitions for deficit categories
NEW_PRODUCTS = [
    # Starter Kits (need 8 more)
    ("Leather Pet Collar Kit", "Starter Kits", "Beginner Kits", 34.99, "Complete kit to make a custom leather pet collar with hardware and instructions."),
    ("Leather Key Fob Kit 3-Pack", "Starter Kits", "Beginner Kits", 19.99, "Make 3 leather key fobs with this beginner-friendly kit including pre-cut leather and hardware."),
    ("Leather Sunglasses Case Kit", "Starter Kits", "Beginner Kits", 29.99, "DIY kit to craft a protective leather case for your sunglasses."),
    ("Leather Flask Cover Kit", "Starter Kits", "Beginner Kits", 27.99, "Create a leather flask cover with this complete kit including leather, thread, and flask."),
    ("Leather Bookmark Kit 10-Pack", "Starter Kits", "Beginner Kits", 22.99, "Make 10 leather bookmarks with stamps and decoration options."),
    ("Leather Zipper Pouch Kit", "Starter Kits", "Beginner Kits", 39.99, "Sew a leather zipper pouch with pre-cut pieces, zipper, and instructions."),
    ("Leather Bifold Wallet Kit Pro", "Starter Kits", "Beginner Kits", 54.99, "Advanced bifold wallet kit with premium veg-tan leather and professional tools."),
    ("Leather Bracelet Kit 5-Pack", "Starter Kits", "Beginner Kits", 17.99, "Create 5 leather bracelets with snaps and decorative stamps."),

    # Storage (need 8 more)
    ("Leather Pencil Case Roll", "Storage", "Tool Rolls", 34.99, "Full-grain leather roll case for pencils, awls, and slim tools."),
    ("Wall-Mounted Tool Board", "Storage", "Organizers", 69.99, "Pegboard-style wall organizer with leather accents for leather craft tools."),
    ("Stackable Tool Box System", "Storage", "Organizers", 99.99, "Modular stackable storage boxes for organizing leather craft supplies."),
    ("Thread Spool Holder Stand", "Storage", "Organizers", 27.99, "Desktop stand holding up to 16 thread spools for easy access."),
    ("Leather Edge Tool Stand", "Storage", "Organizers", 22.99, "Hardwood stand specifically designed for edge bevelers and slickers."),
    ("Portable Tool Case Hard", "Storage", "Tool Rolls", 89.99, "Hard-shell portable case with custom foam inserts for leather tools."),
    ("Canvas Tool Bag Pro", "Storage", "Tool Rolls", 54.99, "Heavy-duty canvas tool bag with 20 pockets and leather reinforced base."),
    ("Leather Stamp Storage Tray", "Storage", "Organizers", 19.99, "Wooden tray with fitted slots for leather stamping tools."),

    # Workspace (need 10 more)
    ("Anti-Fatigue Floor Mat", "Workspace", "Protection", 59.99, "Comfort floor mat for standing work at your leather crafting bench."),
    ("Drafting Stool Adjustable", "Workspace", "Workbench", 79.99, "Adjustable height drafting stool for workshop comfort."),
    ("Tool Rest Strip Magnetic", "Workspace", "Workbench", 24.99, "Magnetic tool rest strip that attaches to any workbench edge."),
    ("LED Desk Lamp Dimmable", "Workspace", "Lighting", 39.99, "Dimmable LED desk lamp with color temperature control for detail work."),
    ("Leather Work Apron Pro", "Workspace", "Protection", 59.99, "Professional leather work apron with reinforced pockets and adjustable straps."),
    ("Bench Vise Leather Jaws", "Workspace", "Workbench", 34.99, "Leather jaw covers for bench vise to protect leather goods during work."),
    ("Craft Table Folding", "Workspace", "Workbench", 129.99, "Folding craft table with built-in tool slots and cutting mat surface."),
    ("USB Microscope Digital", "Workspace", "Lighting", 89.99, "Digital USB microscope for inspecting stitch quality and edge finish."),
    ("Heat Gun Variable Temp", "Workspace", "Workbench", 44.99, "Variable temperature heat gun for edge finishing and embossing work."),
    ("Dust Collection Brush Set", "Workspace", "Protection", 14.99, "Anti-static brush set for keeping your workspace clean while crafting."),

    # Accessories (need 12 more)
    ("Leather Dye Set 8 Colors", "Accessories", "Finishing", 44.99, "Professional leather dye set with 8 colors and application sponge."),
    ("Edge Paint Black 50ml", "Accessories", "Finishing", 12.99, "Professional black edge paint for smooth leather edges."),
    ("Edge Paint Brown 50ml", "Accessories", "Finishing", 12.99, "Professional brown edge paint for smooth leather edges."),
    ("Wax Thread Black 100m", "Accessories", "Stitching Supplies", 7.99, "0.45mm waxed polyester thread, black, 100 meter spool."),
    ("Wax Thread Tan 100m", "Accessories", "Stitching Supplies", 7.99, "0.45mm waxed polyester thread, tan, 100 meter spool."),
    ("Wax Thread Brown 100m", "Accessories", "Stitching Supplies", 7.99, "0.45mm waxed polyester thread, brown, 100 meter spool."),
    ("Leather Stamping Set 20pc", "Accessories", "Marking Tools", 49.99, "20-piece alphabet and number stamping set for leather decoration."),
    ("Leather Hole Plug Assortment", "Accessories", "Measuring", 9.99, "Assorted leather hole plugs for repairs and adjustments."),
    ("Contact Cement Pro 4oz", "Accessories", "Finishing", 11.99, "Professional leather contact cement for bonding leather pieces."),
    ("Leather Conditioner 8oz", "Accessories", "Finishing", 16.99, "Natural leather conditioner and sealer for finished projects."),
    ("Rivet Setter Kit", "Accessories", "Stitching Supplies", 19.99, "Rivets and setter tool kit for leather hardware installation."),
    ("Leather Tape Double-Sided", "Accessories", "Marking Tools", 8.99, "Double-sided leather tape for temporary positioning before stitching."),
]

print(f"\nNew products to add: {len(NEW_PRODUCTS)}")

# Download images and create products
new_products = []
for name, cat, sub, price, desc in NEW_PRODUCTS:
    image_path = None
    slug = make_slug(name)

    while url_idx < len(all_urls) and not image_path:
        url = all_urls[url_idx]
        url_idx += 1
        data = download_image(url)
        if data:
            filename = f"{slug[:30]}-0.jpg"
            filepath = OUTPUT_DIR / filename
            filepath.write_bytes(data)
            image_path = f"/images/products/{filename}"

    if not image_path:
        print(f"  SKIP (no image): {name}")
        continue

    SKU_COUNTER += 1
    product = {
        "id": str(len(existing) + len(new_products) + 1),
        "slug": slug,
        "name": name,
        "category": cat,
        "subcategory": sub,
        "price": price,
        "sku": f"LF-{SKU_COUNTER}",
        "images": [image_path],
        "description": name,
        "features": [],
        "specs": [],
        "variants": [],
        "inStock": True,
    }
    new_products.append(product)
    print(f"  ADD: {name} ${price} -> {image_path}")

# Merge
all_products = existing + new_products
print(f"\nTotal products: {len(all_products)}")

# === TASK 3: Enhance ALL products with proper features, specs, variants ===
print("\n=== TASK 3: Enhancing product data ===")

# Feature templates by subcategory
FEATURE_TEMPLATES = {
    "Cutting": [
        ["Sharp Japanese steel blade", "Ergonomic handle design", "Replaceable blade system", "Includes protective sheath"],
        ["Precision-ground cutting edge", "Hardwood handle", "Rust-resistant finish", "Professional grade steel"],
        ["Self-healing surface", "Double-sided grid markings", "Non-slip base", "A3/A2 standard size"],
    ],
    "Punching": [
        ["Hardened stainless steel tips", "Diamond shape for clean holes", "Anti-slip ergonomic grip", "Includes storage case"],
        ["Precision-machined teeth", "Consistent spacing", "Hardened tool steel", "Professional grade"],
        ["Interchangeable tip system", "6 size options", "Chrome-vanadium steel", "Spring-loaded mechanism"],
    ],
    "Stitching": [
        ["Pre-waxed polyester thread", "Blunt tip for leather", "Rust-resistant finish", "Professional harness grade"],
        ["Adjustable jaw width", "Hardwood construction", "Bench-mountable", "Padded leather jaws"],
        ["Diamond-shaped blade", "Adjustable depth", "Ergonomic grip", "Includes spare blades"],
    ],
    "Edge Tools": [
        ["Adjustable blade width", "Hardwood handle", "Professional finish quality", "Replaceable blades"],
        ["Hardwood construction", "Double-sided design", "Ergonomic grip", "Smooth burnishing action"],
        ["Professional grade formula", "Quick-drying", "Water-resistant", "Built-in applicator"],
    ],
    "Beginner Kits": [
        ["Complete kit with all tools", "Pre-cut leather pieces included", "Step-by-step instructions", "Beginner-friendly"],
        ["Premium veg-tan leather", "All hardware included", "Online video tutorial access", "Gift-ready packaging"],
        ["Safe for all ages", "No sharp tools required", "Multiple project options", "Educational and fun"],
    ],
    "Tool Rolls": [
        ["Full-grain leather", "Multiple tool pockets", "Roll-up design", "Ages beautifully with use"],
        ["Heavy-duty canvas", "Reinforced stitching", "14+ tool slots", "Water-resistant"],
    ],
    "Organizers": [
        ["Hardwood construction", "Wall-mountable", "Customizable slots", "Professional workshop grade"],
        ["Stackable design", "Clear drawer fronts", "Modular system", "Dust-proof seals"],
    ],
    "Workbench": [
        ["Non-slip surface", "Heat-resistant", "Easy clean", "Multiple size options"],
        ["Quick-release mechanism", "Padded jaws", "Bench-mountable", "Heavy-duty steel"],
    ],
    "Lighting": [
        ["LED technology", "Adjustable color temperature", "Flexible arm", "Energy efficient"],
        ["5x magnification", "Ring light design", "Desk clamp mount", "Flicker-free"],
    ],
    "Protection": [
        ["Full coverage design", "Adjustable straps", "Breathable material", "Machine washable"],
        ["Anti-fatigue foam", "Non-slip bottom", "Water-resistant surface", "Beveled edges"],
    ],
    "Stitching Supplies": [
        ["Pre-waxed", "High tensile strength", "UV resistant", "Multiple colors available"],
        ["Natural beeswax", "Conditions leather", "Easy to apply", "Long-lasting"],
    ],
    "Marking Tools": [
        ["Fine-point precision", "Stainless steel", "Ergonomic grip", "Visible marks"],
        ["Adjustable width", "Hardened steel", "Brass construction", "Professional grade"],
    ],
    "Measuring": [
        ["Stainless steel", "Non-slip backing", "Engraved markings", "Professional accuracy"],
        ["Clear acrylic", "Multiple shapes", "Precision cut", "Reusable"],
    ],
    "Finishing": [
        ["Professional grade", "Even application", "Quick-drying", "Long-lasting finish"],
        ["Microfiber material", "Lint-free", "Reusable", "Machine washable"],
    ],
}

# Spec templates by subcategory
SPEC_TEMPLATES = {
    "Cutting": [
        {"label": "Material", "value": "Japanese High-Carbon Steel"},
        {"label": "Handle", "value": "Hardwood"},
        {"label": "Blade Type", "value": "Replaceable"},
        {"label": "Weight", "value": "120g"},
    ],
    "Punching": [
        {"label": "Material", "value": "Hardened Stainless Steel"},
        {"label": "Tip Shape", "value": "Diamond"},
        {"label": "Spacing", "value": "3mm / 5mm / 7mm"},
        {"label": "Teeth", "value": "1-10 prong"},
    ],
    "Stitching": [
        {"label": "Material", "value": "Pre-waxed Polyester"},
        {"label": "Thread Size", "value": "0.45mm / 0.55mm"},
        {"label": "Needle Type", "value": "Blunt Tip Harness"},
        {"label": "Length", "value": "50m per spool"},
    ],
    "Edge Tools": [
        {"label": "Material", "value": "Hardwood + Steel"},
        {"label": "Sizes", "value": "#1 / #2 / #3 / #4"},
        {"label": "Finish", "value": "Burnished"},
        {"label": "Type", "value": "Beveler / Slicker"},
    ],
    "Beginner Kits": [
        {"label": "Includes", "value": "Leather, Thread, Needles, Tools, Instructions"},
        {"label": "Skill Level", "value": "Beginner"},
        {"label": "Project Time", "value": "2-4 hours"},
        {"label": "Packaging", "value": "Gift Box"},
    ],
    "Tool Rolls": [
        {"label": "Material", "value": "Full-Grain Leather / Canvas"},
        {"label": "Pockets", "value": "10-20 slots"},
        {"label": "Dimensions", "value": "30cm x 40cm rolled"},
        {"label": "Closure", "value": "Leather strap"},
    ],
    "Organizers": [
        {"label": "Material", "value": "Hardwood / Steel"},
        {"label": "Mounting", "value": "Wall / Desktop"},
        {"label": "Capacity", "value": "15-25 tools"},
        {"label": "Dimensions", "value": "40cm x 30cm"},
    ],
    "Workbench": [
        {"label": "Material", "value": "Steel / Wood / Leather"},
        {"label": "Dimensions", "value": "Varies by model"},
        {"label": "Mounting", "value": "Bench-mounted"},
        {"label": "Weight Capacity", "value": "50kg"},
    ],
    "Lighting": [
        {"label": "Type", "value": "LED"},
        {"label": "Color Temp", "value": "3000K-6000K adjustable"},
        {"label": "Power", "value": "10W / USB powered"},
        {"label": "Lifespan", "value": "50,000 hours"},
    ],
    "Protection": [
        {"label": "Material", "value": "Leather / Canvas / Foam"},
        {"label": "Size", "value": "Adjustable"},
        {"label": "Care", "value": "Wipe clean / Machine washable"},
        {"label": "Coverage", "value": "Full body"},
    ],
    "Stitching Supplies": [
        {"label": "Material", "value": "Polyester / Beeswax"},
        {"label": "Size", "value": "0.45mm-0.8mm"},
        {"label": "Length", "value": "50m-100m"},
        {"label": "Colors", "value": "Black, Brown, Tan, Natural"},
    ],
    "Marking Tools": [
        {"label": "Material", "value": "Stainless Steel / Brass"},
        {"label": "Tip", "value": "Fine point"},
        {"label": "Adjustable", "value": "Yes"},
        {"label": "Type", "value": "Awl / Creaser / Stamp"},
    ],
    "Measuring": [
        {"label": "Material", "value": "Stainless Steel / Acrylic"},
        {"label": "Accuracy", "value": "±0.5mm"},
        {"label": "Length", "value": "30cm / 60cm"},
        {"label": "Markings", "value": "Engraved"},
    ],
    "Finishing": [
        {"label": "Type", "value": "Paint / Conditioner / Cement"},
        {"label": "Volume", "value": "50ml-250ml"},
        {"label": "Drying Time", "value": "2-4 hours"},
        {"label": "Coverage", "value": "Up to 5m of edge"},
    ],
}

# Variant templates by subcategory
VARIANT_TEMPLATES = {
    "Punching": [{"name": "Spacing", "options": [{"label": "2mm"}, {"label": "3mm"}, {"label": "5mm"}, {"label": "7mm"}, {"label": "9mm"}]}],
    "Edge Tools": [{"name": "Size", "options": [{"label": "#1"}, {"label": "#2"}, {"label": "#3"}, {"label": "#4"}]}],
    "Stitching Supplies": [{"name": "Color", "options": [{"label": "Black"}, {"label": "Brown"}, {"label": "Tan"}, {"label": "Natural"}]}],
    "Stitching": [{"name": "Size", "options": [{"label": "0.45mm"}, {"label": "0.55mm"}, {"label": "0.8mm"}]}],
    "Cutting": [{"name": "Size", "options": [{"label": "A3"}, {"label": "A2"}, {"label": "A1"}]}],
    "Tool Rolls": [{"name": "Material", "options": [{"label": "Canvas"}, {"label": "Leather"}]}],
    "Lighting": [{"name": "Mount", "options": [{"label": "Desk Clamp"}, {"label": "Floor Stand"}]}],
    "Beginner Kits": [{"name": "Difficulty", "options": [{"label": "Easy"}, {"label": "Intermediate"}]}],
    "Protection": [{"name": "Size", "options": [{"label": "S/M"}, {"label": "L/XL"}]}],
}

enhanced_count = 0
for p in all_products:
    p["description"] = p["name"]
    p["features"] = []
    p["specs"] = []
    p["variants"] = []
    for field in ("compareAtPrice", "rating", "reviewCount", "badge"):
        p.pop(field, None)

print("Removed unverified discounts, reviews, badges, features, specs, and variants")

# Save
output_file = DATA_DIR / "products.json"
output_file.write_text(json.dumps(all_products, indent=2, ensure_ascii=False))
print(f"\nSaved {len(all_products)} products to {output_file}")

# Category breakdown
from collections import Counter
cats = Counter(p["category"] for p in all_products)
print("\nCategory breakdown:")
for cat, count in cats.most_common():
    status = "OK" if count >= 20 else "LOW"
    print(f"  {cat}: {count} [{status}]")
