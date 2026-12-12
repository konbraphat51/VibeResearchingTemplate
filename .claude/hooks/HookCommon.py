"""Shared helpers for the Claude Code hooks of this repository (standard library only, Python 3.10+)."""

from __future__ import annotations

import io
import json
import subprocess
import sys
from pathlib import Path
from typing import Any


def read_payload() -> dict[str, Any]:
    """Returns the hook's JSON payload from stdin, decoded as UTF-8 (empty dict on failure)."""
    try:
        raw = io.TextIOWrapper(sys.stdin.buffer, encoding="utf-8").read()
        payload = json.loads(raw) if raw.strip() else {}
    except (OSError, ValueError):
        return {}
    return payload if isinstance(payload, dict) else {}


def tool_input(payload: dict[str, Any]) -> dict[str, Any]:
    """Returns the tool_input object of a tool event payload."""
    value = payload.get("tool_input")
    return value if isinstance(value, dict) else {}


def project_root(payload: dict[str, Any]) -> Path:
    """Returns the repository root: two levels above this file."""
    return Path(__file__).resolve().parents[2]


def run_git(arguments: list[str], cwd: Path) -> str:
    """Runs git and returns stdout, or an empty string on failure."""
    try:
        done = subprocess.run(["git", *arguments], cwd=cwd, capture_output=True, text=True, encoding="utf-8", timeout=20, check=False)
    except (OSError, subprocess.TimeoutExpired):
        return ""
    return done.stdout.strip()


def normalize_path(path: str) -> str:
    """Returns a path with forward slashes, for pattern matching on Windows."""
    return path.replace("\\", "/")
