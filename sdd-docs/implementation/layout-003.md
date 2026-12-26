# Wider layout and Run/Stop control

Contract: USR-015 and LAY-007–009. Gate LOGO-LAYOUT-003 passed before implementation.

The plan was to validate the layout contract, change layout and rendering, combine the execution control, then check build and browser behavior.
This record was written after the work. No new live observability events are claimed.

The main area uses the available width with 12-pixel outer margins. The canvas height follows 48 percent of the viewport height, bounded by 240 and 640 pixels.
The editor has 13-pixel text. Buttons have 12-pixel text in two columns beside the editor.
The first column contains Run/Stop and Clear Program. The second contains Load and Save.
Run remains enabled during execution and changes to Stop. Completion, cancellation, and errors restore Run.
File transactions retain the previous source protection behavior.

A ResizeObserver redraws the canvas at the device pixel ratio. Coordinates use one scale on both axes and a centered origin.
The existing backing canvas retains drawing across resizes. The world coordinate range is unchanged.
The turtle retains a small constant size in CSS pixels.

Validation: all 18 existing interpreter/build tests pass. The production build and JavaScript syntax check pass.
A headless Linux Chrome screenshot at 1440 by 1000 was visually inspected.
A browser harness passed 11 checks: idle, running, source protection, cancellation, completion, resize state, canvas resolution, two control columns at 640 pixels, font sizes, runtime error, and syntax error.
The harness and result are retained under ../formal-reasoning/logo/layout-003/.
The harness was temporarily served in dist and then removed. It is not a publication artifact.
Windows acceptance remains unrun. These focused checks do not establish complete browser, file, or historical-language acceptance.
No new mathematical claim or catalog dependency was needed for this layout change.
Full STE dictionary compliance remains unverified.
