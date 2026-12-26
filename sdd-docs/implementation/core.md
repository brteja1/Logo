# First core implementation outcome

Change and gate: LOGO-CORE-002. Status: first increment implemented, with browser acceptance pending.
Scope: SCOPE-002–005. The complete core language remains unfinished.

| Requirement | Implementation | Evidence |
| --- | --- | --- |
| CORE-001, SCOPE-002 | compile and execute in src/logo.js | Movement alias and procedure tests |
| CORE-002, SCOPE-002 | Procedure maps and explicit call frames | Square, nested scope, STOP, recursion, and syntax tests |
| SCOPE-003 | createState and movement execution | Pen, clearing, range, and boundary tests |
| SCOPE-004, WEB-006 | Generator execution and app tick/Stop | Generator cancellation tested. Browser responsiveness unchecked |
| LAY-001–006 | index.html, style.css, app render | Source inspection only. Browser layout unchecked |
| FILE-001–006, SCOPE-005 | app save/protect/load handlers | Source inspection only. Browser file acceptance unchecked |
| WEB-001–004 | scripts/build.mjs and relative assets | Build and asset-resolution test |

Commands and procedure inputs accept integers only in this increment. Procedure definitions are compiled before execution.
BACKWARD and unnumbered procedure body lines are explicit extensions. Unknown commands are rejected.
Arithmetic, general variables, data, conditional control, wrap mode, and remaining core features still need implementation.
No exact PDP-11 arithmetic or full AIM-313 compatibility is claimed.

Checks: npm test passed 11 interpreter tests and 1 build-path test. npm run build passed.
Environment: Linux, Node v22.22.1. No external packages were installed.
Node syntax checks passed for src/app.js and src/logo.js.
See formal-reasoning/logo/core/tests.txt and build.txt for recorded outputs.
The browser launch failed with `setsockopt: Operation not permitted (1)` before page execution.
Windows, browser rendering, file dialogs, and timing acceptance have not run.
The initial asset-test harness failed with `spawnSync /usr/bin/node EPERM`.
The final harness imports the build module directly and passed. The required asset assertions were retained.

No commit, push, publication, or protected directory edit was performed.
The reference semantics download remains incomplete and was not needed to execute this standalone JavaScript interpreter.
Earlier SDD records remain stale. The initial database inventory covers only README.md, AGENTS.md, and PLAN.md.
New records fingerprint the implementation files explicitly but do not establish automatic discovery of future source files.
Observability captured final review prospectively. Earlier implementation steps lack live event records.
Next: browser/Windows acceptance, then resolve and implement the next core language increment.
