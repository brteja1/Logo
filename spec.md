# Logo project specification

Status: current project summary. Full AIM-313 compatibility is incomplete.

This document brings the approved requirements into one project view. The [detailed requirements](sdd-docs/requirements/logo.md) retain the requirement IDs, historical revisions, source clauses and change decisions. This summary does not add requirements or change their precedence. Later approved scope clauses replace conflicting earlier clauses. Read the [source register](sdd-docs/requirements/sources.md) when a historical rule is uncertain.

## Purpose and baseline

Build an interactive Logo programming environment for learning and drawing. Use the December 1974 MIT LOGO Manual, AIM-313, by L. E. Goodman as the historical baseline. The user supplied [the scanned manual](docs/AIM-313.pdf).

The original 1970–1971 target was replaced by this baseline. Modern Logo behavior must not fill historical gaps without evidence and an approved requirement change.

The approved target includes the remaining language and graphics commands. Physical devices and PDP-11 file operations are excluded. Browser program Load and Save remain required. Excluded commands remain visible in the historical inventory so source coverage is preserved.

Requirement groups: USR-004, USR-012–013, SCOPE-001–005 and ALL-001–003.

## Platform and delivery

The application is a static HTML, CSS and JavaScript site. The user prefers TypeScript or JavaScript and GitHub Pages deployment. The current implementation uses JavaScript ES modules. It does not need an application server to execute Logo.

Build and browser operation must work on Windows and Linux. Production assets must use relative paths suitable for a GitHub Pages project URL. Document the required tools and supported platform choices. Browser versions and full platform acceptance remain open.

The current build requires Node.js 22 or later. It uses no external packages. The production artifact is `dist/`. A local static server is needed to open the application through HTTP. Deployment has not been performed. Native installers and offline operation are not current guarantees.

Requirement groups: USR-008–009, PLAT-001–006 and WEB-001–007.

## Language contract

Implement the manual through validated increments. Each affected group needs source-based semantics before design and implementation. Unsupported commands must produce an error. An empty implementation does not satisfy a command requirement.

The target covers values and evaluation, procedure definitions and calls, names and dynamic scope, data operations and arrays, control flow, console input and output, workspace operations, graphics, debugging and error handling. The [remaining command plan](sdd-docs/plans/all-commands.md) describes these groups.

The [command inventory](sdd-docs/requirements/manual-command-inventory.md) records 195 index rows, including subcommands and excluded operations. It is not a complete grammar. Its initial status counts predate later graphics additions. Do not use that count as current implementation coverage. Operators, special syntax and main-text definitions also need review.

### Implemented profile

| Area | Current support |
| --- | --- |
| Movement | FORWARD/FD, BACK/BK/BACKWARD, RIGHT/RT, LEFT/LT |
| Pen and display clearing | PENUP/PU, PENDOWN/PD, CLEARSCREEN/CS, WIPECLEAN/WC |
| Position and direction | HOME, SETX, SETY, SETXY, SETHEADING |
| Visibility | HIDETURTLE/HT, SHOWTURTLE/ST |
| Procedures | TO, END, word and list inputs, nested calls, dynamic input lookup, STOP |
| Iteration | REPEAT with bracketed instruction lists and nested bodies |
| Data | Word and list literals; COUNT, FIRST/F, LAST/L, BUTFIRST/BF, BUTLAST/BL, WORD, SENTENCE/SE, LIST, FPUT, LPUT, WORDP, LISTP, EMPTYP, EQUAL |
| Text output | PRINT/PR, TYPE, FPRINT |

Commands and names are case-insensitive in this profile. Inputs can be integer literals, quoted words, nested list literals, colon-prefixed procedure input references, or supported reporter expressions. Arithmetic, general variables and procedure return values remain pending. Numeric commands retain their integer checks. Procedure names and input names must match the supported name syntax. Duplicate procedure names, duplicate inputs and reserved command names are rejected.

Procedure definitions occupy source lines. Optional procedure line numbers must increase. The whole source is compiled before execution. A syntax error therefore leaves the drawing unchanged. Runtime errors retain effects from commands that already finished. Diagnostics identify the source line.

Input lookup searches the active frames from newest to oldest. A procedure has its own input map. STOP exits the nearest procedure or top-level call context, including its active REPEAT bodies. The application Stop control cancels the entire run.

REPEAT counts are nonnegative safe integers. The count is evaluated once on entry. A body can span lines and contain nested loops or calls. Empty and very large loops remain cancellable during execution. Instruction-list nesting is limited to 128. Active execution frames are limited to 256.

REPEAT, BACKWARD and unnumbered procedure lines are explicit browser-profile extensions. Their implementation does not establish AIM-313 equivalence.

Requirement groups: CORE-001–003, SCOPE-002–005, REP-001–004 and VAL-001–007.

### Drawing behavior

The logical display is 400 by 400 units. The center is `(0, 0)`. Positive Y points up. Heading zero points up. Heading increases clockwise and is normalized to `[0, 360)`.

The turtle starts at the center, visible, with the pen down. Movement draws when the pen is down. Hiding the turtle hides its marker and retains drawing behavior.

The current profile uses NOWRAP. Coordinates must remain in `[-200, 200]`. Movement and setter inputs use the range `-32768` through `32767`. A failed movement or setter must not change position or add its line. Movement uses host floating-point trigonometry, with a small boundary tolerance. It does not reproduce PDP-11 numeric precision.

HOME draws to the center when the pen is down, then sets heading to zero. SETX, SETY and SETXY draw to the new position when the pen is down. SETHEADING changes direction without drawing. CS clears the drawing and resets position and heading. WC clears the drawing and retains position and heading. These operations retain pen and visibility state.

Wrapping, position reporters, complete numeric semantics and advanced display operations remain pending.

Requirement groups: A74-016–017, HOM-001–002 and GFX-001–004.

## Workspace and execution controls

Show a rectangular graphics area above a rectangular program editor. Place two button columns to the editor's right. The first column has Run/Stop and Clear Prg. The second has Load and Save. The editor height matches the button area and has scrollbars.

The complete workspace fits the browser height at 640 by 480 and larger with command help collapsed. Smaller windows and expanded help can require page scrolling. The graphics area uses the remaining space. Resizing preserves the drawing, logical coordinates and turtle position.

Run uses the current program. During execution, its label becomes Stop. Stop retains the program and completed drawing. Source editing, loading, clearing and example replacement are locked during execution. Run may continue from the existing turtle state; it does not implicitly clear the display. Use CS in the program when a reset is required.

Clear Prg clears source only. It retains the drawing and turtle state. Protect unsaved source before replacement or clearing.

Requirement groups: UI-001–012, LAY-001–015 and WEB-006. Later LAY clauses replace earlier layout choices.

## Files and unsaved source

Load accepts local UTF-8 plain-text program files. Decode and check the file before replacing current source. A cancelled load or failed decode retains current source. Loading never executes the program. Readable Logo with a syntax error remains available for correction.

Save exports the exact current source as a local `program.logo` download. The application reports that an export was prepared. Browser download initiation does not prove that the file reached disk.

Before destructive replacement of dirty source, offer Save, Discard and Cancel. The Save path also requires the user to confirm that the exported file was retained. Failed export, cancellation or missing confirmation preserves current source. A normal Save does not automatically mark source as safely stored. Request browser exit protection when source differs from its accepted baseline.

The application does not upload program content. Persistent browser workspace storage is not implemented.

Requirement groups: USR-010 and FILE-001–006.

## Expanded program editor

Both source views show syntax colors while retaining plain-text editing. Expand opens a larger rectangular modal editor. Minimize or Escape closes it and retains changes. Source and selection transfer between views. Run/Stop is available in the overlay.

Provide six examples: Square, Procedure inputs, Nested loops, Pen and HOME, Position and visibility, and Christmas tree. Choosing a name does not replace or run source. Use Example protects dirty source, inserts the example and leaves execution to Run.

The overlay provides two-space indentation, closing-line dedentation, Tab and Shift+Tab editing, command and procedure completion, input suggestions, TO/REPEAT templates and syntax hints. Ctrl+Space opens completions. Arrow keys select. Tab accepts. Escape dismisses suggestions before closing the overlay on a later press. Assistance must preserve read-only state and input-method composition.

Colors and hints are editing assistance. The compiler determines executable syntax. Keyboard operation, visible focus and accessible control labels remain required.

Requirement groups: USR-022–023 and EDT-001–008.

## Verification and remaining work

The values increment recorded 38 automated tests and 54 focused Linux Chrome checks. The [consolidation record](sdd-docs/changes/consolidation.md) gives the current checks and build hashes. These results cover selected behavior. They do not establish full historical or platform conformance.

Pending work includes remaining manual commands, historical grammar and numeric decisions, Windows acceptance, broader browser/file/accessibility acceptance, full coverage reconciliation and review of stale SDD outcomes. Full ASD-STE100 dictionary compliance is also unverified. The requested external semantics download remains incomplete. That project is a reference and does not execute Logo.

The proposed observability skill verification update has not been applied. The user requested a local commit for this consolidation. Publication and pushes require a separate user request.

See [the editor review](sdd-docs/implementation/editor.md), [current architecture](architecture.md), [project records](sdd-docs/README.md) and [remaining command plan](sdd-docs/plans/all-commands.md). A passed incremental gate does not establish full-language completion.

## Words and lists increment

VAL-001–007 define the implemented data and output subset. Read [the review](sdd-docs/implementation/values.md). Arithmetic, general variables and the complete historical grammar remain pending. Windows has not been checked because no Windows machine is available.
