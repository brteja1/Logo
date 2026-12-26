# Overlay close icon and Save file picker review

Result: the checked Linux increment satisfies `USR-034` and `EDX-001`–`EDX-003` under gate `LOGO-EDITOR-CLOSE-001`.
- `.editor-actions` in `#expanded-program` now contains only `#minimize` with an `X` SVG icon (`32x32` CSS pixels, `18x18` glyph).
- `#save` uses `window.showSaveFilePicker` when available (choosing folder and filename, writing `session.draft`, updating `session.filename` and `session.saved`, and handling `AbortError`), with blob download + `#retained` confirmation as fallback.

Evidence: 62 automated Node tests pass (`npm test`), `npm run build` succeeds, and 5/5 focused Linux Chrome checks pass in [browser-results.json](../formal-reasoning/logo/editor-close/evidence/browser-results.json).
Windows acceptance and native OS picker interaction in a non-headless desktop session remain open.
