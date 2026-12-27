# Completion coverage contract

EDT-007–008 and USR-023 require editor completion and syntax hints for
supported constructs. PUI-002–003 require position-sensitive name
completion at the idle prompt. PHK-001–003 retain history and input guards.
WSP-001–004, TRC-001 and PED-001–002 identify supported selector forms.
The current clauses cover this repair. The requirements have no edits.

| Scenario | Required observation | Rejected observation |
| --- | --- | --- |
| Type DEFAR, SNAP, RUN or ERSET in the overlay | Suggestions include current names, aliases and syntax hints. | Vocabulary stops at the older math and graphics increment. |
| Type a prefix for TITLE after PRINTOUT | Complete the selector in place. | The editor offers only unrelated single names. |
| Press Tab after `PO TITL`, `ER NAM` or `TRACE AL` at the prompt | Complete the workspace selector for the command or alias. | Recall history before checking the selector. |
| Press Tab after `PRINT (GE` or `(DEFAR` with a partial name | Use the value or grouped command vocabulary. | Complete names from the other syntax position. |
| Press Tab in a quoted word, comment or literal list | Completion leaves that text alone. | Completion changes the literal or comment. |
| Press Tab with a prefix that cannot extend | Use the established history action. | Submit the source or change the workspace. |

The review follows source inspection. The rejected observations are
contract examples. The verification uses focused regressions and the
current application on Linux. Windows acceptance remains open.
