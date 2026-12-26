# Task navigation

The user authorized core language implementation in increments.
Physical devices and PDP-11 file operations are excluded. Browser Load and Save remain required.
Baseline: AIM-313, December 1974. Direction: JavaScript static site for GitHub Pages.
Current gate: LOGO-CORE-002. Read SCOPE-001–005 in the authoritative requirements.
First increment: movement, integer procedure inputs, calls, pen state, CS/WC, STOP, and browser controls.
See sdd-docs/architecture/core.md, sdd-docs/plans/core.md, and sdd-docs/implementation/core.md.
Full core completion remains open. Arithmetic, variables, data, and control flow need later increments.
Old source/requirement/plan records remain stale and are not current implementation evidence.
Browser execution failed on a restricted socket operation. Windows checks have not run.
No site has been published. Do not commit or push unless requested.

REPEAT extension: see ../implementation/repeat.md and requirements USR-014, REP-001–004. Gate LOGO-REPEAT-001 passed. 18 tests pass. Browser and Windows acceptance remain unrun.

Layout update: USR-015 and LAY-007–009 replace separate Run/Stop buttons with one control. See ../implementation/layout-003.md. Gate LOGO-LAYOUT-003 passed. Linux Chrome layout and control checks now pass. Earlier browser startup failures are historical. Windows acceptance remains open.

Compact editor: USR-016, LAY-010–011. Editor and total two-column control area are each 216 pixels. Clear Prg replaces Clear Program. Gate LOGO-LAYOUT-004 and 14 focused Linux browser checks pass. See ../implementation/layout-004.md.

Editor correction: USR-017 supersedes the earlier width request. LAY-012–013 restore flexible editor width and match editor height to the button area, with scrollbars. Gate LOGO-LAYOUT-005 and 17 focused Linux browser checks pass. See ../implementation/layout-005.md.

Graphics height: USR-018 and LAY-014 supersede partial-window height. Graphics area follows window height with a small bottom buffer; workspace is below. Gate LOGO-LAYOUT-006 and 20 focused Linux browser checks pass. See ../implementation/layout-006.md.

Complete-window correction: USR-019 and LAY-015 replace graphics-only viewport sizing. The entire workspace fits at 640 by 480 and larger with collapsed help. Gate LOGO-LAYOUT-007 and 20 focused Linux browser checks pass. See ../implementation/layout-007.md.

Expanded scope: the user confirmed all remaining language and graphics commands, with physical devices and PDP-11 file operations excluded. Read ../../plans/all-commands.md. LOGO-ALL-002 validates scope only. HOME and LOGO-GFX-001 setters/visibility pass 26 automated checks and 10 focused Linux browser checks. Read ../../implementation/gfx.md. Inventory counts predate the six additional graphics rows. The full command implementation remains open.

Editor extension: USR-022–023, EDT-001–008. Gates LOGO-EDITOR-001 and LOGO-ASSIST-001 passed. Read ../../implementation/editor.md and ../../plans/editor.md. Syntax highlighting, modal editor, six protected examples, indentation, completion and syntax hints are implemented. 31 automated checks and 48 focused Linux browser checks passed. Evidence is in logo/editor/. Windows and broader accessibility acceptance remain open. Records are retrospective.

Values increment: LOGO-VALUES-003 passed. Read ../../implementation/values.md and ../../architecture/values.md. 38 automated tests and 54 focused Linux browser checks pass. Windows is unavailable, as confirmed by the user. Quote punctuation, smaller parenthesized arities and full numeric semantics remain incomplete. No full historical compatibility claim. Source and browser fingerprints are retained under logo/values/. Failed gate002 remains historical.

Consolidation: read ../changes/consolidation.md and ../reviews/consolidation.md. Current requirement gate: LOGO-VALUES-003. The earlier integer-only summaries are corrected. The user authorized a local commit and optional task navigation with event logging. Generated code is saved in dist/. Historical stage results keep their original scope. Full core and Windows acceptance remain open.
