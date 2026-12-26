# Command pane implementation

Gate LOGO-PANE-001 validates USR-028 and PAN-001–004. Read [the design](../architecture/pane.md).

The terminal background uses 72% opacity. Text remains opaque. Reduced transparency and forced colors use an opaque background. The Output button and its state are removed. The initial message is `Ready. Enter a command.`

`src/pane.js` owns rectangle limits and eight edge controls. A pointer drag captures the pointer. Release, cancellation and loss of capture stop the drag. Arrow keys change the selected edge by 16 pixels. Home restores the compact layout. A window or header resize clamps the manual rectangle below the header. The minimum is 240 by 140 pixels, or the available space when it is smaller. Internal scroll areas retain output and command access.

`src/app.js` installs the pane controls. It no longer handles Output expansion. `index.html` contains a content wrapper and resize help. `style.css` maps edge controls and manual rectangles. The build includes the new module. Interpreter and session modules are unchanged in this increment.

The geometry API receives rectangles only. No source, history, turtle or file state enters it. [Linux tests](../tests/pane.md) check visible session observations. LQ-PAN-001 is a direct model interpretation. It is not a compiled proof of the software.
