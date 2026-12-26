# Bracketed IF implementation

USR-036 and BIF-001–003 map to compiler body in src/logo.js. After parsing a condition and optional THEN, [ invokes the existing balanced instruction-list parser. The result is thenBody with an empty elseBody. The existing IF execution and call-frame STOP rules are reused. Other conditional forms retain their parser path. src/assist.js explains the new form; syntax highlighting already supports IF and brackets. No runtime dependency is added.

Design and plan preceded implementation under gate LOGO-BRACKET-IF-001. Tests and generated assets are retained. Current summaries identify the browser extension. No new historical semantics or number syntax is selected. Next: tests and review.
