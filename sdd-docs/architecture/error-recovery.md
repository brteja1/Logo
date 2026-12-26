# Error handler design

Dispatch in the existing runtime error boundary. Invoke the handler
with either a value result or a command result. Guard against nested
dispatch. A recovery signal carries the selected instruction cursor
back to the error boundary. Keep the faulting procedure frame until
the handler completes.
