"""PreToolUse hook (Bash): blocks long heredocs and heredocs with non-ASCII text, which break in Git Bash.

Exit code 2 blocks the call; exits 0 otherwise, also on any internal failure.
"""

from __future__ import annotations

import re
import sys

from HookCommon import read_payload, tool_input

MAX_BODY_LINES = 200
"""Longest heredoc body allowed."""

MAX_NON_ASCII_BODY_LINES = 30
"""Longest heredoc body allowed when it contains non-ASCII characters (e.g. Japanese)."""

HEREDOC = re.compile(r"(?<![\w)\]<])<<(?!<)(-?)[ \t]*\\?(['\"]?)([A-Za-z_][\w.-]*)\2")
"""Heredoc operator: <<WORD, <<-WORD, << 'WORD', <<"WORD"."""


def heredoc_bodies(command: str) -> list[list[str]]:
    """Returns the body lines of every heredoc in a command."""
    lines = command.splitlines()
    bodies: list[list[str]] = []
    index = 0
    while index < len(lines):
        pending = [(match.group(1) == "-", match.group(3)) for match in HEREDOC.finditer(lines[index])]
        index += 1
        for strips_tabs, delimiter in pending:
            body: list[str] = []
            while index < len(lines):
                line = lines[index].lstrip("\t") if strips_tabs else lines[index]
                index += 1
                if line.rstrip("\r") == delimiter:
                    break
                body.append(line)
            bodies.append(body)
    return bodies


def main() -> int:
    """Returns 2 when a heredoc is too long for its content, else 0."""
    command = tool_input(read_payload()).get("command")
    if not isinstance(command, str) or "<<" not in command:
        return 0
    for body in heredoc_bodies(command):
        non_ascii = any(not line.isascii() for line in body)
        limit = MAX_NON_ASCII_BODY_LINES if non_ascii else MAX_BODY_LINES
        if len(body) > limit:
            kind = "non-ASCII " if non_ascii else ""
            print(f"Blocked: a {kind}heredoc body has {len(body)} lines (limit {limit}). Write the content with the Write tool (to the file itself, or to a script in the session scratchpad) and run that file instead.", file=sys.stderr)
            return 2
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception:  # a hook must fail open
        sys.exit(0)
