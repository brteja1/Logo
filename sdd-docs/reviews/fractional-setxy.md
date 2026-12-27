# Fractional SETXY review

Gate LOGO-FRACTIONAL-SETXY-001 validates FXY-001–003. See the
[contract review](../formal-reasoning/logo/fractional-setxy/consistency.md)
and [design and plan](../formal-reasoning/logo/fractional-setxy/design.md).

- FXY-001. SETXY accepts direct decimal and exponential notation,
  arithmetic results and variable values. The tests checked signed
  values, both inclusive range endpoints, and rejection of lists,
  words and out-of-range coordinates before motion.
- FXY-002. Tests confirmed the coordinate order, pen state, heading
  and visibility. Wrap split a fractional crossing into two
  segments. NOWRAP rejected the same destination. Offscreen mode
  accepted the destination. Earlier integer setter tests passed.
- FXY-003. All 120 automated tests and the static build passed on
  Linux. Chrome 159.0.8154.112 accepted a direct fractional SETXY
  and the supplied 100-iteration program through the built prompt.
  The prompt displayed (1.00, 1.00) at the end of that program.
  The Windows browser check remains open. This workspace has no
  Windows runtime.

The reverse review links the compiler and interpreter changes to
FXY-001 and the retained setter call to FXY-002. The editor help
shows the coordinate domain. The regression tests and browser smoke
check cover FXY-003.

The [task navigator](../fractional-setxy-navigation.html) shows six
captured attempts. The first suite attempt compared repeated
floating-point addition with exact equality. The passing test uses
the existing numeric tolerance. The first browser attempt could
not bind to loopback in the sandbox. The retry passed on loopback.

The implementing agent checked terminology and sentence structure.
Full ASD-STE100 dictionary compliance remains unverified.

Chrome opened the receipt for each captured attempt and all
three recorded documents in the task navigator.
