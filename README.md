# Logo

<img src="./turtle.png" alt="Pixel-art turtle with a triangular shell" width="72" height="72">

An interactive Logo programming environment that runs in your web browser.
Write Logo commands, define procedures, and draw with the turtle on a continuous canvas.
All execution happens locally in JavaScript with no server-side runtime.

[Open Logo](https://brteja1.github.io/Logo/).

This environment implements a subset of the December 1974 MIT AIM-313 Logo manual.
It includes procedure generation and editing during execution, tracing,
pauses and error recovery. See the [implemented profile](docs/spec.md#implemented-profile)
and [remaining command plan](sdd-docs/plans/all-commands.md).
Read the [AIM-313 manual at MIT](https://dspace.mit.edu/entities/publication/b3a67090-ad15-42da-98f4-df0a568c559b).
The PDF is not included in this repository.

Use `!` at the start of a line or after a space to start a comment. A second `!` resumes the instruction. A line break also ends the comment.

## Run in your browser

You need Node.js 22 or later and Python 3 (for a local static server). No external package installation is needed.

1. Build the site into `dist/`:

```sh
npm run build
```

2. Start a local static server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

On Windows, use `python` if `python3` is unavailable.

3. Open `http://127.0.0.1:8000/` in your browser.

The build uses relative paths, so you can also host `dist/` on GitHub Pages.

## GitHub Pages deployment

The [Pages workflow](.github/workflows/pages.yml) runs on pushes to `main`.
You can also run it from the GitHub Actions page with **Run workflow**.
Only `main` can publish. Tests, builds, and Chromium checks run on Linux
before deployment. The workflow publishes only `dist/` and then checks
the published page in Chromium. It needs no custom secret.

In the repository settings, select **Pages → Source → GitHub Actions**.
The deployment job reports the site URL. See the [deployment records](sdd-docs/reviews/deploy.md)
for actual results and acceptance limits.

## Your first drawing

When you open the page, a recursive tree program is already loaded.
Click the **Run** button in the top-right corner to draw it, or type commands directly at the `?` prompt at the bottom.
The tree starts below the center to fit the canvas. It retraces each forward
distance on return because this Logo subset uses integer division.

Try defining a procedure and drawing a square:

```text
TO SQUARE :SIZE
REPEAT 4 [FORWARD :SIZE RIGHT 90]
END
CS
SQUARE 80
```

You can also work with words and lists and print text output:

```text
PRINT FIRST [HELLO WORLD]
```

## Example programs

Import and run the [example programs](examples/README.md) to try turtle drawing,
recursion, procedure results, variable scope, control flow, words and lists,
arithmetic, and snapshots.

## Using the workspace

The workspace shows the drawing canvas, a header with your filename and status, a toolbar, and a translucent command pane.

The top-right toolbar has three buttons.

- **Edit program** opens the editor. Its icon is a pencil.
- **Run / Stop** applies and runs the program, or stops the current execution.
- **More actions** opens Import, Export, Wrap and Reset session. Its icon has three dots. Press **Escape** to close the list and return to the button.

### Command prompt (`?`)

- Press **Enter** to run the command using your active procedures and current turtle state.
- Press **Shift+Enter** to insert a new line.
- Press **Up** or **Down** at the boundary of the prompt to recall previous commands (up to 100 entries).
- Press **Tab** to complete a command, reporter, active procedure or `:variable` where the syntax allows it. If there is no text to add, **Tab** moves focus. **Shift+Tab** moves focus back.
- The status bar shows **Wrap on**, **Wrap off** or **Wrap off (NOWRAP)**. NOWRAP keeps the turtle within the bounds for subsequent moves.
- Drag any edge or corner of the command pane to resize it. With an edge focused, use **Arrow** keys to resize or **Home** to restore its compact size.

### Program editor (`EDIT` or `ED`)

Type `EDIT` or `ED` at the prompt to open the full-program editor overlay.
Type `EDIT name` or `ED name` to open the editor at an active procedure.

- **Close** (`X` icon or **Esc**): closes the editor and keeps your unapplied draft. Click **Run** in the main toolbar to apply and run your program.

The editor shows line numbers and syntax colors. It provides automatic indentation, **Tab** / **Shift+Tab** indentation, and completion (**Ctrl+Space**).

### Import, export, and reset

Open the menu button in the top-right corner to use four session controls. The menu is collapsed by default at every window size:

- **Run / Stop** (play or stop icon): applies the draft and runs top-level commands, or stops execution while running.
- **Import** (folder icon): loads a local UTF-8 `.logo` or `.txt` file into the editor and active workspace. It does not run commands or clear the canvas.
- **Export** (disk icon): opens a file browser (when supported by your browser) to choose a folder and filename to save your current draft, or starts a download after filename selection. Save status appears at the top left; no completion confirmation is shown.
- **Reset** (circular arrow icon): stops execution and clears the program, canvas, output, and command history. It restores the turtle to the center. If you have unsaved changes, it asks you to save, discard, or cancel.

Your program content stays in the browser.

## Supported Logo commands

Commands and procedure names are case-insensitive.

| Category | Commands and aliases |
| --- | --- |
| Movement | `FORWARD` (`FD`), `BACK` (`BK`, `BACKWARD`), `RIGHT` (`RT`), `LEFT` (`LT`) |
| Pen and screen | `PENUP` (`PU`), `PENDOWN` (`PD`), `CLEARSCREEN` (`CS`), `WIPECLEAN` (`WC`) |
| Position and heading | `HOME`, `SETX`, `SETY`, `SETXY`, `SETHEADING`, `SETTURTLE` (`SETT`), `XCOR`, `YCOR`, `HEADING`, `HERE` |
| Pen state and boundary modes | `PENP`, `WRAP`, `NOWRAP` |
| Names and scope | `MAKE`, `THING`, `:NAME`, `LOCAL` |
| Drawing snapshots | `SNAP`, `DISPLAY`, `WIPE`, `NEWSNAP` |
| Turtle visibility | `HIDETURTLE` (`HT`), `SHOWTURTLE` (`ST`) |
| Procedures, loops, and conditionals | `TO ... END`, `STOP`, `OUTPUT`, `GO`, `TOPLEVEL`, `REPEAT`, `IF`, `THEN`, `ELSE`, `TEST`, `IFTRUE` (`IFT`), `IFFALSE` (`IFF`) |
| Words and lists | `COUNT`, `FIRST` (`F`), `LAST` (`L`), `BUTFIRST` (`BF`), `BUTLAST` (`BL`), `WORD`, `SENTENCE` (`SE`), `LIST`, `FPUT`, `LPUT`, `WORDP`, `LISTP`, `EMPTYP`, `EQUAL` |
| Arithmetic and math | `SUM` (`+`), `DIFFERENCE` (`-`), `PRODUCT` (`*`), `QUOTIENT` (`/`), `REMAINDER` (`\`), `INTEGER`, `RANDOM`, `SIN`, `COS`, `NUMBERP` |
| Comparisons and logic | `GREATER` (`>`), `LESS` (`<`), `EQUAL` (`=`), `BOTH`, `EITHER`, `NOT` |
| Arrays | `DEFINEARRAY` (`DEFAR`), `GET`, `STORE`, `ASIZE` |
| Workspace | `CONTENTS`, `TEXT`, `PRINTOUT` (`PO`), `POTS`, `ERASE` (`ER`), `BURY`, `BURIED`, `SETASIZE` |
| Console input | `REQUEST`, `TYPEIN` |
| Environment | `CLOCK`, `DATE`, `TIME`, `WAIT`, `LEVEL`, `HELLO`, `GOODBYE` |
| Evaluate a list | `RUN` |
| Generated procedures | Numbered `TO` and `END` rows, with computed rows from `RUN` |
| Edit procedures in a program | `EDIT` (`ED`), `ERASE LINE` (`ERL`), `PRINTOUT LINE` (`POL`), `PRINTOUT TITLE` (`POT`), `END` |
| Diagnostics | `TRACE`, `STEP`, `ERASE TRACE`, `ERASE STEP`, `PAUSE`, `CONTINUE` (`CO`), `DEBUG` |
| Error recovery | `ERSET`, `ERCLR`, `ERRET`, `ERLIN`, `ERPRO` |
| Text output | `PRINT` (`PR`), `TYPE`, `FPRINT` |

### Drawing and language rules

- **Canvas coordinates**: the drawing area is 400 by 400 units (`-200` to `200` on X and Y). The center is `(0, 0)`, and heading `0` points up.
- **Wrap**: open More actions to change the Wrap checkbox. Off is the default: movement continues beyond the viewport. On crosses each edge to the opposite edge of the 400-unit square. The setting stays selected during Reset. Use `NOWRAP` in a program to reject motion past an edge. Use `WRAP` to cross to the opposite edge.
- **Numeric inputs**: `FORWARD`, `BACK`, `RIGHT`, and `LEFT` accept integers and fractions from `-32768` through `32767`. `SETTURTLE` accepts three numbers in that range. The individual setter commands require integers. `REPEAT` counts must be nonnegative safe integers.
- **Limits**: instruction-list nesting is limited to 128, execution frames to 256, and output to the latest 100000 characters.
- **Browser extensions**: `REPEAT`, bracketed `IF`, `BACKWARD`, unnumbered procedure lines, and `EDIT` / `ED` modal editing are browser extensions beyond the December 1974 AIM-313 manual. Physical devices and PDP-11 file operations are outside scope.

## Tests and project documentation

Run the automated test suite with Node.js 22 or later:

```sh
npm test
```

For specification, architecture, and development records, read:

- [Project specification](docs/spec.md)
- [Project architecture](docs/architecture.md)
- [SDD records](sdd-docs/README.md)
- [Remaining command plan](sdd-docs/plans/all-commands.md)

Bracketed conditionals are also supported as a browser extension:

```text
IF :SIZE < 5 [FORWARD :SIZE BACK :SIZE STOP]
```

The bracketed body runs only for TRUE. Commands after its closing bracket continue normally. STOP inside it exits the current procedure. The AIM-313 line and parenthesized conditional forms remain available.

The editor overlay has an Apply button. Apply validates and installs the draft without running it or closing the editor. It does not mark the draft as saved. Invalid source retains the previous active definitions and the editable draft. Apply is disabled during execution and source transactions.

A completed file-picker write shows Saved with the filename. A browser download shows Download started because disk completion is unavailable. Download initiation keeps unsaved-source protection active; use Discard explicitly if you later choose to replace that source.
