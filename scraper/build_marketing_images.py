#!/usr/bin/env python3
import io
import json
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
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
    image = Image.open(io.BytesIO(data)).convert("RGB")
    image.load()
    return image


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


def download_sources(entries: list[dict]) -> dict[int, Image.Image]:
    ids = sorted({entry["pexelsId"] for entry in entries})
    images: dict[int, Image.Image] = {}
    with ThreadPoolExecutor(max_workers=min(8, len(ids))) as executor:
        futures = {executor.submit(download_image, image_id): image_id for image_id in ids}
        for future in as_completed(futures):
            image_id = futures[future]
            images[image_id] = future.result()
            print(f"downloaded {image_id}")
    return images


def main() -> int:
    entries = json.loads(CATALOG.read_text(encoding="utf-8"))
    cache = download_sources(entries)
    for entry in entries:
        build_from_image(
            source=cache[entry["pexelsId"]],
            target=BASE / "public" / entry["src"].lstrip("/"),
            width=entry["width"],
            height=entry["height"],
            quality=entry["quality"],
            max_bytes=entry["maxBytes"],
            focal=parse_position(entry["desktopPosition"]),
        )
        print(f"built {entry['id']}")

    with Image.open(BASE / "public/images/marketing/home/hero-workbench.webp") as hero:
        og = ImageOps.fit(
            hero.convert("RGB"),
            (1200, 630),
            method=Image.Resampling.LANCZOS,
        )
        og.save(BASE / "public/og-image.jpg", "JPEG", quality=86, optimize=True)
    write_credits(entries)
    return 0


if __name__ == "__main__":
    sys.exit(main())
