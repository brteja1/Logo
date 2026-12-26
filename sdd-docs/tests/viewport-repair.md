# Visible window tests

Requirements: UIF-001–004 and retained SES-001–012. Gate: LOGO-UI-FIT-001. Assumed requirements: none.

Run npm test, npm run build and python3 sdd-docs/formal-reasoning/logo/viewport-repair/browser-run.py. Results: 46 automated tests and 118 Linux Chrome checks pass. Build passes. Evidence is in ../formal-reasoning/logo/viewport-repair/evidence/.

The harness retains the 90 previous checks. It adds 28 checks over 1280 by 900, 640 by 480, 640 by 320, 360 by 480, 320 by 240, 640 by 200 and 320 by 200 CSS pixels. Each case uses long filenames, diagnostics and expanded output, then opens suggestions. No input is filtered out.

| Requirement | Observation and assertion |
| --- | --- |
| UIF-002 toolbar | Every icon rectangle fits the viewport and each ancestor that clips content, without toolbar or header scrolling. |
| UIF-002 output | The panel and page fit. Output control, prompt and position status remain visible. |
| SES-007 and UIF-002 | The transcript has positive visible height and scrollHeight exceeds clientHeight for long output. |
| SES-006 and UIF-002 | Nonempty suggestions retain at least 16 client pixels. Suggestion region, prompt, output control, position status and icons remain inside their clipping ancestors. |
| UIF-001, UIF-003 and session | Retained checks cover one-line and multiline prompt, keyboard actions, source/file protection, resize and editor layout. |

The before build passed 110 checks and failed 8. Its weaker suggestion check did not require positive suggestion height. The final harness strengthens that assertion without weakening earlier checks. Screenshots at 320 by 200 and 640 by 480 were inspected after the final run. The initial failed layout screenshot at 320 by 240 was also inspected.

Catalog mapping: LQ-VIEW-001 in ../formal-reasoning/logo/viewport-repair/catalog-lookup-log.md. The labelled-step rule supplies the state/action interpretation. Geometry uses the browser measurement oracle, not a catalog theorem. Equality is exact for source observations; layout allows one CSS pixel for rectangle rounding.

Limits: finite Linux headless Chrome traces, same author and reviewer, no native Windows or real mobile keyboard acceptance. The sandbox failed to access loopback. Two later attempts could not initialize after the preview process ended with exit 143. The preview was restarted and the final run passed. These access failures are not test passes.
