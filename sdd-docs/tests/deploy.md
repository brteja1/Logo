# Deployment test outcome

Current gate: LOGO-DEPLOY-003. Required remote checks run on Linux only.
The user withdrew Windows tests for this task. Earlier matrix results remain
historical; they do not impose a Windows requirement on this delivery.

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
Run 51927534883 passed all four jobs: Test browser site, Build Pages artifact,
Deploy Pages, and Check published site. The remote automated suite has 66 tests.
The project-path and hosted Chromium checks both passed.
Read evidence/deployment-run.json and evidence/remote-check-output.txt in the
deployment evidence folder for exact results and browser versions.
File controls are checked for visibility only. Full file and broad platform acceptance
remain outside this delivery. No compiled proof is claimed.
