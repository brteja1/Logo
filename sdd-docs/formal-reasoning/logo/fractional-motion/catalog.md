# Catalog lookup log

Ran the following commands for each of TransitionSystem and Binary64 with
the catalog tool at /linuxdev/github/mathematical-abstractions/scripts/catalog.py.

- `get CONCEPT --sections operations`
- `get CONCEPT --view full`

The JSON files in this directory keep the results. The query
`list --search Euclidean` did not give a turtle motion contract. The
equations for this project come from AIM-313, section 13.2.

- FMO-001 maps the finite host input to urn:csabs:concept/Binary64.
  This partial format model gives no historical precision or parser rule.
- FMO-002 and FMO-003 map the pose and drawing state to
  urn:csabs:concept/TransitionSystem. The command result is a successor
  under urn:csabs:operation/TransitionSystem-post. Check the resulting
  pose and drawing output on successful inputs. Check diagnostic and
  retained motion state on rejected inputs.
- FMO-002 uses binary64 arithmetic for heading addition and distance
  products. See urn:csabs:operation/Binary64-add and
  urn:csabs:operation/Binary64-multiply. The catalog gives no bound for
  the error of the host trigonometric functions.
