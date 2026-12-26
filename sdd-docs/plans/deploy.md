# Pages deployment plan

Current revision: LOGO-DEPLOY-003. DEP-T1 and DEP-T5 now require Linux browser
checks only. The user removed the Windows check obligation. Review before code:
keep the main guard, ordered jobs, PDF exclusion, public visibility, and all
remaining checks. Cancel the waiting cross-platform run and push the revised
workflow. No app or browser checker change is needed.

Gate: LOGO-DEPLOY-001. Reviewed before implementation.

| Task | Requirements | Prerequisite | Check |
| --- | --- | --- | --- |
| DEP-T1: Add platform and project-path browser checks | DEP-003–004 | Validated gate and design | Local tests, build, browser run; remote matrix |
| DEP-T2: Add ordered Pages workflow | DEP-002, DEP-004 | DEP-T1 | Workflow review, main guard, actual Actions run |
| DEP-T3: Save stage results and commit | DEP-005 | DEP-T2 | Gate check, diff check, database records |
| DEP-T4: Create repository, push and enable Pages | DEP-001–002 | DEP-T3 | Repository API, remote commit comparison |
| DEP-T5: Inspect publication and hosted checks | DEP-004–005 | DEP-T4 | Actions jobs, Pages URL, browser result on both platforms |

Each task maps to the supplied contract. All DEP obligations have planned checks.
The app source and current language behavior are retained. Existing tests rerun.
Earlier stale records remain historical. Optional observability remains disabled.
Publication records must identify actual results, including failures.

## PDF exclusion and public delivery

Gate LOGO-DEPLOY-002 validates DEP-006 and explicit public visibility.
Before DEP-T4, remove the PDF, replace its live document link, save a recovery
bundle under /tmp, and filter the unpublished history. Check all reachable commits
and the original PDF blob ID before push. Retain source hashes as provenance.
Then create the public repository, push main, enable Pages, and inspect the checks.
