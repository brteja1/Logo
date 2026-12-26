# Command pane evidence

Contract: USR-028 and PAN-001–004 under gate LOGO-PANE-001. Read [the review](../../../reviews/pane.md).

Run `python3 sdd-docs/formal-reasoning/logo/pane/browser-run.py` from the project root. Serve dist on the existing loopback address 127.0.0.1:8000. The script uses one Linux Chrome browser with debugging port 9228 and closes it after the checks. Sandbox browser access failed. Approved local runs succeeded.

The evidence folder contains the initial failure, browser driver diagnostics, final results, screenshots, automated and build logs, asset/link checks and hashes. `browser-before-results.json` records the old app. `attempt1-browser-results.json` records the invalid mouse-button sequence. `pointer-debug.json` records the corrected capture sequence. Only `browser-results.json` is the final browser result. Before screenshots remain in `evidence/before`.

The direct consistency receipt covers the complete revised specification. LQ-PAN-001 uses a fresh catalog snapshot and exact state equality. The model interpretation is editorial evidence. It is not a compiled software proof. Windows, real mobile and broad accessibility remain open.
