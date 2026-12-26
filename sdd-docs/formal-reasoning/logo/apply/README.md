# Restore Apply evidence

Scope: USR-037, APL-001–002. Gate LOGO-APPLY-001 passed before design and code. Skills selected from /linuxdev/github/mathematical-abstractions/ai/skills/: spec-driven-development, sdd-validate-spec, sdd-design, sdd-plan, sdd-implement, sdd-test, sdd-review and sdd-maintain. They cover the requirement change, existing Session API mapping, checks and maintenance.

Read consistency.md, ../../../architecture/apply.md, ../../../plans/apply.md and ../../../reviews/apply.md. browser-run.py and evidence/ retain actual checks and results. No catalog mathematics, new abstraction, theorem or proof is required; no catalog queries were made. The existing Session contract is reused as the product oracle.

DEC-001: reuse Session.apply to preserve compile-before-assignment and distinct active/saved source states. DEC-002: guard both handler and disabled state with runner/busy to preserve transaction isolation. Contract cases include valid Apply without execution, invalid Apply retaining the previous procedure, and disabled Apply during execution/Save. Code exposure preceded test construction.

66 automated tests, build and nine Linux Chrome checks pass. The nine assertions check button presence, applied/unsaved labels, no movement, invalid draft retention/diagnostic, retained active procedure, execution lock/unlock and Save lock/unlock. Mocked Save checks establish integration only. Windows, real mobile, native picker, broad accessibility and full historical acceptance remain open. Same-agent review; no independent certification. Full STE dictionary compliance is unverified. Optional observability stays off. No commit or push requested.

Use `rg -n 'APL|Session.apply|disabled' sdd-docs/architecture/apply.md sdd-docs/reviews/apply.md` to locate mappings. Refresh this evidence when affected inputs change.
