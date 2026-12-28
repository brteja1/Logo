# SDD records

- [Optional infinite canvas](requirements/logo.md#optional-infinite-2d-canvas),
  [plan](plans/infinite-canvas.md), [review](reviews/infinite-canvas.md),
  and [task navigator](infinite-canvas-navigation.html).

- [Default recursive tree](requirements/default-tree.md), [plan](plans/default-tree.md),
  [review](reviews/default-tree.md), and [evidence](formal-reasoning/logo/default-tree/README.md).

- [Pages requirements](requirements/deploy.md), [design](architecture/deploy.md),
  [plan](plans/deploy.md), and [review](reviews/deploy.md): repository and site delivery.
  Detailed checks are in [the evidence index](formal-reasoning/logo/deploy/README.md).

- [Requirements](requirements/logo.md): retained revision 1, current AIM-313 clauses, language rules, and platform requirements.
- [Source comments](requirements/comments.md): the supported AIM-313 comment form.
- [Grammar and numbers](requirements/grammar-numbers.md) covers quoted words, numeric input limits and calculated results.
- [Sources](requirements/sources.md): source locations and access results.
- [Plan](plans/logo.md): future tasks and acceptance checks.
- [Initial review](reviews/logo.md): revision 1 evidence. This is a historical record.
- [AIM-313 review](formal-reasoning/logo/aim313-review.md): revision 2 evidence and open gaps.
- [Language review](reviews/document-language.md): language edit scope and review limits.
- [Technical vocabulary](database/technical-vocabulary.md): technical terms and permitted uses.

Detailed work records are under formal-reasoning/logo.
The stage database is database/project.json. Some records are stale after the requirement changes.
Use the external SDD store tool with --project /linuxdev/localgit/Logo.
A current input hash does not prove correctness or historical compatibility.
No lifecycle proof ledger is claimed.

Project entry documents: [specification](../docs/spec.md) and [architecture](../docs/architecture.md). These summarize approved requirements and the current implementation. The detailed requirement IDs remain authoritative.

- [Development consolidation](changes/consolidation.md): current checks, saved build and evidence limits.
- [Consolidation review](reviews/consolidation.md): requirement and implementation traceability.

- [Responsive interface design](architecture/mobile.md), [plan](plans/mobile.md), [implementation](implementation/mobile.md) and [review](reviews/mobile.md): historical phone/desktop UI evidence; withdrawn by the layout rollback.

- [Layout rollback](changes/layout-revert.md): historical restored interface and retained document move.

- [Shared session design](architecture/session.md), [plan](plans/session.md), [implementation](implementation/session.md), [tests](tests/session.md) and [review](reviews/session.md): current continuous canvas, shared procedures, blurred editor and Reset. Earlier layout records are historical.

- [Current state consolidation](changes/consolidation-session.md) and [review](reviews/consolidation-session.md): fresh Linux checks, current input hashes, retained historical records and local commit scope. Optional observability is off.

- [UI fit design](architecture/ui-fit.md), [plan](plans/ui-fit.md), [implementation](implementation/ui-fit.md), [tests](tests/ui-fit.md), [review](reviews/ui-fit.md) and [maintenance](changes/ui-fit.md): current one-line prompt, bounded window layout and editor without examples. Gate LOGO-UI-FIT-001 replaces affected session UI rules.

- [Visible window repair](changes/viewport-repair.md), [tests](tests/viewport-repair.md) and [review](reviews/viewport-repair.md): current toolbar and output allocation under unchanged UIF-002. Earlier UI fit evidence is historical for the changed CSS.

- [Command pane](changes/pane.md), [tests](tests/pane.md) and [review](reviews/pane.md): current pane contract PAN-001–004. Earlier button and expansion evidence is historical.

- [Command focus appearance](changes/prompt-focus.md): FOC-001 removes the command field highlight and retains its caret.

- [Compact toolbar](requirements/toolbar.md), [design](architecture/toolbar.md), [plan](plans/toolbar.md), [current implementation](implementation/implementation-consolidation.md), [tests](tests/implementation-consolidation.md), [review](reviews/implementation-consolidation.md) and [change](changes/implementation-consolidation.md): current four-button toolbar under LOGO-TOOLBAR-001. Earlier six-button evidence is historical for the replaced controls.

- [Header title and collapsible toolbar](reviews/header.md): `USR-031` and `HDR-001`–`HDR-003` under `LOGO-HEADER-001`, keeping `LOGO` visible at the top left and collapsing toolbar buttons into `#toolbar-toggle` at `<= 480px`.

- [Arithmetic, math, and logic](reviews/math.md): `USR-032` and `MTH-001`–`MTH-006` under `LOGO-MATH-001`.

- [Conditional branching](reviews/cond.md): `USR-033` and `CND-001`–`CND-004` under `LOGO-COND-001`.

- [Overlay close icon and Save file picker](reviews/editor-close.md): `USR-034` and `EDX-001`–`EDX-003` under `LOGO-EDITOR-CLOSE-001`.


- [Implementation consolidation](reviews/implementation-consolidation.md): current TBC toolbar,
  MTH-004 Boolean validation repair, corrected summaries and fresh Linux checks.
  Read [the evidence index](formal-reasoning/logo/implementation-consolidation/README.md)
  and [the maintenance outcome](changes/implementation-consolidation.md).
  Earlier snapshots retain their dated scope. Windows acceptance remains open.

- [Bracketed IF](reviews/bracket-if.md): browser extension USR-036 and BIF-001–003.

- [Restored overlay Apply](reviews/apply.md): USR-037, APL-001–002 and current Linux evidence.

- [Apply icon sizing](reviews/apply-icon.md): check-mark Apply matched to Close under API-001.

- [Prompt completion removal](reviews/prompt-no-completion.md): NPC-001–002 retain editor assistance and native prompt input.

- [Duplicate editor hint removed](reviews/editor-hint.md): HNT-001 retains the live hint and removes the smaller static copy.

- [Save status](reviews/save-status.md): SAV-001–003 remove completion confirmation and retain truthful top-left status.

- [Execution frame consolidation](reviews/execution-frames.md) and
  [navigator](execution-frames-navigation.html) cover shared interpreter
  frame setup and the Linux checks.

- [Parser consolidation](reviews/parser-consolidation.md) covers grouped
  inputs and nested instruction lists. [Completion coverage](reviews/completion-coverage.md)
  covers the overlay and prompt. The [task navigator](parser-consolidation-navigation.html)
  shows both tasks and their check attempts.

- [Berkeley Logo extensions](reviews/berkeley-extensions.md) covers
  REPCOUNT, LABEL, SETLABELHEIGHT, and the two examples.
  The [task navigator](berkeley-extensions-navigation.html) shows the
  specification, design, and check attempts.

- [Program editor geometry](reviews/editor-geometry.md) covers movement,
  resizing, the default rectangle, and retained editor behavior.
  The [task navigator](editor-geometry-navigation.html) shows the
  requirement check, design, and check attempts.

- [Fractional SETXY](reviews/fractional-setxy.md) covers numeric
  coordinates and viewport behavior. The [task navigator](fractional-setxy-navigation.html)
  shows the specification, design, and check attempts.

- [Turtle input consolidation](reviews/motion-consolidation.md) covers
  shared numeric checks, Linux verification and the open Windows checks.
  The [task navigator](motion-consolidation-navigation.html) shows the
  work items and check attempts.

- [Language help](reviews/help.md) records the guide, its toolbar and
  prompt access, and the Pages checks.
