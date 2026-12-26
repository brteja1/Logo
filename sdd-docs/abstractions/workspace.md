# Workspace transition model

WSP-001–006 use a transition system with procedure, global name and array
maps. A procedure record has a burial flag. A bulk selection filters by
that flag before reading or deleting records. SETASIZE clears the maps and
sets the word limit in one synchronous transition.

Lookup: `scripts/catalog.py get TransitionSystem --sections operations`.
The response is in ../formal-reasoning/logo/workspace/catalog.json.
The model supplies a state and transition structure. Tests check the
specific transitions. This mapping does not supply a proof.
