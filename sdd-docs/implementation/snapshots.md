# Snapshot implementation

SNP-001–005 use a drawing journal per turtle state in src/logo.js. SNAP
returns a snapshot value with captured segments and the relative endpoint.
DISPLAY emits new marks with the direct snapshot identity. WIPE sends a
removal event for the selected lines. The renderer in src/app.js removes
those lines by identity. Reset creates a new turtle state and clears the
rendered lines. List operations retain the value type. Text output rejects
a snapshot before it emits text.
