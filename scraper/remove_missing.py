#!/usr/bin/env python3
"""Remove products whose image files are missing from disk."""
import json
from pathlib import Path

BASE = Path(__file__).parent.parent
products = json.loads((BASE / "src/lib/data/products.json").read_text(encoding="utf-8"))
print(f"Before: {len(products)} products")

to_remove = []
for i, p in enumerate(products):
    for img in p["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if not fpath.exists():
            to_remove.append(i)
            print(f"  REMOVE (missing file): {p['name'][:60]}")
            break

for i in sorted(set(to_remove), reverse=True):
    del products[i]

# Re-index IDs
for i, p in enumerate(products):
    p["id"] = str(i + 1)

print(f"After: {len(products)} products")
print(f"Removed: {len(to_remove)}")

(BASE / "src/lib/data/products.json").write_text(
    json.dumps(products, indent=2, ensure_ascii=False), encoding="utf-8"
)
print("Saved products.json")

from collections import Counter
cats = Counter(p["category"] for p in products)
print("\nCategory breakdown:")
for c, n in cats.most_common():
    print(f"  {c}: {n}")
