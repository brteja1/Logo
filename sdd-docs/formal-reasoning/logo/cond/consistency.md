# Consistency review: LOGO-COND-001

Scope: complete revised requirement set in `sdd-docs/requirements/logo.md`, adding `USR-033` and `CND-001–004` based on `docs/AIM-313.pdf` section 9.2 (pages 31–32).

## Precedence and retained guarantees

`USR-033` and `CND-001–004` extend `CORE-001–003` and `MTH-001–006` with AIM-313 line-based `IF` / `THEN` / `ELSE` and procedure-local `TEST` / `IFTRUE` (`IFT`) / `IFFALSE` (`IFF`).
`STOP` inside a conditional branch continues to exit the enclosing procedure (and its active `REPEAT` frames).
No UI, file, session, or excluded-device/file requirement is weakened.

## Nonvacuity and satisfiability

1. `IF <cond> <then-cmds> ELSE <else-cmds>` and `IF <cond> THEN (IF <cond2> THEN ... ELSE ...) ELSE ...` have unambiguous line-scoped and parenthesis-scoped parses.
2. `TEST <cond>`, `IFTRUE` (`IFT`), and `IFFALSE` (`IFF`) use a per-procedure-call test box initialized to `FALSE`, isolated across subprocedure calls.
3. Non-boolean inputs to `IF` or `TEST` fail explicitly without executing guarded branches.

## Limits

This review is a manual requirement consistency check grounded in `docs/AIM-313.pdf` pages 31–32.
Automated tests and production build are required after implementation; Windows acceptance remains open.
