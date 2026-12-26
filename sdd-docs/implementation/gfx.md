# Position, heading and visibility commands

The user confirmed all remaining language and graphics commands. Physical devices and PDP-11 file operations remain excluded.
Scope gate LOGO-ALL-002 passed. The remaining task is in ../plans/all-commands.md.

HOME was implemented before the scope confirmation. LOGO-HOME-001 passed. Its three tests still pass.
The later LOGO-GFX-001 gate passed before implementation of SETX, SETY, SETXY, SETHEADING, HIDETURTLE/HT and SHOWTURTLE/ST.
The six commands add six restricted command rows beyond the initial inventory snapshot. Aliases share their command row.
The integer-input restriction remains. Reporters, floating input, WRAP and snapshots are not implemented in this increment.

## Changes and evidence

The interpreter changes coordinates only after checking all inputs and boundaries. A position change emits one line when the pen is down. SETHEADING normalizes heading without motion. Visibility is independent of pen state. The renderer omits only the turtle overlay when hidden. Existing drawing remains on the backing canvas.
The relevant state model is the existing interpreter transition and explicit stack. No new abstraction theorem is claimed.

Five new interpreter tests cover state, drawing, input errors, atomic boundary rejection, aliases, procedure inputs, REPEAT, cancellation and reserved names.
The complete automated run passed: 25 interpreter checks and one static-asset check. The production build passed.
The focused Linux Chrome check passed 10 assertions. Its page and output are under ../formal-reasoning/logo/gfx/.
The first browser check failed because its test page lacked a UTF-8 declaration. Adding the declaration corrected the test strings. The application did not change for that correction.
The test page was removed from production output after the check.

## Limits and open work

This is an author self-review, not an independent review. Windows and full browser acceptance remain open.
The current implementation does not satisfy all manual commands. Numeric precision, complete grammar, value evaluation, arrays, general names, returns, line control, workspace editing, advanced drawing, console I/O, debugging and recovery remain open.
The 195 index rows are coverage entries, not proof of exhaustive manual coverage. Supplementary operators, non-indexed syntax, and system operations need main-text review.
The coverage inventory's 12-row count is its initial snapshot. This increment adds six restricted rows. It does not claim a complete historical numeric profile.
Full ASD-STE100 dictionary compliance remains unverified.
No new live telemetry was recorded. The implementation and review entries are retrospective records.
