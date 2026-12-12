"""PreToolUse hook: blocks edits and commands that repeat known mistakes.

Exit code 2 blocks the call and shows the reason to Claude. Add a rule whenever a defect class
from Docs/AnalysisGotchas.md can be matched by a pattern. Fails open on any internal error.
"""

from __future__ import annotations

import re
import sys

from HookCommon import normalize_path, read_payload, tool_input

CENTRAL_DOCUMENTS = ("ResearchOverview", "ResearchQuestions", "AnalysisResults", "PaperThemes", "Literature", "DataSources", "PendingReruns")
"""Central documents that must be updated in place, never copied into dated files."""

DATED_COPY = re.compile(r"ResearchNotes/(?:.*/)?\d{8}_[^/]*(?:" + "|".join(CENTRAL_DOCUMENTS) + r")[^/]*\.md$")
"""A new dated file whose name repeats a central document."""

PYTHON_RULES: tuple[tuple[re.Pattern[str], str], ...] = (
    # (pattern, reason) checked against new Python content; add project-specific defect patterns here
)
"""(pattern, reason) pairs checked against Python text written by Edit/Write."""

BASH_RULES: tuple[tuple[re.Pattern[str], str], ...] = (
    (re.compile(r"git\s+push\b.*(--force\b|-f\b|--force-with-lease)"), "Force-push is not allowed in this repository."),
    (re.compile(r"research\s+analyze\b.*--no-lock"), "Real-data runs must use the slot lock; --no-lock is for tests and synthetic data only. If this is synthetic data, run it from a test instead."),
)
"""(pattern, reason) pairs checked against Bash and PowerShell commands."""


def check_edit(arguments: dict[str, object]) -> str | None:
    """Returns the reason to block an Edit/Write call, or None."""
    path = normalize_path(str(arguments.get("file_path", "")))
    if DATED_COPY.search(path):
        return "Central research documents are single files updated in place (CLAUDE.md §2). " "Add the entry to the existing ResearchNotes/<Document>.md instead of creating a dated copy."
    if path.endswith(".py") and not path.endswith("GuardEdits.py"):
        text = str(arguments.get("new_string") or arguments.get("content") or "")
        for pattern, reason in PYTHON_RULES:
            if pattern.search(text):
                return reason
    return None


def check_command(arguments: dict[str, object]) -> str | None:
    """Returns the reason to block a shell command, or None."""
    command = str(arguments.get("command", ""))
    for pattern, reason in BASH_RULES:
        if pattern.search(command):
            return reason
    return None


def main() -> int:
    """Returns 2 with a reason on stderr when the pending call breaks a rule, else 0."""
    payload = read_payload()
    tool = str(payload.get("tool_name", ""))
    arguments = tool_input(payload)
    if tool in ("Edit", "Write", "MultiEdit"):
        reason = check_edit(arguments)
    elif tool in ("Bash", "PowerShell"):
        reason = check_command(arguments)
    else:
        reason = None
    if reason:
        print(f"Blocked by .claude/hooks/GuardEdits.py: {reason}", file=sys.stderr)
        return 2
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:  # a hook must fail open
        sys.exit(0)
