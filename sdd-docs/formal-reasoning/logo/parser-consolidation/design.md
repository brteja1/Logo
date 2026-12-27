# Parser consolidation design

Share the scan for expressions up to a right parenthesis. The scan leaves
the parenthesis for the caller. Grouped reporters check minimum or array
arity before they consume the closer. Grouped commands check for inputs and
consume the closer before they check array arity. A grouped IF reads one
condition and parses instructions after that condition.

Check instruction-list depth when the parser enters a body. Depth 0 is
the outer body. Depth 128 is permitted. A recursive entry at depth 129
reports the line of the command that opened the body. Callers still
select the stopping tokens for bracket, line and parenthesis forms.

Set an empty ELSE body first. Fill it only for a line or parenthesized
branch with a matching ELSE. Use one close and resume step after either
IF form. The bracket form still lets an enclosing IF read its own ELSE.

The compiler uses a finite token sequence and a cursor. A transition
reads an input or stops at a delimiter. The compiler and prompt probe
share these operations. Compare ordered trees, diagnostic text and
line numbers, and prompt replacement results by value. The catalog
entry TransitionSystem describes the carrier and transition relation.
This mapping supports source review and bounded checks.
