# Logo

A browser implementation of the AIM-313 Logo core, developed in increments.
Physical devices and PDP-11 file operations are outside scope.
The complete original core is not implemented yet.

Read the [project specification](spec.md) and [project architecture](architecture.md).

The first increment includes movement, pen controls, TO/END procedures with integer inputs, nested calls, dynamic input lookup, and STOP.
The screen has a drawing canvas, a program editor, and two button columns to its right.
The first column has Run/Stop and Clear Prg. The second has Load and Save.
Load and Save use local UTF-8 program files. Program content stays in the browser.

Use Node.js 22 or later to build and check the project. No package installation is needed.

```sh
npm test
npm run build
```

Serve the static files in `dist/` with a local web server. For example, if Python is installed:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8000/`. On Windows, use `python` if `python3` is unavailable.
The `dist/` directory is the GitHub Pages publication artifact. Publication has not been performed.

```text
TO SIDE :SIZE
10 FORWARD :SIZE
20 RIGHT 90
END
CS
REPEAT 4 [SIDE 80]
```

Commands: FD/FORWARD, BK/BACK/BACKWARD, RT/RIGHT, LT/LEFT, PU/PENUP, PD/PENDOWN, CS/CLEARSCREEN, WC/WIPECLEAN, TO, END, STOP, REPEAT, HOME, SETX, SETY, SETXY, SETHEADING, HIDETURTLE/HT, SHOWTURTLE/ST.
BACKWARD and unnumbered procedure body lines are browser profile extensions.
The first increment accepts integer movement inputs only. It uses NOWRAP and reports movement outside the display boundary.
Words, lists, supported reporter expressions and text output are available in the current increment. Arithmetic, general variables, procedure return values, arrays and further control operations remain future core work.
Historical numeric precision and complete grammar remain open. This is not a full compatibility release.

Interpreter tests and the static build ran on Linux. Focused Linux browser checks passed for the wider layout, Run/Stop control, and canvas resize. Windows checks and full browser acceptance remain pending.
See the [requirements](sdd-docs/requirements/logo.md), [core plan](sdd-docs/plans/core.md), and [implementation review](sdd-docs/implementation/core.md).

REPEAT is a user-requested extension. Use `REPEAT 4 [FD 80 RT 90]` to draw a square.
Counts can be nonnegative safe integer literals, procedure input references, or supported reporter results.
Bodies can span lines and contain nested loops or procedure calls.
STOP exits the current procedure. The Stop button cancels the entire run.
Instruction-list nesting is limited to 128 levels. Execution frames are limited to 256.

The editor uses the available width beside the buttons. Its height matches the button columns. Use its scrollbars to view longer programs.

The canvas, editor, and controls share the browser height. The canvas uses the space above the compact editor and buttons. At supported window sizes, the workspace fits with command help collapsed.

HOME returns to the center and faces up. It draws the return line when the pen is down. Use PU HOME to return without drawing.

SETX, SETY and SETXY draw to the new position when the pen is down. SETHEADING sets an absolute direction. HT hides the turtle. ST shows it again. A hidden turtle still draws. These commands retain the current integer-input limits.

The expanded target and remaining work are in [the command plan](sdd-docs/plans/all-commands.md). The primitive inventory is an initial coverage snapshot. See [the latest graphics review](sdd-docs/implementation/gfx.md) for later additions.

Use Expand beside Program to open the larger editor. Minimize closes it and retains edits. Both views show syntax colors. The overlay provides six examples and protects unsaved source before inserting one.

In the overlay, Enter indents procedures and instruction lists. Tab accepts a suggestion or inserts two spaces. Shift+Tab removes indentation. Ctrl+Space opens completions. Arrow keys select a suggestion. Escape dismisses suggestions, then closes the overlay on the next press. Syntax hints explain supported commands and procedure inputs. TO and REPEAT completions insert editable templates.

Words, lists and text output are now available. For example, `PRINT FIRST [HELLO WORLD]` prints `HELLO`. Open Program output to read the text. Read [the value increment review](sdd-docs/implementation/values.md) for supported commands and limits.

The [consolidation record](sdd-docs/changes/consolidation.md) links current checks, build hashes and open limits. Generated production code is saved in `dist/`.
