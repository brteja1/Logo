# Completion coverage design

Use the compiler's finite map from source names to canonical names for
editor vocabulary. Map aliases to the same syntax and hint as their
canonical names. Keep the editor's draft definitions and input references.
Use the compiler's named selector forms to offer suffixes after a
workspace command or its alias. Keep TO and REPEAT templates.

The prompt parser probe identifies instruction, value and selector
positions. Add the supported workspace operands to the matching selector
positions. Keep the prefix and longest common prefix rule. Use an
identifier prefix and preserve the source outside the replacement range.
Use the compiler's line boundaries for the probe, including CRLF.
The runtime retains its existing grammar and state.

The inherited TransitionSystem mapping uses the token cursor and the
candidate kind as observations. The name table is a finite map with
string keys. The prefix filter uses string equality and prefix order.
These mappings support the review and bounded tests.
