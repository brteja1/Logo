# Trace consistency

Reviewed the new clauses against the rest of the contract. A selected
call can emit its inputs, run the same body and report its OUTPUT.
An unselected call emits no trace. A stepped line can wait before
any effects and take either the Enter or Stop path. A GO to its own
line starts another step. Existing reads and waits keep their own
suspension and completion behavior. Erasing a selection does not erase
a procedure. Workspace restart already removes all procedure records.
The cases have witnesses and no identified contract conflict. Review
was by the implementing agent.
