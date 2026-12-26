# UI fit maintenance

USR-027 and UIF-001–004 change prompt height, viewport fit and overlay examples. The authoritative specification was changed first. LOGO-UI-FIT-001 passed its direct complete-set review before design. The gate replaces affected UI obligations, while retaining the historical baseline, scope and language behavior.

Read requirements/ui-fit.md, architecture/ui-fit.md, plans/ui-fit.md, implementation/ui-fit.md, tests/ui-fit.md and reviews/ui-fit.md. Detailed evidence is under formal-reasoning/logo/ui-fit. New stage records use declared input hashes and dependencies. The new baseline is LOGO-UI-FIT-001. Earlier stale records remain historical; they are not refreshed without evidence. Database inventory is narrow, so the current review also declares runtime, build and test files directly.

Changed guarantees: one visible prompt line with internal scrolling, bounded viewport panels and no example insertion UI. Retained guarantees: exact draft/active/saved source, atomic Apply/Load, protected Reset and file operations, prompt keyboard actions, initial example and drawing state. No new assumed requirement or language behavior. Optional observability is off by user choice.

Validation: 46 automated tests, 90 Linux browser checks, build, generated-asset equality, local document links and diff whitespace. Evidence hashes are in evidence/manifest.json. Windows, real mobile, broad accessibility and full historical acceptance remain open. The review is by the implementation agent; no compiled proof or full language-compliance claim. Next: user review. No commit or push requested for this task.
