# Connectors

Steve's board already has a pattern for this in `tools/` (`outlook.py`, `boldtrail.py`, `rates.py`): a standalone, stdlib-only Python script that fetches from one source and writes a small JSON file the Board reads. `_template.py` here is that same pattern, ready to copy for any new source (Flexmls, SkySlope, a new mail account, etc.).

No new scheduler, no npm package, no Node code. Scheduling already works the way Mission 7's morning brief does: Windows Task Scheduler or a Codex automation calling `python -I tools/<id>.py` on an interval. Keep it that way — one mechanism, not two.

Real credentials never go in these files. Each new connector reads its key from an environment variable the owner sets locally (same as `BOLDTRAIL_API_TOKEN`), and prints "not connected" rather than guessing when that variable is missing.
