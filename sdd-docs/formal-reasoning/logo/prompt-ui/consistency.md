# Contract review for prompt and editor controls

Reviewed the complete revised Logo requirement file for interactions with
PUI-001 through PUI-005. Compared all changed clauses with the old
guarantees. The file adds one section. Earlier text is intact.

| New clauses | Related clauses | Joint behavior |
| --- | --- | --- |
| PUI-001 | EDT and SES editor and source rules | A separate display numbers the sequence of source rows. Source, save, and selection still use the original text. An empty buffer has row 1. |
| PUI-002 and PUI-003 | SES, NPC, BND, PED and GEN | Tab acts on a name only at the idle prompt. Syntax chooses the name class. The active procedure map and global binding map supply names. The new precedence changes the NPC Tab rule. All other keys, locks and execution retain their rules. |
| PUI-004 | GFX, VWP and TUR | The status reads the motion mode. Wrap, bounded NOWRAP, and the offscreen mode each have a display value. The status has no effect on the mode. |
| PUI-005 | Platform and resource rules | Linux and Windows checks remain required. The new observations use existing browser controls. |

Required inputs are the source and its vertical offset, prompt text and
caret, key and lock state, the two live maps, and the existing motion flags.
These inputs are available in the browser. Scroll changes presentation only.

Example witnesses are an empty buffer with row 1, a trailing newline
with an extra row, FORW in an instruction position, COU in PRINT's
value position, and PRINT :VA after MAKE assigns VALUE. PRINT [FORW
leaves the text as entered. Tab at an idle prompt can extend FORW
without submission. Tab at the response prompt moves focus. Reset
from bounded NOWRAP returns to Wrap off with offscreen motion.

The user supplied the three interface changes. The agent selected
one-based numbering, a prefix edit with native focus fallback, and
an explicit bounded-mode label. These choices require no new Logo syntax
or AIM-313 historical claim. No blocking conflict was found. This is a
clause review with concrete examples. It has no formal proof and makes
no new claim about previously open historical semantics.

See [catalog lookups](catalog-lookups.md). Prior implementation
inspection informed the input-availability check. The examples above
give contract expectations.
