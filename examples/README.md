# Logo examples

Download a `.logo` file. In the Logo browser workspace, open **Session controls**.
Select **Import** and open the file. Then select **Run**. Use a fresh workspace
for each example. Read the printed results in the command pane.

| Program | What it shows | What to look for |
| --- | --- | --- |
| [Turtle paths](turtle-paths.logo) | Movement, turns, pen control, position and heading setters and reporters, turtle visibility, and boundary modes. | The pen draws a dashed line and a square. The turtle then crosses the right edge and prints `AFTER WRAP: -175 90`. |
| [Recursive squares](recursive-squares.logo) | Procedure inputs, recursion, `REPEAT`, bracketed `IF`, and `STOP`. | Six squares turn by 20 degrees and get smaller. |
| [Scope and control](scope-and-control.logo) | `MAKE`, `LOCAL`, `THING`, `:NAME`, `OUTPUT`, dynamic scope, numbered lines, `GO`, `TEST`, `IFTRUE`, `IFFALSE`, line and parenthesized `IF`, `STOP`, and `TOPLEVEL`. | The helper adds 5 to its caller's local score. The result is 15 and the global score is still 100. The reports print `EXACT`, `ABOVE TARGET`, `KEEP TRYING`, and `DONE`. |
| [Words and lists](words-and-lists.logo) | Quoted words, nested lists, selectors, constructors, predicates, `PRINT`, and `FPRINT`. | The output shows which operations keep nested brackets and which join list items. |
| [Math and logic](math-and-logic.logo) | Prefix and infix arithmetic, grouping, floating-point numbers, trigonometry, random digits, comparisons, and Boolean logic. | The first line shows 14 and 20. The last line shows a digit from 0 to 9. |
| [Snapshot stamps](snapshot-stamps.logo) | `NEWSNAP`, `SNAP`, `DISPLAY`, `WIPE`, and `WC`. | Two copies of a triangle form a new picture. The program removes the original and its direct copies, clears the screen, and draws the saved pair again. |
| [Christmas tree](christmas-tree.logo) | Several drawing procedures with inputs, pen moves, and loops. | The tree has ornaments, a star, and presents. |
| [Numbered ring](numbered-ring.logo) | The Berkeley Logo alias `#` and the `LABEL` command. | The numbers 1 to 12 form a ring. |
| [Label spiral](label-spiral.logo) | The Berkeley Logo extensions `REPCOUNT`, `LABEL`, and `SETLABELHEIGHT`. | The text gets larger as the turtle moves out from the center. |

[Debug pause](debug-pause.logo) starts with DEBUG off. Run it once in a
fresh workspace. The missing variable causes an error and opens the
paused prompt. Enter `PRINT :READING` to see `42`. Enter `CO` to resume.
The program prints `REACHED THE NEXT LINE` and turns DEBUG off.

[Error recovery](error-recovery.logo) registers a procedure with
`ERSET`. The handler reports `SHOWREADING` and row `20`, assigns the
missing local value, then uses `ERRET ERLIN` to retry that row. The
program prints `42` and `RECOVERED`, then removes the handler with
`ERCLR`.

[Generated procedure](generated-procedure.logo) uses RUN to create
a procedure from a name and a number. It calls the new procedure,
which prints `73`, and then prints its definition.

[Edit a procedure](edit-procedure.logo) opens REPORT to show its
title, replace line 10, show the new line, and erase line 20.
END installs the edit. The final REPORT call prints `NEW`.
