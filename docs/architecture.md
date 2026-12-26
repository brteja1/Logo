# Logo project architecture

Status: architecture of the current browser implementation. The full manual target still needs later design increments.

The [project specification](spec.md) defines scope and behavior. The [detailed requirements](../sdd-docs/requirements/logo.md) retain authoritative IDs and change decisions. This document describes existing implementation choices. It does not settle unresolved historical semantics.

## System structure

The browser owns program text, execution state and drawing state. Node.js runs build and test tools. A static host serves production assets. No application backend or external runtime package is required.

```mermaid
flowchart LR
  Text[Prompt and single modal editor] --> App[Browser controller]
  Assist[Indentation and completion] --> Text
  Files[Local program files] <--> App
  App --> Compiler[Logo compiler]
  Compiler --> Program[Command bodies and procedures]
  Program --> Runtime[Generator interpreter]
  Runtime --> State[Turtle state]
  Runtime --> Ink[Drawing events]
  State --> Canvas[Canvas renderer]
  Ink --> Canvas
  App --> Runtime
```

| File | Responsibility |
| --- | --- |
| `index.html` | Workspace, controls, textareas, overlay, status areas and protection dialogs |
| `style.css` | Terminal appearance, viewport layout, source layers and overlay sizing |
| `src/app.js` | Session actions, execution scheduling, drawing, dialogs and file operations |
| `src/session.js` | Draft, active source, saved baseline, procedures, filename and bounded history |
| `src/logo.js` | Compilation, diagnostics, turtle state and execution generator |
| `src/highlight.js` | Escaped source markup for syntax colors |
| `src/assist.js` | Indentation edits, completion vocabulary, templates and keyboard interactions |
| `src/examples.js` | Static example programs retained for regression checks |
| `scripts/build.mjs` | Production directory creation and runtime asset copying |
| `tests/` | Interpreter, editor/example and build checks |

## Compiler boundary

`compile(source, active = new Map())` returns `{ main, procedures }`. It normalizes line endings and parses supported source without drawing effects. Procedure discovery collects signatures before bodies are parsed. This permits calls to definitions that occur later in the source.

Prompt compilation copies active procedure records and retains their compiled bodies. It does not mutate the active table or replay program main commands. Whole-program Apply and Load compile with an empty initial table.

The compiler retains source line locations. It creates command objects with a canonical name, arguments and line. REPEAT objects also contain a parsed body. Arguments represent numeric literals, quoted words, nested list literals, input references, or reporter expressions. Precedence parsing builds infix reporter nodes. Conditional nodes retain selected branch bodies for line or group execution. Procedure records contain input names and a command body.

Aliases become canonical command names. Reserved names, duplicate definitions, invalid inputs, malformed brackets, unknown commands and unsupported values produce `LogoError` diagnostics. Instruction-list parsing limits nesting to 128.

This compiler is specific to the implemented profile. It is not a parser for the complete AIM-313 grammar. Words, lists and reporter expressions use the validated value design. Arithmetic and conditional parsing use the MTH and CND contracts. General variables and procedure return values need later design increments.

## Execution model

`createState()` returns `{ x: 0, y: 0, heading: 0, penDown: true, visible: true }`.

`execute(program, state = createState(), emit = () => {})` returns a generator. The caller supplies persistent turtle state and a drawing-event callback. Execution updates that state and yields snapshots at command and frame boundaries.

Frames contain a command body, program counter, input map and kind. Each call frame also owns its TEST state, initially FALSE. Branch and repeat frames use their enclosing call state. Call frames represent top-level execution or a procedure call. Repeat frames also retain the remaining iteration count. The newest frame occupies the array end. Input lookup scans backward through active frames. Empty repeat frames still yield, so large empty loops can be stopped.

Procedure calls push call frames. Body completion pops a frame. Repeat completion either resets its program counter or pops it. STOP removes active repeat frames and the nearest call frame. The total frame limit is 256. Loop execution does not expand a body into count-sized storage.

Movement computes and validates the destination before it emits a line or commits coordinates. Drawing callbacks receive `{ type: 'line', from, to }` or `{ type: 'clear' }`. Text output uses `{ type: 'text', text }`. The browser provides the callback used in production. Errors retain earlier completed effects.

The existing [stack mapping](../sdd-docs/formal-reasoning/logo/core/catalog-lookups.md) maps array-end push/pop to the catalog Stack operations through sequence reversal. Dynamic name lookup comes from the language contract. No compiled theorem witness or proof of full interpreter correctness is claimed.

## Scheduling and cancellation

The controller compiles current source before it creates the generator. Execution uses batches of at most 100 generator advances or approximately eight milliseconds. A zero-delay timer schedules the next batch and allows browser events between batches.

A generation token rejects callbacks from an earlier run. Stop advances the token, closes the generator with `return()`, restores controls and renders completed state. Execution is cooperative on the browser main thread. There is no Web Worker.

Compilation is synchronous. The batching guarantee applies to execution. Very large source can still block while it compiles or while editing assistance processes it. No source-size or compilation-latency guarantee has been established.

## Drawing and resizing

Turtle coordinates are independent of CSS pixels. The renderer centers the logical square inside the rectangular graphics area and uses the smaller screen dimension for uniform scaling. Positive logical Y maps upward. The visible canvas uses the device pixel ratio.

An 800 by 800 backing canvas retains drawing ink. The visible canvas composites that ink and draws the turtle marker separately. Visibility changes affect the marker. A ResizeObserver triggers rendering without resetting ink or turtle state. The marker retains a fixed CSS-pixel size.

The backing store is raster data. This design does not retain a vector scene or an execution history for replay. Host trigonometry and canvas rasterization do not reproduce historical hardware exactly.

## Source and editor state

Session owns the exact-text draft, active source, saved baseline, compiled program, filename and history. The modal textarea edits that draft. Apply compiles before assignment. Load first prepares a compiled candidate, then commits all source and definition fields after protection succeeds. Prompt compilation reads active procedures without installing definitions. History retains at most 100 entries.

The highlighter escapes source markup. A transparent native textarea overlays the syntax layer. Assistance uses draft vocabulary in the editor. The prompt has no assistance instance; direct guarded key handling submits Enter and retains native Shift+Enter and history. Prompt Enter executes; editor Enter indents. Composition and read-only states suppress assistance. EDIT selects source in this same textarea; it does not create another procedure buffer.

A native modal covers the canvas with slight transparency and backdrop blur. CSS feature and reduced-transparency checks select an opaque fallback. The underlying drawing remains in its backing canvas. No pan or zoom is part of this increment.

## File and session transitions

Load validates UTF-8, text control characters and Logo compilation before protection and commit. Save writes the exact draft through showSaveFilePicker when available. A completed write and close updates the filename and saved baseline. AbortError cancels the operation. Without that API, Save exports the exact draft using a Blob and object URL. The filename is the loaded name or program.logo. For the download path, initiation retains the saved baseline and blocks pending protected replacement; no completion-confirmation dialog is shown. Save never applies definitions.

The busy flag serializes confirmation and replacement. Native dialogs return Save, Discard or Cancel. Reset requests protection before it invalidates the execution generation. An approved reset clears session fields, turtle, ink, output and input state. Cancel does not stop execution. Stop invalidates the current generation and retains the other state.

Before-unload protection requests a browser warning for dirty source. Source and drawing remain in page memory. There is no persistent storage, account or upload path. Read [the session mapping](../sdd-docs/architecture/session.md) for requirement links and the state interpretation.

## Build and hosting

The project uses native ES modules and Node.js 22 or later. `npm test` runs the interpreter, editor, values, session, pane, arithmetic, conditional and build checks. `npm run build` recreates `dist/` and copies HTML, CSS and seven runtime JavaScript modules. No package installation, bundler or TypeScript compilation is required by the current implementation.

Relative asset paths support a GitHub Pages repository path. Serve `dist/` over HTTP for local operation. Production publication and hosted acceptance remain pending. Observability tools and SDD evidence are development tools and are excluded from production assets.

The separate programming-language-semantics checkout is not a runtime component. Its language analysis support does not provide Logo execution.

## Evidence and maintenance

Detailed records stay under `sdd-docs/`. The database stores declared stage inputs and fingerprints. Requirement gates validate each changed contract before dependent implementation. Older stage records can be stale after later increments; the existence of a record is not current acceptance evidence.

The local observability browser reads project task registrations, work records and document snapshots. Its snapshots require explicit refresh when documents change. Resolved navigation links do not complete the underlying work. Preserve earlier failures and uncertainty rather than replacing them with inferred success.

Read [the consolidation review](../sdd-docs/reviews/implementation-consolidation.md) for current checks and limits. Earlier value and consolidation results remain historical evidence. Windows acceptance, broad accessibility and file recovery coverage, complete command coverage and historical numeric equivalence remain open.

## Design work still required

The [remaining command plan](../sdd-docs/plans/all-commands.md) governs later increments. Resolve remaining historical expression, numeric-precision and scope gaps before their later increments. Arrays, procedure return values, console input, workspace operations, display snapshots and debugging need their own validated contracts and representation choices.

Pending input must retain a Stop path. Display snapshots need explicit ownership and lifetime rules. New features must retain current file protection, layout and cancellation behavior. Their final APIs and representations are not selected here.

## Data and text output

The parser now builds literal, reference and reporter expression nodes. Finite nested arrays represent lists. Strings and numeric values represent words. Reporter evaluation produces command inputs before effects. Text events go to the compact transcript over the canvas. It retains the last 100000 characters with a notice. See [the value design and Sequence mapping](../sdd-docs/architecture/values.md). This mapping is not a proof.

The [UI fit design](../sdd-docs/architecture/ui-fit.md) maps UIF-001–004. A viewport flex column bounds the header and terminal. The toolbar toggle keeps controls reachable at all widths. Its action row floats below the toggle when expanded. See the [window repair](../sdd-docs/changes/viewport-repair.md). The one-line prompt scrolls its text. The editor dialog has one source column and no example controls. The initial example text and execution state remain.

The [pane design](../sdd-docs/architecture/pane.md) maps PAN-001–004. `src/pane.js` owns bounded rectangle transitions and pointer or keyboard controls. Manual resizing uses an absolute rectangle below the header. The initial compact pane retains the flex layout. Output expansion uses pane size.

The [compact toolbar design](../sdd-docs/architecture/toolbar.md) maps TBR-001–004. controls() derives the shared execution button action, glyph, label and disabled state from runner and busy. Its click handler invokes the existing Run or Stop action. Editor access uses EDIT/ED or definition entry. The four 32-pixel buttons use 18-pixel SVG glyphs, including the selected folder and disk drawings.


The toolbar uses one expanded class and matching aria-expanded state at every width.
The previous 480-pixel inline-mode listener is removed under TBC-001.
Only the Close icon remains in the modal header under EDX-001.
The existing internal Apply transaction is still used by main-toolbar Run.

Arithmetic uses bounded integers and explicit numeric-word conversion.
Floating results use host arithmetic and profile formatting.
BOTH and EITHER convert both Boolean inputs before combination, as MTH-004 requires.
The [consolidation design](../sdd-docs/architecture/implementation-consolidation.md)
records the toolbar state mapping and retained guarantees.


Bracketed IF uses the existing instruction-list parser for thenBody and an empty elseBody. The existing IF execution frame handles it. Line and parenthesized forms retain their original parser path. See [the bracketed IF design](../sdd-docs/architecture/bracket-if.md).


APL-001 restores #apply beside Close. Its guarded handler calls Session.apply, refreshes source labels and hides stale prompt suggestions. It does not start execution. controls disables Apply when runner or busy is active. See [the Apply design](../sdd-docs/architecture/apply.md).

NPC-001 removes prompt suggestion/hint markup and all prompt assistance calls. Editor assistance and Session APIs remain unchanged.

SAV-001–003 use #save-status in the top-left identity header. A source-associated notice clears after edits or session replacement. Native completed writes show Saved; fallback initiation shows Download started without saved-baseline mutation.
