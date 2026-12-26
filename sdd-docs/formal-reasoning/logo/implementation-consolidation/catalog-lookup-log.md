# Catalog lookup log

Backend: Python standard-library catalog CLI. Working directory: /linuxdev/localgit/Logo.
Catalog root: /linuxdev/github/mathematical-abstractions.
The CLI snapshot and catalog revision are in evidence/catalog-lts.json and toolchain.json.
No axiom, law or theorem is used. There is no mathematical proof claim.

## Commands in execution order

1. `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py list --search LabelledTransitionSystem`
   succeeded. Candidates: AsymmetricCoroutine, Bisimulation, CooperativeScheduler,
   LabelledTransitionSystem, LamportBakery, Lock, MealyTransducer, ModelViewUpdate,
   MooreTransducer, NFA, Simulation, TraceEquivalence and TransitionSystem.
   Only LabelledTransitionSystem is selected. The other candidates are unnecessary
   for a two-state toolbar with labelled user actions.
2. `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py check`
   succeeded: 310 concepts, 3058 nodes, no errors.
3. `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get LabelledTransitionSystem --sections identity,formulation,operations`
   failed with invalid section syntax. No record from this call is used.
4. `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get LabelledTransitionSystem --sections operations`
   succeeded. The complete returned concept and operation records were read.
5. Repeat command 2, then command 4, to retain exact CLI output locally.
   Both succeeded. Read evidence/catalog-check.json and catalog-lts.json.

Selected concept: urn:csabs:concept/LabelledTransitionSystem.
Selected operations: urn:csabs:operation/LabelledTransitionSystem-postAction and
urn:csabs:operation/LabelledTransitionSystem-traces.
The snapshot also returns enabled-label, terminal, goal, deadlock and
finite-trace-precedence operations. They are not needed for this mapping.
No response pagination or claim truncation remains unresolved.

## Domain coverage

| Domain | Mapping and evidence | Limit |
| --- | --- | --- |
| TBC-001 toolbar state, aria state, display and resize | Architecture state mapping; postAction and traces; browser observations | Representation vocabulary only; no law transfer |
| MTH-004 Boolean input validity | Four valid pairs and invalid inputs in tests/math.test.js; DEC-002 | Direct product contract and finite truth table; no catalog theorem needed |
| Retained action/session/file handlers | Existing Session mapping, unchanged handlers; selected EDX browser checks | No new session theorem or full file acceptance |
| Arithmetic and conditional summaries | Approved MTH/CND clauses, existing Node tests and browser output | No new historic semantic rule or arithmetic abstraction is introduced |
| Static assets, links and platform | check-current.py and toolchain snapshot | File identity and finite Linux results only |

No catalog gap blocks this scope. No broader mathematical interface is claimed.
