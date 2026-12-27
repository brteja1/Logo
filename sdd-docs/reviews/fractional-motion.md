# Fractional relative motion review

FMO-001 routes literals and evaluated inputs through the existing Logo
numeric parser. The integer-only check still applies to REPEAT and individual
setters. The runtime rejects invalid values before changing the pose or
drawing. The input bounds stay at -32768 and 32767 inclusive.

FMO-002 reuses the viewport and pen rules in the existing motion functions.
The heading calculation preserves small positive remainders. Tests check a
fractional walk and turn through a procedure and RUN, endpoints, invalid
inputs, pen up, a bounded rejection and the two segments of a wrapped move.

FMO-003 ran 106 automated tests and the static build on Linux with Node
v22.22.1. The prompt smoke test passed in Chrome 159.0.8154.112 against the
built site on loopback after the sandbox denied the initial bind. The two
page loads each checked Y 20.50 and heading 45.5 degrees, plus the existing
browser smoke checks. Windows was unavailable. See
[the checks](../formal-reasoning/logo/fractional-motion/).

This is a finite execution and code review. The language review checked
terminology and sentences in the changed prose. A full ASD-STE100 audit
remains open.
