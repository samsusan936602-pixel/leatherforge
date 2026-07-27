#!/usr/bin/env python3
import hashlib
import json
import sys
from pathlib import Path

from PIL import Image

BASE = Path(__file__).resolve().parent.parent
REQUIRED = (
    "id",
    "src",
    "alt",
    "usage",
    "pexelsId",
    "photographer",
    "sourceUrl",
    "license",
    "downloadedAt",
    "width",
    "height",
    "maxBytes",
    "quality",
    "desktopPosition",
    "mobilePosition",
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
