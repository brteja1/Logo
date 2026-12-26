# Responsive interface implementation

Gate LOGO-MOBILE-001 is validated. The changed requirements are USR-024, MOB-001–004 and NAV-001–002. The gate result and consistency review preceded design and code changes. This is a browser interface increment. It does not close the historical language backlog.

## Requirement and code mapping

| Requirements | Implementation | Checks |
| --- | --- | --- |
| MOB-001 | index.html panels and view buttons; style.css single view and 960x600 split; src/app.js view selection | Six viewport sizes from 320x640 through 1280x900; source/selection/scroll retention; rotation; Run retains Code; unread output |
| MOB-002 | Global Run and Program menu; 48-pixel controls; theme variables and Text selector | Run/Stop reachable; visible phone targets; themes and text size; exact source export and protected import |
| MOB-003, EDT-001–008 | Main and overlay assistance, unique suggestion IDs in src/assist.js; touch insertion/indent/completion; visualViewport handler | Highlighting, indentation, completion, composition guard, long source, smaller visible area, modal source sync and native Escape |
| NAV-001–002 | src/app.js view state, shared fitted render transform, pointer capture and keyboard controls; canvas touch-action | Real CDP mouse and touch dispatch, arrow pan, zoom limits, reset, unchanged turtle status, Stop retains view |
| MOB-004, WEB, FILE | Existing interpreter, file transactions, build and editor helpers retained | 38 automated tests, production build, 55 focused Linux Chrome checks; source/build byte comparison |

The implementation changed index.html, style.css, src/app.js and src/assist.js. Interpreter, examples and highlighter logic remain unchanged. Generated code is saved in dist/. The build manifest identifies all seven generated files and matching source hashes.

## Evidence

Evidence is under ../formal-reasoning/logo/mobile:

- consistency.md and consistency.json: revised contract review; not a formal proof.
- tests.txt and build.txt: 38 automated tests pass and the production build succeeds.
- browser-run.py and browser-result.txt: 55 focused checks pass in Linux headless Chrome.
- phone-code.png, phone-draw.png, desktop.png and desktop-dark-overlay.png: reviewed screenshots.
- build-manifest.json: generated file equality and hashes.

The browser harness uses one local loopback server and one Chrome session. Both stop in its final cleanup. It uses installed websocket-client for development checks only. Production has no new dependency. Early harness attempts had invalid JavaScript evaluation or string escaping. The corrected harness completed. These were harness errors, not established application failures.

## Limits

Linux emulation does not establish real Android acceptance. Android keyboard behavior, file chooser/download behavior and TalkBack remain unchecked on a device. A smaller emulated viewport is only a sizing check. Windows build and browser checks remain open. No full accessibility, independent review, universal correctness, historical compatibility or ASD-STE100 dictionary compliance claim is made. Text and document review preserved exact identifiers and diagnostics; it did not include a full approved-dictionary check.

All five plan steps have scoped implementation and Linux evidence. MOB-004 remains partial at the platform acceptance level. Current changes are uncommitted. Publication was not requested.
