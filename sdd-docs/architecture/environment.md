# Environment design

Read the monotonic and local clocks in the interpreter. Count call
frames above the console frame. Yield the wait duration to the browser.
Use the run generation to guard the timer callback and cancel the
timer on Stop or Reset. Share the workspace restart with SETASIZE.
