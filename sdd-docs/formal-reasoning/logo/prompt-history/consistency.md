# Prompt history requirement check

Compare PHK-001 through PHK-004 with PUI-002, PUI-003, SES-007,
SES-010, UIF-001, NPC-001 and TBM-003. The revised rules replace
native Tab and Shift+Tab at the idle prompt. Escape keeps a keyboard
route from that prompt to the toolbar. When More actions is open,
TBM-003 supplies the Escape destination. Other controls still use
their usual focus order.

An idle prompt with `pri` can accept a completion even when history
has entries. A draft with no completion can recall the latest entry.
A second recall can move to an older entry. Shift+Tab from an entry
can restore a saved text and selection. With no entries, both keys
can preserve the draft without losing focus. These cases cover empty
history, one entry, multiple entries and the oldest boundary. The
entry index and draft selection can exist together. Reset can clear
both. Tab during input response entry and composition is outside the
idle key rules. Enter and Shift+Enter remain distinct events. Up and
Down can still use their existing caret conditions.

These cases satisfy the changed clauses together. The rules require
no changes to the retained editor, turtle, execution, language, or
file contracts. The existing historical and Windows checks still
apply. This direct review checks clause compatibility and required
inputs. It does not verify browser behavior or prove Logo semantics.
