# Bracketed IF plan

1. BIF-001: add conditional body parsing after the validated gate and design.
2. BIF-002–003: add true/false, continuation, nested/multiline, STOP, malformed-input, depth and cancellation checks. Retain existing conditional tests. Update assistance and documentation.
3. Run automated tests, build and one loopback Chrome check. Record actual evidence, hashes, review and platform limits.

Plan review: each task maps to BIF requirements. All changed obligations have checks. Parser work depends on the gate; evidence depends on the built implementation. No new historical rule is selected. Windows remains open. No commit or push requested.
