# LeatherForge Marketing Photography Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace SVG-led and remote-image promotional visuals on the Homepage, About, Learn, and Community pages with licensed, locally hosted, responsive leathercraft photography.

**Architecture:** A JSON catalog is the source of truth for image placement, attribution, crop, dimensions, and byte budgets. A Python pipeline downloads selected Pexels originals and produces deterministic WebP assets plus the Open Graph JPEG; typed TypeScript selectors feed `next/image` components at build time. A shared `EditorialHero` handles secondary-page headers, while homepage components retain their specialized layouts.

**Tech Stack:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, Framer Motion, Python 3, Pillow, standard-library `unittest`, Playwright CLI.

---

## File Map

### Create

- `src/lib/data/marketing-images.json` — machine-readable source, attribution, crop, size, and byte-budget catalog for 32 WebP assets.
- `src/lib/data/marketingImages.ts` — typed selectors and grouped exports for React components.
- `src/components/ui/EditorialHero.tsx` — shared photographic hero for About, Learn, and Community.
- `scraper/build_marketing_images.py` — deterministic Pexels download, crop, WebP conversion, and OG-image generator.
- `scraper/verify_marketing_images.py` — catalog, metadata, dimensions, byte-budget, MD5, and OG validation.
- `scraper/test_build_marketing_images.py` — offline unit tests for crop and encoding behavior.
- `scraper/test_verify_marketing_images.py` — offline unit tests for asset validation.
- `docs/assets/marketing-photo-credits.md` — generated human-readable attribution and source record.
- `public/images/marketing/home/*.webp` — 10 homepage marketing assets.
- `public/images/marketing/about/*.webp` — 2 About assets.
- `public/images/marketing/learn/*.webp` — 7 Learn assets.
- `public/images/marketing/community/*.webp` — 13 Community assets.
- `public/og-image.jpg` — 1200×630 social-card image.

### Modify

- `src/components/home/Hero.tsx` — use local photographic hero and remove the hammer visual.
- `src/components/home/FourCategories.tsx` — use four local photos and remove icon/SVG texture visuals.
- `src/components/home/ProcessTimeline.tsx` — use five process photos instead of Lucide icons.
- `src/components/home/MakerGallery.tsx` — use local Community inspiration assets and honest labels.
- `src/app/about/page.tsx` — use `EditorialHero` and add mission photography.
- `src/app/learn/page.tsx` — use `EditorialHero` and six local article images.
- `src/app/community/page.tsx` — use `EditorialHero`, local masonry images, and remove fabricated social metadata.
- `src/styles/globals.css` — add one responsive focal-position utility shared by all marketing images.
- `scraper/code_audit.py` — add marketing-image contracts and fix the stale “90 product images” message.

### Preserve

- `src/components/layout/PaymentIcons.tsx` — payment SVG marks are legitimate functional branding.
- Header, form, cart, product, order, filter, rating, and pagination Lucide icons — functional UI icons remain.
- Product data and all 164 product images — outside this feature’s scope.

## Locked Asset Selection

Use the Pexels page ID to derive the download URL:

```text
https://images.pexels.com/photos/{PEXELS_ID}/pexels-photo-{PEXELS_ID}.jpeg?auto=compress&cs=tinysrgb&w=2400
```

All catalog records use `license: "Pexels License"` and `downloadedAt: "2026-07-27"`.

| Catalog ID | Local file | Pexels ID | Photographer | Target | Max |
|---|---|---:|---|---:|---:|
| `home-hero` | `/images/marketing/home/hero-workbench.webp` | 37443512 | Gizem toprak | 1920×1080 | 350KB |
| `home-category-starter` | `/images/marketing/home/category-starter-kits.webp` | 37076982 | Kat Carabio | 900×1125 | 150KB |
| `home-category-tools` | `/images/marketing/home/category-tools.webp` | 4452611 | Vlada Karpovich | 900×1125 | 150KB |
| `home-category-workspace` | `/images/marketing/home/category-workspace.webp` | 33428311 | Gül Işık | 900×1125 | 150KB |
| `home-category-storage` | `/images/marketing/home/category-storage.webp` | 5894161 | Anna Shvets | 900×1125 | 150KB |
| `home-process-cut` | `/images/marketing/home/process-cut.webp` | 37326535 | Gül Işık | 800×600 | 150KB |
| `home-process-punch` | `/images/marketing/home/process-punch.webp` | 37443512 | Gizem toprak | 800×600 | 150KB |
| `home-process-stitch` | `/images/marketing/home/process-stitch.webp` | 30902508 | shoreline vehicles | 800×600 | 150KB |
| `home-process-finish` | `/images/marketing/home/process-finish.webp` | 18748889 | Maria Marin | 800×600 | 150KB |
| `home-process-create` | `/images/marketing/home/process-create.webp` | 33428339 | Gül Işık | 800×600 | 150KB |
| `about-hero` | `/images/marketing/about/hero-artisan.webp` | 37076984 | Kat Carabio | 1920×960 | 300KB |
| `about-mission` | `/images/marketing/about/mission-hands.webp` | 32208763 | Bulat843 🌙 | 1200×900 | 200KB |
| `learn-hero` | `/images/marketing/learn/hero-workbench.webp` | 4452606 | Vlada Karpovich | 1920×960 | 300KB |
| `learn-article-01` | `/images/marketing/learn/article-01.webp` | 4452634 | Vlada Karpovich | 1200×675 | 120KB |
| `learn-article-02` | `/images/marketing/learn/article-02.webp` | 4452611 | Vlada Karpovich | 1200×675 | 120KB |
| `learn-article-03` | `/images/marketing/learn/article-03.webp` | 33428312 | Gül Işık | 1200×675 | 120KB |
| `learn-article-04` | `/images/marketing/learn/article-04.webp` | 37443512 | Gizem toprak | 1200×675 | 120KB |
| `learn-article-05` | `/images/marketing/learn/article-05.webp` | 18748889 | Maria Marin | 1200×675 | 120KB |
| `learn-article-06` | `/images/marketing/learn/article-06.webp` | 5894161 | Anna Shvets | 1200×675 | 120KB |
| `community-hero` | `/images/marketing/community/hero-makers.webp` | 37076985 | Kat Carabio | 1920×960 | 300KB |
| `community-inspiration-01` | `/images/marketing/community/inspiration-01.webp` | 33428339 | Gül Işık | 900×1125 | 120KB |
| `community-inspiration-02` | `/images/marketing/community/inspiration-02.webp` | 18748889 | Maria Marin | 900×1200 | 120KB |
| `community-inspiration-03` | `/images/marketing/community/inspiration-03.webp` | 8325258 | Kaktus Argentina | 900×1000 | 120KB |
| `community-inspiration-04` | `/images/marketing/community/inspiration-04.webp` | 32267562 | Atelier Kommpass | 900×1200 | 120KB |
| `community-inspiration-05` | `/images/marketing/community/inspiration-05.webp` | 6651189 | cottonbro studio | 900×1050 | 120KB |
| `community-inspiration-06` | `/images/marketing/community/inspiration-06.webp` | 37076982 | Kat Carabio | 900×1150 | 120KB |
| `community-inspiration-07` | `/images/marketing/community/inspiration-07.webp` | 33428311 | Gül Işık | 900×1000 | 120KB |
| `community-inspiration-08` | `/images/marketing/community/inspiration-08.webp` | 4452603 | Vlada Karpovich | 900×1200 | 120KB |
| `community-inspiration-09` | `/images/marketing/community/inspiration-09.webp` | 4452514 | Vlada Karpovich | 900×1080 | 120KB |
| `community-inspiration-10` | `/images/marketing/community/inspiration-10.webp` | 37326769 | Gül Işık | 900×1200 | 120KB |
| `community-inspiration-11` | `/images/marketing/community/inspiration-11.webp` | 30954128 | İnsantoloji | 900×1100 | 120KB |
| `community-inspiration-12` | `/images/marketing/community/inspiration-12.webp` | 33495913 | Abdelilah Hibat Allah | 900×1200 | 120KB |

The homepage Maker Gallery references `community-inspiration-01` through `community-inspiration-08`; it does not create duplicate files.

Use these exact source pages in `sourceUrl`:

| Pexels ID | Source page |
|---:|---|
| 37443512 | `https://www.pexels.com/photo/craftsman-working-with-leather-in-workshop-37443512/` |
| 37076982 | `https://www.pexels.com/photo/leather-crafting-tools-on-a-workshop-table-37076982/` |
| 4452611 | `https://www.pexels.com/photo/tools-on-the-table-4452611/` |
| 33428311 | `https://www.pexels.com/photo/luxurious-leather-crafting-workspace-with-tools-33428311/` |
| 5894161 | `https://www.pexels.com/photo/leather-cuttings-on-the-table-5894161/` |
| 37326535 | `https://www.pexels.com/photo/close-up-of-leather-crafting-process-37326535/` |
| 30902508 | `https://www.pexels.com/photo/skilled-artisan-crafting-leather-goods-by-hand-30902508/` |
| 18748889 | `https://www.pexels.com/photo/design-leather-wallet-18748889/` |
| 33428339 | `https://www.pexels.com/photo/handcrafted-leather-wallets-on-cutting-mat-33428339/` |
| 37076984 | `https://www.pexels.com/photo/artisan-crafting-leather-goods-in-workshop-37076984/` |
| 32208763 | `https://www.pexels.com/photo/close-up-of-artisan-crafting-leather-goods-32208763/` |
| 4452606 | `https://www.pexels.com/photo/leather-craftsman-working-at-table-4452606/` |
| 4452634 | `https://www.pexels.com/photo/a-man-cutting-leather-4452634/` |
| 33428312 | `https://www.pexels.com/photo/artisan-crafting-leather-wallet-on-cutting-mat-33428312/` |
| 37076985 | `https://www.pexels.com/photo/artisan-crafting-leather-goods-in-workshop-37076985/` |
| 8325258 | `https://www.pexels.com/photo/close-up-of-wallet-in-men-hands-8325258/` |
| 32267562 | `https://www.pexels.com/photo/handcrafted-leather-wallet-on-brick-wall-32267562/` |
| 6651189 | `https://www.pexels.com/photo/close-up-of-a-handmade-leather-wallet-6651189/` |
| 4452603 | `https://www.pexels.com/photo/tools-and-leather-lying-on-a-desk-in-a-leather-crafting-workshop-4452603/` |
| 4452514 | `https://www.pexels.com/photo/a-close-up-shot-of-a-leatherworker-using-a-stitching-awl-4452514/` |
| 37326769 | `https://www.pexels.com/photo/artisan-crafting-leather-wallet-on-workbench-37326769/` |
| 30954128 | `https://www.pexels.com/photo/expert-craftsman-hand-stitching-in-kilis-workshop-30954128/` |
| 33495913 | `https://www.pexels.com/photo/skilled-artisan-working-with-leather-in-workshop-33495913/` |

Use these exact alt texts and focal positions:

| Catalog ID | Alt text | Desktop | Mobile |
|---|---|---|---|
| `home-hero` | Leatherworker punching a brown leather strap on a workshop cutting mat | `62% 50%` | `68% 50%` |
| `home-category-starter` | Leathercraft starter tools and materials arranged on a workshop table | `50% 50%` | `50% 48%` |
| `home-category-tools` | Leather knives, awls, thread, and hand tools on a cutting mat | `52% 50%` | `50% 50%` |
| `home-category-workspace` | Organized leathercraft workbench with tools and leather pieces | `48% 50%` | `52% 50%` |
| `home-category-storage` | Organized leather workshop with shelves, patterns, and materials | `50% 48%` | `55% 50%` |
| `home-process-cut` | Hands cutting brown leather precisely along a ruler | `58% 52%` | `58% 52%` |
| `home-process-punch` | Hands punching stitching holes into a leather strap | `62% 52%` | `62% 52%` |
| `home-process-stitch` | Artisan hand-stitching leather with needle and thread | `50% 52%` | `52% 52%` |
| `home-process-finish` | Finished leather wallet beside precision craft tools | `50% 50%` | `50% 50%` |
| `home-process-create` | Handcrafted leather wallets displayed on a cutting mat | `50% 50%` | `50% 50%` |
| `about-hero` | Craftsperson working carefully at a sunlit leather workshop bench | `65% 48%` | `62% 48%` |
| `about-mission` | Close view of artisan hands shaping leather at a workbench | `52% 50%` | `54% 50%` |
| `learn-hero` | Leatherworker measuring material at an organized studio table | `68% 48%` | `62% 50%` |
| `learn-article-01` | Leatherworker cutting a pattern from a sheet of brown leather | `55% 50%` | `55% 50%` |
| `learn-article-02` | Essential leatherworking hand tools arranged on a cutting mat | `50% 50%` | `50% 50%` |
| `learn-article-03` | Hands assembling a handcrafted leather wallet on a green mat | `52% 50%` | `52% 50%` |
| `learn-article-04` | Punch tool creating even holes along a leather edge | `62% 52%` | `62% 52%` |
| `learn-article-05` | Finished wallet showing clean edges and detailed stitching | `50% 50%` | `50% 50%` |
| `learn-article-06` | Leathercraft workshop organized with patterns, tools, and shelves | `50% 48%` | `54% 50%` |
| `community-hero` | Artisan creating leather goods at a traditional workshop table | `66% 48%` | `60% 50%` |
| `community-inspiration-01` | Collection of handcrafted brown leather wallets | `50% 50%` | `50% 50%` |
| `community-inspiration-02` | Leather wallet and craft tools on a green cutting mat | `50% 50%` | `50% 50%` |
| `community-inspiration-03` | Hands presenting a decorated handmade leather wallet | `50% 48%` | `50% 48%` |
| `community-inspiration-04` | Hand holding a rugged brown leather wallet outdoors | `50% 45%` | `50% 45%` |
| `community-inspiration-05` | Close view of a stitched red leather card holder | `50% 50%` | `50% 50%` |
| `community-inspiration-06` | Leather tools and materials prepared for a workshop project | `50% 50%` | `50% 50%` |
| `community-inspiration-07` | Refined leathercraft workspace with rolls, tools, and finished goods | `50% 48%` | `54% 50%` |
| `community-inspiration-08` | Leather pieces and tools spread across a working studio desk | `50% 50%` | `52% 50%` |
| `community-inspiration-09` | Leatherworker guiding a stitching awl through thick leather | `52% 50%` | `54% 50%` |
| `community-inspiration-10` | Hands assembling a leather wallet with precision tools | `50% 50%` | `52% 50%` |
| `community-inspiration-11` | Experienced craftsperson hand-stitching leather in a traditional workshop | `52% 45%` | `52% 45%` |
| `community-inspiration-12` | Leather artisan shaping a belt at a tool-filled workbench | `58% 48%` | `58% 48%` |

Byte values use binary kilobytes: 350KB is `358400`, 300KB is `307200`, 200KB is `204800`, 150KB is `153600`, and 120KB is `122880`.

---

### Task 1: Build the Marketing Asset Validator with Tests

**Files:**
- Create: `scraper/test_verify_marketing_images.py`
- Create: `scraper/verify_marketing_images.py`

- [ ] **Step 1: Write the failing validator tests**

Create `scraper/test_verify_marketing_images.py`:

```python
import json
import tempfile
import unittest
from pathlib import Path

from PIL import Image

from scraper.verify_marketing_images import validate_catalog


class MarketingImageAuditTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        (self.root / "public/images/marketing/home").mkdir(parents=True)
        self.catalog = self.root / "marketing-images.json"

    def tearDown(self):
        self.temp.cleanup()

    def write_catalog(self, **overrides):
        entry = {
            "id": "home-hero",
            "src": "/images/marketing/home/hero-workbench.webp",
            "alt": "Hands punching leather on a workbench",
            "usage": "Homepage hero",
            "pexelsId": 37443512,
            "photographer": "Gizem toprak",
            "sourceUrl": "https://www.pexels.com/photo/craftsman-working-with-leather-in-workshop-37443512/",
            "license": "Pexels License",
            "downloadedAt": "2026-07-27",
            "width": 64,
            "height": 36,
            "maxBytes": 5000,
            "quality": 80,
            "desktopPosition": "50% 50%",
            "mobilePosition": "60% 50%"
        }
        entry.update(overrides)
        self.catalog.write_text(json.dumps([entry]), encoding="utf-8")

    def test_valid_catalog_passes(self):
        self.write_catalog()
        Image.new("RGB", (64, 36), "#6b4a35").save(
            self.root / "public/images/marketing/home/hero-workbench.webp",
            "WEBP",
            quality=70,
        )
        self.assertEqual(validate_catalog(self.catalog, self.root / "public"), [])

    def test_missing_file_fails(self):
        self.write_catalog()
        issues = validate_catalog(self.catalog, self.root / "public")
        self.assertIn("missing file", issues[0].lower())

    def test_missing_attribution_fails(self):
        self.write_catalog(photographer="")
        Image.new("RGB", (64, 36), "#6b4a35").save(
            self.root / "public/images/marketing/home/hero-workbench.webp",
            "WEBP",
        )
        issues = validate_catalog(self.catalog, self.root / "public")
        self.assertTrue(any("photographer" in issue for issue in issues))

    def test_wrong_dimensions_fail(self):
        self.write_catalog()
        Image.new("RGB", (32, 32), "#6b4a35").save(
            self.root / "public/images/marketing/home/hero-workbench.webp",
            "WEBP",
        )
        issues = validate_catalog(self.catalog, self.root / "public")
        self.assertTrue(any("dimensions" in issue for issue in issues))


if __name__ == "__main__":
    unittest.main()
```

- [ ] **Step 2: Run the tests and confirm the expected import failure**

Run:

```powershell
python -m unittest scraper/test_verify_marketing_images.py -v
```

Expected: `ModuleNotFoundError: No module named 'verify_marketing_images'`.

- [ ] **Step 3: Implement the validator**

Create `scraper/verify_marketing_images.py` with:

```python
#!/usr/bin/env python3
import hashlib
import json
import sys
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent
REQUIRED = (
    "id", "src", "alt", "usage", "pexelsId", "photographer", "sourceUrl",
    "license", "downloadedAt", "width", "height", "maxBytes", "quality",
    "desktopPosition", "mobilePosition",
)


def validate_catalog(catalog_path: Path, public_root: Path) -> list[str]:
    entries = json.loads(catalog_path.read_text(encoding="utf-8"))
    issues: list[str] = []
    seen_ids: set[str] = set()
    seen_paths: set[str] = set()
    hashes: dict[str, str] = {}

    for entry in entries:
        image_id = entry.get("id", "<missing-id>")
        for field in REQUIRED:
            if entry.get(field) in (None, ""):
                issues.append(f"{image_id}: missing {field}")

        if image_id in seen_ids:
            issues.append(f"{image_id}: duplicate id")
        seen_ids.add(image_id)

        src = entry.get("src", "")
        if src in seen_paths:
            issues.append(f"{image_id}: duplicate path {src}")
        seen_paths.add(src)

        path = public_root / src.lstrip("/")
        if not path.exists():
            issues.append(f"{image_id}: missing file {src}")
            continue
        if path.suffix.lower() != ".webp":
            issues.append(f"{image_id}: expected WebP, got {path.suffix}")

        with Image.open(path) as image:
            expected = (entry["width"], entry["height"])
            if image.size != expected:
                issues.append(
                    f"{image_id}: dimensions {image.size} do not match {expected}"
                )

        size = path.stat().st_size
        if size > entry["maxBytes"]:
            issues.append(
                f"{image_id}: {size} bytes exceeds {entry['maxBytes']} bytes"
            )

        digest = hashlib.md5(path.read_bytes()).hexdigest()
        if digest in hashes:
            issues.append(f"{image_id}: duplicate MD5 with {hashes[digest]}")
        hashes[digest] = image_id

    return issues


def main() -> int:
    catalog = BASE / "src/lib/data/marketing-images.json"
    issues = validate_catalog(catalog, BASE / "public")
    og = BASE / "public/og-image.jpg"
    if not og.exists():
        issues.append("missing file /og-image.jpg")
    else:
        with Image.open(og) as image:
            if image.size != (1200, 630):
                issues.append(f"/og-image.jpg dimensions {image.size} != (1200, 630)")

    if issues:
        print(f"MARKETING IMAGE AUDIT FAILED: {len(issues)} issue(s)")
        for issue in issues:
            print(f"  - {issue}")
        return 1
    print("MARKETING IMAGE AUDIT PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

- [ ] **Step 4: Run the validator tests**

Run:

```powershell
python -m unittest scraper/test_verify_marketing_images.py -v
```

Expected: four tests pass.

- [ ] **Step 5: Commit only the validator files**

```powershell
git add -- scraper/verify_marketing_images.py scraper/test_verify_marketing_images.py
git commit -m "test: add marketing image asset validator"
```

---

### Task 2: Build and Test the Deterministic Image Pipeline

**Files:**
- Create: `scraper/test_build_marketing_images.py`
- Create: `scraper/build_marketing_images.py`

- [ ] **Step 1: Write the failing crop and encoding tests**

Create `scraper/test_build_marketing_images.py`:

```python
import tempfile
import unittest
from pathlib import Path

from PIL import Image

from scraper.build_marketing_images import build_from_image


class MarketingImageBuilderTests(unittest.TestCase):
    def test_builds_exact_dimensions_and_budget(self):
        with tempfile.TemporaryDirectory() as tmp:
            target = Path(tmp) / "card.webp"
            source = Image.new("RGB", (400, 300), "#754d32")
            build_from_image(
                source=source,
                target=target,
                width=160,
                height=200,
                quality=82,
                max_bytes=12000,
                focal=(0.5, 0.5),
            )
            with Image.open(target) as result:
                self.assertEqual(result.size, (160, 200))
                self.assertEqual(result.format, "WEBP")
            self.assertLessEqual(target.stat().st_size, 12000)

    def test_invalid_focal_point_fails(self):
        with tempfile.TemporaryDirectory() as tmp:
            with self.assertRaises(ValueError):
                build_from_image(
                    source=Image.new("RGB", (100, 100)),
                    target=Path(tmp) / "bad.webp",
                    width=50,
                    height=50,
                    quality=80,
                    max_bytes=10000,
                    focal=(1.5, 0.5),
                )


if __name__ == "__main__":
    unittest.main()
```

- [ ] **Step 2: Run the tests and confirm the expected import failure**

Run:

```powershell
python -m unittest scraper/test_build_marketing_images.py -v
```

Expected: `ModuleNotFoundError: No module named 'build_marketing_images'`.

- [ ] **Step 3: Implement the builder**

Create `scraper/build_marketing_images.py`. The implementation must expose the tested function and use the same function for downloaded assets:

```python
#!/usr/bin/env python3
import io
import json
import sys
import urllib.request
from pathlib import Path

from PIL import Image, ImageOps

BASE = Path(__file__).resolve().parent.parent
CATALOG = BASE / "src/lib/data/marketing-images.json"


def download_image(pexels_id: int) -> Image.Image:
    url = (
        f"https://images.pexels.com/photos/{pexels_id}/"
        f"pexels-photo-{pexels_id}.jpeg?auto=compress&cs=tinysrgb&w=2400"
    )
    request = urllib.request.Request(
        url,
        headers={"User-Agent": "LeatherForge asset pipeline/1.0"},
    )
    with urllib.request.urlopen(request, timeout=45) as response:
        data = response.read()
    return Image.open(io.BytesIO(data)).convert("RGB")


def build_from_image(
    source: Image.Image,
    target: Path,
    width: int,
    height: int,
    quality: int,
    max_bytes: int,
    focal: tuple[float, float],
) -> None:
    if not all(0.0 <= value <= 1.0 for value in focal):
        raise ValueError(f"Focal point must be between 0 and 1: {focal}")
    target.parent.mkdir(parents=True, exist_ok=True)
    fitted = ImageOps.fit(
        source.convert("RGB"),
        (width, height),
        method=Image.Resampling.LANCZOS,
        centering=focal,
    )
    current_quality = quality
    while current_quality >= 55:
        buffer = io.BytesIO()
        fitted.save(buffer, "WEBP", quality=current_quality, method=6)
        payload = buffer.getvalue()
        if len(payload) <= max_bytes:
            target.write_bytes(payload)
            return
        current_quality -= 4
    raise RuntimeError(
        f"{target.name} cannot meet {max_bytes} bytes without dropping below quality 55"
    )


def parse_position(position: str) -> tuple[float, float]:
    x_text, y_text = position.split()
    return float(x_text.rstrip("%")) / 100, float(y_text.rstrip("%")) / 100


def write_credits(entries: list[dict]) -> None:
    target = BASE / "docs/assets/marketing-photo-credits.md"
    target.parent.mkdir(parents=True, exist_ok=True)
    lines = [
        "# LeatherForge Marketing Photo Credits",
        "",
        "License: Pexels License — https://www.pexels.com/legal-pages/license/",
        "",
        "| Asset | Usage | Photographer | Source | Downloaded |",
        "|---|---|---|---|---|",
    ]
    for entry in entries:
        lines.append(
            f"| `{entry['src']}` | {entry['usage']} | {entry['photographer']} | "
            f"[Pexels]({entry['sourceUrl']}) | {entry['downloadedAt']} |"
        )
    target.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> int:
    entries = json.loads(CATALOG.read_text(encoding="utf-8"))
    cache: dict[int, Image.Image] = {}
    for entry in entries:
        pexels_id = entry["pexelsId"]
        if pexels_id not in cache:
            cache[pexels_id] = download_image(pexels_id)
        build_from_image(
            source=cache[pexels_id],
            target=BASE / "public" / entry["src"].lstrip("/"),
            width=entry["width"],
            height=entry["height"],
            quality=entry["quality"],
            max_bytes=entry["maxBytes"],
            focal=parse_position(entry["desktopPosition"]),
        )
        print(f"built {entry['id']}")

    hero = Image.open(BASE / "public/images/marketing/home/hero-workbench.webp")
    og = ImageOps.fit(hero.convert("RGB"), (1200, 630), Image.Resampling.LANCZOS)
    og.save(BASE / "public/og-image.jpg", "JPEG", quality=86, optimize=True)
    write_credits(entries)
    return 0


if __name__ == "__main__":
    sys.exit(main())
```

- [ ] **Step 4: Run the builder tests**

Run:

```powershell
python -m unittest scraper/test_build_marketing_images.py -v
```

Expected: two tests pass.

- [ ] **Step 5: Commit the pipeline and its tests**

```powershell
git add -- scraper/build_marketing_images.py scraper/test_build_marketing_images.py
git commit -m "feat: add deterministic marketing image pipeline"
```

---

### Task 3: Add the Catalog, Generate 32 WebPs, and Record Credits

**Files:**
- Create: `src/lib/data/marketing-images.json`
- Create: `src/lib/data/marketingImages.ts`
- Create: `public/images/marketing/**/*.webp`
- Create: `public/og-image.jpg`
- Create: `docs/assets/marketing-photo-credits.md`

- [ ] **Step 1: Create all 32 catalog entries**

Use the locked asset table above. Every JSON object must follow this schema:

```json
{
  "id": "home-hero",
  "src": "/images/marketing/home/hero-workbench.webp",
  "alt": "Leatherworker punching a brown leather strap on a workshop cutting mat",
  "usage": "Homepage hero",
  "pexelsId": 37443512,
  "photographer": "Gizem toprak",
  "sourceUrl": "https://www.pexels.com/photo/craftsman-working-with-leather-in-workshop-37443512/",
  "license": "Pexels License",
  "downloadedAt": "2026-07-27",
  "width": 1920,
  "height": 1080,
  "maxBytes": 358400,
  "quality": 84,
  "desktopPosition": "62% 50%",
  "mobilePosition": "68% 50%"
}
```

Rules for the remaining entries:

- Use the exact filenames, Pexels IDs, photographers, sizes, and budgets from the locked table.
- `sourceUrl` must be the original page URL, not the direct CDN URL.
- Heroes use quality `84`.
- Category and process images use quality `82`.
- Article and inspiration images use quality `80`.
- Set meaningful, subject-specific alt text; do not repeat the filename or “image of”.
- Use focal positions that keep hands/tools visible and leave the intended copy side open.

- [ ] **Step 2: Add typed selectors**

Create `src/lib/data/marketingImages.ts`:

```typescript
import type { CSSProperties } from 'react';
import catalogData from './marketing-images.json';

export interface MarketingImage {
  id: string;
  src: string;
  alt: string;
  usage: string;
  pexelsId: number;
  photographer: string;
  sourceUrl: string;
  license: string;
  downloadedAt: string;
  width: number;
  height: number;
  maxBytes: number;
  quality: number;
  desktopPosition: string;
  mobilePosition: string;
}

const catalog = catalogData as MarketingImage[];
const byId = new Map(catalog.map((image) => [image.id, image]));

export function getMarketingImage(id: string): MarketingImage {
  const image = byId.get(id);
  if (!image) {
    throw new Error(`Unknown marketing image: ${id}`);
  }
  return image;
}

export function marketingImageStyle(image: MarketingImage): CSSProperties {
  return {
    '--marketing-position-mobile': image.mobilePosition,
    '--marketing-position-desktop': image.desktopPosition,
  } as CSSProperties;
}

export const marketingImages = {
  home: {
    hero: getMarketingImage('home-hero'),
    categories: [
      getMarketingImage('home-category-starter'),
      getMarketingImage('home-category-tools'),
      getMarketingImage('home-category-workspace'),
      getMarketingImage('home-category-storage'),
    ],
    process: [
      getMarketingImage('home-process-cut'),
      getMarketingImage('home-process-punch'),
      getMarketingImage('home-process-stitch'),
      getMarketingImage('home-process-finish'),
      getMarketingImage('home-process-create'),
    ],
    gallery: Array.from(
      { length: 8 },
      (_, index) =>
        getMarketingImage(`community-inspiration-${String(index + 1).padStart(2, '0')}`),
    ),
  },
  about: {
    hero: getMarketingImage('about-hero'),
    mission: getMarketingImage('about-mission'),
  },
  learn: {
    hero: getMarketingImage('learn-hero'),
    articles: Array.from(
      { length: 6 },
      (_, index) =>
        getMarketingImage(`learn-article-${String(index + 1).padStart(2, '0')}`),
    ),
  },
  community: {
    hero: getMarketingImage('community-hero'),
    inspiration: Array.from(
      { length: 12 },
      (_, index) =>
        getMarketingImage(`community-inspiration-${String(index + 1).padStart(2, '0')}`),
    ),
  },
} as const;
```

- [ ] **Step 3: Add the responsive focal-position utility**

Append to `src/styles/globals.css`:

```css
.marketing-image {
  object-position: var(--marketing-position-mobile, 50% 50%);
}

@media (min-width: 768px) {
  .marketing-image {
    object-position: var(--marketing-position-desktop, 50% 50%);
  }
}
```

- [ ] **Step 4: Generate the assets**

Run:

```powershell
python scraper/build_marketing_images.py
```

Expected: 32 `built ...` lines and no exception.

If a source CDN request fails, verify the corresponding original Pexels page is still available. Do not silently replace the source; update the catalog only after checking a replacement against the approved warm artisan-documentary direction and recording its exact page, photographer, and ID.

- [ ] **Step 5: Run catalog and TypeScript checks**

Run:

```powershell
python scraper/verify_marketing_images.py
npx tsc --noEmit
```

Expected:

```text
MARKETING IMAGE AUDIT PASSED
```

and TypeScript exits with code 0.

- [ ] **Step 6: Visually inspect representative assets before wiring the UI**

Open these generated files with the local image viewer:

```text
public/images/marketing/home/hero-workbench.webp
public/images/marketing/home/category-storage.webp
public/images/marketing/home/process-stitch.webp
public/images/marketing/about/hero-artisan.webp
public/images/marketing/learn/article-05.webp
public/images/marketing/community/hero-makers.webp
public/images/marketing/community/inspiration-05.webp
public/images/marketing/community/inspiration-11.webp
```

Inspect them for:

- Leathercraft relevance.
- Hands and tools remaining inside the crop.
- No visible logos or watermarks.
- No unsafe-looking tool use.
- No repeated adjacent scenes.

- [ ] **Step 7: Commit the catalog, assets, credits, and focal-position utility**

```powershell
git add -- src/lib/data/marketing-images.json src/lib/data/marketingImages.ts src/styles/globals.css public/images/marketing public/og-image.jpg docs/assets/marketing-photo-credits.md
git commit -m "feat: add licensed local marketing photography"
```

---

### Task 4: Add the Shared Secondary-Page Editorial Hero

**Files:**
- Create: `src/components/ui/EditorialHero.tsx`

- [ ] **Step 1: Add a failing static contract to `scraper/code_audit.py`**

Before the summary block, add:

```python
editorial_hero_path = BASE / "src/components/ui/EditorialHero.tsx"
if not editorial_hero_path.exists():
    issues.append("EditorialHero component missing")
else:
    editorial_hero = editorial_hero_path.read_text(encoding="utf-8")
    for required in ("next/image", "priority", "sizes", "marketingImageStyle", "marketing-image"):
        if required not in editorial_hero:
            issues.append(f"EditorialHero missing {required}")
```

- [ ] **Step 2: Run the audit and verify it fails**

Run:

```powershell
python scraper/code_audit.py
```

Expected: `EditorialHero component missing`.

- [ ] **Step 3: Implement `EditorialHero`**

Create `src/components/ui/EditorialHero.tsx`:

```tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  marketingImageStyle,
  type MarketingImage,
} from '@/lib/data/marketingImages';

interface EditorialHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  image: MarketingImage;
  action?: ReactNode;
  overlayClassName?: string;
}

export default function EditorialHero({
  eyebrow,
  title,
  description,
  image,
  action,
  overlayClassName = 'from-dark-brown/95 via-dark-brown/70 to-dark-brown/30',
}: EditorialHeroProps) {
  return (
    <section className="relative min-h-[440px] overflow-hidden bg-dark-brown text-cream">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority
        sizes="100vw"
        className="marketing-image object-cover"
        style={marketingImageStyle(image)}
      />
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayClassName}`} />
      <div className="relative mx-auto flex min-h-[440px] max-w-7xl items-center px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl"
        >
          <p className="mb-2 text-sm uppercase tracking-[0.2em] text-brass-gold">
            {eyebrow}
          </p>
          <h1 className="mb-4 font-serif text-4xl font-bold md:text-5xl">{title}</h1>
          <p className="max-w-xl text-lg text-cream/75">{description}</p>
          {action && <div className="mt-7">{action}</div>}
        </motion.div>
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Run static checks**

Run:

```powershell
python scraper/code_audit.py
npx tsc --noEmit
```

Expected: the EditorialHero contract passes and TypeScript exits 0.

- [ ] **Step 5: Commit**

```powershell
git add -- src/components/ui/EditorialHero.tsx scraper/code_audit.py
git commit -m "feat: add photographic editorial hero"
```

---

### Task 5: Convert Homepage Hero and Category Cards to Photography

**Files:**
- Modify: `src/components/home/Hero.tsx:3-19,31-53`
- Modify: `src/components/home/FourCategories.tsx:3-34,62-77`
- Modify: `scraper/code_audit.py`

- [ ] **Step 1: Add failing homepage image contracts**

Add checks to `scraper/code_audit.py`:

```python
hero = (BASE / "src/components/home/Hero.tsx").read_text(encoding="utf-8")
categories = (BASE / "src/components/home/FourCategories.tsx").read_text(encoding="utf-8")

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
```

- [ ] **Step 2: Run the audit and verify the new checks fail**

Run:

```powershell
python scraper/code_audit.py
```

Expected: Hero and category image contract issues.

- [ ] **Step 3: Replace the Hero background and hammer**

In `Hero.tsx`:

- Import `Image` from `next/image`.
- Import `marketingImages` and `marketingImageStyle`.
- Remove `Hammer` from the Lucide import.
- Render an absolute `Image` using `marketingImages.home.hero`, `fill`, `priority`, and `sizes="100vw"`.
- Apply the shared `marketing-image` class and `marketingImageStyle` helper.
- Replace the current uniform overlay with a left-heavy brown gradient.
- Remove the circular hammer block.
- Keep the headline, calls to action, particles, scroll indicator, and motion timing.

The image layer must be:

```tsx
<Image
  src={marketingImages.home.hero.src}
  alt={marketingImages.home.hero.alt}
  fill
  priority
  sizes="100vw"
  className="marketing-image object-cover"
  style={marketingImageStyle(marketingImages.home.hero)}
/>
<div className="absolute inset-0 bg-gradient-to-r from-dark-brown/95 via-dark-brown/70 to-dark-brown/20" />
```

- [ ] **Step 4: Replace all four category visual blocks**

Change the category data to pair copy with `marketingImages.home.categories[index]`. Each card must:

- Render `Image fill`.
- Use `sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"`.
- Use `className="marketing-image object-cover"` and `marketingImageStyle(image)`.
- Keep `bg-dark-brown` on each image container as the loading/error fallback.
- Keep the bottom copy gradient.
- Remove `Package`, `Wrench`, `Monitor`, `Archive`, `color`, the inline SVG texture, and the top-right icon.

- [ ] **Step 5: Run checks**

```powershell
python scraper/code_audit.py
npx tsc --noEmit
```

Expected: homepage Hero and category contracts pass; TypeScript exits 0.

- [ ] **Step 6: Commit**

```powershell
git add -- src/components/home/Hero.tsx src/components/home/FourCategories.tsx scraper/code_audit.py
git commit -m "feat: replace homepage placeholders with workshop photography"
```

---

### Task 6: Convert the Process and Homepage Gallery

**Files:**
- Modify: `src/components/home/ProcessTimeline.tsx:3-11,35-82`
- Modify: `src/components/home/MakerGallery.tsx:3-15,35-67`
- Modify: `scraper/code_audit.py`

- [ ] **Step 1: Add failing process and gallery contracts**

Add:

```python
process = (BASE / "src/components/home/ProcessTimeline.tsx").read_text(encoding="utf-8")
maker_gallery = (BASE / "src/components/home/MakerGallery.tsx").read_text(encoding="utf-8")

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
```

- [ ] **Step 2: Run audit and confirm failures**

Run:

```powershell
python scraper/code_audit.py
```

Expected: process and Maker Gallery issues.

- [ ] **Step 3: Replace five process icons with photographs**

Update `STEPS` to contain `image: marketingImages.home.process[index]`. On desktop:

- Use a `relative h-36 w-full overflow-hidden rounded-xl` media block.
- Render `Image fill` with `sizes="20vw"`.
- Apply `bg-charcoal`, `marketing-image`, and `marketingImageStyle(step.image)`.
- Keep the sequence number, title, description, and connecting line.

On mobile:

- Use a `relative h-24 w-28 flex-shrink-0 overflow-hidden rounded-lg` image block.
- Render `Image fill` with `sizes="112px"`.
- Keep the same responsive focal-position helper and dark fallback background.
- Keep text to the right.

Remove the Lucide import and every `step.Icon` render.

- [ ] **Step 4: Make Maker Gallery honest and local**

- Source the eight cards from `marketingImages.home.gallery`.
- Keep the masonry layout and `next/image`.
- Use an aspect-ratio container derived from each catalog entry rather than raw `<img>`.
- Apply `bg-dark-brown`, `marketing-image`, and `marketingImageStyle(image)` to every card.
- Replace fabricated authors with neutral craft labels:

```typescript
const INSPIRATION_LABELS = [
  'Wallet construction',
  'Workbench details',
  'Hand-finished leather',
  'Everyday carry',
  'Card holder details',
  'Tool selection',
  'Workshop organization',
  'Precision handwork',
];
```

- Change the section description to:

```text
Leathercraft details, workspaces, and finished pieces selected to inspire your next project.
```

- Change the CTA to `Explore Maker Inspiration`.

- [ ] **Step 5: Run checks**

```powershell
python scraper/code_audit.py
npx tsc --noEmit
```

Expected: process and gallery contracts pass; TypeScript exits 0.

- [ ] **Step 6: Commit**

```powershell
git add -- src/components/home/ProcessTimeline.tsx src/components/home/MakerGallery.tsx scraper/code_audit.py
git commit -m "feat: add photographic process and inspiration gallery"
```

---

### Task 7: Convert About, Learn, and Community

**Files:**
- Modify: `src/app/about/page.tsx:3-58`
- Modify: `src/app/learn/page.tsx:3-55`
- Modify: `src/app/community/page.tsx:3-62`
- Modify: `scraper/code_audit.py`

- [ ] **Step 1: Add failing scoped-page contracts**

Add:

```python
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
```

- [ ] **Step 2: Run audit and confirm failures**

Run:

```powershell
python scraper/code_audit.py
```

Expected: About, Learn, and Community contract issues.

- [ ] **Step 3: Convert About**

- Import `Image`, `EditorialHero`, and `marketingImages`.
- Remove the hammer from the Lucide import; retain `Heart`, `Users`, and `Globe` as supporting value icons.
- Render `EditorialHero` with `marketingImages.about.hero`.
- Convert the mission section to a two-column desktop layout with the copy and `marketingImages.about.mission`.
- Render the mission photo with `Image fill`, `sizes="(min-width: 1024px) 50vw, 100vw"`, and a fixed aspect ratio.
- Apply `marketing-image` and `marketingImageStyle(marketingImages.about.mission)`.
- Do not identify the photographed person as a founder or employee.

- [ ] **Step 4: Convert Learn**

- Move the six article images from remote URL strings to `marketingImages.learn.articles[index]`.
- Render `EditorialHero` with `marketingImages.learn.hero`.
- Replace raw `<img>` with `Image fill` and `sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"`.
- Apply `marketing-image` and the matching catalog focal-position style.
- Preserve the six current titles, excerpts, levels, read times, and links.
- Remove the unused `LEVELS` constant and unused Lucide imports if they remain unused.

- [ ] **Step 5: Convert Community**

- Render `EditorialHero` with `marketingImages.community.hero`.
- Rename the page heading to `Maker Inspiration`.
- Use twelve local images from `marketingImages.community.inspiration`.
- Render each with `Image fill`, a catalog-derived aspect ratio, `marketing-image`, and the focal-position helper.
- Replace `author`, `likes`, and comment data with twelve neutral titles:

```typescript
const INSPIRATION_TITLES = [
  'Handcrafted wallet study',
  'Tools and material palette',
  'Leather texture and detail',
  'Everyday carry inspiration',
  'Card holder construction',
  'Starter workbench layout',
  'Organized leather studio',
  'Pattern cutting workspace',
  'Awl and stitch precision',
  'Wallet assembly details',
  'Traditional hand stitching',
  'Belt-making craftsmanship',
];
```

- Remove `Heart` and `MessageCircle`.
- Remove the non-functional “Share Your Creation” button from the hero; keep the page focused on inspiration until an upload path exists.

- [ ] **Step 6: Run checks**

```powershell
python scraper/code_audit.py
npx tsc --noEmit
```

Expected: scoped-page contracts pass and TypeScript exits 0.

- [ ] **Step 7: Commit**

```powershell
git add -- src/app/about/page.tsx src/app/learn/page.tsx src/app/community/page.tsx scraper/code_audit.py
git commit -m "feat: add photographic About Learn and Community pages"
```

---

### Task 8: Finalize Audits and Remove Stale Assumptions

**Files:**
- Modify: `scraper/code_audit.py`

- [ ] **Step 1: Replace the stale product-count message**

Change:

```python
print("OK: All 90 product images exist on disk")
```

to:

```python
print(f"OK: All {len(products)} product records reference images on disk")
```

- [ ] **Step 2: Add the final scoped remote-image and OG checks**

Add:

```python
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
    if re.search(r"https?://(?:images\\.unsplash\\.com|images\\.pexels\\.com)", content):
        issues.append(f"Remote runtime image remains in {path.relative_to(BASE)}")

if not (BASE / "public/og-image.jpg").exists():
    issues.append("Missing /og-image.jpg")
else:
    print("OK: Open Graph image exists")
```

- [ ] **Step 3: Run the complete automated verification**

```powershell
python -m unittest discover -s scraper -p "test_*.py" -v
python scraper/verify_products.py
python scraper/verify_marketing_images.py
python scraper/code_audit.py
npx tsc --noEmit
```

Expected:

- All unit tests pass.
- Product verification verdict is `PASS`.
- Marketing image audit is `PASSED`.
- Code audit reports `ALL CHECKS PASSED - NO ISSUES FOUND`.
- TypeScript exits 0.

- [ ] **Step 4: Commit**

```powershell
git add -- scraper/code_audit.py
git commit -m "chore: enforce local marketing image contracts"
```

---

### Task 9: Build and Browser-Verify Desktop and Mobile Rendering

**Files:**
- Verify: `out/`
- Generate temporary artifacts: `output/playwright/marketing-overhaul/*.png`

- [ ] **Step 1: Run a clean production build**

Run:

```powershell
node node_modules/next/dist/bin/next build
```

Expected:

- Exit code 0.
- All static product and content routes are generated.
- No missing-image or module-resolution error.

- [ ] **Step 2: Start the site and open the Homepage**

Use the existing project command:

```powershell
node node_modules/next/dist/bin/next dev -p 3000
```

Open `http://127.0.0.1:3000` in a headed browser.

- [ ] **Step 3: Verify desktop at 1440×1000**

Capture full-page screenshots for:

- `/`
- `/about/`
- `/learn/`
- `/community/`

Save them under `output/playwright/marketing-overhaul/desktop-*.png`.

Inspect:

- Hero text contrast.
- Intentional subject crop.
- Four distinct category scenes.
- Five readable process photos.
- No hammer/category/process SVG placeholder.
- No fabricated community author/like/comment metadata.
- No broken images.

- [ ] **Step 4: Verify mobile at 390×844**

Capture the same routes under `output/playwright/marketing-overhaul/mobile-*.png`.

Inspect:

- Hero subjects remain visible.
- Copy does not cover hands or faces.
- Category cards remain readable.
- Process media cards stack without overflow.
- About mission layout stacks cleanly.
- Learn and Community masonry/grid content does not shift horizontally.

- [ ] **Step 5: Verify loading and network behavior**

In the browser request log:

- Confirm the current page Hero loads immediately.
- Confirm below-the-fold card and gallery images are lazy-loaded.
- Confirm no request is sent to `images.unsplash.com`, `images.pexels.com`, or another image CDN.
- Confirm local image requests return 200.

- [ ] **Step 6: Check the browser console**

Expected: no broken-image, hydration, or runtime errors introduced by this feature.

The pre-existing invalid SVG-property warnings in `PaymentIcons.tsx` are outside this feature’s scope unless they prevent clean verification; record them separately rather than changing payment branding during this task.

- [ ] **Step 7: Do not commit generated screenshots**

Screenshots are review artifacts. Leave them under `output/playwright/marketing-overhaul/` and keep them unstaged.

---

### Task 10: Final Verification and Handoff

**Files:**
- Verify all files from Tasks 1–9.

- [ ] **Step 1: Re-run the final command set from a clean shell**

```powershell
python -m unittest discover -s scraper -p "test_*.py" -v
python scraper/verify_products.py
python scraper/verify_marketing_images.py
python scraper/code_audit.py
npx tsc --noEmit
node node_modules/next/dist/bin/next build
```

Expected: every command exits 0.

- [ ] **Step 2: Verify the final Git scope**

Run:

```powershell
git status --short
git log --oneline -8
```

Confirm:

- Only the explicitly named feature files were added to commits.
- Existing unrelated untracked files were not accidentally staged.
- `output/playwright/` and `.superpowers/` remain unstaged.

- [ ] **Step 3: Review acceptance criteria**

Confirm all of the following:

- No scoped promotional section uses SVG or Lucide icons as its main visual.
- 32 local WebP marketing images and one OG JPEG exist.
- No scoped runtime image URL is remote.
- Attribution and license records are complete.
- Homepage and Community copy does not claim stock photography is a member submission.
- Desktop and mobile screenshots are visually approved.
- Product audit, marketing audit, code audit, TypeScript, and production build pass.

- [ ] **Step 4: Report completion**

Provide:

- A concise summary of changed visual areas.
- The asset and credits paths.
- Verification results.
- Desktop and mobile screenshot paths.
- Any pre-existing warnings that remain.
- The final commit list.
