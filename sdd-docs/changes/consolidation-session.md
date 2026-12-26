# Current state consolidation

Change ID: LOGO-CONSOLIDATION-SESSION-001. Stage: sdd-maintain.
Date: 2026-12-26. Status: complete for the local snapshot scope.

## Authority and scope

The user requests SDD consolidation and a local commit of the current work.
No new language or interface requirement is supplied. There are no assumed requirements.
USR-026 and SES-001–012 retain authority for the interface.
Gate LOGO-SESSION-001 remains validated for requirements/logo.md.
The December 1974 AIM-313 baseline and SCOPE exclusions remain in force.
Push and publication are not authorized. Optional observability is off for this task.

The snapshot includes the shared session, generated assets, document move,
and earlier mobile and rollback records. The mobile design remains withdrawn.
Earlier optional records are retained without new event or navigation updates.
No runtime source change was needed during this consolidation.

## Maintenance result

The entry database check found no inventory drift and 32 stale historical records.
The inventory covers only README.md, AGENTS.md and PLAN.md.
That narrow inventory is a store limitation. It does not cover runtime additions.
The store has no inventory extension command for an existing database.
This task preserves its history and declares runtime, tests, generated assets,
requirements, mapping, checkers and tool identities in the new record inputs.
Undeclared future files still need an explicit input review.

The summary edits cause README.md and PLAN.md drift before the new baseline.
LOGO-SESSION-001 then also becomes stale as a maintenance record.
Its requirement gate remains validated. These are separate checks.
A new baseline preserves all stale flags. It does not refresh earlier evidence.
The fresh review depends on the current session review, not the stale change summary.

The summaries now name the current local commit request.
They link the fresh review and preserve historical task permissions as history.
The build includes src/session.js. Its generated copy must be staged explicitly
because dist/ is ignored for new files.

## Evidence and handoff

Read [the review](../reviews/consolidation-session.md) and
[the evidence index](../formal-reasoning/logo/consolidation-session/README.md).
The automated suite passes 46 tests. The Linux Chrome harness passes 54 checks.
The production build passes. The current checker records source/build equality,
local document links, tool identities and SHA256 input hashes.
The database records preserve these declared inputs.

The first loopback server attempt failed with `PermissionError: [Errno 1] Operation not permitted`.
The permitted retry served the app on 127.0.0.1:8000. Browser checks then passed.
The server remains available for local use. Chrome used one temporary local profile.

Windows acceptance, real mobile input, broad accessibility and full historical
language coverage remain open. No compiled proof or independent review is claimed.
New prose received a manual language review against the project vocabulary.
Full ASD-STE100 dictionary compliance is not established.

Next: commit the checked snapshot locally. For later behavior changes,
start with the requirement gate and refresh affected evidence.
