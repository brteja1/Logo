# Editor requirement comparison

LOGO-EDITOR-001. Direct complete revised-set comparison and constructive interaction analysis.
USR-022 and EDT-001–005 add two views of the existing source. No language or interpreter contract changes. Existing syntax gaps remain outside this UI increment. The full command target remains required.

Retained guarantees: FILE-001–006 source roundtrip and unsaved protection, LAY-012–015 compact height and canvas fit, WEB static hosting, SCOPE exclusions, run cancellation and read-only execution. No requirement is withdrawn. New inputs are editing in a second view, opening/closing a modal, selecting examples and explicit insertion. Required examples are limited to supported language features. They are not claims of full historical compatibility.

Witness: edit compact source to FD 10, open overlay, append RT 90, close via Minimize: both views retain FD 10 RT 90 and source remains dirty. Select square without insertion: source and drawing unchanged. Use Example then Cancel: source and drawing unchanged. Use Example then Discard: both views become square source, baseline remains previous loaded/saved baseline, so new source is dirty. Run in overlay: both views become read-only; Stop retains completed state. Escape closes only the overlay and retains source. During Save confirmation no replacement occurs until explicit confirmation.

Constructive representation: one authoritative source textarea and synchronous input handlers copy to the second view; native textareas retain selection and keyboard editing. Separate escaped highlight layers carry no source state. Modal closure performs no source replacement. This satisfies retained guarantees without weakening their domain. Counterexample risks to test: stale highlight after Load, differing source on Save, replacement without dirty check, unsanitized HTML, scroll misalignment, and editable expanded source during Run.

Result: consistent in the existing incremental requirement contract. No new historical semantics are selected. This is an author derivation, not a formal proof or full browser/Windows validation.
