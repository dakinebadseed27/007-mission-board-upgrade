"""<Source name> for the Mission Board (copy this file to start a new connector).

  python -I tools/<id>.py [--out <id>.json]

Follows the same pattern as tools/rates.py and tools/boldtrail.py: stdlib only,
public/official read calls only, writes a small JSON doc the Board reads, run
on a schedule the same way Mission 7's morning brief is (Windows Task Scheduler
or a Codex automation) — no new scheduler needed, nothing to npm install.
"""
import argparse, json, os, sys
from datetime import datetime, timezone

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "<id>.json")


def fetch():
    # Real calls go here (official API with the owner's own key from an env var,
    # or a public read-only page like rates.py). Never hardcode a key or token.
    return {"items": []}


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--out", default=OUT)
    args = p.parse_args()

    data = {"fetchedAt": datetime.now(timezone.utc).isoformat(), **fetch()}
    os.makedirs(os.path.dirname(args.out), exist_ok=True)
    with open(args.out, "w") as f:
        json.dump(data, f, indent=2)
    print(json.dumps(data, indent=2))


if __name__ == "__main__":
    main()
