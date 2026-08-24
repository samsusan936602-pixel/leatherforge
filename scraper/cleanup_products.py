#!/usr/bin/env python3
"""Remove products with duplicate or tiny images."""
import json, hashlib
from pathlib import Path

BASE = Path(__file__).parent.parent
products = json.loads((BASE / "src/lib/data/products.json").read_text(encoding="utf-8"))
print(f"Before: {len(products)} products")

seen_md5 = {}
to_remove = []

for i, p in enumerate(products):
    for img in p["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if not fpath.exists():
            to_remove.append(i)
            print(f"  REMOVE (missing file): {p['name'][:60]}")
            break
        data = fpath.read_bytes()
        if len(data) < 5000:
            to_remove.append(i)
            print(f"  REMOVE (tiny {len(data)//1024}KB): {p['name'][:60]}")
            break
        md5 = hashlib.md5(data).hexdigest()
        if md5 in seen_md5:
            to_remove.append(i)
            print(f"  REMOVE (dup image): {p['name'][:60]}")
            print(f"    shares with: {seen_md5[md5][:60]}")
            break
        seen_md5[md5] = p["name"]

# Remove (reverse order to preserve indices)
for i in sorted(set(to_remove), reverse=True):
    # Delete the image file too
    for img in products[i]["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if fpath.exists():
            try: fpath.unlink()
            except: pass
    del products[i]

# Re-index IDs
for i, p in enumerate(products):
    p["id"] = str(i + 1)

print(f"After: {len(products)} products")
print(f"Removed: {len(to_remove)}")

# Save
(BASE / "src/lib/data/products.json").write_text(
    json.dumps(products, indent=2, ensure_ascii=False), encoding="utf-8"
)
print("Saved products.json")

# Verify
from collections import Counter
cats = Counter(p["category"] for p in products)
print("\nCategory breakdown:")
for c, n in cats.most_common():
    print(f"  {c}: {n}")
