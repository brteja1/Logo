# Program editor geometry review

Gate LOGO-EDITOR-GEOMETRY-001 validates EOG-001–004. See the
[contract review](../formal-reasoning/logo/editor-geometry/consistency.md)
and the [design and plan](../formal-reasoning/logo/editor-geometry/design.md).

- EOG-001. Chrome reported equal default rectangles before and after
  the change at 1280 by 900, 640 by 480, 320 by 280 and 240 by 180 CSS
  pixels. Mouse input moved and resized the rectangle by the drag
  distance. Emulated touch input resized it.
- EOG-002. F6 reached the move and resize handles. The arrow keys
  changed the rectangle. Home restored its default. The rectangle fit
  each tested viewport and returned to the adjusted size and position
  when space returned. The adjustment also survived Close and reopen.
- EOG-003. The draft, backward selection and source focus survived
  pointer adjustment. Apply succeeded after adjustment. Close and
  Escape returned focus to the prompt.
- EOG-004. All 118 automated tests, the static build and the Chrome
  159.0.8154.112 check passed on Linux. The changed static assets
  matched their source files. Windows acceptance remains open because
  this workspace has no Windows runtime.

The reverse review links the new HTML and styles to the handles.
The application installs geometry and keyboard access. The rectangle
operations in `src/pane.js` handle movement, resizing, bounds and
restoration. The changes do not add a session or language operation.

The [task navigator](../editor-geometry-navigation.html) shows nine
check attempts. The first browser run could not bind the loopback
listener in the sandbox. The next run found that the source editor
uses Tab and Shift+Tab for editing. F6 resolved keyboard access in the
final run. The full suite and gate passed again after that change.
Chrome opened the matching receipt for each of the nine attempts
from the local navigator file.

The implementing agent reviewed the result. The language review
checked terminology and sentence structure. Full ASD-STE100
dictionary compliance remains unverified.
