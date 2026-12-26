# Snapshot design

SNP-001–005 extend the interpreter transition system with a drawing journal
for each turtle state. The snapshot value holds clipped geometry, the
displacement from its start point to its end point, and identities of captured
marks. Each direct placement gets new mark identities. WIPE selects marks by
identity or direct placement source. Captured geometry remains independent of
changes to the journal. The browser consumes removal events and clips drawing
to its existing viewport.

Catalog lookup: `scripts/catalog.py get TransitionSystem --sections operations`.
See the saved result in the snapshot evidence directory. The mapping uses the
state and transition structure. It supplies no proof of the implementation.
