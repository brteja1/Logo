# Visible window repair

The user reports output and toolbar overflow after the UI fit increment. This is a repair of UIF-002 and UIF-004 under validated gate LOGO-UI-FIT-001. No requirement revision or language change is needed. The 40-pixel icon targets and source safeguards remain required. Optional observability remains off. No commit or push is authorized.

Plan: reproduce clipping with long text at desktop, narrow and short sizes. Check each icon and output control against its clipping ancestors. Repair the header and output allocation. Run the existing suite, build and extended Linux browser checks. Review screenshots and append input hashes to the SDD database. Native Windows, real mobile and broad accessibility remain open.

Earlier tests observed panel rectangles but did not check every clipping ancestor. Their passing counts do not establish that all controls were visible. Keep the earlier evidence unchanged. New evidence is under ../formal-reasoning/logo/viewport-repair/.

Baseline reproduction: 110 of 118 checks passed. Eight failed. At 320 by 240, the header clipped icons. At 640 by 200 and 320 by 200, output controls or transcript space failed the visibility check. The sandbox browser failed with `RuntimeError: Chrome loopback access failed`; the approved local retry reproduced these defects. See browser-before-results.json.

Design and plan review: place the toolbar on the first header row at narrow widths. Bound long identity text in its own row. Use a flex column to allocate the header and terminal from the same available height. Keep the terminal outer panel bounded. Scroll transcript and suggestions separately. Compact padding on short screens. Preserve all icon targets. This design maps UIF-002 to .surface, .workspace-header, .toolbar and .terminal. UIF-001 and UIF-003 remain unchanged. Each planned edit has a corresponding layout check. No new mathematical premise or contract is needed for these measured CSS observations.

Outcome: 46 automated tests, 118 Linux Chrome checks and the production build pass. Screenshots were inspected. The final check also requires positive suggestion height and visible position status after suggestions open. Read ../implementation/viewport-repair.md, ../tests/viewport-repair.md and ../reviews/viewport-repair.md. The local catalog snapshot and mapping review are in ../formal-reasoning/logo/viewport-repair/.

Skills used: spec-driven-development, sdd-maintain, sdd-implement, sdd-test and sdd-review from /linuxdev/github/mathematical-abstractions/ai/skills/. Their stage instructions guide this repair, regression evidence and same-agent review. No new lifecycle ledger or optional observability record was created. Requirement and validation records remain applicable because their declared specification inputs did not change. Old UI implementation, test and review records become historical after the CSS change. They are not refreshed by changing hashes alone. New repair records retain direct input hashes.

Remaining gaps: Windows, real mobile, broad accessibility and complete historical core. The semantic scope is unchanged. No proof or full STE compliance claim is made. Next: user review.
