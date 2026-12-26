# Editor hint evidence

Scope: USR-040 and HNT-001. Gate LOGO-EDITOR-HINT-001 passed before runtime edits. Skills selected from /linuxdev/github/mathematical-abstractions/ai/skills/: spec-driven-development, sdd-validate-spec, sdd-implement, sdd-test, sdd-review and sdd-maintain. Existing stage instructions apply to this small appearance repair and its evidence refresh. No mathematical interface or catalog claim is needed; no catalog queries were made.

DEC-001: remove the 10-pixel static #editor-keys paragraph. Retain the larger live #syntax-hint, which already provides keyboard help and context-sensitive signatures. Remove the absent paragraph from aria-describedby. No handler change is needed.

Read consistency.md and ../../../reviews/editor-hint.md. The new browser assertion checks the actual single hint and valid accessible description; 17 retained checks cover editor assistance, source controls and prompt input. All 18 checks and build pass on Linux. All nine generated assets match source. Checker source and actual results are retained here. Same-agent review; Windows, real mobile and broad accessibility remain open. Direct prose review does not establish full STE dictionary compliance. Optional observability stays off. No commit or push requested.

Use `rg -n 'HNT|editor-keys|syntax-hint' sdd-docs/reviews/editor-hint.md sdd-docs/implementation/editor-hint.md` to find the mapping. Refresh affected evidence after changes.
