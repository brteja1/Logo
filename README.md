# Logo

<img src="./turtle.png" alt="Pixel-art turtle with a triangular shell" width="72" height="72">

Logo is a browser app for writing Logo programs and drawing with a turtle.
It implements a subset of the December 1974 MIT Logo manual (AIM-313).
It also supports the Berkeley Logo extensions `REPCOUNT` (`#`),
`LABEL`, and `SETLABELHEIGHT`.

**[Open Logo on GitHub Pages](https://brteja1.github.io/Logo/)**

## Get started

1. Select **Run program** to draw the tree that comes with the app.
2. To draw a square, enter this line at the `?` prompt and press **Enter**.

   ```text
   CS REPEAT 4 [FORWARD 80 RIGHT 90]
   ```

3. Select **Edit program** to write a program. Close the editor, then select
   **Run program** to run your changes.

   Drag the **Program** header to move the editor. Drag the lower right
   corner to resize it. Press **F6** to cycle between the source and the two
   handles. Use the arrow keys on a handle, or press **Home** to restore the
   default size and position.
4. Open **More actions** and select **Import** to open a local `.logo` file
   or **Export** to save your program.

Open **?** at the top right or enter `HELP` at the prompt
for [syntax and turtle graphics help](https://brteja1.github.io/Logo/help.html).

Try more [example programs](examples/README.md).

The drawing area starts with a 400 × 400 unit square. To draw beyond
this square, select **Infinite canvas** in **More actions**. Drag the
canvas to pan. Use the mouse wheel or the menu buttons to zoom.
With focus on the canvas, use the arrow keys to pan, **+** and **−** to
zoom, and **0** to reset the view. **Reset view** also restores the initial
view. Wrapping and snapshots are inactive in this mode.
