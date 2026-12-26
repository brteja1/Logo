# Debug consistency

Reviewed DBG-001–003 with the complete revised specification. The
DEBUG switch adds a procedure-level error successor. Normal compilation
errors still have no drawing effects. With the switch off, runtime
errors still end execution. With it on, a missing local at row 20
can report an error, expose an assigned input and resume at row 30.
The pause contract already defines the prompt, local visibility and
Stop. DBG-002 preserves completed effects and skips the rest of the
row as in PAU-001. This review used scenarios and clause comparison.
It provides no machine proof.
