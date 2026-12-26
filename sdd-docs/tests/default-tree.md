# Default tree checks

DFT-001–003: all 66 existing automated tests and the production build pass.
The selected source, page textarea, and built textarea match exactly.
The program check completes in 15697 yielded steps and emits 6974 line events.
The observed final coordinate error is below the required 1e-8 tolerance.
Every observed position stays inside the display boundary.

The Linux Chrome check opens the built site and confirms the approved initial
source and idle state. Run completes with Finished. The backing canvas receives
6974 lines. The status shows X -0.00, Y -100.00, heading 0, pen down.
No asset, script or execution error is reported. The screenshot was inspected:
the complete tree fits above the command pane and the turtle is at its base.

Evidence: ../formal-reasoning/logo/default-tree/README.md.
These are finite checks of this example. Windows tests were not requested.
No new automated suite or general language proof is added for this data change.
