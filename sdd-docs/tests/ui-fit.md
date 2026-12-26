# UI fit checks

Authority: USR-027 and UIF-001–004 plus retained SES and EDT clauses. Same agent wrote implementation and checks. Code was inspected before the contract cases were recorded. These checks provide finite implementation evidence.

| Obligation | Oracle and evidence |
| --- | --- |
| UIF-001 | Browser computed prompt line height plus 2–8 pixels; actual height 28 pixels. Four newline-separated PRINT lines require internal scroll. Existing native Enter, Shift+Enter, history, completion and composition checks remain. |
| UIF-002 | Viewport and element rectangles, page scroll dimensions, long filename/diagnostic/output, expanded output, suggestions and exact turtle observation after resize. |
| UIF-003 | No example aside, selector or insertion button; source area equals available body width; modal and action rectangles fit. Existing initial example, Apply, Load/Save, draft protection, focus, blur and fallback checks remain. |
| UIF-004 | npm test: 46 pass, zero fail. npm run build: pass. Focused Chrome: 90 pass, zero fail. |

Run `python3 sdd-docs/formal-reasoning/logo/ui-fit/browser-run.py` against the existing loopback server at port 8000. It starts and closes one local Chrome instance. The initial sandbox attempt could not access the browser loopback endpoint. The authorized local run succeeded outside that restriction. No external listener was added.

New layout checks cover 1280×900, 640×480, 640×320, 360×480 and 320×240. Retained checks also cover 360×640. Inputs include four prompt lines, 100 repeated filename segments, 200 diagnostic segments and 2000 output segments. Geometry uses CSS pixels with a 1-pixel rounding margin; source and turtle status use exact text equality. The LQ-UI-001 labelled-state mapping is in catalog-lookup-log.md. Catalog identity equality applies to states/actions; exact text and measured rectangles are observations, not catalog theorems.

Before implementation, the old build passed 72 checks and failed 19 of 91. The failures reproduced excessive prompt height, short-window overflow, suggestion placement and retained example UI. See browser-before-results.json and browser-before-log.txt. An initial new-build run stopped at the old example-insertion test because that button was removed. The final harness withdraws that one check under UIF-003; the other 53 old checks remain. It adds 37 UI checks for 90 total. No retained guarantee was dropped to obtain a pass. Screenshots were inspected for desktop, short and narrow layouts.

Limits: Linux Chrome 159.0.8154.112 only. Native Windows, real mobile keyboard, broad accessibility, arbitrarily small viewports and full historical core acceptance remain unchecked. No compiled proof or universal conformance result is claimed. Next: review.
