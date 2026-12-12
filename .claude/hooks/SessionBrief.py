"""SessionStart hook: prints the git state, held analysis slots and the research state so a session starts oriented.

Never fails the session: any error prints nothing.
"""

from __future__ import annotations

import contextlib
import sys
from pathlib import Path

from HookCommon import project_root, read_payload, run_git

STATE_HEADINGS = ("## Current state", "## 現在の状況")
"""Headings of the state section in ResearchNotes/ResearchOverview.md (English or Japanese notes)."""

MAX_STATE_LINES = 20
"""Lines of the state section to print."""


def read_state(root: Path) -> list[str]:
    """Returns a title line and the lines of the current-state section of the research overview."""
    overview = root / "ResearchNotes" / "ResearchOverview.md"
    if not overview.exists():
        return []
    lines = overview.read_text(encoding="utf-8").splitlines()
    heading = next((line for line in lines if line.strip() in STATE_HEADINGS), None)
    if heading is None:
        return []
    start = lines.index(heading) + 1
    section = [f"ResearchOverview.md / {heading.removeprefix('## ').strip()}:"]
    for line in lines[start:]:
        if line.startswith("## "):
            break
        if line.strip() and not line.startswith("<!--"):
            section.append(line)
    return section[: MAX_STATE_LINES + 1]


def data_root(root: Path) -> Path:
    """Returns DATA_ROOT from .env when set, else ./Data (mirrors ResearchKit.Paths without importing it)."""
    env_file = root / ".env"
    if env_file.exists():
        for line in env_file.read_text(encoding="utf-8").splitlines():
            key, _, value = line.partition("=")
            if key.strip() == "DATA_ROOT" and value.strip():
                return Path(value.strip().strip('"'))
    return root / "Data"


def main() -> None:
    """Prints a short orientation for the new session."""
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    root = project_root(read_payload())
    branch = run_git(["status", "-sb"], root).splitlines()
    changes = len(branch) - 1 if branch else 0
    print(f"git: {branch[0] if branch else '?'} ({changes} uncommitted path(s))")
    locks = data_root(root) / ".locks"
    held = sorted(path.name for path in locks.glob("*.lock")) if locks.exists() else []
    print(f"held analysis slots: {', '.join(held) if held else 'none'}")
    state = read_state(root)
    if state:
        print("\n".join(state))


if __name__ == "__main__":
    with contextlib.suppress(Exception):  # a hook must fail open
        main()
    sys.exit(0)
