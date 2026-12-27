# Grammar and number review

- GRN-001. The compiler keeps parentheses in quoted words and list
  data. A group closer can follow a quoted word without a space. Tests
  check the same parsing through REPEAT and RUN.
- GRN-002–003. One rule recognizes numeric spellings. Tests cover
  spacing, exponent syntax, integer endpoints, floating-point input
  limits, signed out-of-range words and numeric input errors.
- GRN-004. Calculated values have a binary64 value and a display
  spelling. Runtime checks enforce the browser result range. Tests
  cover use in expressions, bindings, lists, float arrays and RUN.
  INTEGER checks the input magnitude before truncation as described
  in AIM-313 PDF20 section 5.7. RUN continues to read its input as
  source. A calculated value converted to source uses its spelling.

The 112 automated tests and static build passed with Node v22.22.1
on Linux. All 11 repository examples compiled. The sandbox blocked
local loopback. Chrome 159.0.8154.112 passed the loopback check with
access to the built site. The prompt check covered quoted parentheses,
an out-of-range signed word and a small calculated result from RUN.
Windows was unavailable. See the [retained evidence](../formal-reasoning/logo/grammar-numbers/).

The manual gives approximate float limits. This profile uses those
limits as exact browser thresholds and applies its own rounding and
group-closer rules. Exact PDP-11 precision and underflow, comment
adjacency and smaller variable-input forms remain open. The language
review checked the changed prose and terminology. A full ASD-STE100
audit remains open.
