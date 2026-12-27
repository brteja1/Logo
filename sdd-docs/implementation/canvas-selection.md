# Canvas selection repair

ICV-002 defines pan and zoom in infinite mode. ICV-004 limits these
actions to presentation changes. Gate LOGO-INFINITE-CANVAS-002 still
applies.

The infinite canvas pan handler cancels the browser's default pointer
action after it accepts a primary pointer. This prevents the browser
from starting a text selection during the drag. The handler still
captures the pointer and explicitly sets focus on the canvas.

The [first Chrome check](../formal-reasoning/logo/canvas-selection/browser-before.log)
showed that the default pointer action was active. The reported highlight
did not appear in the initial Chrome run. The
[updated Chrome check](../formal-reasoning/logo/canvas-selection/browser-after.log)
confirmed that the default action was canceled. It also checked that a drag
across the workspace and wheel zoom left page text unselected, and that
the program editor still permitted text selection.

All 121 tests and the static build passed on Linux. Windows acceptance
remains open. The [input hashes](../formal-reasoning/logo/canvas-selection/inputs.sha256)
identify the checked files.
