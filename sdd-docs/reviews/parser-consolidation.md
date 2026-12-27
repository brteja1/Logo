# Parser consolidation review

The change shares grouped input parsing, the instruction-list limit check
and the last steps for both forms of IF. It retains the published compiler
in the static build. See the [contract review][contract] and [design][design].

The source review checked each caller. The shared input scan stops before
the closing parenthesis. Each caller checks its own arity and consumes the
closer in the prior order. The body entry check uses the opening command
line. An ELSE that follows a bracketed IF still belongs to an enclosing
line-based IF. The completion probe still uses the command parser.

| Linux check | Result |
| --- | --- |
| Node v22.22.1 suite | 112 tests passed before the parser change. All 114 tests passed after the completion repair. |
| Compiler comparison | 390 compile results and 11 prompt completion results matched the pinned compiler. |
| Static build | Passed. The published compiler matches the source byte for byte. |
| Chrome 159.0.8154.112 | Passed. Tab completed a nested instruction. The enclosing IF used ELSE. Grouped SUM and RUN gave the expected output. |

The first comparison attempt could not spawn Git from Node. The runner
now reads the pinned Git source before it starts Node. The first browser
attempt could not bind the loopback address. The retry used loopback
permission and passed. The [navigator][navigator] retains both attempts.
The baseline result records the pre-edit inputs.

The checks cover the selected cases. Windows acceptance remains open
because this environment has no Windows runtime. The language review
checked the new prose and technical terms. No full ASD-STE100 audit ran.
Generated check output and source strings retain their original text.

## Navigator check

The navigator contains the parser consolidation and completion coverage
tasks. For parser consolidation, context revision
`v1` contains all three document links. The dependency chain resolves
from contract through design and implementation to verification. The
snapshot contains 12 parser check attempts. Windows remains open.

| Document | Source path | Checked SHA-256 |
| --- | --- | --- |
| Requirements | `sdd-docs/requirements/logo.md` | `460795dd830120b16c47bdd53d6ccc2a195f17b528937be62b3f6054cdd49d1a` |
| Design | `sdd-docs/formal-reasoning/logo/parser-consolidation/design.md` | `8cf56d9f06e5dc97164efa12c9fb0931341b35ed55986b7630d2dc3ca546b267` |
| Mapping | `sdd-docs/formal-reasoning/logo/parser-consolidation/design.md` | `8cf56d9f06e5dc97164efa12c9fb0931341b35ed55986b7630d2dc3ca546b267` |

[contract]: ../formal-reasoning/logo/parser-consolidation/contract.md
[design]: ../formal-reasoning/logo/parser-consolidation/design.md
[navigator]: ../parser-consolidation-navigation.html
