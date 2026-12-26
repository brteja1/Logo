# HOME consistency review

LOGO-HOME-001. Result: consistent revised requirements within the authorized incremental scope.
Method: direct complete-set comparison and constructive state traces. No formal proof claim.

HOM-001 instantiates the existing A74-017 clause. The source was visually checked at supplied AIM-313 PDF page 54, section 13.4.
HOME is SETT [0 0 0]. SETT draws a segment when the pen is down. HOME differs from CS by preserving drawing, and from WC by preserving drawing while moving and turning.
The origin is inside the retained NOWRAP range. A straight return segment from any valid current position stays inside that convex rectangular range.
Witness: FD 20 RT 90 HOME produces a return segment to [0,0] and heading zero with pen down. PU FD 20 HOME returns without any segment and retains pen up.
No input arities of earlier primitives change. HOME becomes reserved, as other implemented primitive names already are.
Procedure and repeat execution reuse the existing command and cancellation contracts. UI, file, platform, and all retained historical obligations remain compatible.
The broader all-command request is separate work, pending scope clarification about excluded devices and PDP-11 operations. It does not block this already-authorized primitive.
Historical completeness, Windows acceptance, full browser acceptance, and full STE dictionary review remain open.
