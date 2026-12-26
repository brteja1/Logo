# Procedure consolidation tests

The starting suite passed 102 tests on Linux. The final suite passed 104.
`npm run build` passed. The Chrome loopback check passed on retry with
permission to bind to 127.0.0.1. The restricted first attempt failed with
`listen EPERM: operation not permitted 127.0.0.1`.

| Obligation | Input and expected observation |
| --- | --- |
| GEN-001–003 and PED-002 | Open a new definition with RUN, insert rows out of order, replace row 10, print the title and row 10, erase row 20, and install with END. The next call prints the value of its input. |
| PED-003 | Call REPORT, which calls REVISE to edit REPORT. The active call prints OLD. A later call prints its input, 73. |
| GEN-002 and PED-003 | The existing suite checks invalid and abandoned definitions, rejection after original removal, and preservation of a buried flag. |
| GEN-002, PED-003 and SES-002–003 | Load the editing example through the browser. Run it, call the edited procedure from the prompt, and check the original rows in the editor draft. Check for browser and request errors. |

The requirements supply the expected observations. The existing transition
mapping identifies changes to the pending and installed records. See the
[evidence index](../formal-reasoning/logo/procedure-consolidation/README.md)
for inputs, logs and tool versions. Windows browser and build checks remain open.
