# Default example consistency review

Gate: LOGO-DEFAULT-TREE-001. Evidence: document review and one executable scenario.
The complete revised set is DFT-001–003 with the retained language and session
contracts. This is a startup-data change. Historical completeness is outside it.

Before: the user-supplied program had an invalid 3A token. The user confirmed /3.
The corrected source with BACK :size ran 6384 steps before a line 10 boundary
error. Integer division truncates each forward distance, so their sum can differ
from :size. This behavior agrees with MTH-002 and is not changed here.
Retracing the four distances removes that mismatch. With the initial origin,
the tree still exceeds the upper boundary. A start at (0, -100) fits the drawing.
Those two changes were explained before the user's working-version selection.

After: the exact source in the requirement file compiles and executes under the
current integer, procedure, bracketed IF, STOP and display rules. The checker
observes every yielded turtle position, termination, drawn lines and final state.
The required start, pen state and finite execution are inhabited by this source.
No auto-execution or file-control requirement changes; only the textarea data
will change. No retained contract was found to conflict with DFT-001–003.

The initial-source choice is a finite text replacement; no new mathematical
law is used. Existing MTH-002, MTH-005 and BIF-001 are the behavioral contract.
The same agent inspected the interpreter before the scenario check.
Executable evidence is a finite compatibility check, not a proof of the interpreter.
This does not establish full historical, accessibility or all-browser acceptance.
