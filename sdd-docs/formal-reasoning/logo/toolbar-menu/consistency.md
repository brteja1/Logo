# Toolbar contract review

The review compares TBM-001–004 with the complete revised requirement
file. The new section is the only change. The precedence paragraph
resolves the two direct conflicts with the earlier toolbar layout.

| Related clauses | Effect | Example from the revised contract |
| --- | --- | --- |
| TBR-002, HDR-002, TBC-001 | Replace the removed Edit button and the expandable row. | At 320 pixels, three 32-pixel targets fit next to the title. More actions starts closed. |
| SES, EDX, APL, TBR-001 | Keep source and execution rules. | Edit opens the draft. Run applies it. Stop during a prompt command retains completed effects. |
| TBR-003, FILE, SAV, TUR, PUI-004 | Keep file actions, motion settings and the status. | Wrap can change while idle. Import and Wrap are locked while running. An approved Reset retains the checkbox value. |
| UIF, HDR-001, AC | Keep title, focus, viewport and platform checks. | A keyboard user can open More actions, Tab to Wrap and press Escape to close the list. |

The required inputs are viewport size, focus and activation events,
execution and transaction state, the source draft and the Wrap state.
The existing browser controls and session provide these inputs.
Closing the list can occur before the existing file or Reset action.
This leaves the source protection decision to the existing transaction.
The new Edit action can use the editor entry for EDIT with no name input.

The check used clause comparison and example inputs. Prior source
inspection informed the input check. No new catalog model or formal
proof was used. The review found no blocking conflict in this change.
Earlier historical gaps and Windows acceptance still apply.
