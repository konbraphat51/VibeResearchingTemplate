"""Synthetic-data tests for RQXXX (TEMPLATE_TITLE)."""

import pytest

from ResearchKit.Analyses.RqXXXTemplateName import estimate


@pytest.mark.skip(reason="Replace with a synthetic sample with a known effect")
def test_estimate_recovers_a_known_effect() -> None:
    rows: list[dict[str, object]] = []
    result = estimate(rows)
    assert result["n"] == len(rows)


@pytest.mark.skip(reason="Replace with an empty or degenerate sample")
def test_estimate_handles_empty_groups_and_missing_ids() -> None:
    estimate([])
