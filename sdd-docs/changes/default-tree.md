# Default tree change impact

The user replaced the Christmas-tree startup example with a recursive TREE.
The user confirmed /3 instead of /3A and selected a working integer-distance return.
The lower start was explained before that selection. This preserves existing
integer arithmetic, display bounds, and explicit Run behavior.

The affected runtime data is index.html and its generated dist/index.html copy.
The interpreter and all other src files remain unchanged. Exact source equality,
the existing tests, build, direct execution and one local browser check pass.
Prior deployment and initial-source evidence is stale for the changed page.
Optional observability stays off. No commit or publication was requested.
