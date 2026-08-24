#!/usr/bin/env python3
"""Audit script for LeatherForge product data."""
import json, hashlib
from pathlib import Path
from collections import Counter

BASE = Path(__file__).parent.parent
products = json.loads((BASE / "src/lib/data/products.json").read_text())
print(f"Total products: {len(products)}")

# 1. Image check
no_img = [p for p in products if not p.get("images") or len(p["images"]) == 0]
print(f"Products without images: {len(no_img)}")

# 2. Path uniqueness
img_paths = [p["images"][0] for p in products]
path_dupes = [item for item, count in Counter(img_paths).items() if count > 1]
print(f"Duplicate image paths: {len(path_dupes)}")
for d in path_dupes[:5]:
    print(f"  DUP: {d}")

# 3. File existence
missing_files = []
for p in products:
    for img in p["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if not fpath.exists():
            missing_files.append(p["name"] + ": " + img)
print(f"Missing image files on disk: {len(missing_files)}")
for m in missing_files[:5]:
    print(f"  MISSING: {m}")

# 4. MD5 uniqueness
md5_hashes = {}
md5_dups = 0
for p in products:
    for img in p["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if fpath.exists():
            data = fpath.read_bytes()
            h = hashlib.md5(data).hexdigest()
            if h in md5_hashes:
                print(f"  MD5 DUP: {p['name']} shares image with {md5_hashes[h]}")
                md5_dups += 1
            else:
                md5_hashes[h] = p["name"]
print(f"MD5 duplicate images: {md5_dups}")

# 5. Category breakdown
cats = Counter(p["category"] for p in products)
print(f"\nCategory breakdown:")
for cat, count in cats.most_common():
    print(f"  {cat}: {count}")

# 6. Subcategory breakdown
subs = Counter(p["subcategory"] for p in products)
print(f"\nSubcategory breakdown:")
for sub, count in subs.most_common():
    print(f"  {sub}: {count}")

# 7. Required fields
required = ["id","slug","name","category","subcategory","price","sku","images","description","features","specs","inStock"]
missing_fields = []
for p in products:
    for field in required:
        if field not in p:
            missing_fields.append(p.get("name","?") + ": missing " + field)
print(f"\nMissing required fields: {len(missing_fields)}")
for m in missing_fields[:5]:
    print(f"  {m}")

# 8. Price range
prices = [p["price"] for p in products]
print(f"\nPrice range: ${min(prices):.2f} - ${max(prices):.2f}")
print(f"Average price: ${sum(prices)/len(prices):.2f}")

# 9. SKU / Slug uniqueness
skus = [p["sku"] for p in products]
slugs = [p["slug"] for p in products]
print(f"SKUs unique: {len(set(skus)) == len(products)} ({len(set(skus))}/{len(products)})")
print(f"Slugs unique: {len(set(slugs)) == len(products)} ({len(set(slugs))}/{len(products)})")

# 10. Badges
badges = Counter(p.get("badge") for p in products if p.get("badge"))
print(f"Badges: {dict(badges)}")

# 11. Per-category image count (min 20 requirement)
print("\nPer-category product count (min 20 required for major categories):")
for cat, count in cats.most_common():
    status = "OK" if count >= 20 else "LOW"
    print(f"  {cat}: {count} [{status}]")
