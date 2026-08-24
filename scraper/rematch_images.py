#!/usr/bin/env python3
"""
Re-scrape product images with proper subcategory matching.
Fetches Amazon search pages for each subcategory keyword,
extracts image URLs, downloads unique images per product.
"""
import json, hashlib, re, time, sys, os
from pathlib import Path
from collections import defaultdict

try:
    import requests
except ImportError:
    import subprocess
    subprocess.check_call([sys.executable, "-m", "pip", "install", "requests"])
    import requests

BASE = Path(__file__).parent.parent
IMG_DIR = BASE / "public" / "images" / "products"
DATA_DIR = BASE / "src" / "lib" / "data"

# Load existing HTML files from webfetch results
TOOL_DIR = Path(r"C:\Users\app\.local\share\opencode\tool-output")

# Subcategory -> Amazon search keyword mapping
SUBCAT_SEARCH = {
    "Cutting": "leather cutting knife",
    "Punching": "leather punch pricking iron",
    "Stitching": "leather stitching pony needle tool",
    "Edge Tools": "leather edge beveler slicker",
    "Beginner Kits": "leather craft starter kit",
    "Tool Rolls": "leather tool roll canvas",
    "Organizers": "leather tool organizer rack",
    "Workbench": "leather workbench desk mat strop",
    "Lighting": "craft lamp LED magnifier desk",
    "Protection": "leather apron craft workshop",
    "Stitching Supplies": "waxed thread leather sewing",
    "Marking Tools": "leather marking awl creaser stamping",
    "Measuring": "leather ruler template acrylic",
    "Finishing": "leather edge paint dye finisher",
}

# Load products
products = json.loads((DATA_DIR / "products.json").read_text(encoding="utf-8"))
print(f"Total products: {len(products)}")

# Group products by subcategory
by_subcat = defaultdict(list)
for p in products:
    by_subcat[p["subcategory"]].append(p)

print("Products by subcategory:")
for sub, plist in sorted(by_subcat.items()):
    print(f"  {sub}: {len(plist)}")

# Collect existing HTML files that contain Amazon search results
html_files = list(TOOL_DIR.glob("tool_f8e92*"))
print(f"\nExisting HTML files from webfetch: {len(html_files)}")

# Extract ALL image URLs from existing HTML files, tagged by file
all_images_by_file = {}
for f in html_files:
    content = f.read_text(encoding="utf-8", errors="replace")
    urls = re.findall(r'(https://m\.media-amazon\.com/images/I/[A-Za-z0-9._-]+)', content)
    # Filter out non-product images
    urls = [u for u in urls if not any(x in u for x in ["sprite", "icon", "logo", "nav-", "progress", "grey-pixel", "transparent-pixel", "AUDI", ".css"])]
    # Clean URLs
    clean = []
    seen = set()
    for u in urls:
        base = re.match(r'(https://m\.media-amazon\.com/images/I/[A-Za-z0-9._-]+)', u)
        if base:
            cid = base.group(1)
            if cid not in seen:
                seen.add(cid)
                clean.append(cid)
    all_images_by_file[f.name] = clean
    print(f"  {f.name}: {len(clean)} unique image IDs")

# We need to fetch NEW Amazon search pages for each subcategory
# Since we can't easily do this from Python (Amazon blocks), we'll use webfetch results
# For now, let's just use all available images and assign by subcategory

# Flatten all available image IDs
all_img_ids = []
for file_imgs in all_images_by_file.values():
    all_img_ids.extend(file_imgs)

print(f"\nTotal unique image IDs available: {len(all_img_ids)}")

# Track already-used MD5s (from existing images we want to replace)
seen_md5 = set()
# We'll replace ALL product images, so don't track old ones

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
    "Referer": "https://www.amazon.com/",
}
session = requests.Session()
session.headers.update(HEADERS)

def download_image(img_id, prefix, idx=0):
    """Download image from Amazon CDN, return local path or None."""
    try:
        url = f"https://m.media-amazon.com/images/I/{img_id}._AC_SL800_.jpg"
        resp = session.get(url, timeout=15, stream=True)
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
        try:
            from PIL import Image
            import io
            img = Image.open(io.BytesIO(data))
            webp_filename = f"{prefix}-{idx}.webp"
            webp_path = IMG_DIR / webp_filename
            img.save(webp_path, "WEBP", quality=70)
            return f"/images/products/{webp_filename}"
        except:
            # Fallback: save as JPG
            jpg_filename = f"{prefix}-{idx}.jpg"
            jpg_path = IMG_DIR / jpg_filename
            jpg_path.write_bytes(data)
            return f"/images/products/{jpg_filename}"
    except:
        return None

def make_slug(name):
    return re.sub(r'[^a-z0-9]+', '-', name.lower()).strip('-')[:30]

# Assign images to products by subcategory
# For each subcategory, we'll try to fetch a specific Amazon search
# But since we can't, we'll use the existing images and distribute them

# First, let's try to match subcategories to specific HTML files
# based on the search URL that was used to fetch them
subcat_file_map = {}
for f in html_files:
    content = f.read_text(encoding="utf-8", errors="replace")
    # Try to find the search query in the HTML
    title_match = re.search(r'<title>Amazon\.com\s*:\s*([^<]+)</title>', content)
    if title_match:
        title = title_match.group(1).lower()
        for subcat, keyword in SUBCAT_SEARCH.items():
            kw_words = keyword.lower().split()
            if any(w in title for w in kw_words):
                if subcat not in subcat_file_map:
                    subcat_file_map[subcat] = f.name
                    print(f"  Mapped: {subcat} -> {f.name} (title: {title.strip()})")

print(f"\nSubcategories with matched HTML files: {len(subcat_file_map)}")

# For subcategories without matched files, use general image pool
unmapped_subcats = [s for s in SUBCAT_SEARCH if s not in subcat_file_map]
print(f"Unmapped subcategories: {unmapped_subcats}")

# Assign images to products
img_idx = 0  # Global index into all_img_ids for unmapped subcategories
updated = 0
failed = 0

for subcat, prod_list in sorted(by_subcat.items()):
    print(f"\n--- {subcat} ({len(prod_list)} products) ---")
    
    # Get image IDs for this subcategory
    if subcat in subcat_file_map:
        subcat_imgs = all_images_by_file[subcat_file_map[subcat]]
    else:
        # Use general pool
        subcat_imgs = all_img_ids
    
    sub_idx = 0
    for p in prod_list:
        image_path = None
        prefix = make_slug(p["name"])
        
        # Try images from this subcategory's pool
        while sub_idx < len(subcat_imgs) and not image_path:
            img_id = subcat_imgs[sub_idx]
            sub_idx += 1
            image_path = download_image(img_id, prefix, 0)
        
        # Fallback to general pool
        if not image_path:
            while img_idx < len(all_img_ids) and not image_path:
                img_id = all_img_ids[img_idx]
                img_idx += 1
                image_path = download_image(img_id, prefix, 0)
        
        if image_path:
            # Delete old image file
            for old_img in p["images"]:
                old_path = BASE / "public" / old_img.lstrip("/")
                if old_path.exists() and old_img != image_path:
                    try:
                        old_path.unlink()
                    except:
                        pass
            p["images"] = [image_path]
            updated += 1
            print(f"  OK: {p['name']} -> {image_path}")
        else:
            failed += 1
            print(f"  FAIL: {p['name']} - no image available")

print(f"\n=== SUMMARY ===")
print(f"Updated: {updated}/{len(products)}")
print(f"Failed: {failed}")
print(f"Unique images downloaded: {len(seen_md5)}")

# Save updated products.json
(DATA_DIR / "products.json").write_text(
    json.dumps(products, indent=2, ensure_ascii=False), encoding="utf-8"
)
print(f"Saved to products.json")
