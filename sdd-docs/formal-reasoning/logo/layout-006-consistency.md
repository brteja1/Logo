# Graphics viewport height consistency

LOGO-LAYOUT-006. Result: consistent within the authorized incremental scope.
Method: complete revised-set comparison with explicit replacement and constructive layout checks. No formal proof claim.

USR-018 and LAY-014 replace the partial-height graphics viewport. The header remains above the graphics area and the program workspace remains below it.
A viewport-dependent graphics height admits a small bottom margin without restricting editor scrolling or changing its matched control-area height.
Very short windows retain the explicit minimum and page scrolling rather than hiding controls.
The existing resize renderer retains drawing and uses a centered uniform coordinate scale. Language, file, source protection, Run/Stop, width, font, and label requirements are unchanged.
Witness: a normal-height window presents the header and graphics area with a bottom buffer, followed by the scroll-accessible workspace. Resizing recalculates the graphics height.
Historical completeness, Windows acceptance, full browser acceptance, and full STE dictionary review remain open.
