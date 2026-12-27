# AIM-313 grammar and numeric rules

The user requested completion of the grammar and numeric rules. Use the
December 1974 AIM-313 manual and the active browser profile.

GRN-001. Support quoted word punctuation, including parentheses, under
AIM-313 PDF10 section 4.1. A quote starts a word. White space, the end of a
line and square brackets end the word. In a browser expression group, a
right parenthesis that has no matching left parenthesis in the word
ends the group. This browser rule preserves adjacent group closers in
existing programs. In list data, parentheses and quote marks are data.
Keep the existing comment, line, procedure and command-specific rules.

GRN-002. Apply one numeric grammar to signed integers, decimal numbers
and exponential numbers. A decimal point or an exponent makes the
number floating point. The exponent has an E or N and one or more
digits, with no spaces or additional sign. Keep the existing unary
plus and minus, sign spacing and operator precedence. At the start of
an operand, treat a sign directly before a numeric spelling as part of
that spelling. AIM-313 PDF16–20 sections 5.1–5.9 establish the integer
range, operator forms and number notation.

GRN-003. Accept integer magnitudes through 2147483647. Accept a
floating-point input of zero or magnitude in the inclusive range
1.N38 through 1.7014E38. Apply the input bounds also when a word becomes
a numeric input. An out-of-range numeric spelling is a word.
NUMBERP returns FALSE for that word. Arithmetic rejects it.
The upper endpoint uses the approximate value from AIM-313 as the
browser limit.

GRN-004. A calculated floating-point value can be zero or have magnitude
in the inclusive range 2.9387N39 through 1.7014E38. Report an error if a
host result is outside these bounds. Keep calculated numeric values
available for later operations, including values below the typed
minimum. Use binary64 arithmetic. For text output, round to seven
significant digits and remove trailing fractional zeroes. Use decimal
notation when the rounded value fits in seven digits and a decimal
point. Do not count the optional leading zero before a decimal
fraction in this limit. Otherwise use E or N notation with one digit
before the decimal point. Keep a decimal point in a whole-valued
decimal result. The endpoints, rounding, zero representation and
error behavior are browser rules. The manual gives approximate limits
and a notation rule. Exact PDP-11 rounding and underflow are open.

GRN-005. Check syntax and number bounds through the compiler,
arithmetic, the browser prompt and RUN. Check calculated values used
through variables and floating-point arrays. Check grouping, nested
list data, existing examples and error cases. Run automated tests,
the static build and browser acceptance on Linux and Windows.

Precedence. GRN-001 clarifies VAL-001 for browser expression groups.
GRN-002–004 replace the finite host range in MTH-001 and refine
floating-point results under MTH-002 and MTH-004. Retain the other
active requirements, including COM-001–003, FMO-001–003, movement
limits, signed division behavior and resource limits. Historical rules
for ambiguous comment adjacency, smaller variable-input calls and
unsupported commands remain open.
