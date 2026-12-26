# Shared session checks

Authority: SES-001–012. [Contract cases](../formal-reasoning/logo/session/contract-cases.md) state the selected expected and rejected outcomes. The same agent wrote code and tests. These are finite checks, not a proof.

| Clauses | Evidence | Result and scope |
| --- | --- | --- |
| SES-001,007,009 | browser-run.py; canvas and editor screenshots | Canvas, prompt, named controls, output bounds, modal focus, blur and opaque fallback in Linux Chrome |
| SES-002,003,011 | tests/session.test.js; browser-run.py | Shared procedures, isolated Apply failure, retained drawing and Stop |
| SES-004,005 | session tests; browser EDIT and TO cases | Existing name selection, absent name errors, draft retention and protected replacement |
| SES-006 | session tests; native and synthetic browser inputs | Active versus draft vocabulary, signatures, no top-level local references, composition and Enter policy |
| SES-008 | session tests; browser file actions | Valid, invalid and cancelled Load; exact downloaded draft; saved and active baselines remain distinct |
| SES-010 | session tests; running browser Reset | Cancel preserves the run; approval clears state and invalidates pending ticks |
| SES-012 | npm test; npm run build; saved manifests | Linux automated and browser evidence; Windows unchecked |

Run `npm test` for 46 automated tests. Run `npm run build` to save the static app. The build test checks generated relative imports. Run `python3 sdd-docs/formal-reasoning/logo/session/browser-run.py` with the app served at loopback port 8000 and Linux Chrome available. The harness starts one temporary loopback Chrome instance and removes it after the run. It retains the app server.

Evidence is under [session/evidence](../formal-reasoning/logo/session/evidence/). Final browser results contain 54 passing checks and zero failures. Screenshots cover 1280×900 and the 640×480 editor. Layout assertions also cover 360×640. These dimensions do not establish real mobile device acceptance.

The first two browser runs are retained. The first had two harness failures: native Shift+Enter lacked the CDP newline text, and a long repeated-output trace exceeded the wait. The second retained the output wait failure. The final harness sends native newline text and checks truncation with one long PRINT input. This does not establish performance for a long repeated-output program. No product change was required for these two harness repairs.

Windows, real mobile keyboards, native platform file dialogs and broad assistive technology acceptance remain unchecked. File tests use browser File objects and verify actual download bytes. They do not establish that a user retained a file. Source prose received a manual language review; full ASD-STE100 dictionary compliance was not checked.
