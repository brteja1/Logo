# Bracketed IF consistency review

Evidence: same-agent documentary review of the complete revised requirement set.
The retained revisions and explicit precedence rules remain applicable. USR-036 adds a browser form, with no historical provenance claim. The bracket after the IF predicate is unambiguous: predicates consume their own value/list inputs first; the next opening bracket starts instructions. The condition still requires TRUE or FALSE. A false body has no execution effects. Source is compiled before execution, so malformed skipped bodies still fail compilation.

Nonvacuity cases: IF TRUE [FD 1] FD 2 moves three units; IF FALSE [FD 1] FD 2 moves two. A nested IF inside brackets closes at its own bracket. STOP inside the body exits its procedure; it does not stop a caller. Existing line IF and grouped IF keep their branch rules. An ELSE belonging to an enclosing line IF retains that ownership; no ELSE branch is added to the new form.

Retained guarantees: language names, numeric checks, call scope, test state, source transactions, UI, files, resource limits, static delivery and Windows/Linux duties are unchanged. USR-013 permits validated extensions; BIF explicitly separates this form from AIM-313. Earlier full-language gaps remain future work and do not imply full compatibility. No clause requires every IF to be exclusively line-based after this explicit extension. No conflicting active clause was found.

The former rejected bracket grammar is intentionally extended. Unknown numeric token 3A is not admitted. No new physical device, PDP-11 file or music behavior is introduced. This is a manual consistency argument, not a solver proof or full historical validation.
