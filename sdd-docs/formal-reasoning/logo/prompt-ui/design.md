# Interface design

PUI-001 uses a separate gutter with the same font size, line height,
and top padding as the source field. Its vertical offset follows the
source field. Its width follows the number of digits in the last row.

PUI-002 and PUI-003 use the tokenizer to locate the partial name. The
parser reads the prefix and stops when it reaches that name in an
instruction, value, or procedure selector position. This uses the
same distinction between instruction bodies and literal lists as
compilation. It also uses the same command and reporter tables. The
browser supplies active definitions and global names. The probe
does not execute or install the source. Use a text range edit and
keep native focus traversal if the probe yields no edit.

PUI-004 reads the existing motion flags when the application renders
the coordinates. The label uses the same Wrap flag as the checkbox
and adds the bounded label when the NOWRAP flag is set.

Inputs are the accepted [requirements](../../../requirements/logo.md),
the [catalog mappings](catalog-lookups.md), the browser entry point,
and the interpreter. The editor assistance has its own key handler.
The prompt keeps its current execution and history guards. Check
the changes through those entry points before review.
