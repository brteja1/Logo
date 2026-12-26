# Snapshot abstraction mapping

The catalog command `scripts/catalog.py get TransitionSystem --sections operations`
returned urn:csabs:concept/TransitionSystem. The saved command result is
formal-reasoning/logo/snapshots/transition.json.

The state includes the turtle flags and pose, the active marks, capture
origin, eligible marks, and stored references. Identity equality selects
marks and snapshot references. The capture transition saves clipped
segments and an endpoint relative to the origin. Display translates the
segments and creates new marks. WIPE removes selected active identities.
These are project mappings to a transition relation. The catalog entry has
editorial basis review and supplies no implementation proof.
