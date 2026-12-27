# Turtle icon contract check

ART-001–003 add a project image. The existing Logo heading and the
toolbar remain distinct. The same relative PNG path can resolve
from the repository root and from the root of the static build.
A 24 by 24 PNG with a clear background can show a triangle, head,
feet, and tail. The contract admits this image and requires no
new browser capability.

HDR-001–003 and the current toolbar rules still apply. At a width
of 320 pixels, the side padding takes at most 19.2 pixels. Even if
the toolbar and column gap use 150 pixels, more than 150 pixels
remain for the visible title and icon. The subtitle can hide at
this width. At a height of 200 pixels, the identity area has
40 pixels. A 21 pixel title row and a 15 pixel filename row fit
with up to four pixels between them. A layout that hides the title
or clips it fails the retained requirement with or without the icon.

A build without the PNG could satisfy the prior asset contract
but fails ART-002. A page under a subdirectory could show an image
from a relative path, while a root-only URL could fail in that case.
The new document defines enough input cases for both outcomes.
It adds no interpreter or historical assumption. These checks
compare the scoped contracts and feasibility. Browser results
must verify the selected layout and actual asset.
