"""Resolves the repository root, the data root and the folders derived from them."""

import os
from pathlib import Path

from dotenv import load_dotenv

REPOSITORY_ROOT = Path(__file__).resolve().parents[2]
"""Root of the repository (the folder holding pyproject.toml)."""

DEFAULT_DATA_ROOT = REPOSITORY_ROOT / "Data"
"""Data root used when DATA_ROOT is not set."""

FIGURES_ROOT = REPOSITORY_ROOT / "ResearchNotes" / "Figures"
"""Folder for figures referenced from the research notes (committed)."""


def resolve_data_root(override: str | Path | None = None) -> Path:
    """Returns the data root: the override, else DATA_ROOT from the environment or .env, else ./Data.

    Args:
        override: An explicit data root, e.g. a confirmatory root given on the command line.
    """
    if override is not None and str(override) != "":
        return Path(override).resolve()
    load_dotenv(REPOSITORY_ROOT / ".env")
    configured = os.environ.get("DATA_ROOT", "").strip()
    return Path(configured).resolve() if configured else DEFAULT_DATA_ROOT


def results_dir(data_root: Path) -> Path:
    """Returns the folder holding Results.json and its snapshots for a data root."""
    return data_root / "Results"


def figures_dir(data_root: Path) -> Path:
    """Returns where analyses save figures: the notes folder, with a sub-folder for non-default roots.

    Args:
        data_root: The data root the analysis runs on.
    """
    if data_root.resolve() == resolve_data_root().resolve():
        return FIGURES_ROOT
    return FIGURES_ROOT / data_root.name


def locks_dir() -> Path:
    """Returns the machine-wide lock folder (shared by every data root of this repository)."""
    return resolve_data_root() / ".locks"
