# Remaining language and graphics commands

User-confirmed scope: retain the physical-device and PDP-11 file-operation exclusions.
Use requirements ALL-001–003 and the manual command inventory. Gate LOGO-ALL-002 validates scope only.
No full command support is claimed.

| Order | Work | Required result |
| --- | --- | --- |
| 1 | Check primitive index against main text and section 20 | Classify every command, alias, operator, and subcommand. Retain excluded historical operations in the inventory |
| 2 | Remaining elementary graphics | Position setters, heading, visibility, boundaries, modes. Source-based state and drawing tests |
| 3 | Values and evaluation | Words, lists, quotes, numbers, reporters, infix precedence, variable-input syntax, numeric errors |
| 4 | Names and procedures | MAKE, THING, LOCAL, OUTPUT, GO, TOPLEVEL. Dynamic binding and line-local control tests |
| 5 | Data and arrays | Selection, construction, predicates, DEFINEARRAY, GET, STORE, ASIZE and bounds |
| 6 | Input and formatted output | Browser console interaction, REQUEST, TYPEIN, PRINT, TYPE, FPRINT. Pending-input cancellation |
| 7 | Workspace editing | Procedure text, title/line editing, CONTENTS, PRINTOUT, ERASE, BURY, TEXT, RUN |
| 8 | Advanced display | SNAP, DISPLAY, WIPE, NEWSNAP and value/reference lifecycle |
| 9 | Debugging and errors | PAUSE/CONTINUE, TRACE, STEP, TEST, error handlers, recovery and context |
| 10 | Remaining applicable environment operations | Explicit browser contract for clock, wait, console and session operations. Exclude host privileges and historical file/device operations |
| 11 | Full acceptance | Inventory coverage, existing UI/file regressions, actual browser acceptance, and Windows/Linux checks |

Validate each executable group before its implementation. Resolve source gaps before dependent work.
The source review still has open numeric, binding, editor, and device-boundary questions. Read the main text rather than guessing from index arity/output flags.
Record unsupported commands as pending. A placeholder or no-op does not satisfy a command requirement.
HOME, elementary setters and visibility, word/list operations, text output, arithmetic, logic and conditional branching are implemented as subsets. Read the current consolidation review. Remaining work includes names, return values, arrays, input, workspace operations, advanced display and debugging. Full acceptance remains open.

Array data is implemented under ARR-001–005. SETASIZE belongs to workspace allocation and reinitialization. See [the array review](../reviews/arrays.md).
