"""Block a small set of destructive shell commands in Claude Code.

This is defense in depth, not a shell sandbox; permission rules remain required.
"""

import json
import re
import sys
from typing import Any


RM_OPTIONS = re.compile(r"(?<![\w./-])rm\s+((?:--?[\w-]+\s+){1,2})")
DANGEROUS_PATTERNS = (
    (re.compile(r"\bgit\s+reset\b[^;&|\n]*\s--hard(?:\s|$)"), "hard git reset"),
    (
        re.compile(r"\bgit\s+clean\b[^;&|\n]*-[a-zA-Z]*f[a-zA-Z]*(?:\s|$)"),
        "forced git clean",
    ),
    (
        re.compile(r"\bgit\s+push\b[^;&|\n]*\s--force(?:-with-lease)?(?:\s|$)"),
        "forced git push",
    ),
    (re.compile(r"\bgit\s+branch\b[^;&|\n]*\s-D(?:\s|$)"), "forced branch deletion"),
)


def get_violation(command: str) -> str | None:
    """Return a block reason for recognized destructive commands."""
    for match in RM_OPTIONS.finditer(command):
        options = match.group(1).split()
        short_flags = "".join(
            option[1:]
            for option in options
            if option.startswith("-") and not option.startswith("--")
        )
        long_flags = {option for option in options if option.startswith("--")}
        if ("r" in short_flags and "f" in short_flags) or {
            "--recursive",
            "--force",
        }.issubset(long_flags):
            return "recursive forced removal"

    for pattern, reason in DANGEROUS_PATTERNS:
        if pattern.search(command):
            return reason

    return None


def main() -> int:
    try:
        payload: dict[str, Any] = json.load(sys.stdin)
    except (json.JSONDecodeError, OSError):
        print("Blocked: invalid hook input.", file=sys.stderr)
        return 2

    if payload.get("tool_name") != "Bash":
        return 0

    tool_input = payload.get("tool_input")
    command = tool_input.get("command") if isinstance(tool_input, dict) else None
    if not isinstance(command, str):
        return 0

    violation = get_violation(command)
    if violation is None:
        return 0

    print(f"Blocked: {violation} requires explicit human review.", file=sys.stderr)
    return 2


if __name__ == "__main__":
    raise SystemExit(main())
