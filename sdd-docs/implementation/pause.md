# Pause implementation

PAUSE discards pending control frames above the current call and advances
its cursor past the current source row. The prompt runs commands in a
temporary frame. Local lookup reaches suspended procedure frames. A Logo
error clears the temporary frames. The existing browser input channel
carries CONTINUE and CO. Stop cancels all suspended work.
