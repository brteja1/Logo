# Logo task plan

Created before research and specification work, 2026-12-25.
Scope: prepare the complete development plan and a detailed specification. Do not implement the interpreter in this task.
Initial baseline: MIT turtle Logo, circa 1970–1971. The user later replaced it with AIM-313, December 1974.
Current platform requirement: build and operate on Windows and Linux.

| ID | Task | Depends on | Result and check |
| --- | --- | --- | --- |
| P01 | Recall mymem guidance and inspect current skills | — | Read sources. separate current guidance from history |
| P02 | Register work observability and this full plan | P01 | Work plan and browser access result |
| P03 | Inspect the existing semantics checkout and its rules | P01 | Remote, revision, status, installation and source rules |
| P04 | Download or refresh the semantics checkout if permitted | P03 | Record revision and actual access result. preserve edits |
| P05 | Identify dated primary Logo sources | P02 | Source register with locators and gaps |
| P06 | Extract a complete primitive and grammar inventory | P05 | Every historical feature mapped. missing text stays blocked |
| P07 | Write language requirements and acceptance scenarios | P06 | Stable IDs, explicit semantics and unresolved questions |
| P08 | Write the learner interface requirements | P05 | Interaction, errors, recovery, accessibility and storage |
| P09 | Check the whole specification and completeness claims | P07,P08 | Consistency, input coverage, nonvacuity. report blockers |
| P10 | Prepare architecture and abstraction mappings | P09 | Components, APIs and numeric model. only after resolved gate |
| P11 | Detail implementation increments and verification | P07,P08 | Requirement/task/check mapping. blocked design stays explicit |
| P12 | Write AGENTS.md and task navigation | P09 | Context, rules, exact baseline and next actions |
| P13 | Register outcomes, review links and report | P11,P12 | Fresh records, source gaps and populated observability |

The implementation backlog is detailed in sdd-docs/plans/logo.md. P06 and P09 can remain blocked when historical evidence is incomplete. Such a result must not be reported as full-language coverage. Independent interface specification work can continue.

## Core implementation scope

The user authorized incremental core implementation under USR-012–013.
Physical devices and PDP-11 file operations are excluded.
Follow [the core plan](sdd-docs/plans/core.md) for the first increment.
The original specification task above remains a historical plan.

## Development consolidation

The user requested SDD consolidation, saved generated code and a local commit.
Use the current requirements without adding behavior.
Check the latest gate, correct the project summaries, run the existing tests, and build `dist/`.
Record hashes, review traceability, refresh task navigation, and commit the checked files.
See [the result](sdd-docs/changes/consolidation.md).
