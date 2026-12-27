# Fractional relative motion consistency

AIM-313 PDF pages 51–52, section 13.2, give distance, heading direction,
and integer and floating input for all four operations. The source
register identifies the December 1974 edition. Source page hashes identify
the local images used for this review.

Reviewed the complete revised requirement file for affected obligations.
FMO-001 replaces the relative-motion input restriction in GFX-004 and
LOGO-VALUES-001. MTH-001 supplies the numeric domain. The inclusive browser
range is retained. TUR-003 and VWP-001–004 still select the motion boundary.
The pen and display requirements apply to these transitions as before.
The specification changes neither the input domain for REPEAT and the
individual setters nor program file and browser behavior.

R1 (FMO-001). A literal 2.5 and the output of QUOTIENT 5. 2 are in scope.
The prior compiler rejects the first and the prior executor rejects the
second. An integer 2 belongs to both domains and has the same transition.
A nonnumeric input has an error outcome. An input of 32767.5 exceeds
the retained range and also has an error outcome.

R2 (FMO-002). From heading 0, FD 2.5 and BK 0.5 permit a final Y of 2.
RT 90.5 then LT 91.0 permit a heading of 359.5. At Y 200, FD 0.5
has a bounded error outcome under NOWRAP and reaches Y -199.5 under WRAP.
The selected boundary mode determines which outcome applies. Pen up
permits the same pose transitions without drawing. These cases give
examples for new inputs, retained behavior, and rejection.

R3 (FMO-003). The same finite scenarios can run in the project test
interface. The browser can submit a fractional command via the prompt.
The Windows platform requirement remains applicable.

The TransitionSystem catalog model maps pose, pen, boundary mode and
drawings to state. Its post operation maps the command and input to the
applicable successor. An input error has a diagnostic and retains the
motion state. Binary64 maps the finite host values in MTH-001.
The format instance gives no bound for trigonometric calculations.

Method was source inspection, clause comparison and explicit scenario
review. This was an agent review of the change and its affected
constraints. It gives no exhaustive proof or platform acceptance.
