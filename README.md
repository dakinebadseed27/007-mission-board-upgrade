# 007 Mission Board — Upgrade Pack

Drop-in pieces to modernize Steve's existing 007 Mission Board (the local dashboard + background "M" assistant). None of this replaces the board — it layers on top of what Mission 9 already built.

## What's in here
- **assets/emblem.svg** — the 007 program emblem (house-shaped "0", gold on navy)
- **assets/spy-theme.css** — dark dossier/case-file visual theme, drop-in CSS overlay
- **assets/hive-graph.js** — zero-dependency animated network graph (shows M at the center and every connector/agent as live nodes on the Briefing page)
- **obsidian-vault-template/** — starter Obsidian vault folder structure for Steve's own notes
- **connectors/** — pluggable scaffold for scheduled live data pulls (BoldTrail, SkySlope, Flexmls, etc. — keys stay local, never in this repo)

## Wake word
Steve is "007." The kit already casts its agents in Bond roles: **M** leads and is who 007 reports to, **Q** builds tools and the board itself, **Moneypenny** handles mail and the morning brief. So the Ask tab's voice is **M** — he types into Ask and M answers (routing to Q or Moneypenny behind the scenes when the request calls for it). "007 Mission Board" stays the product name Steve already knows.

## How Codex applies this
See `PROMPT.md` in this folder — that's the single instruction block meant to be pasted into Codex on Steve's machine. It pulls every file above into the existing `007 OS` project, wires the theme and graph into the Board's pages, adds the Obsidian vault folder next to it, and installs the connector scaffold — no manual steps for Steve beyond pasting the one prompt.
