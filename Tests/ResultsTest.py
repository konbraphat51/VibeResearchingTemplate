"""Tests for the result store: provenance, snapshots, staleness and comparison."""

from pathlib import Path
from typing import Any

from ResearchKit.Analysis import Analysis, AnalysisContext
from ResearchKit.Results import ResultStore, compare_results


class _Toy(Analysis):
    analysis_id = "RQ999"
    title = "Toy"

    def run(self, context: AnalysisContext) -> dict[str, Any]:
        return {"estimate": 1.0}


def test_save_record_keeps_values_and_provenance(tmp_path: Path) -> None:
    store = ResultStore(tmp_path / "Results")
    store.save_record(_Toy, {"estimate": 0.5, "ci": (0.1, 0.9)}, tmp_path)
    record = store.load()["RQ999"]
    assert record["values"] == {"estimate": 0.5, "ci": [0.1, 0.9]}
    assert record["provenance"]["module_hash"]
    assert record["provenance"]["data_root"] == str(tmp_path)


def test_stale_lists_missing_and_changed_code(tmp_path: Path) -> None:
    store = ResultStore(tmp_path / "Results")
    assert store.stale({"RQ999": _Toy}) == ["RQ999"]
    store.save_record(_Toy, {"estimate": 0.5}, tmp_path)
    assert store.stale({"RQ999": _Toy}) == []


def test_snapshot_copies_results(tmp_path: Path) -> None:
    store = ResultStore(tmp_path / "Results")
    store.save_record(_Toy, {"estimate": 0.5}, tmp_path)
    snapshot = store.snapshot("before-fix")
    assert snapshot.name.endswith("_before-fix.json")
    assert "RQ999" in snapshot.read_text(encoding="utf-8")


def test_compare_flags_sign_flip_significance_and_large_change() -> None:
    old = {"RQ1": {"values": {"beta": 0.4, "p": 0.01, "n": 100, "or": 2.0, "label": "a"}}}
    new = {"RQ1": {"values": {"beta": -0.2, "p": 0.20, "n": 101, "or": 3.0, "extra": 1}}}
    kinds = {change.key: change.kind for change in compare_results(old, new)}
    assert kinds == {"beta": "sign flip", "p": "significance", "or": "large change", "label": "removed", "extra": "added"}


def test_compare_reports_no_change_for_identical_results() -> None:
    results = {"RQ1": {"values": {"beta": [0.1, 0.2]}}}
    assert compare_results(results, results) == []
