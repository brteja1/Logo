# Contract cases and review scope

The same agent wrote and reviewed the implementation. The implementation was already read before this case list. These cases come from SES-001–012, not from an independent review. Earlier gate cases remain unchanged in consistency.md.

| Clauses | Input or action | Required observation | Rejected outcome |
| --- | --- | --- | --- |
| SES-002,003 | Active STEP moves by its input; main turns. Submit STEP twice, then make an invalid draft. | Two movements, no replayed turn; invalid Apply retains old STEP and drawing. | Main runs on each prompt, or failed Apply removes STEP. |
| SES-003,008 | Save an invalid draft and confirm export. | Saved baseline changes; active procedures do not change. | Save installs invalid definitions or marks them applied. |
| SES-004,005 | EDIT STEP, EDIT FD, bare EDIT, then a TO-led prompt. | Named selection uses the same draft; primitive fails; bare EDIT opens; TO protects old dirty source. | Separate source copies or unprotected draft replacement. |
| SES-006 | Change the draft procedure name before Apply. Type its prefix at the prompt. | Old active name remains available until successful Apply; new draft name is absent. | Prompt suggests a procedure that it cannot execute. |
| SES-008 | Load a valid source with a main command, then an invalid file. | First Load installs without execution; second Load retains source, filename, procedures, output and drawing. | Failed Load partly replaces the session, or Load executes main. |
| SES-009 | Open and close the editor with a changed draft. | Blur affects the underlying graphics; text stays sharp; Escape retains source and focuses prompt. | Close applies edits or loses the draft. |
| SES-010 | Start a long run with dirty source, request Reset, choose Cancel. | Confirmation does not stop the run or replace source. | Cancellation clears state or cancels the execution generation. |
| SES-010 | Approve Reset during a run. | Empty clean source, no old procedures/output/history/drawing, initial turtle, prompt focus; old tick cannot resume. | A pending tick draws or outputs after reset. |
| SES-001,007,012 | Resize to 640 by 480; expand and scroll long output. | Required controls stay reachable; output remains bounded and text-safe. | Page overflow hides controls or emitted text becomes HTML. |

These rejected outcomes challenge the strength of the written contract. They are documentary cases. Executed checks are separate in automated.txt and browser-results.json. Tests cover finite traces and do not prove all possible browser histories or complete historical Logo compatibility.
