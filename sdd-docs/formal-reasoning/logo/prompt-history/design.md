# Prompt history design and plan

1. Map PHK-001 through PHK-003 to the prompt key handler. Reuse
   the session history and its index. Save the draft text and
   selection when the index first moves to a history entry.
2. Clear the history position on command submission, input response
   entry and Reset. Keep the toolbar's open-list Escape action.
   Add accessible key help for the idle prompt.
3. Check PHK-004 with the production build and a browser keyboard
   check. Include the first recall, the oldest boundary, exact
   draft restoration, completion priority and an active response.
   Run the automated suite. Record platform limits.

The prompt already owns the caret, draft and history controls.
This change uses those controls and adds no Logo syntax or state.
