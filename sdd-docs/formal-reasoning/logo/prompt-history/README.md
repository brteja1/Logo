# Prompt history keys

Gate LOGO-PROMPT-HISTORY-001 validates PHK-001 through PHK-004.
At the idle prompt, Tab tries syntax completion, then history
recall. Shift+Tab recalls the newest entry or restores the draft.
Escape gives keyboard users a route to the toolbar.

- [Requirement check](consistency.md)
- [Design and plan](design.md)
- [Browser check](browser-check.mjs)
- [Automated test log](evidence/tests.txt)
- [Build and browser results](evidence/run.txt)

The Linux checks cover empty history, completion priority, history
bounds, selection direction, Up and Down recall, Escape focus,
newline entry, composition guards, input responses, execution lock
and Reset. The test uses one local loopback server. The sandbox denied
the first local bind. The permitted run passed. Windows acceptance
remains open. The language review covered the changed text and project
vocabulary. It did not establish full ASD-STE100 compliance.
