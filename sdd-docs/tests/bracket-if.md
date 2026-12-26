# Bracketed IF tests

Evidence: finite tests. BIF-001–003 map to three added tests in tests/cond.test.js: body boundaries and nested/multiline execution; procedure STOP and malformed inputs; depth bounds and cancellation. Expected values come from the explicit contract. Existing line/group conditional tests remain. No test is removed.

`npm test`: 66 pass, zero fail. `npm run build`: pass. `python3 sdd-docs/formal-reasoning/logo/bracket-if/browser-run.py`: 52 pass, zero fail in one Linux Chrome session. The added browser assertion executes TRUE/FALSE, nested IF and procedure STOP through the built module. Other checks retain toolbar, editor and mocked Save integration coverage. Raw logs are in formal-reasoning/logo/bracket-if/evidence.

Windows and full browser/platform acceptance remain open. Finite tests do not prove universal conformance. Next: same-agent review.
