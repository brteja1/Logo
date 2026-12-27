# Berkeley Logo extension contract review

The agent checked the revised Logo requirements against the approved
operations, the Berkeley Logo 6.2 manual, and the retained AIM-313 profile.
This review uses a state model and inspection of the requirements.

| Requirement | Witness and boundary check |
| --- | --- |
| BER-001 | A stack contains counts 2 and 1. The result is 1. Pop the inner count and the result is 2. Pop the outer count and the result is -1. A zero-count loop adds no active iteration. Calls and RUN can retain this stack. |
| BER-002 | A label can append text and a position to the drawing when the pen is up. This operation can keep the position, heading, pen, and visibility. PRINT formatting gives a result for each supported word and list. Reject references at any list depth under SNP-005. |
| BER-003 | A positive integer updates the height for subsequent marks. A mark can retain its own height. Reject zero, negative values, fractions, and lists. Clear operations can keep the setting while Reset creates the initial state. |
| BER-004 | A drawing can contain lines and text in one sequence. Crop that picture to the viewport. A snapshot can translate and crop the result again. Retain mark identity for WIPE and the original endpoint rule for DISPLAY. |
| BER-005 | Two programs can use the existing source format and example menu. Each can finish in a finite number of iterations. |

The new operations use distinct names. The alias is a standalone token.
The loop counter requires no new bindings. The state model leaves the
existing numeric, motion, source file, and line snapshot rules applicable.
The new drawing variants extend those rules where BER-004 specifies them.
The complete revision can hold with these shared state and input rules.

The manual gives the permitted height input range in terms of positive
integers, and the project numeric rules give their representation. Browser
font metrics determine the rendered result. Exact font pixels depend on
the browser and fonts. This review covers the specification. Linux and
Windows acceptance require execution evidence.
