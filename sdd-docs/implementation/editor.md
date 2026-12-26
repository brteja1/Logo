# Program editor and overlay

Requirements: USR-022–023 and EDT-001–008. Gates LOGO-EDITOR-001 and LOGO-ASSIST-001 passed before dependent implementation. The editor plan is ../plans/editor.md.

Both source views now have syntax colors. Expand opens a large modal program editor. Minimize and Escape close it. The source and cursor remain available when switching views. Six named examples cover movement, procedure inputs, nested loops, pen/HOME, position/visibility and the Christmas tree. Use Example protects unsaved source and never runs the example automatically.

The overlay adds two-space indentation for procedures and instruction lists, closing-line dedentation, Tab/Shift+Tab indentation, filtered completions, procedure/input suggestions and TO/REPEAT templates. Ctrl+Space opens suggestions. Arrow keys choose, Tab accepts, and Escape dismisses suggestions before modal dismissal. Hints show signatures and input descriptions. The editor bypasses assistance when read-only or during input-method composition.

Source remains plain text. Escaped highlight spans do not interpret HTML. Source changes use one synchronous update path. Run and Save use the same source. Clear and Load refresh both views. Example insertion retains dirty tracking. Both views lock during execution and replacement transactions. The overlay includes Run/Stop.

## Validation and review

The automated suite passed 31 checks: 25 interpreter, five editor/example checks and one production-asset check. All six examples compile and finish inside NOWRAP bounds. The production build passed.
The Linux Chrome harness passed 46 interaction assertions, a native Escape-key check, and a 640 by 480 overlay-fit check. The compact editor still matches the controls. The expanded editor remains usable at the minimum window size. Desktop and compact screenshots were visually checked. Evidence and the local browser runner are in ../formal-reasoning/logo/editor/.

The initial browser test found an assistance edit that did not update canonical source before synchronization. The implementation now updates canonical source before refreshing both views. Tests were rerun successfully. Virtual-time browser checks delayed native dialog close events. The final harness uses real-time local Chrome and waits before checking restored focus. Earlier failures are not release evidence.

This is an author self-review. Windows and complete accessibility/browser acceptance have not run. No claim of full language support or full ASD-STE100 dictionary compliance is made. No new historical semantics or mathematical proof is introduced. Existing interpreter and full-command obligations remain open.
Stage records are retrospective. No implementation-time live events were fabricated.
