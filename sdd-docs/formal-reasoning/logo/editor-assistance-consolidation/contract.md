# Editor assistance contract check

The source is sdd-docs/requirements/logo.md. The current file hash is
`17385ce528f34c3001a88b66f56a1a075345f489da5769e835a37a3c99d23c2a`.
The store accepted LOGO-FRACTIONAL-MOTION-001 for this file. The older
LOGO-PROMPT-NO-COMPLETION-001 receipt is stale. The current gate anchors the
requirement revision. The checks below cover the clauses for this increment.
There is no requirement revision.

- USR-039 and NPC-001 keep suggestions and hints out of the prompt. The prompt
  keeps native text entry and focus movement, Enter execution, Shift+Enter,
  composition guards, history, EDIT/ED, TO dispatch, and lock checks.
- EDT-006–008 and the retained part of SES-006 apply to the program editor.
  Its draft supplies procedure and input suggestions. Prefix filtering, explicit
  completion, selection, templates, indentation, hints, and safe text still apply.
- NPC-002 and PLAT-002–005 require build and acceptance evidence. Windows
  acceptance remains open.

A direct review found distinct input paths for the prompt and the editor.
The prompt can execute PRINT while the editor can show suggestions for FD.
Each path has reachable inputs without a shared assistance handler.
The existing editor tests cover the prefix filter and edit functions.
A focused browser comparison checks the two paths. This is a clause and
scenario review for this increment.
