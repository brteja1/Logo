# Compact program editor

Contract: USR-016 and LAY-010–011. Gate LOGO-LAYOUT-004 passed before implementation.
The plan was to validate the width and label contract, apply the CSS and label changes, rebuild, then check the result in Linux Chrome.
This is a retrospective work record. No new live telemetry is claimed.

The editor column and the two-column button area are each 216 CSS pixels wide.
The canvas retains its full available width. The workspace gap remains 12 pixels.
The clear button now shows Clear Prg. Button labels use white-space: nowrap.
Button widths and program-text clear behavior are unchanged.

The production build passes. Fourteen focused Linux browser checks pass, including three new checks for equal editor/control-area widths, the new label, and label fit inside the unchanged button width.
Existing Run/Stop, completion, error, resize, source protection, and font checks also pass in the same browser harness.
The retained harness and results are under ../formal-reasoning/logo/layout-004/.
The temporary check page was removed from dist after verification.
No interpreter code changed. Existing interpreter tests were not repeated for this CSS and label change.
Windows checks, full browser acceptance, and full STE dictionary review remain open.
