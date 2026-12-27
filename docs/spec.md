# Logo project specification

Status: current project summary. Full AIM-313 compatibility is incomplete.

This document brings the approved requirements into one project view. The [detailed requirements](../sdd-docs/requirements/logo.md) retain the requirement IDs, historical revisions, source clauses and change decisions. This summary does not add requirements or change their precedence. Later approved scope clauses replace conflicting earlier clauses. Read the [source register](../sdd-docs/requirements/sources.md) when a historical rule is uncertain.

Source comments follow the supported token boundaries in [COM-001–003](../sdd-docs/requirements/comments.md).

## Purpose and baseline

Build an interactive Logo programming environment for learning and drawing. Use the December 1974 MIT LOGO Manual, AIM-313, as the historical baseline. Read the [manual at MIT](https://dspace.mit.edu/entities/publication/b3a67090-ad15-42da-98f4-df0a568c559b). The PDF is not included in this repository.

The original 1970–1971 target was replaced by this baseline. Modern Logo behavior must not fill historical gaps without evidence and an approved requirement change.

The approved target includes the remaining language and graphics commands. Physical devices and PDP-11 file operations are excluded. Browser program Load and Save remain required. Excluded commands remain visible in the historical inventory so source coverage is preserved.

Requirement groups: USR-004, USR-012–013, SCOPE-001–005 and ALL-001–003.

## Platform and delivery

The application is a static HTML, CSS and JavaScript site. The user prefers TypeScript or JavaScript and GitHub Pages deployment. The current implementation uses JavaScript ES modules. It does not need an application server to execute Logo.

Build and browser operation must work on Windows and Linux. Production assets must use relative paths suitable for a GitHub Pages project URL. Document the required tools and supported platform choices. Browser versions and full platform acceptance remain open.

The current build requires Node.js 22 or later. It uses no external packages. The production artifact is `dist/`. A local static server serves it over HTTP. The [deployment review](../sdd-docs/reviews/deploy.md) records the version checked on GitHub Pages.

Requirement groups: USR-008–009, PLAT-001–006 and WEB-001–007.

## Language contract

Implement the manual through validated increments. Each affected group needs source-based semantics before design and implementation. Unsupported commands must produce an error. An empty implementation does not satisfy a command requirement.

The target covers values and evaluation, procedure definitions and calls, names and dynamic scope, data operations and arrays, control flow, console input and output, workspace operations, graphics, debugging and error handling. The [remaining command plan](../sdd-docs/plans/all-commands.md) describes these groups.

The [command inventory](../sdd-docs/requirements/manual-command-inventory.md) records 195 index rows, including subcommands and excluded operations. Its status counts describe the restricted profile. Operators, special syntax and main-text definitions also need review.

### Implemented profile

| Area | Current support |
| --- | --- |
| Movement | FORWARD/FD, BACK/BK/BACKWARD, RIGHT/RT, LEFT/LT |
| Pen and display clearing | PENUP/PU, PENDOWN/PD, CLEARSCREEN/CS, WIPECLEAN/WC |
| Drawing snapshots | SNAP, DISPLAY, WIPE, NEWSNAP |
| Position and direction | HOME, SETX, SETY, SETXY, SETHEADING, SETTURTLE/SETT, XCOR, YCOR, HEADING, HERE |
| Pen state and boundary modes | PENP, WRAP, NOWRAP |
| Names and scope | MAKE, THING, colon references, LOCAL |
| Visibility | HIDETURTLE/HT, SHOWTURTLE/ST |
| Procedures | TO, END, word and list inputs, nested calls, dynamic lookup, STOP, OUTPUT, GO, TOPLEVEL |
| Iteration | REPEAT with bracketed instruction lists and nested bodies |
| Data | Word and list literals; COUNT, FIRST/F, LAST/L, BUTFIRST/BF, BUTLAST/BL, WORD, SENTENCE/SE, LIST, FPUT, LPUT, WORDP, LISTP, EMPTYP, EQUAL |
| Text output | PRINT/PR, TYPE, FPRINT |
| Arithmetic and logic | SUM/+, DIFFERENCE/-, PRODUCT/*, QUOTIENT, REMAINDER, INTEGER, RANDOM, SIN, COS, GREATER/>, LESS/<, NUMBERP, BOTH, EITHER, NOT |
| Conditionals | IF, THEN, ELSE, TEST, IFTRUE/IFT, IFFALSE/IFF |
| Arrays | DEFINEARRAY/DEFAR, STORE, GET, ASIZE, SETASIZE |
| Workspace | CONTENTS, PRINTOUT/PO, POTS, ERASE/ER, BURY, BURIED, TEXT |
| Console and environment | REQUEST, TYPEIN, CLOCK, WAIT, DATE, TIME, LEVEL, HELLO, GOODBYE |
| Source evaluation | RUN for instructions or one expression |
| Debugging and recovery | TRACE, STEP, PAUSE, CONTINUE/CO, DEBUG, ERSET, ERCLR, ERLIN, ERPRO, ERRET |
| Procedure generation and editing | Numbered TO and END rows, EDIT/ED, ERASE LINE/ERL, PRINTOUT LINE/POL, PRINTOUT TITLE/POT |

Commands and names are case-insensitive in this profile. Inputs can be integer literals, quoted words, nested list literals, colon-prefixed name references, reporter expressions, or calls that return a value. Arithmetic expressions and numeric comparisons are supported. FORWARD, BACK, RIGHT, LEFT and SETTURTLE accept fractions. Individual setters require integers. Procedure names and input names must match the supported name syntax. Duplicate procedure names, duplicate inputs and reserved command names are rejected.

Procedure definitions occupy source lines. Optional procedure line numbers must increase. The whole source is compiled before execution. A syntax error therefore leaves the drawing unchanged. Runtime errors retain effects from commands that already finished. Diagnostics identify the source line.

Name lookup searches the active calls from newest to oldest, then the global bindings. Each call has its own inputs and local bindings. The newest LOCAL declaration shadows any visible binding with the same name. MAKE updates the visible binding or creates a global binding. Global bindings persist until Reset. STOP exits the nearest procedure or top-level call context, including its active REPEAT bodies. OUTPUT ends the current procedure and supplies a value to an expression. GO transfers to an existing numbered line in the current procedure. TOPLEVEL and the application Stop control end the run.

REPEAT counts are nonnegative safe integers. The count is evaluated once on entry. A body can span lines and contain nested loops or calls. Empty and very large loops remain cancellable during execution. Instruction-list nesting is limited to 128. Active execution frames are limited to 256.

REPEAT, BACKWARD and unnumbered procedure lines are explicit browser-profile extensions. Their implementation does not establish AIM-313 equivalence.

Integers range from `-2147483647` through `2147483647`. Floating-point
input can be zero or have a magnitude from `1.N38` through `1.7014E38`.
An out-of-range number stays a word. `NUMBERP` returns `FALSE` and
arithmetic gives an error. Calculated values use binary64 and can have
nonzero magnitudes down to `2.9387N39`. Output rounds a calculated
value to seven significant digits. It uses E or N notation when that
value needs more than seven digits in decimal notation.

The following rules describe a numeric spelling. The digit characters
are `0` through `9`. A decimal point or exponent makes a float.

```text
digits   = digit, {digit}
mantissa = digits, [".", [digits]] | ".", digits
number   = ["+" | "-"], mantissa, [("E" | "N"), digits]
```

Arithmetic uses parentheses, unary signs, then `* / \\`, then
`+ -`, then `< > =`. Prefix inputs can contain infix expressions.
In `SETXY 2 -3`, the space before the minus starts a second input.
SETXY accepts fractional coordinates from -32768 to 32767, inclusive.
In `PRINT 2 - 3`, the minus is an infix operator. A quote protects
word punctuation. An unmatched right parenthesis directly after a
quoted word can close an open browser expression group. Square
brackets form nested list data in value positions.

Integer division truncates toward zero. Division by zero and
out-of-range results give errors. RANDOM returns one digit from 0
through 9. SIN and COS use degrees. BOTH, EITHER and NOT require
Boolean words. See the [grammar and numeric requirements](../sdd-docs/requirements/grammar-numbers.md).

IF selects the remainder of a source line, with an optional THEN and ELSE. Parenthesized IF groups are supported. TEST stores a Boolean value in the current call frame. IFTRUE and IFFALSE read that value. Each call starts with FALSE; called procedures retain separate test state. REPEAT shares its enclosing call state. The historical forms remain available. BIF-001–003 also permit IF condition [commands] as an explicit browser extension. Its single bracketed body runs only for TRUE. Commands after the bracket continue normally; STOP exits the current procedure.

Requirement groups: CORE-001–003, SCOPE-002–005, REP-001–004, VAL-001–007, MTH-001–006 and CND-001–004.

### Drawing behavior

The default logical display is 400 by 400 units. The center is `(0, 0)`. Positive Y points up. Heading zero points up. Heading increases clockwise and is normalized to `[0, 360)`.

The turtle starts at the center, visible, with the pen down. Movement draws when the pen is down. Hiding the turtle hides its marker and retains drawing behavior.

The Wrap checkbox defaults to off. Off permits coordinates beyond the viewport and clips the drawing presentation. On splits crossing lines at the edges of `[-200, 200]` and continues at the opposite edge. Enabling Wrap normalizes coordinates modulo 400 without drawing. The language command NOWRAP rejects movement to a destination outside the square. WRAP selects wrap mode. A change to the checkbox ends the NOWRAP override. Movement and setter inputs use the range `-32768` through `32767`. A failed movement or setter must not change position or add its line. Movement uses host floating-point trigonometry. It does not reproduce PDP-11 numeric precision.

HOME draws to the center when the pen is down, then sets heading to zero. SETX, SETY and SETXY draw to the new position when the pen is down. SETHEADING changes direction without drawing. CS clears the drawing and resets position and heading. WC clears the drawing and retains position and heading. These operations retain pen and visibility state.

Requirement groups: A74-016–017, HOM-001–002, GFX-001–004, VWP-001–004, TUR-001–004 and SNP-001–005.

**Infinite canvas** is an optional browser mode. The full rectangle shows
the drawing. Users can pan, zoom, or reset the view. A view change keeps the
turtle pose and drawing data. `WRAP` and `NOWRAP` have no effect in this
mode. Returning to the finite canvas restores its movement mode.
See ICV-001–007 in the [Logo requirements](../sdd-docs/requirements/logo.md#optional-infinite-2d-canvas).

## Workspace and execution controls

One continuous canvas fills the workspace. The top-right toolbar shows Edit, Run or Stop, and More actions. More actions opens file, canvas, and session controls below the toolbar. Toggle, Escape and outside pointer input close the list. The LOGO title, filename and source-state labels stay at the top left. The lower `?` prompt and translucent command pane stay over the canvas. Pane edges support pointer and keyboard resizing. Output scrolls inside the pane. Toolbar buttons have accessible names and targets of at least 32 CSS pixels. Resize retains drawing and interpreter state.

Enter executes the complete prompt against active procedures. Shift+Enter inserts a newline. Run first applies the draft, then executes its top-level commands. Neither action implicitly clears the drawing. Stop cancels execution and retains completed effects and procedures. Invalid compilation has no execution effects. Runtime errors retain earlier completed effects.

The draft, active source and saved source are separate exact-text states. Apply validates the complete draft before replacing active definitions. Invalid Apply retains the draft and last valid definitions. Changes not applied and Unsaved changes are separate labels. Closing the editor retains its draft without Apply and focuses the prompt.

Editing and new execution or replacement requests are blocked during execution. Stop and Reset remain available outside confirmation transactions. Reset protects dirty source first. After approval, it cancels execution and clears source, definitions, drawing, output, history and filename. It restores the initial visible turtle at the center with heading zero and pen down. Cancel leaves the session unchanged; a running program can progress while confirmation is open.

At initial page load, the existing example is clean and its definitions are active without execution. Reset creates an empty clean session. No persistent workspace storage is added.

Requirement groups: USR-026 and SES-001–003,007,010–012. Their explicit precedence replaces earlier layout and combined-control clauses.

## Files and unsaved source

Load decodes local UTF-8 plain text and validates its complete Logo source before replacement. It protects unsaved source with Save, Discard and Cancel. Success replaces draft, active definitions, loaded baseline and filename together. Load does not execute main commands or clear turtle state, drawing or output. Invalid or cancelled Load retains those values.

Save exports the exact draft under the loaded filename or program.logo. Warn when the draft has unapplied changes. Export preparation is not proof that a file reached disk. Download initiation retains the saved baseline and shows Download started at the top left. Saving does not Apply. Cancelling a later replacement retains source and definitions, even if Save was separately confirmed.

Request browser exit protection for dirty source. Program content stays in the browser. Downloaded files are outside session Reset.

When available, showSaveFilePicker lets the user select the save name and folder. Successful writing and closing confirm the saved baseline and filename. Cancellation retains the source. Other browsers use a named download without completion confirmation. The top-left status distinguishes Saved from Download started. Unconfirmed downloads cannot authorize source replacement.

Requirement groups: FILE-001–006 as replaced by SES-008 and EDX-002.

## Expanded program editor

Use bare EDIT/ED to open the only program editor. EDIT name or ED name selects an active procedure in that same draft. Primitive names and unknown procedures fail. If the active procedure is absent from the draft, open that draft and report the missing definition. A TO-led prompt opens a protected definition draft for Apply; it does not install or execute it.

AIM-313 supports named EDIT/ED. Bare EDIT/ED, modal source selection, Apply and draft transactions are approved browser extensions. Full historical terminal editing and interactive numbered-line TO mode remain future work.

The modal has slight transparency and backdrop blur. Text remains sharp. Opaque fallback applies when blur is unavailable or reduced transparency is requested. Native focus containment and Escape dismissal apply. Close retains the draft. Apply and the Close icon appear in its header. Main-toolbar Run applies and runs the draft. The source editor uses the full overlay width; there is no example selector.

The editor shows one-based line numbers next to the source and scrolls them vertically with the source. It provides syntax colors, indentation, Tab/Shift+Tab, draft procedure and input completion, and TO and REPEAT templates.

At the idle prompt, Tab can complete a name that fits the syntax at the caret. It reads active procedures and current global variables. When completion makes no change, Tab recalls older commands and stops at the oldest command. Shift+Tab switches between the most recent history entry and the current draft. Returning to the draft restores its selection. Tab and Shift+Tab keep focus in the idle prompt, including when history is empty. Escape moves focus to Edit program or closes the open More actions list. Enter executes and Shift+Enter inserts a newline. Composition, read-only and response guards protect the input. The bottom status bar reports Wrap and shows the bounded NOWRAP mode when it is active.

The transcript retains at most 100000 characters with a truncation notice. Internal scrolling and pane resizing show older retained output. Prompt history retains at most 100 entries. With a caret and no selection, press Up at the start of the prompt or Down at the end to move through history. Editor suggestions and output use safe text.

Requirement groups: retained EDT-001,003,005–008 and SES-004–009, as replaced in part by TBR-001–004, and PUI-001–005.

## Verification and remaining work

The [procedure consolidation review](../sdd-docs/reviews/procedure-consolidation.md) records the current test results and platform limits. The [session review](../sdd-docs/reviews/session.md) records earlier source and browser checks.

Pending work includes remaining manual commands, historical grammar and numeric decisions, Windows acceptance, broader browser/file/accessibility acceptance, full coverage reconciliation and review of stale SDD outcomes. Full ASD-STE100 dictionary compliance is also unverified. The requested external semantics download remains incomplete. That project is a reference and does not execute Logo.

See [the editor review](../sdd-docs/implementation/editor.md), [current architecture](architecture.md), [project records](../sdd-docs/README.md) and [remaining command plan](../sdd-docs/plans/all-commands.md). A passed incremental gate does not establish full-language completion.

## Words and lists increment

VAL-001–007 define the implemented data and output subset. Read [the review](../sdd-docs/implementation/values.md).

UIF-001–004 keep the prompt at one visible line plus a small buffer. Multiline input scrolls inside it. The workspace and editor fit the visible window. Long output, messages, filenames and suggestions use bounded internal scrolling. Small windows retain control access through scrolling. Initial example source remains. See [UI fit design](../sdd-docs/architecture/ui-fit.md).

PAN-001–004 add a translucent command pane with opaque preference fallbacks. The Output button is removed. Edge or corner dragging and keyboard controls change the pane size within the window. The initial message is `Ready. Enter a command.` Read [the pane contract](../sdd-docs/requirements/pane.md).

TBM-001–004 define the top-right controls in the [Logo requirements](../sdd-docs/requirements/logo.md#top-right-controls). Busy source confirmations disable the shared button. Completion, Stop, errors and approved Reset restore Run. APL-001 restores Apply beside Close. Overlay Run and Stop remain absent; main-toolbar Run applies and runs the draft.

## Additional language behavior

`SNAP` returns a reference to the visible drawing since the last `NEWSNAP`
or screen clear. `DISPLAY` places a copy at the turtle and moves it to the
end of the copy. The finite canvas clips the drawing at the 400 by 400
unit square. `WIPE` removes the captured marks and direct copies. A
separate snapshot keeps its captured picture. `NEWSNAP` starts a new
capture at the current position. `CS` resets the capture origin to the
center. `WC` keeps the origin.

The infinite canvas suspends finite snapshot operations. `SNAP` returns
an inert snapshot reference. `DISPLAY` and `WIPE` accept that reference
in either canvas mode and have no effect.

Arrays have one to three dimensions. Coordinates start at zero.
Use type 0 for integers, 1 for floating point, and 2 for Logo values.
For example, `(DEFAR "GRID 3 4 0)` creates twelve cells initialized to
zero. `(STORE "GRID 2 3 42)` writes one cell. `PRINT (GET "GRID 2 3)`
prints 42. `FPRINT ASIZE "GRID` prints `[3 4]`.
Array contents stay in the session until erasure or reinitialization.
The initial limit is 2600 cell words. Numeric cells use two words and other cells use one.

Workspace commands act on the active procedures. BURY protects a
procedure from bulk listings and erasure. The procedure remains callable.
SETASIZE changes the array word limit and clears the active procedures,
global names and arrays. It then returns to the prompt. Run can install
the editor draft again. Workspace commands preserve editor and saved text.

REQUEST waits for a line at the > prompt and returns it as a list.
TYPEIN returns the first item of that list. Use square brackets for
nested lists. Enter submits the response. Stop cancels a pending read.

CLOCK reports 60 Hz ticks. WAIT takes a count in units of 1/30 second.
DATE and TIME report local date and time lists. LEVEL reports procedure
depth. HELLO and GOODBYE clear the active workspace and end execution.

RUN evaluates a list as Logo instructions or as one expression. Quote
characters in the list become part of the source. RUN uses the current
workspace and can wait for console input.

TRACE reports calls and outputs for a named procedure or ALL. STEP also
waits for Enter before each source line. Stop ends execution. ERASE TRACE
and ERASE STEP remove selections.

PAUSE suspends a procedure. Commands at the paused prompt can read and
change visible bindings. CONTINUE or CO resumes at the next procedure
line. The Stop control cancels execution.

DEBUG toggles runtime error pauses in procedures. The paused prompt
shows the error and gives access to local values. CO resumes on the
next source line. Reset turns DEBUG off.

ERSET selects a procedure with no inputs. ERCLR removes the selection.
The handler can replace the diagnostic by returning a value. ERLIN
and ERPRO report the last handled source row and procedure. ERRET
continues at an existing numbered row in the failing procedure.
See examples/error-recovery.logo for a retry.

A procedure can use numbered TO, body and END rows to create another
procedure. Command RUN can supply these rows. EDIT or ED opens an
existing numbered procedure for editing. A numbered row adds or replaces
a row. ERL deletes a row, POL prints a row, and POT prints the title.
These commands act on the pending definition in the call that opened it.
END validates the candidate before installation. Calls already in progress
continue with their compiled bodies. Later calls use the installed revision.
The editor draft and saved baseline keep their values. See the
[generation example](../examples/generated-procedure.logo) and the
[editing example](../examples/edit-procedure.logo).
