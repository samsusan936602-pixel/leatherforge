#!/usr/bin/env python3
"""Add loading=lazy to all <img> tags that don't already have it."""
import re
from pathlib import Path

src_dir = Path("src")
updated = 0
for f in src_dir.rglob("*.tsx"):
    content = f.read_text(encoding="utf-8")
    original = content
    # Add loading="lazy" to img tags that don't have it
    def add_lazy(m):
        tag = m.group(0)
        if "loading=" in tag:
            return tag
        return tag.replace("<img", '<img loading="lazy"', 1)
    content = re.sub(r"<img[^>]*?/?>", add_lazy, content)
    if content != original:
        f.write_text(content, encoding="utf-8")
        updated += 1
        print(f"Updated: {f}")

print(f"Total files updated: {updated}")
