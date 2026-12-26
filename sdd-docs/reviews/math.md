# Arithmetic, math, and logic review

Result: the checked increment satisfies `USR-032` and `MTH-001`–`MTH-006` under gate `LOGO-MATH-001`.
Implemented:
- Integers (`-2147483647`..`2147483647`) and floating-point literals (decimal `.` and `E`/`N` exponential notation), treated as Logo words (`AIM-313` 5.8).
- Prefix reporters `SUM` (`2V`), `DIFFERENCE` (`2`), `PRODUCT` (`2V`), `QUOTIENT` (`2`), `REMAINDER` (`2`), `INTEGER` (`1`), `RANDOM` (`0`), `SIN` (`1`), `COS` (`1`), `GREATER` (`2`), `LESS` (`2`), `NUMBERP` (`1`), `BOTH` (`2`), `EITHER` (`2`), `NOT` (`1`).
- Infix operators `+`, `-`, `*`, `/`, `\`, `<`, `>`, `=`, and unary `-` with AIM-313 precedence (`()` > unary `-` > `* / \` > `+ -` > `< > =` > prefix).
- Updated [manual-command-inventory.md](../requirements/manual-command-inventory.md) to 50 implemented rows out of 195.

Evidence: 57 automated Node tests pass (`npm test`, including 5 tests in `tests/math.test.js`) and `npm run build` succeeds.
Host IEEE-754 floating-point precision is used rather than PDP-11 precision. Windows acceptance and full historical compatibility remain open.
