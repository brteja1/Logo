# Corrected editor dimensions: consistency review

LOGO-LAYOUT-005. Result: consistent within the authorized incremental scope.
Method: direct comparison of the complete revised requirement set and explicit correction precedence. No formal proof claim.

USR-017 corrects USR-016. LAY-012 explicitly replaces LAY-010's fixed width and manual resize rule.
The editor returns to the available width beside the retained 216-pixel two-column control area. The canvas, minimum window width, gap, font sizes, and Clear Prg label remain unchanged.
A shared grid row admits equal editor and control-area heights and matching top/bottom edges. The label occupies a separate row.
Visible vertical scrolling and horizontal overflow preserve access to multiline source and long lines in the shorter editor.
Source protection, Load/Save, Clear Prg, Run/Stop, and interpreter semantics retain their existing contracts.
Witness: the initial sample exceeds the compact editor height and can be reached by scrolling without modifying source.
All historical and REPEAT obligations retain their current scope. Windows/full browser acceptance and full STE dictionary review remain open.
