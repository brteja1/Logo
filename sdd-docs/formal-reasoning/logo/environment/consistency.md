# Environment consistency

Reviewed the revised specification and retained clauses. ENV-001 adds
read-only observations. Two procedure calls with an inner REPEAT give
LEVEL 2. ENV-002 adds a suspension distinct from console input. WAIT 30
can resume after one second or stop through the existing cancellation
path. Negative counts produce an error. ENV-003 uses the existing
workspace restart transition with default capacity. A stored variable
disappears while the draft and drawing remain available. Reset retains
its separate full-session behavior. These witnesses cover the new input
and control cases without requiring changes to names, drawing, input,
file operations, or historical scope. Same-agent review, without a proof.
