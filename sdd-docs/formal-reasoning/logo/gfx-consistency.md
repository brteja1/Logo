# Elementary graphics consistency review

Complete revised-set comparison. GFX-001–004 refine A74-017 for one increment and retain all future ALL obligations. Existing integer-only SCOPE parsing is explicitly retained for this increment, not asserted as the final historical numeric model. NOWRAP limits are retained. Existing display, files, layout, procedure and Stop behavior remain required. HT/ST add a visible boolean independent of pen state. CS and HOME reset only previously documented position/heading components. Physical devices and PDP-11 files remain excluded. No reporter, float, or WRAP implementation is claimed.

Nonvacuity witness: SETXY 20 30 SETHEADING 90 HT FD 10 ST ends at [30,30,90], visible and pen down, with lines [0,0]→[20,30]→[30,30]. PU SETX 10 retains y/heading and emits no line. SETXY 201 0 fails atomically. These sequences satisfy retained geometry and current input rules. Source pages 52 and 55 were visually checked for visibility and coordinate/heading setters. Page54 was already checked for SETX/HOME.

Result: consistent scoped increment. Manual comparison and constructive state analysis; not a formal proof or complete historical conformance claim.
