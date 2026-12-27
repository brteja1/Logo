# Infinite 2D canvas design

Keep the center and zoom multiplier in the browser controller. For a
canvas of CSS size (w, h), let s = min(w, h) × zoom / 400. Map a world
point (x, y) to (w/2 + (x - cx) × s, h/2 - (y - cy) × s). The backing
canvas clips at its edges. Apply the same map to lines, labels, label
clips, and the turtle center. Keep the marker size in CSS pixels.

Use pointer capture for a single primary mouse or touch drag. Translate
the center by the opposite screen displacement in world units. Wheel
zoom keeps the world point under the pointer at the same screen point.
Keyboard and menu zoom use the screen center. Limit zoom to 1/8 through
32 times the initial scale. Use arrow keys to move the view by 48 CSS
pixels. Use plus, minus, and zero for zoom in, zoom out, and reset.
Expose the keys through the canvas description. Keep the zoom controls
in More actions.

Apply view changes only to rendering. Reset view replaces the center
and zoom. Session reset uses the same defaults. Retain the existing
interpreter and session modules. Resize recomputes s from the rectangle
and keeps the center and zoom.

Check the default projection, distant marks, all input paths, resize,
reset, and the position status through the built page. Compare pixels
near known projections and keep the interpreter suite as a separate
regression check.
