# Corrected editor height and scrolling

Contract: USR-017 and LAY-012–013. Gate LOGO-LAYOUT-005 passed before implementation.
The user corrected the earlier width request to a height request.
The plan was to validate the correction, restore flexible width, share the button-area grid row, and check dimensions and scrolling in Linux Chrome.
This is a retrospective record. No new live telemetry is claimed.

The editor again fills the available width beside the 216-pixel control area.
Its label occupies the first grid row. The text area and controls share the second row, with matching top and bottom edges.
Manual editor resizing is disabled to preserve this height match.
A vertical scrollbar is enabled. Long unwrapped source lines scroll horizontally.
Clear Prg, button widths, font sizes, canvas width, and execution behavior are unchanged.

The production build passes. Seventeen focused Linux browser checks pass.
The checks include matching editor/button-area heights and edges, restored editor width, vertical scrollbar styling, actual scrolling on both axes, and the retained control-state checks.
The harness and results are under ../formal-reasoning/logo/layout-005/.
The temporary browser check page was removed from dist.
No interpreter code changed. Interpreter tests were not repeated for this CSS-only change.
Windows checks, full browser acceptance, and full STE dictionary review remain open.
