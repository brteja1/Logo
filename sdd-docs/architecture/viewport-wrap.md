# Viewport wrap

Requirements: USR-042, VWP-001–004. Gate: LOGO-WRAP-001.

Store wrap in turtle state. Use one moveTo transition for relative motion and setters. Split at the first edge, wrap crossed axes and repeat for the remaining displacement. Keep exact edge endpoints until further outward motion. Store all line events in the app and repaint with a clipped square transform. This retains offscreen geometry without allocating a large canvas.

Inputs: sdd-docs/requirements/logo.md and the current src/logo.js and src/app.js. Same-agent review. No LHL use or independent proof.
