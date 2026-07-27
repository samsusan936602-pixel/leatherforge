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
            "mobilePosition": "60% 50%",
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
