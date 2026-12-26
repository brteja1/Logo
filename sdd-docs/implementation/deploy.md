# Deployment implementation

DEP-002/004 map to .github/workflows/pages.yml: the Linux test job must succeed
before build; main eligibility guards build; deploy needs build; hosted-check
needs deploy and uses its page_url. Permissions and the published directory are explicit.
DEP-003/004 map to tests/pages-smoke.mjs and the existing npm test suite.
The checker uses one local loopback server or the actual PAGES_URL.
It closes its server and browser on success or failure. It does not edit the app.
DEP-001/005 map to the delivery commands and final review evidence.

Local tests, build, browser check, and YAML structure review pass.
The public repository exists and filtered history is pushed to main.
DEP-006 removes the PDF from current files and all pushed history. Its MIT link
replaces the live local link. .gitignore prevents an accidental unforced PDF add.
The user removed Windows checks under LOGO-DEPLOY-003. Current jobs run on Linux.
Run 51927534883 completed successfully for commit 98d3e03.
The hosted browser check passed at https://brteja1.github.io/Logo/.
