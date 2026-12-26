# Current catalog lookup

LQ-C01, sdd-review, 2026-12-26. Backend: dependency-free catalog.py CLI.
Command: `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get LabelledTransitionSystem --sections axioms --view full`.
The full 2591-token output was read without truncation and saved in evidence/lts.json.
It matches ../session/evidence/lts.json.

Selected IDs: urn:csabs:concept/LabelledTransitionSystem and
urn:csabs:axiom/LabelledTransitionSystem-labelled-steps.
Other returned axioms and references are not used.
No missing abstraction blocks this review. No theorem is relied on.

Reuse the explicit partial mapping in ../session/consistency.md, ARG-001 and ARG-002.
S is the complete browser state; Act is browser actions and interpreter steps.
I contains the stated initial session. The relation is guarded state updates.
States and action labels use identity equality. Source fields use exact text equality
as observations. The mapping permits failure and cancellation to retain fields.
It does not imply termination, fairness, software refinement or language correctness.

| Domain | Current mapping and review |
| --- | --- |
| Source, procedures and protected file actions | Draft, active, saved, filename and procedure fields; Session atomic updates |
| Execution and retained effects | Execution generation, turtle, drawing and transcript; app scheduling and guards |
| Prompt, completion, history and text bounds | Prompt/history/output fields; active vocabulary and finite resource limits |
| Canvas, modal, focus and fallback | Presentation state; finite browser observations |
| Preserved language and numeric behavior | Existing validated profile and regression tests; no new mathematical claim |

The defining relation is a vocabulary for this review. Catalog validation is not
implementation acceptance. No parent law, hidden action convention or goal predicate
is transferred through the catalog links.
