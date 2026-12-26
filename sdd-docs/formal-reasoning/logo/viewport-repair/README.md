# Visible window repair evidence

Contract: UIF-002 and UIF-004 under unchanged gate LOGO-UI-FIT-001. Read ../../../changes/viewport-repair.md and ../../../reviews/viewport-repair.md.

Run `python3 sdd-docs/formal-reasoning/logo/viewport-repair/browser-run.py` from the project root with the dist app served on 127.0.0.1:8000. The script uses one local Chrome browser and debugging port 9228. It closes that browser after the checks. Sandbox access failed; the approved local run succeeded.

The evidence folder contains the before and after check results, screenshots, build and automated logs, catalog snapshot, asset/link checks and input hashes. The before folder retains screenshots of the failed layout. attempt-1-results.json retains the first repair failure. attempt-2-results.json predates the stronger nonempty-suggestion check. They are superseded by browser-results.json. Previous UI fit evidence remains unchanged.

Linux Chrome checks are finite evidence. Windows, real mobile keyboard behavior and broad accessibility remain open. Same agent wrote and reviewed the repair. No full historical or formal proof claim is made.
