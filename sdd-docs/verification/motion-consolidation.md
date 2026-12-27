# Verify turtle input consolidation

ID `LOGO-MOTION-CONSOLIDATION-VERIFY`.

| Check | Result |
| --- | --- |
| Active gate | LOGO-FRACTIONAL-SETXY-001 validated. |
| Interpreter comparison | 751 programs had equal state, events, yields and diagnostics. The checks cover direct and evaluated input, mixed errors, endpoints, a pose list, drawing, and fractional edge crossings. |
| Linux test suite | 120 tests passed. |
| Static build | The build succeeded. The built interpreter matches the source byte for byte. |
| Browser | Chrome passed the built application smoke check over loopback. The initial sandbox attempt failed at `listen EPERM: operation not permitted 127.0.0.1`. |
| Windows | Build and acceptance checks remain open. This environment supplies Linux. |

The first local comparison exhausted the Node.js heap on a large REPEAT
count. The final comparison exits after the first loop body. It checks
acceptance of that count and the first iteration.

Environment: Ubuntu 26.04.1 LTS, Linux 7.0.0-56-generic, x86_64,
Node.js v22.22.1, npm 9.2.0, Playwright 1.66.1 and Chrome 159.0.8154.112.
The [runner](../formal-reasoning/logo/motion-consolidation/check.sh)
records the commands. The [input hashes](../formal-reasoning/logo/motion-consolidation/inputs.sha256)
and [check ledger](../formal-reasoning/logo/motion-consolidation/ledger.json)
identify the inputs. The
[attempt log](../formal-reasoning/logo/motion-consolidation/.assurance/observability/attempts.jsonl)
links the captured attempts to their receipts. The comparison uses the
pre-change interpreter with the worktree SETXY changes. The runner
reconstructs it from the retained patch and checks its fingerprint.
