# Deployment consistency review

ARG-DEP-001. Evidence kind: document review and finite Boolean enumeration.
The complete revised set is deploy.md revision 1, including its retained-contract
references. This gate validates an independent deployment increment. It does not
validate the unresolved historical language contract as a complete implementation.

Before: WEB-001–006 require a static browser application and project-path assets.
WEB-007 requires production and platform evidence. No workflow or hosted evidence
exists. The latest source and built assets are separate from old, stale receipts.
After: DEP-001–005 add repository delivery and ordered automated deployment checks.
DEP-004 specifies the first hosted check after initial publication; no hosted result
is claimed before that check. Existing language and interface behaviors are unchanged.
The current request replaces previous task-specific publication restrictions.

The domains are branch eligibility and Boolean Linux/Windows check results.
Let M mean main, L mean Linux success, W mean Windows success, and D mean permitted
deployment. D = M and L and W. This has a permitted deployment input (all true).
Every other input has the defined no-deployment outcome. Required failed-platform
and non-main cases are inhabited. Push and manual main triggers use this same rule.
The checker enumerates all eight inputs. This model has no timing or availability claim.

Retained-contract review: static dist output serves WEB-001. Browser-only execution
serves WEB-002 and UI-010. Matrix tests retain WEB-003 and platform coverage.
Project-path browser checks serve WEB-004. No source edits change WEB-005–006,
FILE clauses, SCOPE-001–005, or AIM-313 behavior. The public repository and main
branch choices are explicit assumptions. Credentials, runner images, and the Pages
service are external preconditions; errors remain failures rather than false success.
Full browser/file/platform acceptance and historical completion remain open.

The retained historical gaps concern future language increments. They do not require
new language choices for a static deployment. No conflicting retained deployment clause
was found. This is a same-agent consistency review, not a compiled proof or acceptance.

Catalog mapping: PropositionalLogic-basis-evaluate supplies classical Boolean
evaluation; PropositionalLogic-semantic-queries defines satisfaction over valuations.
Atoms map to M, L, W, D; equality is Boolean equality. All formulas and valuations
are finite and total. Catalog editorial status does not establish source conformance.
