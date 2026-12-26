# Consolidation evidence

Task: LOGO-CONSOLIDATION-SESSION-001, 2026-12-26.
Authority: the current user request for SDD consolidation and a local commit.
Supplied behavior requirements: retained USR-026 and SES-001–012.
No new or assumed behavior requirement is added.

Read [the maintenance outcome](../../../changes/consolidation-session.md) and
[the review](../../../reviews/consolidation-session.md).
The affected source is src/app.js, src/session.js, src/logo.js and src/assist.js,
with index.html, style.css, package.json, build script and generated dist assets.
The document move and historical mobile/rollback records are retained.

## Stage and decision index

Used skills: spec-driven-development, sdd-maintain and sdd-review from
/linuxdev/github/mathematical-abstractions/ai/skills/.
The review uses assurance review mode. There is no lifecycle proof ledger.
Optional observability is off. No LHL method is used.

- DEC-C01: preserve the current contract. This task requests a snapshot, not new behavior.
- DEC-C02: retain historical failures and stale records. A baseline does not refresh them.
- DEC-C03: declare current runtime inputs directly. The existing store inventory is narrow.
- DEC-C04: rerun existing checks in a separate folder. Earlier receipts remain unchanged.
- DEC-C05: stage dist/src/session.js explicitly. The ignored new file is a required build asset.

## Checks and limits

Run from the repository root:

```sh
npm test
npm run build
python3 sdd-docs/formal-reasoning/logo/consolidation-session/browser-run.py
python3 sdd-docs/formal-reasoning/logo/consolidation-session/check-current.py
python3 /linuxdev/github/mathematical-abstractions/scripts/sdd_store.py --project /linuxdev/localgit/Logo requirement-gate check --id LOGO-SESSION-001
```

The browser harness requires the local app on 127.0.0.1:8000.
It starts one temporary Chrome profile with loopback debugging and removes that profile.
It was copied unchanged from ../session/browser-run.py. Only the output location differs.

Evidence: [automated tests](evidence/npm-test.txt), [build](evidence/build.txt),
[browser results](evidence/browser-results.json), [current checks](evidence/checks.json),
[tool identities](evidence/toolchain.json), [input hashes](evidence/manifest.json),
and [catalog snapshot](evidence/lts.json).
The evidence folder also retains screenshots, the browser log and database status receipts.
The status-before receipt was captured after summary edits and before new records.
It therefore includes the resulting summary drift.
The first current-check run reported four missing output links before it wrote
those outputs. checks-first.json retains that result. The checker now writes
its tool and hash outputs before link checks. It handles its own report path explicitly.
No source/build mismatch occurred.

The existing [consistency argument](../session/consistency.md),
[contract cases](../session/contract-cases.md) and
[test mapping](../../../tests/session.md) remain applicable to this unchanged behavior.
No new derivation, consistency theorem or test design is needed for this snapshot.
The catalog mapping is in [the lookup log](catalog-lookup-log.md).

Result: 46 automated tests and 54 focused Linux Chrome checks pass.
Windows, real mobile input, broad accessibility and full historical acceptance remain open.
The same agent performed the review. No compiled proof is claimed.

The staged whitespace check reports two warnings in retained mobile logs:
`mobile/browser-launch.txt:56` has a blank line at EOF, and
`mobile/environment.txt:4` has trailing whitespace. These raw receipts remain exact.
Current source and generated files have no reported whitespace errors.
