#!/usr/bin/env python3
"""Download recognizable payment brand marks for the storefront footer."""

from pathlib import Path
from urllib.request import Request, urlopen


BASE = Path(__file__).parent.parent
OUTPUT_DIR = BASE / "public/images/payment"

PAYMENT_MARKS = {
    "visa.svg": "https://cdn.simpleicons.org/visa/1A1F71",
    "mastercard.svg": "https://cdn.simpleicons.org/mastercard/EB001B",
    "american-express.svg": "https://cdn.simpleicons.org/americanexpress/006FCF",
    "discover.svg": "https://cdn.simpleicons.org/discover/FF6000",
    "paypal.svg": "https://cdn.simpleicons.org/paypal/003087",
    "apple-pay.svg": "https://cdn.simpleicons.org/applepay/000000",
    "google-pay.svg": "https://cdn.simpleicons.org/googlepay/4285F4",
}


def main() -> None:
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    for filename, url in PAYMENT_MARKS.items():
        request = Request(url, headers={"User-Agent": "LeatherForge/1.0"})
        with urlopen(request, timeout=30) as response:
            payload = response.read()
        if b"<svg" not in payload:
            raise RuntimeError(f"{filename} did not return SVG content")
        (OUTPUT_DIR / filename).write_bytes(payload)
        print(f"built {filename}")


if __name__ == "__main__":
    main()
