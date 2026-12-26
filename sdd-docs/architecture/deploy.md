# Pages deployment design

Current revision: LOGO-DEPLOY-003 uses Linux for test and hosted-check jobs.
The user removed Windows checks for this task. The matrix design below is
historical. The current guard is main eligibility and Linux success.

Gate: LOGO-DEPLOY-001. Requirements: DEP-001–005.

MAP-DEP-001: A test matrix on ubuntu-latest and windows-latest runs Node.js 22,
npm test, npm run build, and tests/pages-smoke.mjs. The smoke check starts one
loopback server when no URL is supplied. It serves dist under /Logo/.
Playwright Chromium checks assets, PRINT output, turtle movement, file controls,
and reload. Playwright is a CI-only dependency; the app has no new runtime package.

MAP-DEP-002: The build job needs the complete test matrix and main eligibility.
It builds dist, configures Pages, and uploads only dist. The deploy job needs build.
Only deploy receives pages:write and id-token:write. The github-pages environment
reports the deployment action's page_url. Hosted smoke checks on both platforms
use that actual output. A main push and workflow_dispatch are the only triggers.
Non-main manual runs can test but cannot deploy.

MAP-DEP-003: A workflow concurrency group serializes publication. An active run
is not canceled, so an in-progress publication is not interrupted by a later push.
The Boolean mapping in the consistency review covers eligibility and prerequisites.
GitHub needs semantics and action behavior are trusted service contracts.

MAP-DEP-004: gh creates a public personal repository without an initial commit.
Git pushes local history to remote main. Pages uses the Actions build type.
Read the repository and Pages API results, compare remote and local commit IDs,
and inspect the workflow result. Never infer successful publication from a push.

Trusted inputs: GitHub Actions/Pages, official actions, hosted runner images,
Node.js, and Playwright Chromium. Network or permission failure blocks the affected
step. The hosted smoke check can fail after publication and cannot roll it back.
The same-agent review and finite checks do not establish full historical acceptance.

Source: GitHub Docs, Using custom workflows with GitHub Pages, read 2026-12-26.
https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

MAP-DEP-005: DEP-006 removes the PDF from the worktree and unpublished branch
history. Save a recovery bundle outside the project before filtering.
Publish only the filtered main history. The source link and original inspection
hash remain documentation. App assets and build behavior do not change.
