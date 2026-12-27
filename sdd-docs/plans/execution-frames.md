# Execution frame consolidation plan

1. Check the current requirement gate and review the selected
   [contract](../requirements/execution-frames.md).
2. Implement the [frame setup design](../architecture/execution-frames.md)
   in `src/logo.js`.
3. Run the full Node test suite and build. Check a mixed control-flow
   and pause case in Chrome with a loopback listener.
4. Compare each changed entry with the design. Record check attempts,
   input hashes and platform limits. Deliver the task navigator.

Acceptance requires equivalent frame fields and depth-check order,
passing applicable tests and a build. Track platform gaps separately
under PLAT-001–006.
