# Session contract consistency

This is a direct specification review by the implementation agent. It is not an independent review or a compiled proof. The review covers the complete revised requirement set in requirements/logo.md. The approved browser rules have explicit precedence over the old placement and Load rules.

## ARG-001: One state supports the revised set

Use a state with draft text D, active source A, saved text B, filename F, compiled active procedures P, turtle T, drawing G, output O, prompt Q, history H, execution E and dialog X. Initial D=A=B is the existing example. P is its compiled procedure table. T is the initial turtle. G, O, Q and H are empty. E is idle and X is closed. The example compiles under the retained language profile. This gives an inhabited initial state without executing main commands.

Equality of source is exact text equality. Unsaved means D differs from B. Unapplied means D differs from A. These predicates can differ without conflict. Apply validates D before assigning A and P. A failed validation changes neither. Save exports D; explicit file confirmation assigns B, without assigning A or P. Thus an invalid saved draft can remain inactive. Load first decodes and compiles a candidate. Only a valid candidate and approved source protection permit joint replacement of D,A,B,F,P. Cancellation leaves these fields unchanged. A separately confirmed Save can change B; this is explicitly permitted.

Execution reads one compiled program and mutates T,G,O through existing command steps. Prompt compilation uses P, without replaying the main source. Run first applies D, then executes its main. E serializes both paths. Stop closes E and retains completed effects. Reset approval changes the execution generation before clearing state. Old scheduled callbacks check this generation. Cancellation of confirmation does not change E; existing execution may progress. These rules permit both required reset outcomes during a run.

EDIT selects in D using a name in P; absent draft text gives a diagnostic instead of creating a second source. TO submission is a protected draft replacement, not an active definition. Completion uses P at the prompt and D in the editor. Composition and read-only states suppress assistance. None of these rules changes a Logo command result.

The canvas can fill the surface while prompt and controls are positioned above it. Output can scroll in a bounded overlay. The editor dialog can blur its backdrop with sharp child content. An opaque fallback satisfies the conditional blur requirement. These placement rules replace the explicitly named older dimensions and dual editor rules.

## ARG-002: Retained clauses and input coverage

Historical sources A74 and the December 1974 baseline remain authoritative. SCOPE exclusions and browser file scope remain. USR and ALL full-language requests remain open incremental targets; this change makes no full-core claim. Existing procedure parsing, values, movement, NOWRAP, HOME, graphics, depth and numeric limits remain the language contract. The new prompt calls the same parser and executor. The initial example, empty program, valid and invalid drafts, valid and invalid UTF-8 files, active procedure calls, missing procedure names, and clean and dirty resets each have defined outcomes. Empty Apply and Load produce an empty active table. Primitive EDIT names are rejected. All command failures retain completed effects, while known compile errors execute nothing. These scenarios are alternatives, not simultaneous actions.

File controls keep Save/Discard/Cancel and explicit download confirmation. Example insertion retains source protection and does not draw. Syntax highlighting stays visual and text-safe. EDT indentation, completion and hints remain, with the explicit prompt Enter exception. Static relative deployment and no new network dependency remain. Windows and Linux acceptance remains required; no Windows evidence is asserted.

USR-024 and MOB/NAV remain withdrawn by USR-025. USR-026 replaces only the listed restored-layout rules. Earlier combined Run/Stop, invalid-file Load and dual source view rules therefore do not impose incompatible current obligations. Other retained clauses impose no competing assignment to the state components above.

Required inputs are browser text, a selected local file and user dialog decisions. No device, external service, persistent storage, floating-point semantics or unresolved historical input is required for this UI increment. The state construction supports each required action for arbitrary finite source, subject to existing explicit host limits. Invalid input has a specified failure path. No precondition removes a required reset or cancellation case.

## Catalog mapping and limits

LQ-001 retrieves urn:csabs:concept/LabelledTransitionSystem and urn:csabs:axiom/LabelledTransitionSystem-labelled-steps. Map S to the complete browser state above, Act to browser actions and execution steps, I to the stated initial state, and the labelled relation to guarded state updates. States and action labels use identity equality. Source equality is an observation on states, not identity equality of states. The relation allows an error or cancelled action to retain relevant fields. No theorem, progress guarantee, language correctness or implementation refinement is inferred from this mapping. Browser scheduling is an environment assumption. This direct argument is a whole-clause consistency review; later tests provide finite implementation evidence only.

Result: consistent under the explicit precedence and browser environment above. No blocking requirement conflict remains. Windows acceptance and full historical core coverage remain delivery gaps, not selected language semantics.
