import json
import subprocess
import sys
import unittest
from pathlib import Path


HOOK = Path(__file__).with_name("block_dangerous_bash.py")


class DangerousBashHookTests(unittest.TestCase):
    def run_hook(self, command: str) -> subprocess.CompletedProcess[str]:
        payload = json.dumps({"tool_name": "Bash", "tool_input": {"command": command}})
        return subprocess.run(
            [sys.executable, str(HOOK)],
            input=payload,
            capture_output=True,
            check=False,
            text=True,
        )

    def test_allows_non_destructive_commands(self) -> None:
        result = self.run_hook("pnpm test:static")

        self.assertEqual(result.returncode, 0)
        self.assertEqual(result.stderr, "")

    def test_blocks_recursive_forced_removal(self) -> None:
        result = self.run_hook("rm -rf dist")

        self.assertEqual(result.returncode, 2)
        self.assertIn("recursive forced removal", result.stderr)

    def test_blocks_hard_git_reset(self) -> None:
        result = self.run_hook("git reset --hard HEAD")

        self.assertEqual(result.returncode, 2)
        self.assertIn("hard git reset", result.stderr)

    def test_blocks_forced_git_push(self) -> None:
        result = self.run_hook("git push --force-with-lease origin main")

        self.assertEqual(result.returncode, 2)
        self.assertIn("forced git push", result.stderr)

    def test_blocks_malformed_hook_input(self) -> None:
        result = subprocess.run(
            [sys.executable, str(HOOK)],
            input="{invalid json",
            capture_output=True,
            check=False,
            text=True,
        )

        self.assertEqual(result.returncode, 2)
        self.assertIn("invalid hook input", result.stderr)


if __name__ == "__main__":
    unittest.main()
