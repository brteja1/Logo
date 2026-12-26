# Pause consistency

Reviewed the complete revised requirements for this increment.
PAU-001 uses the procedure source row already used by GO and STEP.
A call with PAUSE followed by PRINT on the same line skips that PRINT.
The prompt can read an input, then CO resumes on the following row.
A prompt error returns to the prompt. A nested REQUEST still waits for
input. Stop discards all pending frames. These transitions use the
existing cancellation and dynamic scope rules. No earlier guarantee
requires execution of instructions after PAUSE on the same line.
This was a clause review with execution scenarios, without a proof.
