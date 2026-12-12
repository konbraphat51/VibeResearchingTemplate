"""Stores analysis results with provenance, and snapshots, compares and checks them for staleness."""

import hashlib
import inspect
import json
import math
import subprocess
from dataclasses import dataclass
from datetime import UTC, datetime
from pathlib import Path
from typing import Any

from ResearchKit.Analysis import Analysis
from ResearchKit.FileLock import hold_lock
from ResearchKit.Paths import REPOSITORY_ROOT

RESULTS_FILE = "Results.json"
"""File name of the result store inside a results folder."""

LARGE_CHANGE = 0.10
"""Relative change of a value reported as large by compare."""

ALPHA = 0.05
"""Significance level used by compare to flag p-values that cross it."""


@dataclass(frozen=True)
class Change:
    """One difference between two result files.

    Attributes:
        analysis_id: The analysis whose value changed.
        key: Dotted path of the value inside the analysis values.
        kind: One of "sign flip", "significance", "large change", "added", "removed", "changed".
        old: Value before.
        new: Value after.
    """

    analysis_id: str
    key: str
    kind: str
    old: Any
    new: Any


def module_hash(analysis: type[Analysis]) -> str:
    """Returns a short SHA-256 of the source file that defines an analysis."""
    source_file = inspect.getsourcefile(analysis)
    if source_file is None:
        return ""
    return hashlib.sha256(Path(source_file).read_bytes()).hexdigest()[:16]


def git_provenance() -> dict[str, Any]:
    """Returns the current commit and whether Src has uncommitted or untracked changes."""
    commit = _git(["rev-parse", "--short=12", "HEAD"])
    status = _git(["status", "--porcelain", "--", "Src"])
    return {"commit": commit, "dirty": bool(status)}


class ResultStore:
    """The Results.json of one data root: analysis_id -> {title, values, provenance}."""

    def __init__(self, results_dir: Path) -> None:
        """Opens the store in a results folder (created on first write)."""
        self.results_dir = results_dir
        self.path = results_dir / RESULTS_FILE

    def load(self) -> dict[str, Any]:
        """Returns every stored record, or an empty dict when nothing was stored yet."""
        return load_results(self.path)

    def save_record(self, analysis: type[Analysis], values: dict[str, Any], data_root: Path) -> dict[str, Any]:
        """Stores the values of one run with its provenance and returns the stored record.

        Args:
            analysis: The analysis class that produced the values.
            values: JSON-serializable values returned by Analysis.run.
            data_root: The data root the analysis ran on.
        """
        record = {
            "title": analysis.title,
            "values": _to_jsonable(values),
            "provenance": {
                **git_provenance(),
                "time": datetime.now(UTC).isoformat(timespec="seconds"),
                "module": analysis.__module__,
                "module_hash": module_hash(analysis),
                "data_root": str(data_root),
            },
        }
        self.results_dir.mkdir(parents=True, exist_ok=True)
        with hold_lock(self.results_dir / f"{RESULTS_FILE}.lock", poll_seconds=0.2):
            records = self.load()
            records[analysis.analysis_id] = record
            temporary = self.path.with_suffix(".tmp")
            temporary.write_text(json.dumps(records, ensure_ascii=False, indent=2, sort_keys=True), encoding="utf-8")
            temporary.replace(self.path)
        return record

    def snapshot(self, label: str) -> Path:
        """Copies Results.json to Snapshots/Results_<UTC time>_<label>.json and returns the copy's path."""
        snapshots = self.results_dir / "Snapshots"
        snapshots.mkdir(parents=True, exist_ok=True)
        stamp = datetime.now(UTC).strftime("%Y%m%dT%H%M%SZ")
        target = snapshots / f"Results_{stamp}_{label}.json"
        target.write_text(json.dumps(self.load(), ensure_ascii=False, indent=2, sort_keys=True), encoding="utf-8")
        return target

    def stale(self, analyses: dict[str, type[Analysis]]) -> list[str]:
        """Returns IDs whose stored result is missing or was produced by a different module source."""
        records = self.load()
        outdated: list[str] = []
        for analysis_id, analysis in analyses.items():
            record = records.get(analysis_id)
            if record is None or record["provenance"].get("module_hash") != module_hash(analysis):
                outdated.append(analysis_id)
        return outdated


def load_results(path: Path) -> dict[str, Any]:
    """Reads a Results.json or snapshot file; returns an empty dict when it does not exist."""
    if not path.exists():
        return {}
    loaded: dict[str, Any] = json.loads(path.read_text(encoding="utf-8"))
    return loaded


def compare_results(old: dict[str, Any], new: dict[str, Any]) -> list[Change]:
    """Lists the differences between two result files, most important kinds first.

    Flags sign flips, p-values that cross ALPHA (keys named p, p_value or ending in _p), relative changes above LARGE_CHANGE, and added or removed values.

    Args:
        old: Records before (e.g. a snapshot).
        new: Records after.
    """
    changes: list[Change] = []
    for analysis_id in sorted(set(old) | set(new)):
        old_values = _flatten(old.get(analysis_id, {}).get("values", {}))
        new_values = _flatten(new.get(analysis_id, {}).get("values", {}))
        for key in sorted(set(old_values) | set(new_values)):
            kind = _classify(key, old_values.get(key), new_values.get(key), key in old_values, key in new_values)
            if kind is not None:
                changes.append(Change(analysis_id, key, kind, old_values.get(key), new_values.get(key)))
    order = ["sign flip", "significance", "large change", "removed", "added", "changed"]
    return sorted(changes, key=lambda change: (order.index(change.kind), change.analysis_id, change.key))


def _classify(key: str, old: Any, new: Any, had_old: bool, has_new: bool) -> str | None:
    """Returns the kind of change of one value, or None when it did not change."""
    if not had_old:
        return "added"
    if not has_new:
        return "removed"
    if old == new:
        return None
    if not (_is_number(old) and _is_number(new)):
        return "changed"
    leaf = key.rsplit(".", 1)[-1].lower()
    if leaf in {"p", "p_value", "pvalue"} or leaf.endswith("_p"):
        return "significance" if (old < ALPHA) != (new < ALPHA) else None
    if old != 0 and new != 0 and (old > 0) != (new > 0):
        return "sign flip"
    scale = max(abs(old), abs(new))
    return "large change" if scale > 0 and abs(new - old) / scale > LARGE_CHANGE else None


def _flatten(values: Any, prefix: str = "") -> dict[str, Any]:
    """Flattens nested dicts and lists into {dotted.key: leaf value}."""
    items: list[tuple[str, Any]]
    if isinstance(values, dict):
        items = [(str(key), item) for key, item in values.items()]
    elif isinstance(values, list):
        items = [(str(index), item) for index, item in enumerate(values)]
    else:
        return {prefix: values}
    flat: dict[str, Any] = {}
    for key, item in items:
        flat.update(_flatten(item, f"{prefix}.{key}" if prefix else str(key)))
    return flat


def _is_number(value: Any) -> bool:
    """Returns True for finite ints and floats (not bools)."""
    return isinstance(value, int | float) and not isinstance(value, bool) and math.isfinite(value)


def _to_jsonable(value: Any) -> Any:
    """Converts numpy-like scalars and arrays (anything with item() or tolist()) to plain JSON values."""
    if isinstance(value, dict):
        return {str(key): _to_jsonable(item) for key, item in value.items()}
    if isinstance(value, list | tuple):
        return [_to_jsonable(item) for item in value]
    if hasattr(value, "tolist"):
        return _to_jsonable(value.tolist())
    if hasattr(value, "item"):
        return value.item()
    if isinstance(value, float) and not math.isfinite(value):
        return None
    return value


def _git(arguments: list[str]) -> str:
    """Runs a git command in the repository and returns its output, or an empty string on failure."""
    try:
        done = subprocess.run(["git", *arguments], cwd=REPOSITORY_ROOT, capture_output=True, text=True, encoding="utf-8", timeout=30, check=False)
    except (OSError, subprocess.TimeoutExpired):
        return ""
    return done.stdout.strip()
