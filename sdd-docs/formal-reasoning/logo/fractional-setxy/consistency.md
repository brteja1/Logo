# Fractional SETXY contract review

Reviewed the complete revised requirement file for direct clauses and
reverse dependencies. AIM-313 section 13.4, PDF pages 54–55, calls for
two numerical inputs. It gives no integer-only condition for SETXY.
FXY-001 removes only the input restriction for SETXY in GFX-004 and
MTH-005. MTH-001 still defines numeric words. GFX-002, VWP-001–004 and
TUR-003 still define the pose, drawing and viewport rules. The session,
interface, file, excluded-device and platform clauses apply as before.

The catalog checks ran `scripts/catalog.py get ID --view full` for
`Binary64` and `TransitionSystem`. The concept tool did not resolve
the operation ID. `scripts/agent_query.py node urn:csabs:operation/TransitionSystem-post`
returned its one-step successor operation. The finite host coordinate
uses urn:csabs:concept/Binary64. The format gives no PDP-11 precision
guarantee. The state includes the pose, pen, visibility, movement mode
and drawing. The requirements supply the command transitions.

- Before, a direct fraction failed compilation. A computed fraction
  failed execution. After, from the origin, SETXY 0.25 -0.5 can draw
  to (0.25, -0.5). A computed value of 0.25 is also admissible.
- In both revisions, SETXY 2 -3 can draw to (2, -3). Pen up permits
  the position change without a line. The admissible input domain
  changes. The transition rule for shared inputs stays the same.
- Invalid inputs have an error outcome before the transition.
  A value of 32767.5 exceeds the retained input range. A word or list
  outside the numeric domain also has an error outcome.
- From (199.5, 0), SETXY 200.5 0 has a successor at (-199.5, 0) in
  Wrap mode, with two segments. NOWRAP rejects that destination
  without a pose or drawing change. With the checkbox off and no
  NOWRAP override, it can reach (200.5, 0).
- These cases cover permitted inputs, rejection and retained
  behavior. They can run through the interpreter and the browser.
  Windows checks still require a Windows runtime.

This was a direct review of clauses and transition cases. Exhaustive
conformance and platform acceptance are outside this review.
