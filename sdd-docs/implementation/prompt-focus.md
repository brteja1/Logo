# Command focus appearance implementation

FOC-001 maps to `outline: none` on `#prompt` in style.css. This specific selector overrides the general textarea focus outline. The existing zero border and default lack of shadow remain. The native caret is unchanged. Other controls retain the general focus rule. The build copies the stylesheet to dist/style.css. No JavaScript changes are needed.

This one-property repair does not need a separate design or multi-step plan. The checked contract and existing CSS selector rules determine the change. No new mathematical abstraction or software proof is needed.
