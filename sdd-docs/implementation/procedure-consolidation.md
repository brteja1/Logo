# Procedure consolidation implementation

The reviewed [plan](../plans/procedure-consolidation.md) covers GEN-001–003
and PED-001–003. LOGO-PROCEDURE-EDITING-001 passed before code changes.
The authoritative contract stayed the same.

In src/logo.js, procedureSource assembles the same header, rows and END
for workspace listings, title validation and compilation. The END path
gives the owned candidate to installDefinition. It discards the pending
candidate, checks the original record for an edit and compiles the new
source. Only successful compilation reaches the workspace assignment.
Line changes use the same candidate record and length check.

The refactor keeps the 1 through 32767 label range and the existing
100000-character checks. It keeps the input signature and workspace
flags on an edit. Active frames retain their body references.
The build updates the production interpreter in dist/.

See the [verification record](../tests/procedure-consolidation.md).
