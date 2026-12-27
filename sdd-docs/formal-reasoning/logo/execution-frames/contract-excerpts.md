# Requirement excerpts

REP-003: Execute loops without expanding the body into a count-sized array.
Yield between iterations even for an empty body, and after executed commands, so the browser Stop control can cancel large loops.
STOP inside a loop exits the current procedure, including loops active within that procedure. At top level it ends the run.
STOP in a called procedure returns to the caller's loop. Browser Stop cancels the entire run and retains completed state.

CND-002: Implement `TEST` (1 input), `IFTRUE` (`IFT`, 0 inputs), and `IFFALSE` (`IFF`, 0 inputs) per `AIM-313` section 9.2(b) (page 32). Each procedure/top-level call frame has a local test box initialized to `FALSE`. `TEST` evaluates its input (requiring `TRUE` or `FALSE`) and updates the current call frame's test box. `IFTRUE` executes the rest of the current line when the local test box is `TRUE`; `IFFALSE` executes the rest of the current line when the local test box is `FALSE`. Subprocedure `TEST` calls do not affect the caller's test box. `REPEAT` blocks share their enclosing procedure/top-level call frame's test box.

BIF-001: After the Boolean condition and optional THEN, a square bracket opens an instruction body. Execute that body only for TRUE. For FALSE, skip it. Continue commands after the closing bracket in either case, unless STOP, cancellation or an error exits execution. Support empty, nested and multiline bodies, calls and REPEAT. STOP exits the enclosing procedure, as before. Require balanced brackets and retain the 128 nesting and 256 execution-frame limits.

RUN-001: RUN takes one list. Evaluate its content as Logo source at
execution time. Preserve quotes and nested lists. Resolve procedure
names against the current workspace. Share the current bindings,
turtle, output, and input. In command position execute commands. In
value position evaluate one expression and return its value.

PAU-002: The browser uses its existing prompt and Stop control.
A paused prompt accepts Logo commands with access to current local
and global names. A command error leaves the pause active. A standalone
CONTINUE or CO resumes execution. These words report an error in
ordinary execution. Stop cancels the suspended execution. This increment
does not specify DEBUG or the manual's control key bindings.
