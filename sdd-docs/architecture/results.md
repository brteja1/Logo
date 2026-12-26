# Procedure results and control design

Use generator continuations for expression evaluation and calls. Track frames
in one stack for dynamic lookup and the host depth limit. A call owns its
result and numbered line map. A body executor handles loops and branches.
Control signals unwind nested bodies. The owning call handles GO, STOP and
OUTPUT. The outer executor handles TOPLEVEL. Yield before each command so a
transfer loop and a recursive value call remain cancellable.
