# Development backlog

Status: proposed sequence. no implementation started or authorized in this task.
The initial plan is ../../PLAN.md. An unresolved prerequisite blocks dependent design and code. Independent documentation work may continue. A stage completion label does not establish its acceptance result.

| ID | Increment | Prerequisites | Requirements | Required result and checks |
| --- | --- | --- | --- | --- |
| DEV-01 | Acquire and pin contemporary sources | None | HIS-001–005 | Obtain complete manual and matched source where possible. record hashes, dates, rights and precise locators. Resolve GAP-01/02. |
| DEV-02 | Complete feature inventory | DEV-01 | LNG-001–017 | Account for every primitive, alias, grammar form, editor/device command and documented limitation. Cross-check inventory against manual contents and source registrations. |
| DEV-03 | Resolve semantic contract | DEV-02 | LNG-001–019 | Specify grammar, evaluation, scope, values, numeric rules and all observable effects. Record incompatible versions instead of combining them. Resolve GAP-03. |
| DEV-04 | Resolve product choices | DEV-02 | UI-001–012 | Select deployment, physical/screen turtle scope, persistence policy, execution budgets and supported accessibility target. Obtain decisions for GAP-04. |
| DEV-05 | Validate whole requirement set | DEV-03/04 | USR-003/004, ACC-001–005 | Check satisfiability, required-input coverage, nonvacuity and retained guarantees. Resolve contradictions and ambiguities before dependent design. Run requirement gate for revisions. |
| DEV-06 | Select abstractions and architecture | DEV-05 | LNG-001–019, UI-001–012 | Query catalog tools. report missing abstractions before dependent work. Map concrete state, transitions, values, effects, parser and interruption obligations. Compare implementation languages before selection. Check Windows and Linux support. Record the reasons for the choice. |
| DEV-07 | Prepare independent oracles | DEV-05 | ACC-001–003 | Source positive/negative syntax cases and runtime/device observations. Identify trusted reference version and differences. No automatic oracle from the new implementation. |
| DEV-08 | Input and parser increment | DEV-06/07. later implementation authorization | LNG-001–003 | Lexer/parser with source spans. positive, malformed and incomplete input. grammar/arity coverage. Preserve no-evaluation boundary at parse time. |
| DEV-09 | Value and numeric increment | DEV-08 | LNG-002/007/008 | Words/lists, numeric values, primitives and boundaries. Verify equality, conversion, empty/nested data, domain errors and source-defined limits. |
| DEV-10 | Procedures and evaluator | DEV-09 | LNG-004–006/009/015 | Call and binding state, recursion, command/value distinctions, error effects, interruption and control. Use distinguishing scope/order witnesses. |
| DEV-11 | Text and workspace | DEV-10 | LNG-010/014/017 | Terminal observations, source definitions, workspace round trips, input waits, end-of-file and load/save failures. |
| DEV-12 | Turtle and device model | DEV-10 | LNG-011–013/018/019 | Motion, drawing and device effects with source-based units and boundary behavior. Compare ordered actions and final state. record tolerance. Physical hardware requires separate calibration and evidence. |
| DEV-13 | Learner interface | DEV-11/12 | UI-001–012 | Command/editor/view/transcript workflows, profile status, errors, stopping, saving and keyboard use. Check resizing preserves language state. |
| DEV-14 | Integration and observability | DEV-13 | USR-005, ACC-004/005 | End-to-end sessions, state recovery, resource limits and explicit work/check records. No unsolicited learner telemetry. |
| DEV-15 | Conformance review and delivery | DEV-14 | ACC-001–005 | Reverse-map every implemented feature and every requirement. report missing features and profile differences. Publish evidence scope, known failures, and commands that reproduce the results. Check builds and acceptance on Windows and Linux. |

DEV-08 through DEV-15 are future work. There is no selected host language, component API, parser technology or dependency set. There is no runtime test result. No delivery date estimate is justified before DEV-01–05.

## Planning rules

Keep task IDs stable. Add a project-plan revision when scope or prerequisites change. Use one writer for project-store updates. Record each stage outcome, including blocked outcomes. Keep work state separate from check result and proof admission. Preserve old requirement revisions and failed evidence. Do not weaken the historical target to make tests pass.

## Added requirements

Use ASD-STE100 English for all project documents. See USR-007.
The implementation must build and operate on Windows and Linux. See USR-008 and PLAT-001–006.
Platform versions and processor types remain undecided.
This backlog update records supplied requirements. It does not approve architecture or implementation.
