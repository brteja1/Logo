# Command pane checks

Contract: USR-028 and PAN-001–004, with retained UIF-001–004 and session requirements. [Evidence](../formal-reasoning/logo/pane/README.md).

`npm test` passes 52 automated tests. Six new geometry tests cover opposite-edge retention, growth, large drags on all edges, smaller viewports, zero space, stable clamping and unchanged inputs. The production build passes.

The Linux Chrome script passes 149 checks. The earlier 118 checks are retained with Output expansion replaced by edge resizing. The 31 new checks cover the exact message, absent button, eight controls, transparency preferences, real drags on all edges and corners, cursor styles, release, cancellation, loss of capture, keyboard operation, session observations and viewport limits. Sizes include 1280 by 900 through 320 by 200 pixels. Existing checks cover long output, suggestions, toolbar icons, prompt input, source transactions and files.

Before the change, 118 checks passed and the three new entry checks failed. The first new browser run passed 138 checks and failed ten pointer checks. The CDP driver sent a move with no held button. It now sends the left button while dragging. Runtime pointer code did not need a change for this failure. Later diagnostics and final results are separate files. No failed result is treated as success.

Nine source and build assets match. Local document links and whitespace checks pass. Input hashes identify the checked files. Screenshots support the finite checks.

Windows acceptance is open. Real mobile input and broad accessibility are open. Same agent wrote and reviewed the change. There is no full historical compatibility or compiled proof claim.
