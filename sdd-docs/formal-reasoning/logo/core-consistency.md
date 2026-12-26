# Core scope consistency review

Change: LOGO-CORE-002. Method: direct requirement comparison and constructive witness.
Result: consistent requirement set with explicit incremental scope. This is not a completeness or implementation proof.

Before this change, physical devices, historical file operations, and full historical validation blocked every increment.
USR-013 withdraws the first two obligations and permits validation by increment.
SCOPE-001 states the precedence explicitly. Browser file operations remain distinct and required.
No retained guarantee requires physical hardware in the revised scope.

The first increment has a finite command inventory. Its accepted numeric domain is integer inputs in the stated command range.
Unsupported fractional inputs are rejected and remain a coverage gap for later increments. They are not assigned new historical results.
Required future numeric, data, and control operations remain obligations for completion of the whole project.
Those obligations do not require claiming that this first increment implements them.

Constructive required-input witness: define a procedure SIDE with input :N and body FD :N RT 90.
Call SIDE 40 four times from the initial center. All calls have the correct input count, remain inside the display world, and finish at the origin with heading zero.
Run/Stop can retain completed segments. Clear Program acts on source; CS and WC act on drawing, so these requirements do not conflict.
Load can replace source after Save/Discard/Cancel; no load executes source. Saving exports UTF-8 source.
For the destructive Save path, explicit user confirmation supplies the missing browser disk completion observation.
No requirement needs an application server. Relative assets admit a GitHub Pages project path.
Windows/Linux execution checks are deployment acceptance obligations, not claimed current results.

Retained full-core obligations are achievable by later extensions without changing the first inventory's integer movement, call lookup, or file operations.
No complete earlier implementation model exists, so before/after runtime comparison is unavailable.
Grammar completeness and historical numeric precision remain unproved. They block later affected increments and full compatibility claims.
No solver, formal proof, exact historical terminal reproduction, or whole-language conformance result is claimed.

The prior layout gates remain historical failed attempts. LOGO-CORE-002 checks the current complete revised specification.
