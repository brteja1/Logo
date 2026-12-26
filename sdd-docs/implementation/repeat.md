# REPEAT increment

Requirement gate: LOGO-REPEAT-001 passed before implementation.
Contract: USR-014 and REP-001–004 in the authoritative requirements.

## Design and implementation

Tokenize square brackets separately and retain source lines. Parse instruction lists into nested command bodies.
Reject lists deeper than 128 levels before execution. Do not expand loops during compilation.
Use the existing explicit execution stack. Each loop frame holds a body, position, remaining count, and an empty input map.
Procedure frames retain their input maps. Dynamic lookup can cross loop frames.
Each iteration resets the body position and decrements the remaining count.
Yield at command and iteration boundaries, including empty-body iterations.
STOP removes loop frames through the nearest procedure frame, then removes that procedure frame.
Procedure STOP therefore returns to a caller loop. Top-level STOP removes the main frame.
The existing browser scheduler and cancel control consume the same generator API.
No additional mathematical theorem or catalog claim is used. The earlier explicit stack mapping remains applicable.

## Verification and review

REP-001: square, zero count, procedure input, invalid count and missing input checks pass.
REP-002: nested multiline loops, bracket errors and the nesting limit checks pass.
REP-003: large empty and nonempty loops yield and cancel. Three STOP scope checks pass.
REP-004: all 17 interpreter tests and the production asset test pass on Linux with Node.js 22.
The static build passes. Existing movement and procedure tests remain passing.
Review method: author inspection and deterministic execution tests. No independent review or formal proof is claimed.
Browser interaction and Windows acceptance remain unrun. No full historical compatibility or full STE dictionary compliance is claimed.

The plan was to add the contract, validate it, add parsing and loop frames, verify scope and cancellation, then rebuild the served site.
This document records that plan after implementation. Earlier work did not receive new live telemetry in this turn.
