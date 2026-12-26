# Overlay assistance consistency

Gate LOGO-ASSIST-001. Compare the complete revised set. EDT-006–008 extend the overlay editing input domain, not the Logo grammar. Retain EDT-001–005, FILE-001–006 and existing layout, static build, run/stop and platform contracts. Loading and saving remain exact source operations. Only explicit editing keystrokes change indentation or accept templates. Read-only and composition inputs bypass assistance.

New input coverage: Enter, Tab, Shift+Tab, Ctrl+Space, candidate navigation, pointer acceptance, Escape and caret movement. Accepted completion is a normal source edit. Enter retains its newline meaning, avoiding a conflict between indentation and completion. Escape first dismisses suggestions, then native modal dismissal is available on the next press. Opening suggestions does not execute or replace source. The supported command set is the suggestion boundary; future full-language obligations are unchanged.

Constructive witness: TO BOX :N then Enter inserts two spaces. REPEAT 4 [ then Enter inserts four at the next level. A standalone ] uses two, and END uses zero. Accept a filtered FORWARD suggestion with Tab, then close the overlay: both editors contain the same resulting source and dirty tracking sees the edit. With read-only active, no handler changes text. Existing unimplemented numeric/grammar behavior is not selected by UI templates.

Result: consistent incremental contract. Direct requirement comparison and interaction derivation, not a formal proof. No retained requirement is withdrawn. Browser tests must check synchronization, focus, suggestions, nesting, read-only, escaping and examples. Windows evidence remains required for release.
