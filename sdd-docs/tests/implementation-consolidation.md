# Consolidation test outcome

Evidence kind: finite tests. Requirements: TBC-002, MTH-004, ACC-005 and retained WEB/PLAT.
Assumed requirements: none. Same agent wrote and ran the checks.

| Command | Result | Scope |
| --- | --- | --- |
| node tests/math.test.js before repair | Five pass, one fails | New regression reproduces MTH-004 defect |
| npm test after repair | 63 pass, zero fail | Eight Node test files |
| npm run build | Pass | Static dist output |
| python3 sdd-docs/formal-reasoning/logo/implementation-consolidation/browser-run.py | 51 pass, zero fail | One Linux headless Chrome session |
| python3 sdd-docs/formal-reasoning/logo/implementation-consolidation/check-current.py | See checks.json | Nine build copies, local links and result counts |

The initial sandbox browser launch failed on a loopback socket. The permitted
baseline then passed 33 of 51 checks. After repair, all 51 checks pass.
[Assertion rationale](../formal-reasoning/logo/implementation-consolidation/tests.md)
links each new check to its contract and distinguishes mocked file operations.
Raw results and input hashes are in the linked evidence directory.

Windows, real mobile, native file-picker dialogs, broad accessibility and complete
historical coverage remain unchecked. Existing arithmetic tests run in Node;
the browser has selected integration cases only. Tests do not prove correctness.
Next: assurance review with these limits.
