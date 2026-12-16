"""Separate layers preserve masters, compositions and every input journal."""
from __future__ import annotations

import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

from PIL import Image

PROJECT = Path(__file__).resolve().parents[1]
SPEC = importlib.util.spec_from_file_location("gears_inventory_v17", PROJECT / "src/consolidate_inventory.py")
inventory = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(inventory)
BIBLE_SPEC = importlib.util.spec_from_file_location("gears_bible_v17", PROJECT / "src/build_bible_markdown.py")
bible = importlib.util.module_from_spec(BIBLE_SPEC)
BIBLE_SPEC.loader.exec_module(bible)


class StageLayerInventoryTests(unittest.TestCase):
    def setUp(self):
        temporary = tempfile.TemporaryDirectory()
        self.addCleanup(temporary.cleanup)
        self.root = Path(temporary.name)
        root_patch = patch.object(inventory, "ROOT", self.root)
        root_patch.start()
        self.addCleanup(root_patch.stop)
        bible_root_patch = patch.object(bible, "ROOT", self.root)
        bible_root_patch.start()
        self.addCleanup(bible_root_patch.stop)
        for path, value in {
            "data/roster.json": [], "data/bosses.json": [],
            "data/stages.json": [{"id": "stage_fixture", "name": "Fixture stage"}],
            "production/asset_registry.json": {"assets": []},
            "production/history/initial_2026-11-19/assets_manifest.json": [],
        }.items():
            inventory.write_json(self.root / path, value)
        template = self.root / "src/gallery_template.html"
        template.parent.mkdir(parents=True)
        template.write_text((PROJECT / "src/gallery_template.html").read_text(encoding="utf-8"), encoding="utf-8")

    def add_image(self, name, purpose="stage_layer", role="far", composition="fixture_v17", priority=47):
        relative = f"assets/fixtures/{name}.png"
        path = self.root / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        # Tiny technical fixture; never included in the production assets.
        image = Image.new("RGBA", (8, 8), (0, 0, 0, 0))
        image.putpixel((4, 4), (255, 255, 255, 255))
        image.save(path)
        record = {
            "subject_id": "stage_fixture", "category": "stage", "asset_path": relative,
            "purpose": purpose, "layer_role": role, "composition_id": composition,
            "variant": "Fixture edition", "selection_priority": priority,
            "status": "generated_reference_pending_validation", "pass_date": "2026-12-14",
        }
        inventory.write_json(self.root / f"data/generation_v17/{name}.json", record)
        return relative

    def coverage(self):
        result = inventory.build_inventory(report_suffix="V17")
        coverage = inventory.read_json(self.root / "production/coverage.json")
        return result, coverage["stages"][0]

    def test_isolated_layers_never_fill_or_override_a_master(self):
        self.add_image("far", priority=999)
        result, stage = self.coverage()
        self.assertFalse(stage["has_visual_reference"])
        self.assertIsNone(stage["selected_path"])
        self.assertEqual(result["missing"]["stages"], ["stage_fixture"])
        self.assertEqual(stage["parallax_layer_count"], 1)
        master = self.add_image("master", purpose="stage_master", priority=1)
        result, stage = self.coverage()
        self.assertEqual(stage["selected_path"], master)
        self.assertEqual(result["totals"]["stage_master_png_files"], 1)
        self.assertEqual(result["totals"]["stage_layer_png_files"], 1)

    def test_complete_composition_counts_six_roles_without_duplicates_or_qa_promotion(self):
        master = self.add_image("master", purpose="stage_master")
        for role in inventory.STAGE_LAYER_ROLES:
            self.add_image(role, role=role)
        self.add_image("another_far", role="far", priority=48)
        result, stage = self.coverage()
        self.assertEqual(stage["selected_path"], master)
        self.assertEqual(stage["parallax_layer_count"], 6)
        self.assertEqual(stage["parallax_status"], "separate_layers_complete_candidate")
        self.assertEqual(stage["parallax_composition_id"], "fixture_v17")
        self.assertEqual(result["totals"]["stage_png_files"], 8)
        self.assertEqual(result["totals"]["stage_layer_png_files"], 7)
        self.assertEqual(result["totals"]["stages_with_six_layer_candidates"], 1)
        self.assertFalse(stage["canonical_fidelity_validated"])
        legacy = inventory.read_json(self.root / "data/assets_manifest.json")
        self.assertEqual(sum(row["category"] == "Calque de décor" for row in legacy), 7)
        self.assertTrue(all(not row["canonical_fidelity_validated"] for row in legacy))

    def test_roles_from_distinct_compositions_do_not_make_a_complete_set(self):
        for index, role in enumerate(inventory.STAGE_LAYER_ROLES):
            self.add_image(role, role=role, composition="set_a" if index < 3 else "set_b")
        result, stage = self.coverage()
        self.assertEqual(stage["parallax_layer_count"], 3)
        self.assertEqual(stage["parallax_status"], "separate_layers_partial_candidate")
        self.assertEqual(result["totals"]["stages_with_six_layer_candidates"], 0)
        self.add_image("invalid", role="unrecognized")
        with self.assertRaisesRegex(ValueError, "Invalid stage layer"):
            inventory.build_inventory(report_suffix="V17")

    def stage_record_coverage(self):
        self.add_image("floor", role="floor")
        self.add_image("mid", role="mid")
        self.coverage()
        coverage = inventory.read_json(self.root / "production/coverage.json")
        self.assertEqual(coverage["stages"][0]["last_generation_attempt"]["record"],
                         "data/generation_v17/mid.json")
        bible.verify_current_records(coverage)
        return coverage

    def test_journal_index_keeps_legacy_records_without_changing_last_attempt(self):
        archive = self.root / "data/generation_v2/prompts.json"
        inventory.write_json(archive, [{"prompt": "Historical list-shaped journal"}])
        coverage = self.stage_record_coverage()
        self.assertEqual(coverage["schema_version"], "1.4")
        expected_paths = {"data/generation_v2/prompts.json", "data/generation_v17/floor.json",
                          "data/generation_v17/mid.json"}
        self.assertEqual(set(coverage["generation_records"]), expected_paths)
        for relative in expected_paths:
            self.assertEqual(coverage["generation_records"][relative],
                             inventory.hashlib.sha256((self.root / relative).read_bytes()).hexdigest())

    def test_editing_non_last_stage_journal_requires_reconsolidation(self):
        coverage = self.stage_record_coverage()
        record_path = self.root / "data/generation_v17/floor.json"
        record = inventory.read_json(record_path)
        record["composition_id"] = "corrected_composition"
        record["pass_date"] = "2026-12-15"
        inventory.write_json(record_path, record)
        with self.assertRaisesRegex(ValueError, "Coverage is stale for generation record data/generation_v17/floor.json"):
            bible.verify_current_records(coverage)
        self.coverage()
        refreshed = inventory.read_json(self.root / "production/coverage.json")
        self.assertEqual(refreshed["snapshot_date"], "2026-12-15")
        self.assertEqual(refreshed["stages"][0]["last_generation_attempt"],
                         coverage["stages"][0]["last_generation_attempt"])
        bible.verify_current_records(refreshed)

    def test_removing_non_last_stage_journal_requires_reconsolidation(self):
        coverage = self.stage_record_coverage()
        (self.root / "data/generation_v17/floor.json").unlink()
        with self.assertRaisesRegex(ValueError, "record set changed .*removed:.*floor.json"):
            bible.verify_current_records(coverage)

    def test_added_journal_or_missing_current_index_cannot_bypass_freshness(self):
        coverage = self.stage_record_coverage()
        index = coverage.pop("generation_records")
        with self.assertRaisesRegex(ValueError, "generation_records index is required"):
            bible.verify_current_records(coverage)
        coverage["generation_records"] = index
        inventory.write_json(self.root / "data/generation_v17/new_research.json", {"notes": "No image or subject yet"})
        with self.assertRaisesRegex(ValueError, "record set changed .*added:.*new_research.json"):
            bible.verify_current_records(coverage)


if __name__ == "__main__":
    unittest.main()
