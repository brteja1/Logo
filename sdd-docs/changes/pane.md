# Command pane change

The user requested a translucent output and command pane, edge resizing, removal of the Output button and a shorter initial message. Gate LOGO-PANE-001 adds USR-028 and PAN-001–004 with explicit precedence over the earlier button and fixed expansion rules.

Read [requirements](../requirements/pane.md), [design](../architecture/pane.md), [plan](../plans/pane.md), [implementation](../implementation/pane.md), [tests](../tests/pane.md) and [review](../reviews/pane.md). Detailed evidence is [here](../formal-reasoning/logo/pane/README.md).

The pane now uses a translucent background. Move the pointer to an edge or corner and drag to change its size. A focused edge supports Arrow keys and Home. The pane stays below the header and inside the window. Output and commands scroll inside it. The initial message is `Ready. Enter a command.`

Linux evidence: 52 automated tests, 149 browser checks and the build pass. Windows and other recorded acceptance limits remain open. The SDD database records stage inputs and hashes. Earlier UI records remain historical. Optional observability remains off. No commit or push was requested. Keep the existing loopback preview available.
