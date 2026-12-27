# Execution frames contract review

Scope. Consolidate frame setup in the existing interpreter. The current
[Logo requirements](logo.md) govern this task. Gate
`LOGO-PROMPT-HISTORY-001` validates the current bytes of that document and
`docs/spec.md`. This task adds no requirements. Earlier gates for prior
revisions of those files are stale.

| Area | Allowed outcome | Rejected outcome |
| --- | --- | --- |
| REP-001–004, CND-001–004, BIF-001–003 | A selected body runs in its enclosing call. Zero repetitions and an empty branch allow the next command. The frame limit applies to nested execution. | The body changes the enclosing test box through a new call, a skipped body runs, or STOP leaves the enclosing procedure active. |
| BND-001–006, RES-001–007 | A selected body can use the call's bindings, return a value, or transfer to a numbered row. | Block entry shadows call bindings or creates a new return or GO target. |
| RUN-001–002, GEN-001–003 | RUN executes a command list or evaluates a value list in context. An invalid source reports an error. Definition rows follow the definition rules. | A command list consumes a value result or a generated definition row executes as an ordinary command. |
| PAU-001–002, DBG-001–003, ERR-001–004, TRC-001–002 | The prompt can inspect the active call. A prompt error leaves the call suspended. CO resumes at the next row. The existing error handler and trace apply at procedure call boundaries. | A prompt error enters debug or recovery again, or continuation loses the call's bindings. |
| PLAT-001–006 | Check applicable acceptance on Linux and Windows and record results separately. | A Linux result counts as Windows evidence. |

A compatible trace exists for each selected execution path. In a numbered
procedure, a true branch can run a positive loop that invokes RUN with a
command list and then resume at the next command. TEST can select a branch
before a separate call changes its own test box. RUN can read a local value
and return it through OUTPUT. A pause can accept a local read, report an
invalid command, and resume at the next numbered row. An invalid ordinary
RUN source can enter the registered handler and proceed to its recovery row.
Each trace admits the specified input without using the expected output as
a precondition. The bounds apply to entry. They can coexist with skipped
bodies and an unrestricted continuation at the current depth.

This review uses the [transition mapping and lookup log](../formal-reasoning/logo/execution-frames/README.md).
The source was inspected to select the scope before the contract review.
This is a scoped consistency review of retained clauses. Windows and
unresolved AIM-313 behavior remain open. Continue to design.
