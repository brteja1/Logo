# Catalog lookup log

Backend: dependency-free Python CLI at /linuxdev/github/mathematical-abstractions/scripts/catalog.py. Cwd: /linuxdev/localgit/Logo.

LQ-001 / sdd-validate-spec: `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py list --search 'transition system'` and `list --search LabelledTransitionSystem` found the selected `urn:csabs:concept/LabelledTransitionSystem` during task entry. The first `get LabelledTransitionSystem --sections operations axioms --view full` returned 4413 tokens and was display-truncated at 2400. A retry had the same display limit. These incomplete displays are not evidence for omitted operations. Recovery: `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get LabelledTransitionSystem --sections axioms --view full` returned 2591 tokens, exit 0, read in full. Repeated with output to evidence/lts.json, exit 0. No omitted operation is used. Selected only the concept and labelled-steps axiom; finite-paths and utility-profile were read but are not needed. Fingerprint is retained in the final manifest.

| Domain and target | Lookup and mapping | Status |
| --- | --- | --- |
| Draft/active/saved state, procedures, Load, Apply, examples, Reset | LQ-001; ARG-001 state components and action guards | Mapped as labelled state updates |
| Execution generation, Stop, errors and drawing retention | LQ-001; ARG-001 E,T,G,O | Mapped; no fairness or termination theorem |
| Prompt, history, completion, IME, output bounds | LQ-001; ARG-001 Q,H,O and finite resource guards | Mapped; browser text observations |
| Canvas, focus, overlay blur and fallback | LQ-001; ARG-001 browser presentation state | Mapped; visual acceptance requires browser checks |
| Preserved language numeric/value semantics | Existing validated profile; execution uses the same interpreter | No new arithmetic or mathematical result claimed; regression checks required |

No missing abstraction blocks this state-contract review. Catalog structure is not a software proof. Design, implementation, tests and review reuse this exact partial mapping and its limits.
