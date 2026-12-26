# Complete workspace fits the window

Contract: USR-019 and LAY-015. Gate LOGO-LAYOUT-007 passed before implementation.
Plan: validate the corrected complete-workspace contract, use a window-height flex column, and verify the whole layout at large and minimum supported dimensions.
This is a retrospective record. No new live telemetry is claimed.

The main area uses the window height minus 12-pixel outer margins.
Header, position, editor/control row, status, and help retain their content heights. The graphics area uses the remaining space, with a 120-pixel minimum.
The editor height still matches both button columns. Internal source scrolling, Clear Prg, and Run/Stop remain unchanged.
A 456-pixel minimum main height permits page scrolling below a 480-pixel window height. Expanded help can also require scrolling.

The production build passes. Twenty focused Linux browser checks pass, including complete-workspace fit at initial size and at 640 by 480 CSS pixels.
The tests retain editor height, source scrolling, state preservation, error, and execution-control checks.
A 1440 by 1000 Linux Chrome screenshot was visually inspected and confirms the canvas, editor, controls, status, and collapsed help fit together.
The harness, result, and screenshot are retained under ../formal-reasoning/logo/layout-007/.
The temporary check page was removed from dist. The existing local server served the updated build.
No interpreter code changed. Interpreter tests were not repeated for this CSS-only change.
Windows checks, full browser acceptance, and full STE dictionary review remain open.
