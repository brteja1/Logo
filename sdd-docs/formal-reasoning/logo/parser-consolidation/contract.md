# Parser contract review

The specification gate reports LOGO-README-001 and
LOGO-GRAMMAR-NUMBERS-001 as validated for the current requirement files.
Older gates for the conditional, bracketed IF, REPEAT, array and prompt
changes pin earlier revisions of the main requirement file. This review
uses the current clauses. The authoritative requirements need no edit.

| Clauses | Input or condition | Required observation | Rejected observation |
| --- | --- | --- | --- |
| CND-001, BIF-001–002 | `IF 1 = 2 THEN IF 1 = 1 [PRINT "INNER] ELSE PRINT "OUTER` | Only OUTER prints. The enclosing IF owns ELSE. | The bracketed IF takes ELSE and execution prints nothing. |
| CND-001–002 | `(IF 1 = 1 IFFALSE PRINT "THEN ELSE PRINT "ELSE) PRINT "AFTER` with a new test box | THEN and AFTER print in that order. | IFFALSE consumes ELSE as part of its own branch. |
| REP-001–002, BIF-001 | A valid REPEAT body with a multiline bracketed IF | Each iteration executes the body and continues after the bracket. The instruction-list limit is 128. | A line break closes the bracketed body or level 129 is accepted. |
| MTH-002, ARR-001–002, GRN-001 | `PRINT (SUM 1 2 3)` and `PRINT (GET "A 0)` after array A has a value at index 0 | SUM gives 6. GET gives the value at index 0. The group ends at its closing parenthesis. | The parser consumes the next command as another input. |
| PUI-002–003 | Tab after `PRIN` inside an IF instruction list | The prompt completes PRINT if it is the only match. Tab leaves the program idle. | Completion uses value syntax or submits the prompt. |
| RUN-001–002 | Evaluate `RUN [SUM 2 3]` in value position and a bracketed IF in command position. | The value is 5. The command uses the instruction parser. | Both use command syntax. |

These cases test the stated outcomes with deterministic inputs.
The implementation had already been read when these cases were written.
The rejected observations are documentary trials against the clauses.
The project does not specify every diagnostic or parser tree field.
A comparison against the prior compiler checks those details for a finite
set of inputs. It adds no requirement or historical claim.
