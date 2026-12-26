# Consistency review: LOGO-MATH-001

Scope: complete revised requirement set in `sdd-docs/requirements/logo.md`, adding `USR-032` and `MTH-001–006` based on `docs/AIM-313.pdf` sections 5.1–5.9, 9.1, and 19.1.

## Precedence and retained guarantees

`USR-032` and `MTH-001–006` extend `VAL-001–007` and `CORE-001–003`.
Movement, setter, and `REPEAT` integer/range checks (`-32768`..`32767` and nonnegative safe integers) remain intact.
Numbers remain Logo words (`AIM-313` 5.8), preserving `COUNT`, `FIRST`, `LAST`, `BUTFIRST`, `BUTLAST`, `WORD`, `WORDP`, and `EQUAL` compatibility.
No UI, file, session, or excluded-device/file requirement is weakened.

## Nonvacuity and satisfiability

1. Integer arithmetic (`2147483647` bound) and floating-point arithmetic (`3.4`, `3E4`, `4.563N3`) admit distinct valid programs and explicit out-of-range / non-numeric errors.
2. Operator precedence (`()` > unary `-` > `* / \` > `+ -` > `< > =` > prefix) resolves expressions unambiguously (`4 * 5 - 4 * 5` = `0`, `PRINT 100 = 100` = `TRUE`).
3. Parenthesized variable-arity `(SUM 96)` and `(SUM 1 2 3 4 5 6 7)` evaluate cleanly.
4. `RANDOM`, `INTEGER`, `SIN`, `COS`, `NUMBERP`, `BOTH`, `EITHER`, `NOT` have disjoint, well-defined input domains and error cases.

## Limits

This review is a manual requirement consistency check grounded in `docs/AIM-313.pdf`.
Host IEEE-754 floating-point precision is used rather than PDP-11 floating-point precision.
Automated tests, production build, and Linux Chrome checks are required after implementation; Windows acceptance remains open.
