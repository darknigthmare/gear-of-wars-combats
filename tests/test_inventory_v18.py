"""A fixed drawing anchor is preserved without rewriting pixels or floor data."""
import hashlib
import unittest

import test_inventory_v17 as fixtures


class LayerRegistrationTests(unittest.TestCase):
    setUp = fixtures.StageLayerInventoryTests.setUp
    add_image = fixtures.StageLayerInventoryTests.add_image
    coverage = fixtures.StageLayerInventoryTests.coverage

    def test_registration_survives_journal_manifest_and_coverage(self):
        mid = self.add_image("mid", role="mid")
        floor = self.add_image("floor", role="floor")
        before = {p: hashlib.sha256((self.root / p).read_bytes()).hexdigest()
                  for p in (mid, floor)}
        record_path = self.root / "data/generation_v17/mid.json"
        record = fixtures.inventory.read_json(record_path)
        record.update(registration_offset_y=-55, parallax_y=0, floor_anchor_y=545)
        fixtures.inventory.write_json(record_path, record)
        self.coverage()
        manifest = fixtures.inventory.read_json(self.root / "production/asset_manifest.json")
        layer = next(item for item in manifest["assets"] if item["path"] == mid)
        self.assertEqual(layer["registration_offset_y"], -55)
        self.assertEqual(layer["parallax_y"], 0)
        self.assertEqual(layer["floor_anchor_y"], 545)
        coverage = fixtures.inventory.read_json(self.root / "production/coverage.json")
        roles = {item["role"]: item for item in coverage["stages"][0]["parallax_layers"]}
        self.assertEqual(roles["mid"]["registration_offset_y"], -55)
        self.assertEqual(roles["floor"].get("registration_offset_y", 0), 0)
        self.assertEqual(before, {p: hashlib.sha256((self.root / p).read_bytes()).hexdigest()
                                  for p in (mid, floor)})


if __name__ == "__main__":
    unittest.main()
