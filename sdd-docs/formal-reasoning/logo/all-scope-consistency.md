# Expanded command scope review

LOGO-ALL-002. Result: consistent scope requirements in the existing incremental workflow.
Method: complete revised-set comparison, explicit scope precedence, and nonvacuity check. No full implementation or formal proof claim.

USR-021 extends the future core target. ALL-003 retains the user-confirmed physical-device and PDP-11 file-operation exclusions.
SCOPE-002 defines a first increment, not the final command inventory. ALL-002 requires source-contract validation before each later group.
The 195 index rows record commands and subcommands. They are coverage evidence, not a claim that those rows are all executable or that the index exhausts the manual.
Operators, special syntax, non-indexed device operations, and separately listed section-20 system operations need additional coverage review.
The currently implemented HOME primitive provides a nonempty implementation witness. Its source contract and tests passed before this scope extension.
Remaining source-contract gaps do not make the target contradictory; they block implementation of the affected groups until resolved.
Existing UI, files, platform requirements, user extensions, and incremental validation remain in force.
The initial LOGO-ALL-001 checkpoint preceded scope clarification. A repeated checkpoint failed with specification checkpoint already recorded. LOGO-ALL-002 records the clarified scope.

Open obligations: resolve numeric overflow/rounding and value coercion; bind syntax and value evaluation; verify arrays and dynamic binding corner cases; verify workspace editing/debug/error semantics; classify excluded device/file/system operations individually.
These are requirements and source-research obligations. This scope receipt does not authorize invented command behavior.
