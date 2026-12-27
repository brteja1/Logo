# Berkeley Logo extension design

| Requirement | Implementation mapping | Check |
| --- | --- | --- |
| BER-001 | Register both spellings in the shared primitive table. Read the innermost repeat frame. Subtract the remaining iterations from the initial count and add one. | Check zero, nested loops, a call, RUN, and an exit from the loop. |
| BER-002 | Emit a label mark with position, plain text, and height. Draw it in the canvas with the line color. Use the lower font edge as the vertical anchor. | Check text, position, orientation, pen state, and pixels. |
| BER-003 | Check the input before setting the session height. Copy the height into each label mark. Scale to the browser display with font metrics. | Check height changes and bounds, then clear and reset. |
| BER-004 | Reuse the drawing mark sequence. Translate label positions and clipping rectangles in snapshots. Intersect each capture with the viewport. Preserve the line event format and line clipping. | Check capture, redraw, clipping, and removal. |
| BER-005 | Add source files to the example index. Use Import to open them. | Run each example. |

Font metrics differ by platform. The browser uses a monospace font and
its font bounds to calculate a target size. A transparent label uses
the existing pen color. Snapshot labels keep a clip rectangle in turtle
coordinates, so resize and translation do not expose a clipped portion.
