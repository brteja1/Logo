# Layout consistency review

LOGO-LAYOUT-003. Method: direct comparison of the complete revised requirements.
Result: consistent within the authorized incremental scope. Not a formal proof.

USR-015 replaces separate execution buttons with one control. LAY-008 states precedence over LAY-002 and LAY-006 explicitly.
The Run and Stop functions remain available in their respective states. No overlapping run can start while Stop is displayed.
Existing file transactions disable Run. Load and Clear retain their execution and unsaved-source protections. Save retains export behavior.
The two control columns preserve placement to the editor's right at the supported minimum width.
A full-width canvas and uniform centered rendering satisfy the rectangular canvas and centered turtle clauses without changing the 400-unit world.
Resize redraws from the existing backing canvas and current state; it does not execute source or change coordinates.
A 640-pixel viewport admits 12-pixel margins, two compact control columns, and a usable editor. Narrower viewports retain horizontal scrolling.
Smaller text preserves native keyboard controls and focus visibility.

State witness: idle/Run -> running/Stop -> canceled/Run, with completed drawing retained.
Completion and error also return to idle/Run. A syntax failure never enters running state.
All historical, REPEAT, platform, file, and language requirements retain their current scope.
Full historical compatibility, browser/Windows acceptance, and full STE dictionary review remain open.
