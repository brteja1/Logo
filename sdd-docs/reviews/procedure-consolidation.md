# Procedure consolidation review

The retained GEN-001–003 and PED-001–003 gate passed. The same agent
inspected the code, made the changes, ran the checks and wrote this review.
The code was visible before the regression examples were recorded.

| Requirements | Implementation and evidence |
| --- | --- |
| GEN-001 and PED-001 | The TO and EDIT paths retain the common open-definition and owner checks. Existing generation and editing tests pass. |
| GEN-001, PED-002 | Each numbered row uses one map entry. Replacement, erasure, title printing and row printing pass in a pending TO definition. |
| GEN-002 and PED-003 | installDefinition clears the candidate before compilation and assigns the workspace entry only after compilation. Existing rejection and flag checks pass. The active-call test and Chrome draft check pass. |
| GEN-003 | The full suite includes existing command and value RUN tests. The new test calls the generated procedure with RUN. |
| CORE-003 and ACC-005 | The summaries reflect the restricted profile. The inventory lists 127 implemented rows out of 195. EDL and EDT remain pending. |

In reverse, source assembly and assignment serve GEN-001–002 and
PED-001–003. The draft and Save behavior use the existing browser session
paths. The build copies their runtime sources into dist/. No historical
interpretation or interface requirement changed.

The evidence consists of source review and finite tests on Linux.
Full AIM-313 compatibility, Windows acceptance and a full ASD-STE100
dictionary review remain open. See the [test record](../tests/procedure-consolidation.md).
