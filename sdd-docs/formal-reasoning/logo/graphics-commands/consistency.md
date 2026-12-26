# Graphics language command consistency

Direct review by the implementation agent. A74-016–017 supply the turtle state
and modes. TUR-001–004 add reporters and setters while retaining the browser
checkbox contract. NOWRAP is reachable through Logo only. A cleared checkbox
reports the absence of wrapping in either non-wrap mode. Clearing it with a
browser change selects the offscreen mode. Reset uses the checkbox choice.

Initial state admits HERE [0 0 0] and PENP TRUE. PU changes PENP to FALSE.
SETT [10 20 90] updates all three values. An invalid third value leaves all
three and the drawing unchanged. WRAP followed by FD 210 reaches y=-190 from
origin. NOWRAP followed by FD 210 from origin reports an error before motion.
Without a mode command, FD 210 from origin reaches y=210. After NOWRAP,
an offscreen turtle can return inside. Thus all modes and error paths have
admissible traces. An exact boundary endpoint remains valid.

Reviewed retained source, scope, file, session, editor, output, numeric limits,
binding and control clauses, cancellation, deployment and platform duties.
The revised mode precedence preserves the previous default and checkbox
actions. Integer commands retain existing parsing and input limits. A
three-value setter has its own number domain. Earlier exclusions of reporters
and language mode commands describe earlier increments. No full historical
or platform acceptance follows.

Catalog mapping: TransitionSystem supplies the state-and-step structure.
State includes coordinates, heading, pen, visibility, mode and line data.
Reporters observe this state. Movement and setter errors have no turtle or
drawing effect. No numerical theorem is inferred from the catalog.
Language review used project terms. No full STE audit.
