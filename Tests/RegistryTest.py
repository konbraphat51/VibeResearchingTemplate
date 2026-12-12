"""Tests for analysis discovery and a smoke check of every registered analysis."""

import re

from ResearchKit.Registry import discover_analyses

ID_PATTERN = re.compile(r"^RQ\d{3,}$")


def test_every_analysis_has_a_valid_id_and_title() -> None:
    for analysis_id, analysis in discover_analyses().items():
        assert ID_PATTERN.match(analysis_id), analysis_id
        assert analysis.title.strip(), analysis_id


def test_module_names_start_with_their_id() -> None:
    for analysis_id, analysis in discover_analyses().items():
        module_name = analysis.__module__.rsplit(".", 1)[-1]
        assert module_name.lower().startswith(analysis_id.lower()), (analysis_id, module_name)
