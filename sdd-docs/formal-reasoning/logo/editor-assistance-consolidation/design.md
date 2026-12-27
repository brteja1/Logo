# Consolidate editor assistance

- In src/app.js, the program editor is the only caller of
  `installAssistance`. Keep its four arguments and use its draft for suggestions
  and hints. The prompt has its own key handlers.
- In src/assist.js, use the tested `suggestions` function in the editor refresh.
  It uses the same caret prefix, vocabulary, order, and empty-prefix rule.
  Keep the explicit completion flag, token lookup, and edit operations.
- In src/session.js, remove `activeVocabulary` and its import. The only call is
  a test for the superseded prompt completion clause. Remove that test.
  Keep the session tests for prompt commands, EDIT, history, and source state.
- Correct the current architecture and specification summaries for Apply
  and prompt history. Keep the historical requirement revisions.
- Run the same focused browser scenarios against the initial and new builds.
  Run the complete automated test suite and compare the generated assets.
  Review caller coverage and record current input hashes in the SDD store.
