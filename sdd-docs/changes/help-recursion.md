# Recursive drawings in Help

The Help guide includes the Koch snowflake, Hilbert curve and Sierpiński
triangle. A link in the page navigation opens the recursive drawings
section. HLP-001 and HLP-004 apply. The interpreter, Help entry points,
and Pages workflow retain their existing behavior.

On Linux, the requirement gate, automated suite, static build and
Chrome smoke test passed. The browser followed the section link, checked
its three headings, and ran all seven programs from the page. Each
program finished and changed the canvas with the turtle hidden. Windows
acceptance remains open. The hosted workflow runs the same smoke test.

See the [scope](../formal-reasoning/logo/help-recursion/scope.md),
[input hashes](../formal-reasoning/logo/help-recursion/inputs.sha256),
and [task navigator](../help-recursion-navigation.html). The language
review checked terminology and clarity. Full ASD-STE100 compliance was
outside the review scope.
