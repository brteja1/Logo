# Editor and prompt controls

Change LOGO-PROMPT-UI-001 implements PUI-001 through PUI-005.
The [contract review](consistency.md) describes the precedence over
NPC-001 and NPC-002. The [design](design.md) maps each control to its
inputs. The [work plan](work-plan.json) and
[work transitions](.assurance/observability/work.jsonl) record the stages.

| Requirement | Check |
| --- | --- |
| PUI-001 | Check 104 rows at 640 by 480. Compare the editor scroll position with the numbers and syntax text. Include a final empty row. Check selection and forced colors. |
| PUI-002 and PUI-003 | Check instruction, value and procedure positions, the live global map, inactive draft text, name removal on Reset, and the native Tab fallback. Check history, reverse focus, selected text, composition and REQUEST. |
| PUI-004 | Check the initial status, WRAP, NOWRAP, and both checkbox changes. Reset clears bounded NOWRAP and retains the Wrap checkbox state, as specified by TUR-004. |
| PUI-005 | Run the automated suite, the build and the browser checks. Windows acceptance remains open. |

See the [test output](evidence/tests.txt), the [build output](evidence/build.txt)
and the [browser output](evidence/browser.txt). The automated suite contains
112 tests. Run the browser check against the build from the repository root
with `node sdd-docs/formal-reasoning/logo/prompt-ui/browser-check.mjs`.
It requires Playwright and Chrome. Set `LOGO_CHROME` if Chrome is at a
different path. It uses one loopback listener. The default sandbox blocked
that listener. The check used approved local execution.

The language review checked the new prose against the project vocabulary.
It checked sentence length, imperative steps and technical terms. The
review did not verify every word against the ASD-STE100 dictionary.
The checks cover the browser behavior in this change.
