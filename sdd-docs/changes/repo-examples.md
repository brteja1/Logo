# Repository example programs

Change LOGO-REPO-EXAMPLES-001. The user requested examples of the supported
language constructs. The examples use the current language contract in
[sdd-docs/requirements/logo.md](../requirements/logo.md). EDT-005 supplies the
bounded example rule. The turtle paths example uses the WRAP command to cross
the viewport edge and finish inside it. This change adds repository files and
a guide. The language requirements and runtime are unchanged.

The [example guide](../../examples/README.md) describes the programs and the
results to expect. Use a fresh browser workspace for each program.

On Linux, Node.js 22.22.1 ran all 84 automated tests and built the static site.
The [browser check](../formal-reasoning/logo/repo-examples/browser-check.mjs)
imported and ran all seven example files in Chromium 159.0.8154.112. It checked
the wrap coordinates and the scope and control output. The first attempt could
not open a loopback socket in the sandbox. The first permitted attempt timed
out because the check read the transcript for status text. The corrected check
read the status element and passed. A separate interpreter check measured 15
marks before WIPE, six after WIPE, and six after WC and DISPLAY.

Windows was not available for this check. The author reviewed the guide for
short sentences and consistent terms. This review does not establish full
ASD-STE100 compliance. Rerun the import check after changes to the examples or
to the language rules they use.
