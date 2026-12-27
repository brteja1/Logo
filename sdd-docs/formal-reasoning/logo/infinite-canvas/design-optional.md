# Optional infinite canvas design

Use the projection and input design in design.md only in infinite
mode. In finite mode, use the same projection with center (0, 0)
and multiplier 1. Clip to the centered square. Keep zoom controls
disabled in finite mode and remove the canvas from the tab order.

Keep the canvas mode in the interpreter state. The browser changes
it through a checkbox while idle. In infinite mode, the interpreter
ignores both stored movement flags and leaves them unchanged on
WRAP and NOWRAP. Keep the usual motion and setter input checks.
Use the stored flags again when the checkbox is clear. Session
reset retains the checkbox choice and the stored Wrap choice. It
clears the NOWRAP override, as in the finite session.

Use an empty Snapshot as the inert reference. Return a new
reference for each SNAP call, as with a finite snapshot, and track
its inert identity within the Snapshot representation. Validate
DISPLAY and WIPE inputs first. Ignore a valid reference in infinite
mode, or an inert reference in either mode. Suspend NEWSNAP in
infinite mode. Preserve normal drawing events and the accumulated
marks. No mode change performs a movement, capture, or reset of the
interpreter drawing.
