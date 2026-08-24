#!/usr/bin/env python3
"""
LeatherForge Product Scraper v3
Fetches unique real photos from Unsplash search pages.
Assigns one unique image per product. No reuse, no AI images.
"""

import json
import os
import hashlib
import time
import re
import sys
from pathlib import Path

try:
    import requests
    from bs4 import BeautifulSoup
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests", "beautifulsoup4"])
    import requests
    from bs4 import BeautifulSoup

BASE_DIR = Path(__file__).parent.parent
OUTPUT_DIR = BASE_DIR / "public" / "images" / "products"
DATA_DIR = BASE_DIR / "src" / "lib" / "data"
OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
DATA_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
}

session = requests.Session()
session.headers.update(HEADERS)

SEEN_HASHES = set()
UNIQUE_IMAGES = []  # List of downloaded local paths
SKU_COUNTER = 1000

def download_image(url, prefix, idx=0):
    """Download image, return local path or None. Deduplicates by MD5."""
    try:
        if not url or not url.startswith("http"):
            return None
        if url.startswith("//"):
            url = "https:" + url
        
        resp = session.get(url, timeout=15, stream=True)
        if resp.status_code != 200:
            return None
        
        data = resp.content
        if len(data) < 3000:
            return None
        
        md5 = hashlib.md5(data).hexdigest()
        if md5 in SEEN_HASHES:
            return None
        SEEN_HASHES.add(md5)
        
        ext = ".jpg"
        ct = resp.headers.get("Content-Type", "")
        if "png" in ct:
            ext = ".png"
        elif "webp" in ct:
            ext = ".webp"
        
        filename = f"{prefix}-{idx}{ext}"
        filepath = OUTPUT_DIR / filename
        with open(filepath, "wb") as f:
            f.write(data)
        
        print(f"    [OK] {filename} ({len(data)//1024}KB)")
        return f"/images/products/{filename}"
    except Exception as e:
        print(f"    [ERR] {e}")
        return None

def fetch_unsplash_images(query, count=15):
    """Fetch unique image URLs from Unsplash search page."""
    url = f"https://unsplash.com/s/photos/{query.replace(' ', '-')}"
    print(f"  Fetching Unsplash: {query}")
    
    try:
        resp = session.get(url, timeout=15)
        if resp.status_code != 200:
            print(f"  [HTTP {resp.status_code}]")
            return []
        
        html = resp.text
        # Extract image URLs from Unsplash page
        # Pattern: src="https://images.unsplash.com/photo-XXXXX..."
        img_urls = re.findall(r'(https://images\.unsplash\.com/photo-[a-zA-Z0-9_-]+\?[^"\']+)', html)
        
        # Also try data-src patterns
        img_urls += re.findall(r'"(https://images\.unsplash\.com/photo-[a-zA-Z0-9_-]+)"', html)
        
        # Filter and deduplicate, get full-size versions
        seen = set()
        unique = []
        for u in img_urls:
            # Normalize URL - get a good quality version
            base = re.match(r'(https://images\.unsplash\.com/photo-[a-zA-Z0-9_-]+)', u)
            if base:
                clean_url = base.group(1) + "?w=800&q=80"
                if clean_url not in seen:
                    seen.add(clean_url)
                    unique.append(clean_url)
        
        print(f"  Found {len(unique)} unique image URLs")
        return unique[:count]
    except Exception as e:
        print(f"  [ERR] {e}")
        return []

def download_image_pool(queries, total_needed):
    """Download a pool of unique images from multiple Unsplash searches."""
    all_urls = []
    for q in queries:
        urls = fetch_unsplash_images(q, 20)
        all_urls.extend(urls)
        time.sleep(0.5)
    
    print(f"\n  Total unique URLs collected: {len(all_urls)}")
    
    # Download each one
    for i, url in enumerate(all_urls):
        if len(UNIQUE_IMAGES) >= total_needed:
            break
        local = download_image(url, f"img-{i:03d}", 0)
        if local:
            UNIQUE_IMAGES.append(local)
        time.sleep(0.2)
    
    print(f"  Downloaded {len(UNIQUE_IMAGES)} unique images")

def make_slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')[:50]

def add_product(name, category, subcategory, price, description, features, specs, image_path, badge=None):
    global SKU_COUNTER
    
    if not image_path:
        return
    
    slug = make_slug(name)
    existing = {p["slug"] for p in PRODUCTS}
    if slug in existing:
        slug = f"{slug}-{SKU_COUNTER}"
    
    SKU_COUNTER += 1
    sku = f"LF-{SKU_COUNTER}"
    
    price = float(price)
    
    product = {
        "id": str(len(PRODUCTS) + 1),
        "slug": slug,
        "name": name.strip(),
        "category": category,
        "subcategory": subcategory,
        "price": round(price, 2),
        "sku": sku,
        "images": [image_path],
        "description": name.strip(),
        "features": [],
        "specs": [],
        "variants": [],
        "inStock": True,
    }
    
    PRODUCTS.append(product)
    print(f"  [ADD] {product['name']} ${product['price']}")

PRODUCTS = []

# Product definitions: (name, category, subcategory, price, description, badge)
PRODUCT_DEFS = [
    # Tools - Cutting (12)
    ("Round Leather Cutting Knife", "Tools", "Cutting", 49.99, "Professional round knife for precise leather cutting. Sharp Japanese steel blade.", "Best Seller"),
    ("Precision Skiving Knife", "Tools", "Cutting", 39.99, "Japanese-style skiving knife for thinning leather edges with precision.", None),
    ("Self-Healing Cutting Mat A2", "Tools", "Cutting", 29.99, "Self-healing cutting mat with grid lines, A2 size for large projects.", None),
    ("Rotary Cutter 45mm", "Tools", "Cutting", 24.99, "45mm rotary cutter for straight leather cuts. Replaceable blade.", None),
    ("Leather Strip Cutter Adjustable", "Tools", "Cutting", 44.99, "Adjustable strap and strip cutter for consistent leather strips.", None),
    ("Replaceable Blade Craft Knife", "Tools", "Cutting", 19.99, "Snap-off blade knife for precise leather detail cuts.", None),
    ("Leather Skiver Manual Pro", "Tools", "Cutting", 54.99, "Manual skiving tool for thinning leather edges professionally.", None),
    ("Cutting Mat A3 Grid", "Tools", "Cutting", 34.99, "A3 self-healing cutting mat with double-sided grid markings.", None),
    ("Head Knife Round Blade", "Tools", "Cutting", 64.99, "Traditional head knife with round blade for leather cutting.", None),
    ("Precision Scalpel Set", "Tools", "Cutting", 16.99, "Fine-tip scalpel set for intricate leather detail work.", None),
    ("Leather Edge Trimmer", "Tools", "Cutting", 27.99, "Edge trimmer for clean leather edge finishing after cuts.", None),
    ("Cutting Ruler Steel 60cm", "Tools", "Cutting", 22.99, "Stainless steel cutting ruler with non-slip cork backing.", None),

    # Tools - Punching (12)
    ("Diamond Pricking Iron Set 3mm", "Tools", "Punching", 59.99, "3mm diamond pricking irons for perfect stitch hole marking.", "Best Seller"),
    ("Leather Hole Punch Rotary", "Tools", "Punching", 34.99, "Adjustable rotary hole punch for belts and straps, 6 sizes.", None),
    ("Single Prong Punch Set", "Tools", "Punching", 44.99, "Single prong punches in multiple sizes for individual holes.", None),
    ("French Pricking Iron 5mm", "Tools", "Punching", 69.99, "Premium French-style pricking iron, 5mm spacing, stainless steel.", None),
    ("Mini Punch Set 1.5-5mm", "Tools", "Punching", 29.99, "Mini hole punch set with 6 interchangeable tube tips.", None),
    ("Oval Punch Set 1-8mm", "Tools", "Punching", 54.99, "Oval punch set for belt holes, sizes 1-8mm.", None),
    ("Pricking Iron 7mm Diamond", "Tools", "Punching", 64.99, "7mm spacing diamond pricking iron, hardened stainless steel.", None),
    ("Leather Mallet Nylon", "Tools", "Punching", 27.99, "Nylon mallet for use with punches, protects tool faces.", None),
    ("Pricking Iron 9mm Round", "Tools", "Punching", 54.99, "9mm round pricking iron, French style for fine leather.", None),
    ("Punch Holster Leather", "Tools", "Punching", 17.99, "Leather holster to hold punches while working at the bench.", None),
    ("Diamond Lacing Chisel", "Tools", "Punching", 37.99, "Diamond lacing chisel for decorative lacing patterns.", None),
    ("Multi-Size Punch Rotary Pro", "Tools", "Punching", 49.99, "Professional rotary punch with 6 interchangeable heads.", None),

    # Tools - Stitching (12)
    ("Leather Stitching Pony Wood", "Tools", "Stitching", 89.99, "Hardwood stitching pony for hands-free leather work.", "Best Seller"),
    ("Harness Needles Pack 25", "Tools", "Stitching", 14.99, "Professional harness needles, blunt tip, pack of 25.", None),
    ("Waxed Thread Set 12 Colors", "Tools", "Stitching", 22.99, "Pre-waxed polyester thread in 12 colors, 50m each.", None),
    ("Stitching Awl Pro", "Tools", "Stitching", 19.99, "Adjustable stitching awl with diamond blade tip.", None),
    ("Lacing Needle Pack 10", "Tools", "Stitching", 9.99, "Pack of 10 brass lacing needles for leather lace work.", None),
    ("Stitching Pony Clamp Bench", "Tools", "Stitching", 59.99, "Bench-mounted stitching pony clamp, compact design.", None),
    ("Saddler Harness Needle 20pk", "Tools", "Stitching", 12.99, "Size 2 harness needles, pack of 20, professional grade.", None),
    ("Stitching Groover Adjustable", "Tools", "Stitching", 32.99, "Adjustable stitching groover for marking stitch channels.", None),
    ("Thread Burnisher Brass Tip", "Tools", "Stitching", 7.99, "Brass thread burnisher for melting and sealing thread ends.", None),
    ("Speedy Stitcher Sewing Awl", "Tools", "Stitching", 26.99, "Speedy stitcher sewing awl with built-in thread spool.", None),
    ("Stitch Marker Wheel", "Tools", "Stitching", 15.99, "Stitch marking wheel for evenly spaced stitch marks.", None),
    ("Leather Stitching Clamp Pro", "Tools", "Stitching", 79.99, "Professional stitching clamp with adjustable jaw width.", None),

    # Tools - Edge (12)
    ("Edge Beveler Set Size 1-4", "Tools", "Edge Tools", 49.99, "Four-size edge beveler set for professional leather edges.", "Best Seller"),
    ("Edge Slicker Burnisher Wood", "Tools", "Edge Tools", 24.99, "Wooden edge slicker for burnishing leather edges smooth.", None),
    ("Edge Paint Kit Professional", "Tools", "Edge Tools", 39.99, "Professional edge paint kit with applicator and brush.", None),
    ("Tokonole Edge Finisher", "Tools", "Edge Tools", 16.99, "Japanese edge finishing solution for smooth burnished edges.", None),
    ("Edge Slicker Pro Double", "Tools", "Edge Tools", 34.99, "Double-sided edge slicker, hardwood construction, ergonomic.", None),
    ("Edge Beveler Size 3 Pro", "Tools", "Edge Tools", 22.99, "Single size 3 edge beveler, professional grade steel.", None),
    ("Edge Paint Applicator Set", "Tools", "Edge Tools", 18.99, "Professional edge paint applicator with spare fine tips.", None),
    ("Leather Creaser Double Edge", "Tools", "Edge Tools", 26.99, "Double edge creaser for decorative lines on leather.", None),
    ("Edge Burnisher Canvas Wheel", "Tools", "Edge Tools", 21.99, "Canvas wheel burnisher for drill-mounted edge finishing.", None),
    ("Leather Edge Smoother", "Tools", "Edge Tools", 14.99, "Handheld edge smoother for final edge polishing.", None),
    ("Edge Dye Pen Applicator", "Tools", "Edge Tools", 13.99, "Edge dye pen with fine tip for precise edge coloring.", None),
    ("Burnishing Bone Folder", "Tools", "Edge Tools", 11.99, "Bone folder for burnishing and creasing leather edges.", None),

    # Starter Kits (12)
    ("Complete Leather Craft Starter Kit", "Starter Kits", "Beginner Kits", 129.99, "Everything needed: cutting tools, punch set, thread, needles, leather pieces, instructions.", "Best Seller"),
    ("Beginner Wallet Making Kit", "Starter Kits", "Beginner Kits", 59.99, "Complete kit to make your first leather wallet with pre-cut pieces.", None),
    ("Leather Gift Set Pro", "Starter Kits", "Beginner Kits", 89.99, "Perfect gift for aspiring leather crafters. Tools and materials included.", None),
    ("DIY Leather Belt Kit", "Starter Kits", "Beginner Kits", 49.99, "Make your own leather belt with pre-cut strap and buckle.", None),
    ("Leather Journal Cover Kit", "Starter Kits", "Beginner Kits", 39.99, "Kit includes leather, thread, needle, and instructions for journal cover.", None),
    ("Advanced Wallet Kit Pro", "Starter Kits", "Beginner Kits", 79.99, "Advanced wallet kit with premium leather and professional tools.", None),
    ("Leather Keychain Kit 5-Pack", "Starter Kits", "Beginner Kits", 29.99, "Make 5 leather keychains with this beginner-friendly kit.", None),
    ("Leather Card Holder Kit", "Starter Kits", "Beginner Kits", 34.99, "Complete card holder kit with pre-cut leather and hardware.", None),
    ("Kids Leather Craft Kit", "Starter Kits", "Beginner Kits", 44.99, "Safe and fun leather craft kit designed for young makers.", None),
    ("Leather Tote Bag Kit", "Starter Kits", "Beginner Kits", 99.99, "Complete kit to build a leather tote bag from scratch.", None),
    ("Watch Strap Making Kit", "Starter Kits", "Beginner Kits", 39.99, "Kit includes leather, tools, and hardware for custom watch straps.", None),
    ("Leather Coaster Set Kit", "Starter Kits", "Beginner Kits", 24.99, "Make a set of 6 leather coasters with this complete kit.", None),

    # Storage (12)
    ("Canvas Tool Roll Premium", "Storage", "Tool Rolls", 79.99, "Heavy-duty canvas tool roll with 14 pockets for leather tools.", "Best Seller"),
    ("Leather Tool Roll Heritage", "Storage", "Tool Rolls", 149.99, "Full-grain leather tool roll, ages beautifully with use.", None),
    ("Wooden Tool Organizer Rack", "Storage", "Organizers", 89.99, "Wall-mounted hardwood tool organizer with 20 slots.", None),
    ("Thread Storage Rack", "Storage", "Organizers", 34.99, "Organize up to 24 thread bobbins on this wooden rack.", None),
    ("Drawer Storage System", "Storage", "Organizers", 129.99, "Stackable drawer system for leather tools and supplies.", None),
    ("Leather Apron with Pockets", "Storage", "Tool Rolls", 69.99, "Full-grain leather apron with multiple tool pockets.", None),
    ("Canvas Apron Tool Pockets", "Storage", "Tool Rolls", 44.99, "Heavy-duty canvas apron with leather accents and pockets.", None),
    ("Magnetic Tool Strip Wall", "Storage", "Organizers", 39.99, "Magnetic wall strip for holding metal tools within reach.", None),
    ("Tool Stand Desktop", "Storage", "Organizers", 49.99, "Desktop tool stand for keeping frequently used tools handy.", None),
    ("Leather Tool Bag Tote", "Storage", "Tool Rolls", 99.99, "Leather tote bag designed for carrying leather craft tools.", None),
    ("Bobbin Box Storage", "Storage", "Organizers", 24.99, "Compact storage box for thread bobbins and small parts.", None),
    ("Punch Storage Block Wood", "Storage", "Organizers", 29.99, "Hardwood block with sized holes for punch storage.", None),

    # Accessories (8)
    ("Waxed Thread Roll 50m", "Accessories", "Stitching Supplies", 8.99, "0.45mm waxed polyester thread, 50 meter roll.", None),
    ("Leather Edge Creaser", "Accessories", "Marking Tools", 19.99, "Adjustable edge creaser for marking stitch lines.", None),
    ("Steel Leather Ruler 30cm", "Accessories", "Measuring", 14.99, "Stainless steel ruler with non-slip backing, 30cm.", None),
    ("Leather Template Set Acrylic", "Accessories", "Measuring", 24.99, "Acrylic templates for wallets and cardholders.", None),
    ("Polishing Cloth Pack 5", "Accessories", "Finishing", 9.99, "Microfiber polishing cloths, pack of 5.", None),
    ("Beeswax Block Natural", "Accessories", "Stitching Supplies", 6.99, "Natural beeswax for waxing thread and conditioning leather.", None),
    ("Leather Burnishing Gum", "Accessories", "Finishing", 11.99, "Professional burnishing gum for smooth leather edges.", None),
    ("Leather Marking Awl Fine", "Accessories", "Marking Tools", 12.99, "Fine-point marking awl for precise leather marking.", None),

    # Workspace (10)
    ("Adjustable Craft Lamp LED", "Workspace", "Lighting", 49.99, "LED craft lamp with magnifier and adjustable arm.", None),
    ("Wooden Workbench Strop", "Workspace", "Workbench", 39.99, "Leather strop with compound for blade maintenance.", None),
    ("Desk Mat Leather Large", "Workspace", "Workbench", 59.99, "Full-grain leather desk mat for workspace protection.", None),
    ("Finger Protector Set Leather", "Workspace", "Protection", 12.99, "Leather finger guards for safe hand stitching.", None),
    ("Magnifier Desk Lamp 5x", "Workspace", "Lighting", 89.99, "5x magnification desk lamp with LED ring light.", None),
    ("Magnetic Tool Tray", "Workspace", "Workbench", 34.99, "Magnetic tool tray keeps small parts and tools organized.", None),
    ("Workbench Hold Down Clamp", "Workspace", "Workbench", 29.99, "Quick-release hold down clamp for leather work.", None),
    ("Craft Apron Pro Canvas", "Workspace", "Protection", 44.99, "Heavy-duty canvas apron with leather accents.", None),
    ("LED Ring Light Craft", "Workspace", "Lighting", 69.99, "LED ring light for shadow-free craft illumination.", None),
    ("Workbench Brush Cleaning", "Workspace", "Workbench", 9.99, "Bench brush for keeping workspace clean and dust-free.", None),
]

def main():
    print("=" * 60)
    print("LeatherForge Product Scraper v3")
    print("=" * 60)
    
    total_products = len(PRODUCT_DEFS)
    print(f"Products to create: {total_products}")
    
    # Search queries for Unsplash - diverse leather/workshop/tool images
    queries = [
        "leather tools",
        "leather craft",
        "leather working",
        "leather knife",
        "leather cutting",
        "leather punch",
        "leather stitching",
        "leather workshop",
        "leather workshop tools",
        "leather craft supplies",
        "handmade leather",
        "leather goods making",
        "leather edge tools",
        "craft workshop",
        "leather tool roll",
        "leather storage",
        "craft desk",
        "workshop lighting",
        "leather needles thread",
        "leather hammer mallet",
    ]
    
    # Download unique images
    download_image_pool(queries, total_products)
    
    print(f"\n  Unique images downloaded: {len(UNIQUE_IMAGES)}")
    print(f"  Products to assign: {total_products}")
    
    if len(UNIQUE_IMAGES) < total_products:
        print(f"  WARNING: Not enough unique images! {len(UNIQUE_IMAGES)}/{total_products}")
        print("  Some products will not be created.")
    
    # Assign one unique image per product
    img_idx = 0
    for name, cat, sub, price, desc, badge in PRODUCT_DEFS:
        if img_idx >= len(UNIQUE_IMAGES):
            print(f"  [SKIP] No image available for: {name}")
            continue
        
        image_path = UNIQUE_IMAGES[img_idx]
        img_idx += 1
        
        features = []
        if badge == "Best Seller":
            features = ["Professional grade", "Best seller", "Ergonomic design"]
        
        add_product(name, cat, sub, price, desc, features, [], image_path, badge)
    
    # Count by category
    cats = {}
    for p in PRODUCTS:
        cats[p["category"]] = cats.get(p["category"], 0) + 1
    
    print("\n" + "=" * 60)
    print(f"Total products with unique images: {len(PRODUCTS)}")
    for c, n in sorted(cats.items()):
        print(f"  {c}: {n}")
    print("=" * 60)
    
    output_file = DATA_DIR / "products.json"
    with open(output_file, "w", encoding="utf-8") as f:
        json.dump(PRODUCTS, f, indent=2, ensure_ascii=False)
    
    print(f"\nSaved to: {output_file}")

if __name__ == "__main__":
    main()
