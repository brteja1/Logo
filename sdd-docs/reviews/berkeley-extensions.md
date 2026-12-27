# Berkeley Logo extension review

Gate LOGO-BERKELEY-EXTENSIONS-002 validated BER-001–005. The first
gate covered the original example delivery plan. The second gate uses
Import to open the two example files.

- REPCOUNT and # read the current iteration of the innermost active REPEAT.
  The tests cover nested loops, procedure calls, RUN, and exit from a loop.
- LABEL draws horizontal text at the turtle position. SETLABELHEIGHT
  sets the target height in turtle steps. The browser uses a monospace
  font and its font metrics. Glyphs can vary with the installed fonts.
- The drawing uses the same order for lines and labels. A snapshot keeps
  the label text and its clip rectangle. The checks cover DISPLAY and WIPE.

The Linux build and 118 automated tests passed with Node 22.22.1.
Chrome 159.0.8154.112 checked label size, horizontal placement with the pen
up, snapshot clipping and removal, Reset, and Import and Run for both
examples. Windows acceptance remains open.

The first suite attempt found missing editor hints. It passed after the
hints were added. The first browser attempt could not bind to loopback.
It passed with permission to use one loopback server.

Read the [task navigator](../berkeley-extensions-navigation.html) and
[check attempts](../formal-reasoning/logo/berkeley-extensions/.assurance/observability/attempts.jsonl).
The navigator contains eight attempts. Chrome opened its three document
attachments after the sandbox launch failed with a socket permission error.
The [input hashes](../formal-reasoning/logo/berkeley-extensions/inputs.sha256)
identify the material checked. The prose review checked terminology and
sentence clarity. Full ASD-STE100 conformance was outside that check.

The loop and label rules use the [Berkeley Logo 6.2 manual](https://people.eecs.berkeley.edu/~bh/docs/html/usermanual.html#repcount).
The label anchor and orientation use the
[wxWidgets DrawLabel implementation](https://github.com/jrincayc/ucblogo-code/blob/master/wxTurtleGraphics.cpp#L675-L688).
