# Graphics viewport height

Contract: USR-018 and LAY-014. Gate LOGO-LAYOUT-006 passed before implementation.
Plan: validate the revised height rule, apply viewport-dependent CSS, build, and check browser heights and resizing.
This is a retrospective record. No new live telemetry is claimed.

The graphics area height is calc(100dvh - 90px), with a 240-pixel minimum.
The existing header and outer margins leave approximately 12 pixels below the graphics area in normal windows.
The canvas fills that area. The program workspace stays below it and is accessible through page scrolling.
The earlier partial-window height and upper height limit are removed.

The production build passes. Twenty focused Linux browser checks pass.
New checks confirm that the graphics area occupies most of the window, ends with an 8-to-20-pixel bottom buffer, and retains this buffer after resizing the browser frame from 850 to 600 pixels high.
Prior editor, scrolling, rendering, and execution-control checks also pass.
An initial harness using nested animation callbacks remained Pending in the headless browser. A timer-based harness completed; its source and result are retained under ../formal-reasoning/logo/layout-006/.
The temporary harness was removed from dist. The existing local server already occupied port 8000 and served the rebuilt assets; no second server was needed.
No interpreter code changed. Interpreter tests were not repeated for this CSS-only change.
Windows checks, full browser acceptance, and full STE dictionary review remain open.
