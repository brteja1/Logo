# Deployment implementation

DEP-002/004 map to .github/workflows/pages.yml: the platform matrix must succeed
before build; main eligibility guards build; deploy needs build; hosted-check
needs deploy and uses its page_url. Permissions and the published directory are explicit.
DEP-003/004 map to tests/pages-smoke.mjs and the existing npm test suite.
The checker uses one local loopback server or the actual PAGES_URL.
It closes its server and browser on success or failure. It does not edit the app.
DEP-001/005 map to the delivery commands and final review evidence.

Local tests, build, browser check, and YAML structure review pass.
Remote creation, push, and hosted results are pending at this stage.
