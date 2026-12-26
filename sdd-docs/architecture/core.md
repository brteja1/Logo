# First core increment

Gate: LOGO-CORE-002. Requirements: SCOPE-002–005, FILE-001–006, LAY-001–006.

Use JavaScript ES modules without external packages. Browser and Node import the same interpreter.
A compiler records source lines, procedure signatures, and command arguments before execution.
An explicit frame stack gives procedure inputs dynamic visibility and avoids host recursion.
A generator yields after each command. The browser schedules batches with a timer and cancels the generator on Stop.
The model owns turtle state. The canvas draws model segments and the current turtle.
File operations export UTF-8 source. They never execute loaded source.
HTML, CSS, and JavaScript paths are relative. The build copies only runtime files to dist.

Representation: heading in [0,360), x and y in [-200,200], and pen state is Boolean.
Movement validates the destination before producing a segment. CS resets position and heading. WC retains them.
Each procedure call owns an input map. Lookup searches frames from the newest to the oldest.
The compiler rejects unsupported syntax explicitly. The browser displays source line diagnostics.

No external mathematical catalog claim is needed for this direct implementation.
Host geometry uses trigonometry and is not an exact PDP-11 representation.
Numeric expressions, data, general variables, and remaining core operations are future increments.
