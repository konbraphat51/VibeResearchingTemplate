"""Stop hook: reminds Claude once when changes are left uncommitted.

Blocks the stop once with a reason; when stop_hook_active is set, Claude is already continuing
because of this hook, so it exits 0 to avoid a loop. Fails open on any internal error.
"""

from __future__ import annotations

import json
import sys

from HookCommon import project_root, read_payload, run_git

MAX_LISTED = 10
"""Paths listed in the reminder."""


def main() -> int:
    """Prints a one-time block decision when there are uncommitted changes; always returns 0."""
    payload = read_payload()
    if payload.get("stop_hook_active"):
        return 0
    lines = [line for line in run_git(["status", "--porcelain"], project_root(payload)).splitlines() if line.strip()]
    if not lines:
        return 0
    listed = [f"  {line}" for line in lines[:MAX_LISTED]]
    if len(lines) > MAX_LISTED:
        listed.append(f"  ... ({len(lines) - MAX_LISTED} more)")
    reason = "\n".join(
        [
            f"{len(lines)} uncommitted change(s) remain (Stop hook reminder, shown once):",
            *listed,
            "Commit finished, checked units granularly (research notes with resn:). If the work is unfinished, the changes are not yours, or the user asked not to commit, say so in one line and stop. Never push without the user's instruction.",
        ]
    )
    print(json.dumps({"decision": "block", "reason": reason}))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:  # a hook must fail open
        sys.exit(0)
