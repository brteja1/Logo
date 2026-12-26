# Default tree evidence

Task: DFT-001–003. Gate: LOGO-DEFAULT-TREE-001.
The starting worktree was clean. The selected source is in
../../../requirements/default-tree.md. It is browser example data, not a new dialect rule.

Skills used from /linuxdev/github/mathematical-abstractions/ai/skills/:
spec-driven-development for the requirement gate; sdd-specify and sdd-validate-spec
for the source contract; sdd-plan for the edit/check sequence; sdd-implement for
the textarea change; sdd-test and sdd-review for direct and browser observations;
sdd-maintain for impact and database freshness. No new architecture stage is needed.
Optional observability remains disabled. No knowledge-base write is made.

| Record | Requirements | Artifact |
| --- | --- | --- |
| DFT-ARG-001: compatibility | DFT-001–002 | consistency.md and evidence/program-check.json |
| DFT-DEC-001: return and lower start | DFT-001 | ../../../requirements/default-tree.md |
| DFT-PLAN-001: edit and checks | DFT-001–003 | ../../../plans/default-tree.md |
| DFT-TEST-001: program execution | DFT-001–003 | check-program.mjs |
| DFT-TEST-002: initial state and Run | DFT-002–003 | browser-check.mjs; evidence/browser-check.json; evidence/tree.png |
| DFT-REVIEW-001: scope and limits | DFT-001–003 | ../../../reviews/default-tree.md |

No new catalog query or mathematical law is needed for this source-data change.
Retained MTH-002, MTH-005 and BIF-001 contracts supply the program rules.
The actual code was inspected before checks; no independent-oracle claim is made.
Scripts, full outputs and input hashes are retained here. Browser checks use
Playwright already installed locally and one temporary loopback server.

Recheck with node sdd-docs/formal-reasoning/logo/default-tree/check-program.mjs.
Query the stage record with sdd_store.py query LOGO-DEFAULT-TREE-TEST.
Use rg -n 'DFT-001|DFT-TEST-002' sdd-docs/ for traceability.
Refresh checks when the startup program, interpreter, build, or browser checker changes.
