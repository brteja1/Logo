# Error pause implementation

DEBUG toggles a session flag. Procedure execution catches a Logo error
before its local bindings unwind, advances the source row and opens
the existing paused prompt. The prompt can change local values and
CONTINUE resumes the active call. The example uses the browser import
and run controls.
