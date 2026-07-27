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
