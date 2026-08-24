#!/usr/bin/env python3
"""Full audit of LeatherForge site."""
import re
from pathlib import Path

BASE = Path(__file__).parent.parent

# 1. Returns policy: 7-day, not 30-day
returns = (BASE / "src/app/policies/returns/page.tsx").read_text(encoding="utf-8")
print("=== POLICY CHECKS ===")
print(f"Returns mentions 7-day: {'7' in returns and 'day' in returns.lower()}")
print(f"Returns mentions 30-day: {'30 day' in returns.lower() or '30-day' in returns.lower()}")

# 2. Colorado / CCPA / COPPA / CPSC
privacy = (BASE / "src/app/policies/privacy/page.tsx").read_text(encoding="utf-8")
terms = (BASE / "src/app/policies/terms/page.tsx").read_text(encoding="utf-8")
print(f"Privacy mentions Colorado: {'Colorado' in privacy}")
print(f"Terms mentions Colorado: {'Colorado' in terms}")
print(f"Privacy mentions CCPA: {'CCPA' in privacy}")
print(f"Privacy mentions COPPA: {'COPPA' in privacy or 'Children' in privacy}")
print(f"Terms mentions CPSC: {'CPSC' in terms}")

# 3. Payment icons SVG count
payment = (BASE / "src/components/layout/PaymentIcons.tsx").read_text(encoding="utf-8")
svg_count = payment.count("<svg")
print(f"\n=== PAYMENT ICONS ===")
print(f"SVG icon count: {svg_count}")

# 4. API endpoints
api = (BASE / "src/lib/api/client.ts").read_text(encoding="utf-8")
endpoints = re.findall(r"request\('([^']+)", api)
print(f"\n=== API ENDPOINTS ({len(endpoints)}) ===")
for ep in endpoints:
    print(f"  {ep}")

# 5. Store persistence
cart = (BASE / "src/lib/store/cartStore.ts").read_text(encoding="utf-8")
auth = (BASE / "src/lib/store/authStore.ts").read_text(encoding="utf-8")
print(f"\n=== STATE MANAGEMENT ===")
print(f"Cart store persist: {'persist' in cart}")
print(f"Auth store persist: {'persist' in auth}")

# 6. Next config export
config = (BASE / "next.config.js").read_text(encoding="utf-8")
print(f"Static export: {'export' in config}")

# 7. Build output
out_dir = BASE / "out"
if out_dir.exists():
    html_files = list(out_dir.rglob("*.html"))
    print(f"Static HTML pages: {len(html_files)}")
else:
    print("No out/ dir (need to run build)")

# 8. Page routes
pages = list((BASE / "src/app").rglob("page.tsx"))
print(f"\n=== PAGE ROUTES ({len(pages)}) ===")
for p in sorted(pages):
    rel = str(p.relative_to(BASE / "src/app"))
    print(f"  {rel}")

# 9. Check all product images are real files (not AI generated placeholders)
import json, hashlib
products = json.loads((BASE / "src/lib/data/products.json").read_text())
img_sizes = []
for p in products:
    for img in p["images"]:
        fpath = BASE / "public" / img.lstrip("/")
        if fpath.exists():
            size = fpath.stat().st_size
            img_sizes.append(size)

print(f"\n=== IMAGE QUALITY ===")
print(f"Total images: {len(img_sizes)}")
print(f"Min size: {min(img_sizes)//1024}KB" if img_sizes else "no images")
print(f"Max size: {max(img_sizes)//1024}KB" if img_sizes else "")
print(f"Avg size: {sum(img_sizes)//len(img_sizes)//1024}KB" if img_sizes else "")
small = [s for s in img_sizes if s < 5000]
print(f"Images under 5KB (suspicious): {len(small)}")
