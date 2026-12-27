# Optional infinite 2D canvas consistency

Reviewed the complete revised requirement set under the current
precedence rules. ICV-001–007 replace the first infinite canvas
proposal. The historical baseline, file scope, and active platform
requirements remain applicable. ICV-001 uses the active VWP-001–004
and TUR-003–004 for the default square. The default square can
still retain offscreen ink when Wrap is off. Its display clips that
ink. SNP-001–005 and the label rules apply in that mode.

One joint model consists of the existing interpreter state and an
independent browser view. The canvas mode selects either the square
or rectangle clip. In a 600 by 400 canvas, (250, 0) is excluded by
the square clip and visible in the infinite view. The map uses one
positive scale magnitude and inverts Y. Drag, wheel, keys, and
named controls each give a successor on a positive-size canvas.
Resize and pan preserve interpreter observations. Mode changes
alter the effective motion and capture rules by explicit request.
Lock mode changes while an execution is active. Changing the mode
does not transform pose or marks.

The finite WRAP transition from x = 190 to a requested x = 210
creates two segments. Finite NOWRAP rejects this move. Infinite
mode makes the same move in one segment after either command.
Suspending finite settings allows both modes to use the same stored
pose and marks. On return to finite mode, the active movement rule
applies on the next command, even if the turtle is outside the
square. Selection and session reset have distinct transitions.

SNAP must deliver a value for inputs such as MAKE. The inert
reference admits the same value contexts as a regular snapshot.
It contains no marks and no displacement. DISPLAY and WIPE give
an unchanged state when applied to it in either mode. Valid finite
references remain usable on return to the square. Infinite mode
can suppress their drawing effects without changing their stored
reference. An argument of the wrong type remains outside the
successful DISPLAY and WIPE cases. NEWSNAP has no effect while
capture is suspended. No snapshot transition contradicts the
ordinary drawing or file rules.

Transfer the catalog mappings in catalog.md to the revised mode
component and its successors. Add a finite-clip or rectangle-clip
case to the numeric projection. The snapshot case uses the
existing snapshot reference carrier with an admitted empty value.
This review supplies a joint model and required-input examples.
It does not establish browser, platform, or historical acceptance.
