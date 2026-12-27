# Execution frame setup

See the [contract review](../requirements/execution-frames.md) and the
[transition mapping](../formal-reasoning/logo/execution-frames/README.md).

| Entry | Depth input and order | Frame or effect |
| --- | --- | --- |
| Procedure invocation | Current frame count before procedure lookup | Call frame with inputs, local test box, row targets and trace or step fields. |
| RUN reporter | Frame count plus active RUN reporters, before serialization and compilation | Evaluate a value expression. Decrement reporter depth on return or error. |
| RUN command | Frame count plus active RUN reporters, before serialization and definition-row detection | Process the definition or compile a command frame of kind `run`. |
| Paused prompt | Saved frame count after continuation and blank-input checks, before compilation | Compile a command frame of kind `prompt`. Keep the saved stack on a Logo error. |
| REPEAT | Current frame count after checking for a positive count | Push a repeat frame with the exact count. An empty positive loop still yields. |
| IF and IFTRUE/IFFALSE | Current frame count after selecting a nonempty body | Push a branch frame. Use the enclosing call's test box and scope. |

Use one depth guard with an explicit depth argument. Use one constructor
for non-call frames. Give each new frame its own empty binding map.
Initialize the program counter to zero. Store a remaining count only
on repeat frames. Use the same command compiler for the RUN and prompt
frame paths. The callers retain their order of validation and their
distinct run bases, error handling and yield points.

Check each entry against REP-001–004, CND-001–004, BIF-001–003,
RUN-001–002, PAU-001–002 and the retained call and recovery behavior.
Continue to the [implementation plan](../plans/execution-frames.md).
