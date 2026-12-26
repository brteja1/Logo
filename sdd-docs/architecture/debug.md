# Error pause design

Catch Logo errors at each invocation boundary before unwinding its
local bindings. Keep an execution loop that can restart after the
paused prompt returns. Use the same line advance for PAUSE and DEBUG.
The paused prompt suppresses further automatic error pauses.
