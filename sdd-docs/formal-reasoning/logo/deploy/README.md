# Deployment evidence index

Scope: DEP-001–005. Use the recorded Git baseline in evidence/toolchain.json.
The initial worktree was clean.
Changed inputs: .github/workflows/pages.yml, tests/pages-smoke.mjs, and deployment documents.

Skills: /home/raghub/.agents/skills/mymem/SKILL.md for recall; the skill root
/linuxdev/github/mathematical-abstractions/ai/skills/ supplies spec-driven-development,
sdd-specify, sdd-validate-spec, sdd-design, sdd-plan, sdd-implement, sdd-test,
and sdd-review. The orchestrator's verification-maintenance reference supplies impact checks.
These stages cover the requested deployment increment. Optional observability is disabled.

| Record | Purpose | Evidence |
| --- | --- | --- |
| LOOK-DEP-001 | Boolean catalog mapping and domain limits | catalog-lookup-log.md; evidence/propositional-logic.json |
| ARG-DEP-001 | Revised contract and permission inputs | consistency.md; check-contract.py; evidence/contract.json |
| MAP-DEP-001–004 | API and workflow mapping | ../../../architecture/deploy.md |
| DEP-T1–T5 | Reviewed task dependencies and checks | ../../../plans/deploy.md |
| TEST-DEP-001–004 | Test assertions and limitations | ../../../tests/deploy.md; evidence/ |
| DEP-001–005 review | Source conformance and external results | ../../../reviews/deploy.md |

DEC-DEP-001: Public visibility and personal account follow the explicit publication
request with the assumptions in deploy.md. No remote history exists to merge.
DEC-DEP-002: Separate test, build, deploy and hosted-check jobs keep publication
dependent on both platforms. Only deploy has write permissions.
DEC-DEP-003: The Playwright dependency is installed only for CI and the local checker.
No package or application runtime change is needed.

Source: mymem capture urn:mymem:node/08dc8022-9bd1-468d-a7a6-83cc0b8299f0,
source session:2026-11-25, updated SDD guidance. Current local skill files were read.
GitHub Pages documentation was checked live; see the architecture source link.

Queries: use rg -n 'DEP-004|TEST-DEP-003' sdd-docs/ or inspect the deployment
database records with sdd_store.py query LOGO-DEPLOY-TEST.
Passing finite checks do not prove full compatibility or service availability.

Current delivery state: the user explicitly approved public visibility and excluded
the PDF. The public repository exists. Gate LOGO-DEPLOY-002 is current.
The PDF is absent from all history prepared for push; see evidence/pdf-exclusion.json.
The Linux-only run 51927534883 passed all jobs. The deployed source commit is
98d3e03. The site is https://brteja1.github.io/Logo/.

Current gate: LOGO-DEPLOY-003. Windows tests were removed at the user's request.
Read linux-consistency.md and evidence/linux-contract.json for the revised
four-input permission check. The current workflow requires Linux checks only.

Final evidence: evidence/deployment-run.json records all job results;
evidence/remote-check-output.txt records actual browser observations;
evidence/repository.json and evidence/pages-settings.json record service settings.
evidence/remote-pdf-history.json is empty: no pushed commit contains the PDF path.
The final documentation commit uses [skip ci] because runtime inputs are unchanged.
The store inventory covers its original navigation roots. Explicit stage inputs
cover the workflow, app assets and checker; dependency completeness remains false.
Earlier stage records and commit hashes keep their historical scope.
