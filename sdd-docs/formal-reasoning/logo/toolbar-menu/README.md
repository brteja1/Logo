# Top-right toolbar review

TBM-001–004 define the toolbar. [Consistency](consistency.md)
records the replaced layout clauses. [Design](design.md) maps the
controls to existing application actions.

- Edit, Run or Stop, and More actions remain visible at each checked
  size. The title and controls fit in the header.
- More actions has the specified order and divider. Enter opens the
  list. Tab reaches each enabled control. Escape returns focus to
  More actions. Outside pointer input and a second activation close it.
- Wrap has a checkbox and a paired-edge icon. The status changes when
  the checkbox changes. Reset retains its value.
- Edit opens the current draft. Run applies and executes it. Stop
  during an input request retains completed output. While execution
  waits for input, Import and Wrap are disabled.
- The browser check uses the file picker to import text. It tests
  cancellation at the source protection dialog and confirms that the
  draft stays intact. It checks download export and compares exact
  bytes. It also tests export cancellation and Reset with discard.

Run `npm run build`, `npm test` and
`node sdd-docs/formal-reasoning/logo/toolbar-menu/browser-check.mjs`
from the repository root. The last step uses local Playwright and
starts one loopback listener. The default browser path is
`/usr/bin/google-chrome`. Set `LOGO_CHROME` to use another executable.

The build, 112 automated tests and seven Linux Chrome viewport checks
passed. The sandbox denied a loopback listener with
`listen EPERM: operation not permitted 127.0.0.1`. The browser check
passed with permission for the local listener. See the [browser
result](evidence/browser.txt), [automated tests](evidence/tests.txt) and
[build result](evidence/build.txt).

Windows acceptance remains open. This check used the browser download
path for Export. The native Save picker was outside this check.
The language review used the project vocabulary and a manual check
of wording and sentence structure. It did not establish full
ASD-STE100 compliance.
