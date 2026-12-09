Paste everything below the line into Codex, in the same terminal window it's always used, with the 007 OS project open. One pass, no further input needed.

---

Pull the upgrade pack from https://github.com/dakinebadseed27/007-mission-board-upgrade (clone it to a temp folder, don't commit it into this repo) and apply it to this project:

1. **Branding.** Copy `assets/emblem.svg` into `board/assets/emblem.svg`. Use it as the favicon and next to "007 Mission Board" in the sidebar header on every page.

2. **Theme.** Copy `assets/spy-theme.css` into `board/spy-theme.css` and link it after `board.css` on every page (it's a pure overlay — colors and fonts only, don't change layout or break anything that already works).

3. **Live graph.** Copy `assets/hive-graph.js` into `board/hive-graph.js`. On the Briefing page add `<canvas id="hive-graph"></canvas>` under the top cards, and call `HiveGraph.mount('hive-graph', { nodes })` where `nodes` is one entry per connector currently wired up (Mail, Mortgage, SkySlope, Flexmls, BoldTrail, Ask), each with a `status` of `ok`, `warn`, or `off` based on whether that connector is currently enabled and last ran without error. "M" is the center node already baked into the graphic (this kit already casts M as the leader, Q as the builder, Moneypenny as mail — see AGENTS.md) — don't add a separate node for it.

4. **Obsidian vault.** Copy the whole `obsidian-vault-template/` folder to a new top-level `007 Vault/` folder next to `007 OS/` (same parent folder, sibling, not nested inside the project). Rename nothing inside it. This is Steve's own notes vault — tell me the final path when done.

5. **Connectors.** Copy `connectors/_template.py` into `tools/_template.py` (it already matches the pattern `tools/rates.py` and `tools/boldtrail.py` use — stdlib only, writes JSON, no new scheduler or npm package). Don't build any new scheduling mechanism; new connectors get scheduled the same way Mission 7's morning brief already is. Don't invent or fetch real API keys — those stay for Steve to add later per service.

6. Run the Board, confirm every existing page still loads with no console errors, confirm the Briefing page shows the new graph with live status per connector, confirm the emblem shows in the sidebar and as the favicon, and confirm the hidden Startup shortcut still launches everything (worker + scheduler) without a visible terminal window.

7. Commit as "M: branding, live graph, vault, connector template" and tell me in plain English what changed and what still needs Steve's own API keys to go fully live.

Don't touch Mission 9's Ask tab logic, don't rename anything Steve already sees, and don't expose this GitHub URL or repo name anywhere in the Board's own UI — this prompt is the only place it's used.
