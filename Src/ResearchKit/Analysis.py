"""Base class and run context for research-question analyses."""

from abc import ABC, abstractmethod
from dataclasses import dataclass
from pathlib import Path
from typing import Any, ClassVar

SEED = 334
"""The only seed used in this repository (CLAUDE.md §3 rule 9)."""


@dataclass(frozen=True)
class AnalysisContext:
    """Everything an analysis may depend on besides its own code.

    Attributes:
        data_root: Root of the data the analysis reads.
        figures_dir: Folder to save figures into.
        seed: Seed for every random draw, so runs are reproducible.
    """

    data_root: Path
    figures_dir: Path
    seed: int = SEED


class Analysis(ABC):
    """One research question. Subclasses in ResearchKit.Analyses are discovered automatically.

    Attributes:
        analysis_id: Stable ID such as "RQ001"; never reused.
        title: Short plain title, the same as in ResearchNotes/ResearchQuestions.md and the RQ's section in ResearchNotes/Rqs/.
    """

    analysis_id: ClassVar[str]
    title: ClassVar[str]

    @abstractmethod
    def run(self, context: AnalysisContext) -> dict[str, Any]:
        """Runs the analysis and returns JSON-serializable values (estimates, intervals, n, p).

        Args:
            context: Data root, figure folder and seed for this run.
        """
