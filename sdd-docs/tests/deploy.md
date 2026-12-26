# Deployment test outcome

TEST-DEP-001: npm test. All 66 existing automated tests pass on Linux.
TEST-DEP-002: npm run build. Static dist build passes.
TEST-DEP-003: tests/pages-smoke.mjs. Linux Chrome passes under /Logo/.
Assertions check HTTP success, script and asset errors, PRINT [PAGES OK] output,
FORWARD 20 position status, canvas, import/export control visibility, subset label,
and reload. These expectations come from DEP-003/004 and the retained app contract.
The app and build code were read before the checker was written.
No claim of independent implementation-blind test design is made.

TEST-DEP-004: YAML parsing and direct workflow inspection pass for main trigger,
manual trigger, matrix, needs edges, main guard, dist path, environment and permissions.
ARG-DEP-001 enumerates all eight deployment permission inputs.
All-true permits deployment. Failed-platform and non-main outcomes must not publish.
An always-publish variant violates DEP-002/004 on those inputs.

Evidence: ../formal-reasoning/logo/deploy/evidence/.
The initial local loopback attempt failed with EPERM. A permitted retry passed.
Remote Windows/Linux and hosted checks remain pending until actual Actions execution.
File controls are checked for visibility only. Full file and broad platform acceptance
remain open. No compiled proof is claimed.
