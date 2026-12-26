# Apply maintenance

Change LOGO-APPLY-001 restores overlay Apply under USR-037 and APL-001–002. The requirement file changed first; spec-ready, complete-set documentary consistency validation and gate check passed before dependent edits.

Affected inputs: index.html, app controls and handler, generated copies, current documentation and browser checks. Existing Session.apply and the interpreter remain unchanged. Earlier stage records become stale where their declared inputs changed. Preserve their original receipts. New stage records fingerprint current inputs; the global inventory remains narrow and dependency completeness is not claimed.

66 automated tests, build and nine Linux Chrome checks pass. Generated assets match source. Detailed evidence is in formal-reasoning/logo/apply. Windows and full acceptance remain open. Optional observability stays off. No commit, push or publication requested.
