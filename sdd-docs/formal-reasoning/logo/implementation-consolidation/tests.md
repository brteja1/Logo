# Assertion rationale

TBC-001–002: browser-run.py tests initial collapse, title visibility, bounded
expansion, second-toggle closure, Escape closure/focus and outside-pointer closure
at 1280x900, 640x480, 360x480, 320x240 and 640x200.
These assertions reject the former desktop inline display and an initially open row.
Resize checks reject obsolete inline-mode transitions. Run checks action retention.
The state vocabulary maps to the selected LTS operations in the design.

MTH-004: `BOTH and EITHER validate both Boolean inputs` in tests/math.test.js
checks four valid pairs for each operator. Invalid word, numeric and list values
are checked on either side against both valid first/second Boolean values.
Expected truth values come from the contract truth table. Errors come from MTH-004.
The former implementation fails this test. The repaired implementation passes.
The browser also rejects the two decisive-first-input witnesses.

MTH/CND: one built-module browser trace prints 14 and YES from precedence and IF.
This is integration evidence, not full browser coverage of MTH-006.
Existing math.test.js and cond.test.js retain their wider Node coverage.

EDX: retained checks open EDIT, inspect the single close icon, retain a changed
draft, mock picker cancellation and success, then check fallback filename and
saved-file confirmation dialogs. These test integration, not native disk writes.

check-current.py checks all nine static assets against source bytes, local document
link targets, and actual automated/browser result counts. No numeric tolerance is
needed for these observations. No test is removed.

Before: math-before.txt has five passing tests and one failing regression test.
The first browser attempt failed on a restricted socket; preserve its raw log.
The permitted baseline has 33 of 51 passing checks. Some follow-on interaction
failures depend on the obsolete inline state and do not represent separate defects.
After: automated.txt, build.txt and browser-after-log.txt record successful runs.
The final browser result has 51 passing checks. Screenshot desktop.png was inspected.
