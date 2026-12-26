# Highlighted editor plan and design

Gate: LOGO-EDITOR-001 passed before this plan. Requirements: USR-022 and EDT-001–005.

Use one canonical source, program, and one synchronized expanded textarea. Native textareas handle keyboard input and selection. Escaped, noninteractive pre layers provide colors. Input and program replacement paths refresh both views. Scroll positions are copied to each matching layer. No interpreter change is needed.
Use a native dialog for focus containment and Escape. Close it through Minimize without replacing source. Example insertion uses the existing guarded transaction and dirty-source protection. Preserve the loaded baseline after insertion. Static example data is a separate ES module.

| Task | Requirement | Dependency | Check |
| --- | --- | --- | --- |
| Highlight module and source layers | EDT-001–002 | Gate | Exact text and HTML escape checks. Browser input/scroll checks |
| Shared source and modal controls | EDT-002,004 | Source layers | Edit in both views, Minimize/Escape, Run/Stop read-only behavior |
| Examples and protected insertion | EDT-003 | Shared source | All examples execute. Selection is inert. Cancel/discard checks |
| Static assets and review | EDT-005 | All above | Automated suite, build and focused Linux browser checks. State Windows limit |

Plan review: every new requirement has work and a check. Retained source, drawing, dirty, execution and layout behavior have explicit regression checks. No unknown historical language behavior is required. No new mathematical abstraction or proof claim is introduced.

Extension: LOGO-ASSIST-001 passed. EDT-006–008 add overlay assistance. Implement pure source-edit functions for indentation, context extraction and completion metadata. Bind them to the existing synchronized input path. A nonmodal suggestion list below the overlay textarea preserves the editor rectangle and focus. Use safe DOM text for signatures and hints. Test pure edits and supported examples, then test actual overlay keyboard events, composition/read-only guards, cancellation, and existing source protection. The plan still covers every active editor requirement.
