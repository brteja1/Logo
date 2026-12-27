# Catalog lookup log

Ran the commands below with scripts/catalog.py in the mathematical-abstractions checkout. The standard library backend reported 310 concepts and no errors for `check`.

- `list --search AffineTransformation` returned no match. `list --search AffineMap` returned IntegerAffineMap and compiler models. The integer index map has a different domain. ICV-001–003 use the elementary projection formula and require no general affine-map claim.
- `list --search TransitionSystem` and `get TransitionSystem --sections operations` retrieved urn:csabs:concept/TransitionSystem and urn:csabs:operation/TransitionSystem-post. Use browser state and interpreter state as the carrier. Compare center, zoom, drawing, program, and session observations. The successor of each interaction gives the outcome in ICV-002–005.
- `list --search Binary64` and `get Binary64 --sections operations` retrieved urn:csabs:concept/Binary64 and its add, subtract, multiply, and divide operations. Use finite JavaScript numeric results for canvas dimensions, coordinates, and scale. Use ordinary numeric equality for view state. The scope is ICV-001–003. No claim depends on exact floating-point arithmetic or historical precision.

ICV-005 reuses the active movement and snapshot contracts by direct dependency review. The projection does not change their operations. See consistency.md for rejected outcomes and required inputs.
