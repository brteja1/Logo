# Viewport wrap

Requirements: USR-042, VWP-001–004. Gate: LOGO-WRAP-001.

Same-agent review: source range checks precede motion, mode changes preserve flags, and clear/reset remove retained lines. New UI behavior has no historical NOWRAP claim. Regression tests, build and focused browser checks passed. No independent proof or full platform acceptance. Retained line storage and replay cost grow with drawing size; no new drawing resource guarantee is claimed. The stage-document ordering failure is recorded in plans/viewport-wrap.md. Language review checked new prose for plain terms; no full ASD-STE100 audit.
