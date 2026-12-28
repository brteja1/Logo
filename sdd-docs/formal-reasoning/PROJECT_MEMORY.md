# Task navigation

## Optional infinite canvas

Gate LOGO-INFINITE-CANVAS-002 validates ICV-001 through ICV-007.
Read the [review](../reviews/infinite-canvas.md) before changing
the canvas mode, controls, or movement and snapshot rules. The
default view is finite. The optional mode permits pan and zoom and
suspends the finite movement and snapshot rules. Linux checks passed.
Windows acceptance remains open.

## Turtle input consolidation

Read the [review](../reviews/motion-consolidation.md) and
[verification](../verification/motion-consolidation.md) before changing
turtle input checks. The current gate is LOGO-FRACTIONAL-SETXY-001.
The consolidation shares integer checks and the motion input range.
Linux tests, build and browser checks passed. Windows acceptance remains open.

## Editor assistance consolidation

Read [the review](logo/editor-assistance-consolidation/README.md) for the
contract check, design, results, and work plan. The program editor uses one
prefix filter. The unused prompt vocabulary and its test were removed.
Linux tests and the build pass. Windows acceptance remains open.

## Recursive tree startup source

Gate LOGO-DEFAULT-TREE-001 validates DFT-001–003. Read logo/default-tree/README.md
and sdd-docs/reviews/default-tree.md before changing the initial program.
The user confirmed /3 and a working return-distance correction. The tree starts
at (0, -100); Run completes with the turtle at that base. Linux checks pass.
No interpreter rule changes. Existing deployment evidence predates this local
source change. No commit or publication was requested. Refresh source, build,
direct-execution and browser evidence when the program or runtime changes.

## Pages delivery, 2026-12-26

The current request authorizes repository creation, commit, push, and publication.
Read logo/deploy/README.md and sdd-docs/reviews/deploy.md before reuse.
Gate LOGO-DEPLOY-001 covers DEP-001–005. The workflow checks Linux and Windows,
publishes dist from main, and checks the actual deployed URL on both platforms.
Refresh results if the workflow, build, browser checker, or app changes.
Optional observability remains disabled. Earlier no-publication notes are historical.
The deployment does not establish full historical or platform acceptance.

Current delivery gate: LOGO-DEPLOY-002. The user approved a public repository
and excluded the manual PDF. Unpublished history was filtered; earlier recorded
commit IDs remain historical. Read logo/deploy/evidence/pdf-exclusion.json.
Use the MIT source link; do not add the PDF back to the repository.

Current delivery gate: LOGO-DEPLOY-003. The user removed Windows testing for
this browser deployment. The workflow now uses Linux browser checks only.
The Windows platform goal remains; Windows tests do not block this delivery.

Pages is published at https://brteja1.github.io/Logo/ from 98d3e03.
Run 51927534883 passed Linux tests, build, deployment and hosted Chromium checks.
The public repository is https://github.com/brteja1/Logo. No pushed history
contains the manual PDF. Read logo/deploy/README.md before changing deployment.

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

## Responsive interface, 2026-12-26

Gate LOGO-MOBILE-001 is validated. MOB-001–004 and NAV-001–002 explicitly replace earlier layout and overlay-only clauses. Main and overlay assistance, narrow Draw/Code/Output views, larger split view, themes, touch tools and presentation pan/zoom are implemented. Interpreter behavior is retained. Current evidence: 38 automated tests, production build and 55 focused Linux Chrome checks. Read implementation/mobile.md and reviews/mobile.md from sdd-docs. Real Android keyboard/files/TalkBack and Windows acceptance remain open. No full accessibility, historical compatibility or STE compliance claim is made. Task navigation and agent-declared event logging are enabled by the user for this task. Changes remain uncommitted.

## Document paths, 2026-12-26

The user moved the project summaries to docs/spec.md and docs/architecture.md. README and current navigation links use those paths. Historical records retain their original paths and hashes. This move changes document location and relative links only.

## Layout rollback, 2026-12-26

The user rejected the responsive UI. Validated gate LOGO-LAYOUT-REVERT-001 withdraws USR-024 and MOB/NAV requirements and restores earlier layout/overlay assistance/output. Runtime interface files match 55a6fc2. Mobile evidence is historical and does not describe the current app. Project summaries remain in docs/spec.md and docs/architecture.md. App on local port 8000 remains running at the user request.

## Shared session, 2026-12-26

USR-026 and SES-001–012 now define the interface. Gate LOGO-SESSION-001 passed before design and code. Read sdd-docs/architecture/session.md, implementation/session.md, tests/session.md and reviews/session.md from the repository root. Continuous canvas, shared active procedures, prompt EDIT/TO, draft versus active versus saved source, blurred editor, protected file actions and Reset are implemented. The new Session module is part of the saved dist build. Evidence: 46 automated tests and 54 focused Linux Chrome checks. Frozen gate evidence remains under logo/session/; later checks are separate. Same-agent review; no compiled proof, Windows acceptance, real mobile input or broad accessibility claim. Remaining historical language work is unchanged. User consent for optional navigation and agent-declared event recording continues. No commit or push is authorized for this increment. Keep the requested app on loopback port 8000 available.

## Current state consolidation, 2026-12-26

The current user request authorizes SDD consolidation and a local commit of the pending work.
It replaces the earlier task's no-commit limit for this snapshot. Push remains unauthorized.
Optional observability is off for this task. Earlier records remain unchanged.
Read sdd-docs/changes/consolidation-session.md and sdd-docs/reviews/consolidation-session.md.
The evidence index is sdd-docs/formal-reasoning/logo/consolidation-session/README.md.
Gate LOGO-SESSION-001 remains validated. No behavior requirement or runtime source changed here.
Fresh evidence: 46 automated tests, production build and 54 focused Linux Chrome checks pass.
The initial sandbox socket failure was resolved with permitted loopback access.
Keep the local app on 127.0.0.1:8000 available.
The database inventory covers only README.md, AGENTS.md and PLAN.md.
Current records declare relevant runtime and evidence inputs directly.
Historical stale records remain stale after the new baseline.
Do not use record presence or freshness as acceptance proof.
Windows, real mobile input, broad accessibility, full historical language coverage,
and full STE dictionary compliance remain open. Review is by the same agent.
For later changes, check the gate, declared input coverage and affected evidence first.

UI fit: USR-027 and UIF-001–004; current gate LOGO-UI-FIT-001. Prompt height is one line plus padding; panels fit the viewport; overlay examples are removed. Read ../changes/ui-fit.md and ../reviews/ui-fit.md before reuse. Evidence: logo/ui-fit. Optional observability is off. Linux checks: 46 automated and 90 browser, build passed. Windows, real mobile, broad accessibility and full historical acceptance remain open. No commit/push authorized for this increment.

## Visible window repair, 2026-12-26

The user reported output and toolbar overflow. Gate LOGO-UI-FIT-001 and UIF-001–004 are unchanged. Read sdd-docs/changes/viewport-repair.md and sdd-docs/reviews/viewport-repair.md. Detailed evidence: logo/viewport-repair/. Narrow windows use a separate toolbar row. A flex column allocates bounded header and terminal space. Fresh evidence: 46 automated tests, build and 118 Linux Chrome checks. Old UI fit runtime evidence is superseded for the changed CSS. Windows, real mobile, broad accessibility and complete historical core remain open. Optional observability remains off. No commit or push authorized. Keep the loopback preview available.

## Command pane increment

Gate LOGO-PANE-001 validates USR-028 and PAN-001–004. The pane is translucent, supports edge and corner resizing, and has no Output button. Initial text: `Ready. Enter a command.` Read sdd-docs/changes/pane.md and sdd-docs/reviews/pane.md before reuse. Evidence: logo/pane/. Linux checks: 52 automated tests, 149 browser checks and build pass. Earlier UI evidence is historical for changed inputs. Windows, real mobile, broad accessibility and full historical acceptance remain open. Optional observability is off. No commit or push authorized. Keep the loopback preview available.

## Command focus appearance

Gate LOGO-PROMPT-FOCUS-001 validates USR-029 and FOC-001. The command textarea has no focus outline. Its caret and actual focus remain. Other control outlines remain. Read sdd-docs/changes/prompt-focus.md and sdd-docs/reviews/prompt-focus.md. Linux: 52 automated and 152 browser checks, build passed. Windows and earlier acceptance gaps remain open. No commit or push authorized. Optional observability remains off.

## Header title and collapsible toolbar

Gate LOGO-HEADER-001 validates USR-031 and HDR-001–003. The `LOGO` title at the top left stays visible across narrow and short viewports. At `<= 480px`, the four toolbar buttons collapse behind `#toolbar-toggle` and expand on demand. Read `sdd-docs/reviews/header.md` and `sdd-docs/formal-reasoning/logo/header/consistency.md`. Linux: 52 automated tests, build, and 18 focused Chrome checks pass. Windows and earlier acceptance gaps remain open. No commit or push authorized.

## Arithmetic, math, and logic

Gate LOGO-MATH-001 validates USR-032 and MTH-001–006. Implements AIM-313 integers/floats (`E`/`N` notation), infix precedence, unary `-`, `SUM`, `DIFFERENCE`, `PRODUCT`, `QUOTIENT`, `REMAINDER`, `INTEGER`, `RANDOM`, `SIN`, `COS`, `GREATER`, `LESS`, `NUMBERP`, `BOTH`, `EITHER`, and `NOT`. Read `sdd-docs/reviews/math.md` and `sdd-docs/formal-reasoning/logo/math/consistency.md`. Linux: 57 automated tests and build pass. Windows acceptance remains open. No commit or push authorized.

## Conditional branching

Gate LOGO-COND-001 validates USR-033 and CND-001–004. Implements AIM-313 line-based `IF` / `THEN` / `ELSE`, `(IF ...)`, and procedure-local `TEST` / `IFTRUE` (`IFT`) / `IFFALSE` (`IFF`). Read `sdd-docs/reviews/cond.md` and `sdd-docs/formal-reasoning/logo/cond/consistency.md`. Linux: 62 automated tests and build pass. Windows acceptance remains open. No commit or push authorized.

## Overlay close icon and Save file picker

Gate LOGO-EDITOR-CLOSE-001 validates USR-034 and EDX-001–003. Overlay `.editor-actions` has only `#minimize` with an `X` SVG icon. `#save` uses `window.showSaveFilePicker` when supported, falling back to blob download + `#retained`. Read `sdd-docs/reviews/editor-close.md` and `sdd-docs/formal-reasoning/logo/editor-close/consistency.md`. Linux: 62 automated tests, build, and 5 Chrome checks pass. Windows acceptance remains open. No commit or push authorized.


## Implementation consolidation, 2026-12-26

Current gate: LOGO-TOOLBAR-COLLAPSE-001. USR-035 and TBC-001–002 replace
inline desktop actions with a toolbar collapsed by default at every width.
The MTH-004 repair validates both Boolean inputs before BOTH/EITHER combination.
Read sdd-docs/reviews/implementation-consolidation.md from the project root.
Detailed evidence: sdd-docs/formal-reasoning/logo/implementation-consolidation/README.md.
Linux evidence: 63 automated tests, build and 51 browser checks pass.
Current summaries include arithmetic, conditionals, the Close icon and Save picker.
Earlier receipts keep their original scope and stale status.
Windows, real mobile, broad accessibility and full historical acceptance remain open.
Optional observability remains off. No commit, push or publication is requested.
Refresh affected evidence when source, requirements, checkers or toolchain inputs change.


## Bracketed IF

Gate LOGO-BRACKET-IF-001 validates USR-036 and BIF-001–003. The compiler accepts a single bracketed IF body, with existing Boolean checks and procedure STOP behavior. Historical line/group forms remain. Read sdd-docs/reviews/bracket-if.md and sdd-docs/formal-reasoning/logo/bracket-if/README.md from the project root before reuse. Optional observability stays off. Windows and historical completeness remain open. No commit or push requested.


## Restore overlay Apply

Gate LOGO-APPLY-001 validates USR-037 and APL-001–002. Apply installs the draft without execution or Save confirmation and retains the overlay. It is disabled during execution and source transactions. Read sdd-docs/reviews/apply.md and sdd-docs/formal-reasoning/logo/apply/README.md from the root. Linux: 66 automated tests, nine browser checks and build pass. Windows remains open. Optional observability remains off. No commit or push requested.


## Apply icon

USR-038 and API-001 use an icon-only Apply button matching Close: 32-pixel boxes and 18-pixel glyphs. Gate LOGO-APPLY-ICON-001 passed. Build and ten Linux browser checks pass. Read sdd-docs/reviews/apply-icon.md and sdd-docs/formal-reasoning/logo/apply-icon/README.md from the root. Earlier appearance evidence is historical. Windows remains open. No commit or push requested.


## Prompt completion removed

USR-039 and NPC-001–002 remove suggestions and hints from the ? prompt. Gate LOGO-PROMPT-NO-COMPLETION-001 passed. Direct guarded Enter handling retains execution, native Shift+Enter, history and composition safety. Editor assistance remains. Read sdd-docs/reviews/prompt-no-completion.md and sdd-docs/formal-reasoning/logo/prompt-no-completion/README.md from the root. 66 automated tests, build and 17 Linux browser checks pass. Windows remains open. Optional observability stays off. No commit or push requested.


## Duplicate editor hint removed

USR-040 and HNT-001 remove the smaller static #editor-keys help paragraph and retain #syntax-hint and editor assistance. Gate LOGO-EDITOR-HINT-001 passed. Build and 18 Linux Chrome checks pass. Read sdd-docs/reviews/editor-hint.md and sdd-docs/formal-reasoning/logo/editor-hint/README.md from the root before reuse. Windows remains open. No commit or push requested.


## Save status

USR-041 and SAV-001–003 remove the #retained completion dialog. Native completed writes show Saved at the top left; fallback downloads show Download started and retain dirty source protection. Gate LOGO-SAVE-STATUS-001 passed. 66 automated tests, build and ten Linux browser checks pass. Read sdd-docs/reviews/save-status.md and sdd-docs/formal-reasoning/logo/save-status/README.md from the root. Windows remains open. No commit or push requested.

Viewport wrap: see requirements/logo.md USR-042 and formal-reasoning/logo/viewport-wrap. Mode transitions require renewed edge tests. Windows acceptance remains open.

Names and scope, 2026-12-27: BND-001–006 implemented. Read sdd-docs/reviews/bindings.md. Automated tests and build pass. Browser and Windows remain open. Procedure results, control and graphics are still requested and incomplete.

## Procedure results, control and turtle language commands

LOGO-RESULTS-002 and LOGO-GRAPHICS-CMDS-001 passed before implementation.
See logo/results and logo/graphics-commands for evidence. A74-010 and
A74-016–017 supply the historical basis. The program uses browser diagnostics
for unsupported operations. The exact manual diagnostics remain open.
Drawing snapshots and Windows acceptance remain open.

Drawing snapshots: LOGO-SNAPSHOTS-001 validated SNP-001–005. See
logo/snapshots for the contract review, catalog result, and test evidence.
The user selected independent captures, whole-picture translation, and
the CS and WC origin rules. Windows acceptance remains open.

Array data: LOGO-ARRAYS-001 passed. Linux tests, build, and Chromium passed.
PDF pages 21–24 describe arrays. PDF pages 34–36 contain chapter 10 workspace
rules. A74-012 points to chapter 11 and needs a locator correction at the
workspace spec gate. Windows acceptance remains open.

Workspace: LOGO-WORKSPACE-001 passed. Linux tests, build, Chromium passed.
SETASIZE changes the array limit and clears the active workspace.
Browser editor source remains available to Run. Windows remains open.

Console input: LOGO-INPUT-001 passed. REQUEST and TYPEIN suspend the run.
Linux suite, build and Chromium passed. Windows acceptance remains open.

Environment operations: LOGO-ENV-001 passed. Linux suite, build and
Chromium passed. See logo/environment/. Windows acceptance remains open.

RUN: LOGO-RUN-001 passed. Linux suite, build and Chromium passed.
See logo/run/. Dynamic definitions and Windows acceptance remain open.

Trace and step: LOGO-TRACE-001 passed. Linux suite, build and Chromium
passed. See logo/trace/. Pause and Windows acceptance remain open.

Pause and resume: LOGO-PAUSE-001 passed. Linux suite, build and Chromium
passed. See logo/pause/. Error handling and Windows acceptance remain open.

DEBUG error pauses: LOGO-DEBUG-001 passed. Linux suite, build and
Chromium passed. Include a runnable example with each new language
increment. Error handlers and Windows acceptance remain open.

Runtime error handlers: LOGO-RECOVERY-001 passed. Linux suite, build and
Chromium passed. See logo/error-recovery/. Historical error metadata,
control keys and Windows acceptance remain open.

Generated procedures: LOGO-GENERATED-001 passed. Linux suite, build
and Chromium passed. See logo/generated-procedures/. Existing procedure
editing and Windows acceptance remain open.

Procedure editing: gate LOGO-PROCEDURE-EDITING-001 passed. The Linux
suite, build and interpreter example passed. The loopback browser
check was blocked. See logo/procedure-editing/. Windows remains open.

## Procedure consolidation

Read [the change record](../changes/procedure-consolidation.md) and
[the evidence index](logo/procedure-consolidation/README.md). Use the
applicable SDD maintenance and implementation stages for later changes.
Check the database and current gate before reusing these results.
GEN-001–003 and PED-001–003 retain the existing contract. The Linux
suite, build and focused Chrome check passed. Windows remains open.

## Fractional relative motion

Gate LOGO-FRACTIONAL-MOTION-001 validates FMO-001–003. AIM-313 PDF
pages 51–52 give the input and direction rules. The existing browser
range and finite host numeric profile apply. See
[the evidence](logo/fractional-motion/consistency.md) and
[the review](../reviews/fractional-motion.md). Windows acceptance is open.

## Source comments and later increments

Gate LOGO-COMMENTS-001 validates COM-001–003 for the supported comment
form. See [the evidence](logo/comments/consistency.md). Windows
acceptance remains open.

The saved AIM-313 pages give the display sizes and identify STARTDISPLAY
1 with CLEARSCREEN. Establish the effects of STARTDISPLAY 0 on the drawing
and turtle state, and the effect of running display commands after
NODISPLAY. The editor pages describe the terminal buffer for EDL and EDT.
Establish how its edits are committed before specifying a browser
equivalent. The error pages give the OOB example for ERNAM. Establish the
other names and numbers and map the console and interrupt state before
specifying the remaining error reporters.

## Grammar and numbers

Gate LOGO-GRAMMAR-NUMBERS-001 validates GRN-001–005 for the browser
profile. See the [review](../reviews/grammar-numbers.md) for test results
and source limits. Obtain edition-matched evidence for exact PDP-11
rounding, underflow and ambiguous syntax before a historical
compatibility claim.

## Editor and prompt controls

Gate LOGO-PROMPT-UI-001 validates PUI-001 through PUI-005.
See the [review and evidence](logo/prompt-ui/README.md). The editor
shows line numbers. Prompt Tab uses active names in their syntax
positions. The bottom status shows the current Wrap mode. Windows
acceptance remains open.

## Top-right toolbar

Gate LOGO-TOOLBAR-MENU-001 validates TBM-001 through TBM-004. The
toolbar shows Edit, Run or Stop, and More actions. The list holds
Import, Export, Wrap and Reset session. See the [toolbar review and
evidence](logo/toolbar-menu/README.md). Windows acceptance remains open.

## Prompt history keys

Gate LOGO-PROMPT-HISTORY-001 validates PHK-001 through PHK-004.
Tab tries completion, then history recall. Shift+Tab switches between
history and the draft. See the [review and evidence](logo/prompt-history/README.md).
Windows acceptance remains open.

## Parser consolidation

See the [review](../reviews/parser-consolidation.md) and
[task navigator](../parser-consolidation-navigation.html). The full
Linux suite, compiler comparison, static build and Chrome check passed.
Windows acceptance remains open.

## Completion coverage

The overlay uses current primitive names and aliases with syntax hints.
The prompt uses the parser to complete workspace selectors. See the
[review](../reviews/completion-coverage.md). Both Tab handlers passed in
Linux Chrome. Windows acceptance remains open.

## Berkeley Logo extensions

BER-001–005 add REPCOUNT and #, LABEL, SETLABELHEIGHT, and two
example files. Gate LOGO-BERKELEY-EXTENSIONS-002 passed. See the
[review](../reviews/berkeley-extensions.md) and
[task navigator](../berkeley-extensions-navigation.html). The Linux
suite, static build, and Chrome check passed. Windows acceptance
remains open.

## Program editor geometry

Gate LOGO-EDITOR-GEOMETRY-001 validates EOG-001–004. The editor keeps
its default rectangle until an adjustment. F6 selects the move or
resize handle. See the [review](../reviews/editor-geometry.md) and
[task navigator](../editor-geometry-navigation.html). The Linux suite,
static build and Chrome check passed. Windows acceptance remains open.

## Fractional SETXY

SETXY accepts fractional coordinates under FXY-001–003. The Linux
suite, static build and browser prompt check passed. Windows browser
acceptance remains open. See the [review](../reviews/fractional-setxy.md)
and [task navigator](../fractional-setxy-navigation.html).

## Language help

Gate LOGO-HELP-001 covers the help page, toolbar link, idle prompt
action and Pages build. See the [review](../reviews/help.md).
Recheck the guide when a documented language or interface rule changes.

The Help guide also includes three recursive drawings. The
[change record](../changes/help-recursion.md) links the Linux evidence
and check attempts. The browser smoke test reads all seven examples
from the guide.

Four short shape examples bring the total to 11. The browser smoke test
runs all 11. See the [change record](../changes/help-shapes.md).
