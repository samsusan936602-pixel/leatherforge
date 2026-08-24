#!/usr/bin/env python3
"""
Extract product listings (name + image + price + ASIN together) from saved Amazon HTML.
Uses BeautifulSoup for reliable parsing. Outputs product_listings.json.
"""
import json, re, sys
from pathlib import Path
from collections import Counter

try:
    from bs4 import BeautifulSoup
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "beautifulsoup4"])
    from bs4 import BeautifulSoup

TOOL_DIR = Path(r"C:\Users\app\.local\share\opencode\tool-output")
BASE = Path(__file__).parent.parent

def detect_category(title_text):
    t = title_text.lower()
    if "punch" in t: return "Tools", "Punching"
    if "stitch" in t: return "Tools", "Stitching"
    if "edge" in t: return "Tools", "Edge Tools"
    if "kit" in t or "starter" in t: return "Starter Kits", "Beginner Kits"
    if "roll" in t or "storage" in t: return "Storage", "Tool Rolls"
    if "organizer" in t: return "Storage", "Organizers"
    if "workbench" in t: return "Workspace", "Workbench"
    return "Tools", "Cutting"

def extract_products(html, category, subcategory):
    soup = BeautifulSoup(html, "html.parser")
    products = []
    
    # Find all search result divs with data-asin
    results = soup.find_all("div", {"data-asin": True})
    
    for div in results:
        asin = div.get("data-asin", "")
        if not asin or len(asin) != 10:
            continue
        
        # Image
        img_tag = div.find("img", class_=re.compile("s-image"))
        img_url = None
        if img_tag:
            src = img_tag.get("src") or ""
            if "media-amazon.com/images/I/" in src:
                m = re.match(r'(https://m\.media-amazon\.com/images/I/[A-Za-z0-9._-]+)', src)
                img_url = m.group(1) if m else src
        
        if not img_url:
            continue
        
        # Title
        name = None
        h2 = div.find("h2")
        if h2:
            span = h2.find("span")
            name = span.get_text(strip=True) if span else h2.get_text(strip=True)
        if not name or len(name) < 10:
            continue
        
        # Price
        price = 0
        price_whole = div.find("span", class_=re.compile("a-price-whole"))
        price_frac = div.find("span", class_=re.compile("a-price-fraction"))
        if price_whole:
            ptext = price_whole.get_text(strip=True)
            if price_frac:
                ptext += price_frac.get_text(strip=True)
            m = re.search(r'(\d+\.?\d*)', ptext)
            if m:
                price = float(m.group(1))
        
        # Rating
        rating = 0
        rating_tag = div.find("span", class_=re.compile("a-icon-alt"))
        if rating_tag:
            m = re.search(r'(\d\.\d)', rating_tag.get_text())
            if m:
                rating = float(m.group(1))
        
        products.append({
            "asin": asin,
            "name": name[:200],
            "image_url": img_url,
            "price": price,
            "rating": rating,
            "category": category,
            "subcategory": subcategory,
            "product_url": f"https://www.amazon.com/dp/{asin}",
        })
    
    return products

# Process HTML files
all_products = []
html_files = sorted(TOOL_DIR.glob("tool_f8e92*"))
print(f"HTML files: {len(html_files)}")

for f in html_files:
    html = f.read_text(encoding="utf-8", errors="replace")
    # Detect category from title
    title_m = re.search(r'<title>Amazon\.com\s*:\s*([^<]+)</title>', html, re.I)
    title = title_m.group(1).strip() if title_m else "unknown"
    cat, sub = detect_category(title)
    
    prods = extract_products(html, cat, sub)
    print(f"  {f.name}: {cat}/{sub} -> {len(prods)} products (title: {title[:50]})")
    all_products.extend(prods)

# Deduplicate by ASIN
seen = set()
unique = []
for p in all_products:
    key = p["asin"]
    if key not in seen:
        seen.add(key)
        unique.append(p)

print(f"\nTotal unique: {len(unique)}")
cats = Counter(p["category"] + "/" + p["subcategory"] for p in unique)
print("Breakdown:")
for c, n in cats.most_common():
    print(f"  {c}: {n}")

# Save
out = Path(__file__).parent / "product_listings.json"
out.write_text(json.dumps(unique, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"\nSaved: {out}")

for p in unique[:5]:
    print(f"\n  {p['name'][:60]}")
    print(f"    ASIN={p['asin']} ${p['price']} ★{p['rating']} {p['category']}/{p['subcategory']}")
    print(f"    img={p['image_url'][:60]}...")
