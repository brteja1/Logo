# First core increment review

Reviewer: implementation author. This is not an independent review.
Result: selected interpreter behavior is supported by tests. Release acceptance remains blocked.

The user removed physical devices and PDP-11 file operations. Browser source import/export remains in scope.
The first increment implements the finite SCOPE-002 inventory. It does not complete USR-013.
Retained arithmetic, variable, data, and control requirements remain open future work.

The stack mapping is recorded in formal-reasoning/logo/core/catalog-lookups.md.
The implementation uses an explicit frame stack, validates syntax before execution, and validates movement before committing it.
Tests cover alias equivalence, the four-call square, dynamic lookup, input shadowing, procedure STOP, pen state, CS/WC, boundaries, malformed source, line endings, and recursion limits.
The build test checks relative local assets. It is not a live GitHub Pages test.

Unchecked obligations: browser Run/Stop timing, rendered layout, keyboard interaction, dialogs, file recovery/failure, and Windows operation.
The browser could not start in this environment. No screen screenshot or interaction result is available.
File controls were inspected but have no executable browser acceptance evidence.
No formal proof, catalog theorem witness, full grammar validation, or historical floating point equivalence is claimed.
Full ASD-STE100 dictionary compliance remains unverified.

The first asset test encountered a blocked child-process operation. The test now imports the build module directly.
All 12 selected tests pass in the recorded final run. This does not close the unchecked obligations above.
Full core completion, deployment admission, and historical conformance remain open.
