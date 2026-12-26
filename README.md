# Logo

A browser implementation of the December 1974 AIM-313 Logo core, developed in increments.
Physical devices and PDP-11 file operations are outside scope.
The complete original core is not implemented yet.

Read the [project specification](docs/spec.md) and [project architecture](docs/architecture.md).

The workspace has one continuous drawing canvas and a lower `?` prompt.
Corner controls provide Run, Stop, Load, Save, Edit and Reset session.
The other corner shows the filename and source status.

Enter executes a prompt command using the active procedures and current turtle state.
Shift+Enter inserts a newline. Run applies the program draft, then executes its top-level commands.
Stop retains completed drawing and procedures. Use CS to clear the drawing.

Use Edit or enter `EDIT` to open the transparent, blurred program editor.
`EDIT name` selects an active procedure in the same draft. Apply installs valid definitions together.
Invalid edits retain the previous active program. Close retains the draft without applying it.
Bare EDIT, the modal editor and Apply are browser extensions.
Full historical line-by-line editing is not implemented.

The prompt completes implemented commands and active procedures with their inputs.
The editor completes its draft. Tab accepts a suggestion. Ctrl+Space opens suggestions.
Escape dismisses suggestions before closing the editor. The editor also provides indentation
and syntax colors. The editor uses the full overlay width.
The prompt shows one text line and scrolls multiline commands inside it.
The workspace fits the visible window. Long content scrolls inside its panel.
The command pane is translucent. Drag an edge or corner to resize it.
With an edge focused, use Arrow keys to resize or Home to restore its size.

Load validates a local UTF-8 program before replacing the source and active definitions.
It does not execute commands or clear the drawing. Save exports the exact draft under the loaded
filename, or program.logo. Confirm that the file was saved to change the saved-source baseline.
Saving does not Apply. Unsaved changes and Changes not applied are separate states.
Program content stays in the browser.

Reset session stops execution and clears procedures, source, drawing, output and history.
It restores the initial turtle. Unsaved source has Save, Discard and Cancel protection.
Cancelling Reset leaves execution unchanged. Reset does not delete downloaded files.

Use Node.js 22 or later to build and check the project. No package installation is needed.

```sh
npm test
npm run build
```

Generated production code is saved in `dist/`. Serve it with a local static server:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8000/`. On Windows, use `python` if `python3` is unavailable.
The paths also support GitHub Pages project hosting. Publication has not been performed.

```text
TO SIDE :SIZE
10 FORWARD :SIZE
20 RIGHT 90
END
CS
REPEAT 4 [SIDE 80]
```

The implemented subset includes movement, pen controls, position setters, visibility,
TO/END procedures, nested calls, dynamic input lookup, STOP, REPEAT, words, nested lists,
supported reporters and text output. For example, `PRINT FIRST [HELLO WORLD]` prints `HELLO`.
Movement inputs remain integers from -32768 through 32767. NOWRAP bounds are -200 through 200.
REPEAT counts are nonnegative safe integers. Instruction-list nesting is limited to 128;
execution frames are limited to 256. Output retains the latest 100000 characters with a notice.
Prompt history retains 100 commands.

REPEAT, BACKWARD and unnumbered procedure lines are browser profile extensions.
Arithmetic, general variables, procedure return values, arrays and further commands remain pending.
Historical numeric precision and complete grammar remain open.

The [current consolidation review](sdd-docs/reviews/consolidation-session.md) records fresh Linux checks and limits.
The [session review](sdd-docs/reviews/session.md) retains the interface increment evidence.
Windows acceptance and broader browser, file and accessibility checks remain open.
The [remaining command plan](sdd-docs/plans/all-commands.md) covers later core work.
