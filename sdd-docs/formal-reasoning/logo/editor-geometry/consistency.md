# Editor geometry contract review

Gate LOGO-EDITOR-GEOMETRY-001. The supplied change is EOG-001.
EOG-002 selects page-local retention, keyboard access, viewport fit,
and default restoration. EOG-003 and EOG-004 state retained behavior
and acceptance obligations. There are no new project assumptions.

The catalog query was `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get urn:csabs:concept/TransitionSystem --sections operations`.
The entry supplies states, initial states and a next-state relation.
Use a browser state with viewport dimensions, editor rectangle, modal
and focus state, source and selection, and session state. Compare
rectangles by their four coordinates and other fields by value.
The review uses only the transition relation definition.

We reviewed the full revision by tracing each new transition to
existing requirements. The earlier contract permits centered default
layout and viewport changes, but supplies no user adjustment.
The revised contract admits move, resize and restore. It keeps the
initial native dialog rectangle, and keeps normal modal close and focus
containment. Reopen keeps adjustments only within the same page.

For viewport extent V, let a positive fitted extent be at most V.
The origin interval [0, V - extent] then has at least one point.
This gives a valid rectangle on both axes. A 672 by 600 rectangle fits
in a 1280 by 900 viewport and can move in both directions. At 640 by
480, a 480 by 360 rectangle leaves room for movement and growth.
If space is smaller, use the available extent and internal scrolling.
The state transition can retain source and selection on each geometry
change because rectangle placement has no session input or output.

For the retained guarantees, a violation needs a rectangle outside the
viewport, a source/session change during a rectangle transition, or a
change to a native modal operation. The default CSS placement and
bounded manual rule cover the rectangle cases. The geometry transition
leaves session fields equal. Apply, Close, Escape and prompt return
remain the existing transitions, so their behavior can coexist with
the added transitions. Each of these cases has a permitted input.
This comparison applies to UIF-003, SES-003–004/009 and APL-001–002
as refined by API-001. No requirement withdraws prior coverage.
The other browser, file, language and platform clauses have no new
state changes or premises. No historical gap is affected.

Result: consistent by direct review of the revised contract and
retained obligations. The abstract model assumes a positive viewport
and omits CSS rendering and event order. Browser checks must cover
those details, the 640 by 480 access condition, and smaller windows.
This review is not a proof of the browser implementation.
