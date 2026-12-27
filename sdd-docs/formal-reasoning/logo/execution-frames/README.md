# Execution frame evidence

Use the current [contract review](../../../requirements/execution-frames.md).
The input hashes and gate result are in this directory.

## Catalog lookup

Run `python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py check`.
The check returned 310 concepts, 3058 nodes and zero errors. Retrieve
`TransitionSystem` with `get TransitionSystem --sections operations`
and `get TransitionSystem --view full`. See [operations](catalog.json)
and the [concept](catalog-full.json). Use
`urn:csabs:concept/TransitionSystem` to describe Logo state and its
successors. Use `urn:csabs:operation/TransitionSystem-post` to compare
the successors of one state before and after frame setup. No catalog
theorem or proof witness is used.

The state includes the ordered frames, their program counters, binding
maps, test boxes, repeat counts, reporter depth and procedure workspace.
It also includes the recovery and generator continuation state needed
for the selected operation. Startup has one call frame. Compare frame
fields, order and ownership up to the identity of freshly allocated
frames and empty maps. Compare observed output, diagnostics, input
requests and completed workspace effects by value and in order.

The contract review lists permitted and rejected successors. For the
implementation review, compare the depth inputs, guard order and frame
fields at each modified call site. The interpreter still selects the
next step with the existing dispatch and continuations. This mapping
covers frame setup and its immediate effects. It supplies no totality,
timing, or full language conformance claim.
