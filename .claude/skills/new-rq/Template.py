"""RQXXX: TEMPLATE_TITLE. See its section in ResearchNotes/Rqs/ (ten RQs per file) for the question and hypotheses."""

from typing import Any

from ResearchKit.Analysis import Analysis, AnalysisContext


class TemplateName(Analysis):
    """RQXXX: TEMPLATE_TITLE."""

    analysis_id = "RQXXX"
    title = "TEMPLATE_TITLE"

    def run(self, context: AnalysisContext) -> dict[str, Any]:
        """Loads the sample, fits the model and returns estimates with intervals and sample sizes.

        Args:
            context: Data root, figure folder and seed.
        """
        rows = load_sample(context)
        return estimate(rows)


def load_sample(context: AnalysisContext) -> list[dict[str, Any]]:
    """Returns the analysis sample; apply every exclusion here and nowhere else.

    Args:
        context: Data root to read from.
    """
    raise NotImplementedError("Read the sample from context.data_root")


def estimate(rows: list[dict[str, Any]]) -> dict[str, Any]:
    """Returns the main estimate, its 95% interval, the sample size and robustness checks.

    Args:
        rows: The analysis sample, one row per unit of analysis.
    """
    raise NotImplementedError("Fit the model; return e.g. {'estimate': ..., 'ci': [lo, hi], 'n': ..., 'p': ...}")
