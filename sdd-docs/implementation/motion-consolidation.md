# Implement shared turtle input checks

ID `LOGO-MOTION-CONSOLIDATION-IMPLEMENT`.

- `isIntegerInput` checks the integer spelling and safe integer range.
  The compiler and executor use it for the existing integer commands.
- `scalarMotionInputs` converts the Logo numbers for the relative motion
  commands and SETXY. It uses the decoded values for the integer setters.
  It completes numeric conversion before it checks limits.
- `outsideMotionRange` also checks the three decoded SETTURTLE values.
  SETTURTLE still checks the list shape and numeric types first.

The [mapping](../formal-reasoning/logo/motion-consolidation/design.md)
links the checks to the active requirements. See the
[input hashes](../formal-reasoning/logo/motion-consolidation/inputs.sha256)
and [verification](../verification/motion-consolidation.md).
