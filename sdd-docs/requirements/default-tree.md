# Default recursive tree example

Change: LOGO-DEFAULT-TREE-001. Date: 2026-12-26.

DFT-001: Replace the initial program with the user's recursive TREE example.
The user confirmed that :size/3A means :size/3. The user approved a return
that retraces the four forward distances so the example completes.
Start at (0, -100) with the pen down after CLEARSCREEN so TREE 150 fits the
existing display. The lower start was explained before the user's approval.

DFT-002: Keep the current integer arithmetic, display bounds, procedure calls,
bracketed IF, STOP, program controls, and no-automatic-execution behavior.
Do not change interpreter semantics to make this example work.
Keep other named examples unchanged. The generated site must use the same source.

DFT-003: Check initial source, Run completion, visible drawing, final turtle
position and heading, and absence of script or execution errors in Linux Chrome.
Run the existing automated tests and production build. Windows checks are not
required under the user's browser-testing decision. Record actual evidence.

## Required initial source

```text
to tree :size
   if :size < 5 [forward :size back :size stop]
   forward :size/3
   left 30 tree :size*2/3 right 30
   forward :size/6
   right 25 tree :size/2 left 25
   forward :size/3
   right 25 tree :size/2 left 25
   forward :size/6
   back :size/6 back :size/3 back :size/6 back :size/3
end
clearscreen
penup
setxy 0 -100
pendown
tree 150
```

## Compatibility and acceptance

The previous initial source draws a Christmas tree. It remains in the named
example data. This change replaces only the startup source and its built copy.
MTH-002 integer division and MTH-005 integer movement remain authoritative.
BIF-001 procedure STOP and the session's explicit Run behavior remain unchanged.
The expected final state is (0, -100), heading 0, with the pen down.
Allow 1e-8 coordinate error for accumulated host trigonometric rounding.
The complete drawing must stay within -200 through 200 on both axes.
This is a supplied browser example, not a new historical-language claim.
Optional observability remains off. No new publication is requested in this change.
