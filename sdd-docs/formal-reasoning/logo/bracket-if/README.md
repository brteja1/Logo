# Bracketed IF evidence

Scope: USR-036, BIF-001–003. Gate LOGO-BRACKET-IF-001 passed before design and code.
Skills: /linuxdev/github/mathematical-abstractions/ai/skills/spec-driven-development/SKILL.md and stage instructions sdd-validate-spec, sdd-design, sdd-plan, sdd-implement, sdd-test, sdd-review and sdd-maintain. Selection follows requirement extension, compiler mapping, regression tests and evidence maintenance.

Read consistency.md, ../../../../sdd-docs/architecture/bracket-if.md, and ../../../../sdd-docs/reviews/bracket-if.md. Evidence contains actual Node, build and Chrome results. Browser-run.py reuses the consolidation checks and adds bracketed IF execution.

DEC-001: use the existing instruction-list parser and IF runtime; avoid a second evaluator. BIF is a user-approved browser extension, not historical evidence. No new mathematical law is used. No catalog queries or proof claims are needed. Existing logical truth values and call-frame behavior remain the product oracle.
DEC-002: retain line/group forms and do not add IFELSE or two bracketed bodies. Source 3A remains invalid. No test or source rule is weakened.

Contract cases: TRUE [PRINT 1] PRINT 2 must print both values; FALSE [PRINT 1] PRINT 2 prints only 2. Procedure STOP must return to the caller. These distinguish skipped, overextended and wrongly scoped bodies. Code exposure preceded test construction; review is by the same agent.

66 automated tests, build and 52 Linux browser checks pass. Windows, real mobile, native picker, broad accessibility and full historical compatibility remain open. New prose received a direct language review; full STE dictionary compliance is unverified. No commit or push requested.

Use `rg -n 'BIF|bracketed IF' tests/cond.test.js sdd-docs/architecture/bracket-if.md` to find the assertion mapping. Refresh evidence when these inputs change. Optional observability remains off.
