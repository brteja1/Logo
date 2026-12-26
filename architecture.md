# Logo project architecture

Status: architecture of the current browser implementation. The full manual target still needs later design increments.

The [project specification](spec.md) defines scope and behavior. The [detailed requirements](sdd-docs/requirements/logo.md) retain authoritative IDs and change decisions. This document describes existing implementation choices. It does not settle unresolved historical semantics.

## System structure

The browser owns program text, execution state and drawing state. Node.js runs build and test tools. A static host serves production assets. No application backend or external runtime package is required.

```mermaid
flowchart LR
  Text[Compact and expanded editors] --> App[Browser controller]
  Assist[Indentation and completion] --> Text
  Examples[Static examples] --> App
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
| `src/app.js` | Source synchronization, execution scheduling, drawing, dialogs and file operations |
| `src/logo.js` | Compilation, diagnostics, turtle state and execution generator |
| `src/highlight.js` | Escaped source markup for syntax colors |
| `src/assist.js` | Indentation edits, completion vocabulary, templates and keyboard interactions |
| `src/examples.js` | Six static example programs and descriptions |
| `scripts/build.mjs` | Production directory creation and runtime asset copying |
| `tests/` | Interpreter, editor/example and build checks |

## Compiler boundary

`compile(source)` returns `{ main, procedures }`. It normalizes line endings and parses supported source without drawing effects. Procedure discovery collects signatures before bodies are parsed. This permits calls to definitions that occur later in the source.

The compiler retains source line locations. It creates command objects with a canonical name, arguments and line. REPEAT objects also contain a parsed body. Arguments represent integer literals, quoted words, nested list literals, input references, or reporter expressions. Procedure records contain input names and a command body.

Aliases become canonical command names. Reserved names, duplicate definitions, invalid inputs, malformed brackets, unknown commands and unsupported values produce `LogoError` diagnostics. Instruction-list parsing limits nesting to 128.

This compiler is specific to the implemented profile. It is not a parser for the complete AIM-313 grammar. Words, lists and reporter expressions use the validated value design. Arithmetic, general variables and procedure return values need later design increments.

## Execution model

`createState()` returns `{ x: 0, y: 0, heading: 0, penDown: true, visible: true }`.

`execute(program, state = createState(), emit = () => {})` returns a generator. The caller supplies persistent turtle state and a drawing-event callback. Execution updates that state and yields snapshots at command and frame boundaries.

Frames contain a command body, program counter, input map and kind. Call frames represent top-level execution or a procedure call. Repeat frames also retain the remaining iteration count. The newest frame occupies the array end. Input lookup scans backward through active frames. Empty repeat frames still yield, so large empty loops can be stopped.

Procedure calls push call frames. Body completion pops a frame. Repeat completion either resets its program counter or pops it. STOP removes active repeat frames and the nearest call frame. The total frame limit is 256. Loop execution does not expand a body into count-sized storage.

Movement computes and validates the destination before it emits a line or commits coordinates. Drawing callbacks receive `{ type: 'line', from, to }` or `{ type: 'clear' }`. Text output uses `{ type: 'text', text }`. The browser provides the callback used in production. Errors retain earlier completed effects.

The existing [stack mapping](sdd-docs/formal-reasoning/logo/core/catalog-lookups.md) maps array-end push/pop to the catalog Stack operations through sequence reversal. Dynamic name lookup comes from the language contract. No compiled theorem witness or proof of full interpreter correctness is claimed.

## Scheduling and cancellation

The controller compiles current source before it creates the generator. Execution uses batches of at most 100 generator advances or approximately eight milliseconds. A zero-delay timer schedules the next batch and allows browser events between batches.

A generation token rejects callbacks from an earlier run. Stop advances the token, closes the generator with `return()`, restores controls and renders completed state. Execution is cooperative on the browser main thread. There is no Web Worker.

Compilation is synchronous. The batching guarantee applies to execution. Very large source can still block while it compiles or while editing assistance processes it. No source-size or compilation-latency guarantee has been established.

## Drawing and resizing

Turtle coordinates are independent of CSS pixels. The renderer centers the logical square inside the rectangular graphics area and uses the smaller screen dimension for uniform scaling. Positive logical Y maps upward. The visible canvas uses the device pixel ratio.

An 800 by 800 backing canvas retains drawing ink. The visible canvas composites that ink and draws the turtle marker separately. Visibility changes affect the marker. A ResizeObserver triggers rendering without resetting ink or turtle state. The marker retains a fixed CSS-pixel size.

The backing store is raster data. This design does not retain a vector scene or an execution history for replay. Host trigonometry and canvas rasterization do not reproduce historical hardware exactly.

## Source and editor state

The compact textarea is the canonical program source. Overlay input copies its value to that textarea before both highlight layers are refreshed. The expanded view is synchronized with the canonical value. Selection transfers when opening or closing the overlay.

Each textarea has a matching noninteractive source layer. The highlighter escapes text before inserting markup. Native textareas retain keyboard editing and selection. Highlight markup is presentation data and is not compiled as HTML or executed as JavaScript.

Assistance runs only in the overlay. Pure helpers calculate indentation and replacement ranges. Completion metadata includes supported command signatures and procedures/input names found in current source. Accepted edits use `setRangeText`, update canonical source and refresh both views. Read-only and composition guards prevent assistance from changing locked or incomplete input.

The native modal dialog contains the large editor and examples. Browser focus behavior supports modal navigation. Example insertion uses the same source protection transaction as destructive replacement. Examples do not execute on selection.

## Files, dialogs and dirty state

A baseline string records the accepted source after initial load, file load or clear. Comparing canonical source with this baseline determines whether source is dirty. A normal export does not advance the baseline.

Load reads a selected file into memory, decodes UTF-8 with fatal errors and rejects disallowed control characters. It validates the container before prompting to replace source. Valid text is retained for editing even if Logo compilation fails.

Save creates a UTF-8 Blob and object URL, starts a `program.logo` download and later revokes the URL. The application cannot confirm disk completion. Destructive Save therefore uses a separate retained-file confirmation.

The `busy` flag serializes replacement transactions. Running state and busy state control edit locks and replacement controls. Native dialogs return Save, Discard or Cancel decisions. Before-unload protection requests a browser warning for dirty source. Browsers control the final warning and download behavior.

Source and ink live in memory. The current design has no persistent workspace database, server account or program-upload path.

## Build and hosting

The project uses native ES modules and Node.js 22 or later. `npm test` runs the interpreter, editor and build checks. `npm run build` recreates `dist/` and copies HTML, CSS and five runtime JavaScript modules. No package installation, bundler or TypeScript compilation is required by the current implementation.

Relative asset paths support a GitHub Pages repository path. Serve `dist/` over HTTP for local operation. Production publication and hosted acceptance remain pending. Observability tools and SDD evidence are development tools and are excluded from production assets.

The separate programming-language-semantics checkout is not a runtime component. Its language analysis support does not provide Logo execution.

## Evidence and maintenance

Detailed records stay under `sdd-docs/`. The database stores declared stage inputs and fingerprints. Requirement gates validate each changed contract before dependent implementation. Older stage records can be stale after later increments; the existence of a record is not current acceptance evidence.

The local observability browser reads project task registrations, work records and document snapshots. Its snapshots require explicit refresh when documents change. Resolved navigation links do not complete the underlying work. Preserve earlier failures and uncertainty rather than replacing them with inferred success.

The [value review](sdd-docs/implementation/values.md) records 38 automated tests and 54 focused Linux browser checks. Read the [consolidation record](sdd-docs/changes/consolidation.md) for current checks. Windows acceptance, broad accessibility and file recovery coverage, complete command coverage and historical numeric equivalence remain open.

## Design work still required

The [remaining command plan](sdd-docs/plans/all-commands.md) governs later increments. Resolve remaining historical expression, arithmetic and scope rules before extending compilation and evaluation. Arrays, procedure return values, console input, workspace operations, display snapshots and debugging need their own validated contracts and representation choices.

Pending input must retain a Stop path. Display snapshots need explicit ownership and lifetime rules. New features must retain current file protection, layout and cancellation behavior. Their final APIs and representations are not selected here.

## Data and text output

The parser now builds literal, reference and reporter expression nodes. Finite nested arrays represent lists. Strings and numeric values represent words. Reporter evaluation produces command inputs before effects. Text events go to a collapsed browser console. It retains the last 100000 characters with a notice. See [the value design and Sequence mapping](sdd-docs/architecture/values.md). This mapping is not a proof.
