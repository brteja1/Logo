# Logo task plan

## Recursive tree default, 2026-12-26

Gate LOGO-DEFAULT-TREE-001 validates DFT-001–003. The selected initial program
uses the confirmed /3 correction, retraces integer forward distances, and starts
at (0, -100) to fit the display. Read sdd-docs/plans/default-tree.md and
sdd-docs/reviews/default-tree.md. Linux checks pass. The change remains local;
no commit or publication was requested. Existing deployment evidence predates it.

## Pages delivery, 2026-12-26

The user authorized a new Logo repository, a commit, push, and Pages deployment.
Gate LOGO-DEPLOY-001 validates this independent deployment increment.
Read [the delivery plan](sdd-docs/plans/deploy.md) and
[the delivery review](sdd-docs/reviews/deploy.md) for current results.
Earlier task-specific no-publication limits are historical.
Optional observability remains disabled. Full historical acceptance remains open.

Created before research and specification work, 2026-12-25.
Scope: prepare the complete development plan and a detailed specification. Do not implement the interpreter in this task.
Initial baseline: MIT turtle Logo, circa 1970–1971. The user later replaced it with AIM-313, December 1974.
Current platform requirement: build and operate on Windows and Linux.

| ID | Task | Depends on | Result and check |
| --- | --- | --- | --- |
| P01 | Recall mymem guidance and inspect current skills | — | Read sources. separate current guidance from history |
| P02 | Register work observability and this full plan | P01 | Work plan and browser access result |
| P03 | Inspect the existing semantics checkout and its rules | P01 | Remote, revision, status, installation and source rules |
| P04 | Download or refresh the semantics checkout if permitted | P03 | Record revision and actual access result. preserve edits |
| P05 | Identify dated primary Logo sources | P02 | Source register with locators and gaps |
| P06 | Extract a complete primitive and grammar inventory | P05 | Every historical feature mapped. missing text stays blocked |
| P07 | Write language requirements and acceptance scenarios | P06 | Stable IDs, explicit semantics and unresolved questions |
| P08 | Write the learner interface requirements | P05 | Interaction, errors, recovery, accessibility and storage |
| P09 | Check the whole specification and completeness claims | P07,P08 | Consistency, input coverage, nonvacuity. report blockers |
| P10 | Prepare architecture and abstraction mappings | P09 | Components, APIs and numeric model. only after resolved gate |
| P11 | Detail implementation increments and verification | P07,P08 | Requirement/task/check mapping. blocked design stays explicit |
| P12 | Write AGENTS.md and task navigation | P09 | Context, rules, exact baseline and next actions |
| P13 | Register outcomes, review links and report | P11,P12 | Fresh records, source gaps and populated observability |

The implementation backlog is detailed in sdd-docs/plans/logo.md. P06 and P09 can remain blocked when historical evidence is incomplete. Such a result must not be reported as full-language coverage. Independent interface specification work can continue.

## Core implementation scope

The user authorized incremental core implementation under USR-012–013.
Physical devices and PDP-11 file operations are excluded.
Follow [the core plan](sdd-docs/plans/core.md) for the first increment.
The original specification task above remains a historical plan.

## Development consolidation

The user requested SDD consolidation, saved generated code and a local commit.
Use the current requirements without adding behavior.
Check the latest gate, correct the project summaries, run the existing tests, and build `dist/`.
Record hashes, review traceability, refresh task navigation, and commit the checked files.
See [the result](sdd-docs/changes/consolidation.md).

## Responsive interface increment

The user approved modern phone/desktop controls and canvas navigation. Gate LOGO-MOBILE-001 validated the changed contract before implementation. Read [the completed scoped plan](sdd-docs/plans/mobile.md) and [the review](sdd-docs/reviews/mobile.md). Windows and real Android acceptance remain open. No commit or publication is part of this increment.

## Document location change

Move the project summaries to docs/spec.md and docs/architecture.md. Update current links and navigation. Check local link targets and append current SDD fingerprints. Preserve historical evidence. See sdd-docs/changes/document-paths.md.

## Layout rollback

The user rejected the responsive layout. LOGO-LAYOUT-REVERT-001 restores the interface from 55a6fc2. The mobile plan is withdrawn. Keep the document move to docs/. Read sdd-docs/changes/layout-revert.md.

## Shared session and continuous canvas

The user approved USR-026 and SES-001–012. Gate LOGO-SESSION-001 passed before design and implementation. Follow the [session plan](sdd-docs/plans/session.md), [design](sdd-docs/architecture/session.md) and [review](sdd-docs/reviews/session.md). The continuous canvas, prompt, shared procedures, blurred editor and Reset replace the restored interface. Keep the docs/ move and earlier evidence. Save the build in dist/. This increment does not include a commit, push or publication. Windows and full historical acceptance remain open.

## Current state consolidation, 2026-12-26

The user now requests SDD consolidation and a local commit of the current work.
This request authorizes a commit of the shared session and retained project records.
It does not authorize a push or publication. Optional observability is off for this task.

1. Check the database and current requirement gate. Preserve stale historical records.
2. Run the existing automated tests, build, and focused Linux browser checks.
3. Check source and build equality, document links, and review traceability.
4. Record the maintenance and review outcomes with current input hashes.
5. Save the generated assets and commit the checked state.

Read [the current result](sdd-docs/changes/consolidation-session.md) and
[the current review](sdd-docs/reviews/consolidation-session.md).

## Prompt height and window fit

USR-027 and UIF-001–004 passed gate LOGO-UI-FIT-001. The UI increment is implemented and checked on Linux. Read [UI fit review](sdd-docs/reviews/ui-fit.md) and [plan](sdd-docs/plans/ui-fit.md). Windows, real mobile, broad accessibility and full historical acceptance remain open. No commit or push requested.

## Visible window repair

The user reported output and toolbar overflow. UIF-002 is unchanged. The repair uses a separate narrow toolbar row and bounded output allocation. The 46 automated tests, build and 118 Linux browser checks pass. Read [the repair review](sdd-docs/reviews/viewport-repair.md). Windows remains open. No commit or push is authorized.

## Command pane increment

USR-028 and PAN-001–004 are implemented under validated gate LOGO-PANE-001. The pane is translucent and resizes at its edges. The Output button is removed. Linux checks pass: 52 automated tests, 149 browser checks and the build. Read [the review](sdd-docs/reviews/pane.md). Windows remains open. No commit or push is authorized.

## Compact toolbar, 2026-12-26

Commit c36488e saves the completed pane and focus work. The next increment implements USR-030 and TBR-001–004. Gate LOGO-TOOLBAR-001 passed. Read [the toolbar plan](sdd-docs/plans/toolbar.md). Four smaller controls replace the earlier six: Run/Stop, import, export and Reset. The user selected folder and disk icons. EDIT/ED retains editor access. The stage results and limits are in [the current consolidation review](sdd-docs/reviews/implementation-consolidation.md). No new commit or push is requested.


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

Viewport Wrap setting: implemented USR-042. See sdd-docs/reviews/viewport-wrap.md for checks and limits. Windows acceptance remains open.

Names and scope, 2026-12-27: BND-001–006 implemented. Read sdd-docs/reviews/bindings.md. Automated tests and build pass. Browser and Windows remain open. Procedure results, control and graphics are still requested and incomplete.

## Procedure results, control and turtle language commands

RES-001–007 and TUR-001–004 cover the new commands. See the results and
graphics-commands plans and reviews under sdd-docs. Drawing snapshots and
display-device commands remain separate work. Windows acceptance remains open.

Drawing snapshots: implemented SNP-001–005 after gate LOGO-SNAPSHOTS-001.
See sdd-docs/plans/snapshots.md and sdd-docs/reviews/snapshots.md.
Linux tests, build, and the local Chromium check passed.

Array data: ARR-001–005 are implemented. See sdd-docs/reviews/arrays.md.
Continue with workspace commands. AIM-313 PDF pages 34–36 describe the
workspace. SETASIZE also requires a workspace reinitialization contract.

Workspace commands: WSP-001–006 are implemented. See
sdd-docs/reviews/workspace.md. Continue with console input and debugging.

Console input: INP-001–003 are implemented. See sdd-docs/reviews/input.md.

Environment operations: ENV-001–003 are implemented. See sdd-docs/reviews/environment.md.

Evaluate a list: RUN-001–002 are implemented. See sdd-docs/reviews/run.md.

Trace and step: TRC-001–002 are implemented. See sdd-docs/reviews/trace.md.

Pause and resume: PAU-001 and PAU-002 are implemented. See
sdd-docs/reviews/pause.md. Error handling is the next debugging increment.

DEBUG error pauses: DBG-001–003 are implemented. Each new language
increment must include a runnable example. See sdd-docs/reviews/debug.md.

Runtime error handlers: ERR-001–004 are implemented. Read
sdd-docs/reviews/error-recovery.md and run examples/error-recovery.logo.

Generated procedures: GEN-001–003 are implemented. See
sdd-docs/reviews/generated-procedures.md. Editing existing procedures
remains open.

Procedure editing: PED-001–003 are implemented for numbered definitions.
See sdd-docs/reviews/procedure-editing.md. Edit buffer commands and
title edits remain open. Chromium and Windows checks remain open.

## Procedure consolidation

The [consolidation plan](sdd-docs/plans/procedure-consolidation.md) and
[review](sdd-docs/reviews/procedure-consolidation.md) record the shared
procedure source and END paths. Continue under the
[remaining command plan](sdd-docs/plans/all-commands.md). Windows acceptance
and the remaining historical commands stay open.

## Fractional relative motion

FMO-001–003 extend FORWARD, BACK, RIGHT and LEFT to fractional inputs.
The tests, static build and Linux Chrome check passed. Windows acceptance
remains open. See the [review](sdd-docs/reviews/fractional-motion.md).

## Source comments

COM-001–003 add exclamation comments at supported token boundaries.
Automated tests, static build and Linux Chrome checks passed. Windows
acceptance remains open. See the [review](sdd-docs/reviews/comments.md).

## Grammar and numbers

GRN-001–005 cover quoted punctuation, numeric spelling, range checks
and calculated result text. The Linux checks passed. Windows acceptance
and exact PDP-11 arithmetic remain open. See the
[grammar and numbers review](sdd-docs/reviews/grammar-numbers.md).
