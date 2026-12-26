# Consolidation design

Authority: USR-035, TBC-001–002 and retained MTH-004. No requirement changes.
Gate LOGO-TOOLBAR-COLLAPSE-001 passed. Assumed requirements: none.

| Obligation | Symbols | Required observation |
| --- | --- | --- |
| TBC-001 initial state | .toolbar, .toolbar-actions, #toolbar-toggle | Toggle visible; actions hidden at every width |
| TBC-001 transitions | setToolbarExpanded and existing event handlers | Class and aria-expanded agree; open row is below toggle |
| TBC-001 resize | Remove inline-mode matchMedia listener | Width changes do not select inline mode |
| TBC-002, HDR-001 | Browser geometry checks | LOGO visible; four actions reachable inside each required viewport |
| MTH-004 | report: BOTH and EITHER | Convert both inputs before Boolean combination; reject either invalid input |
| Retained TBR, SES, EDX | Existing control and file handlers | Run/Stop, draft retention and Save safeguards remain |

Use the existing CSS declarations for the narrow floating row at every width.
Remove the obsolete breakpoint wrapper. Keep button sizes and glyphs unchanged.
No new runtime module or dependency is needed. No interpreter state representation changes.

## State mapping

Catalog urn:csabs:concept/LabelledTransitionSystem supplies only state/action vocabulary.
Carrier: toolbar state C or E. Initial state: C. Equality: literal state identity.
Actions: toggle, Escape, outside pointer and resize. Toggle exchanges C and E;
Escape and outside pointer take E to C; resize retains the selected state.
Observation: expanded class, aria-expanded and computed display must agree.
The selected postAction operation describes one labelled step; traces describes
finite action sequences. This partial mapping proves no DOM or CSS property.
Button actions retain the existing session mapping. No law or compiled proof is used.

Browser APIs, CSS layout, event dispatch and native dialogs remain trusted host behavior.
The Boolean oracle is MTH-004, with four valid pairs and invalid input cases.
