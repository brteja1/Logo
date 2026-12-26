# Pages deployment requirements

Change: LOGO-DEPLOY-001. Date: 2026-12-26. Revision: 1.
Authority: the user requested SDD, a GitHub Pages workflow, a new Logo repository,
and a push of this project. This request authorizes a commit and publication.

## Supplied requirements

DEP-001: Create the Logo repository in the authenticated user's GitHub account.
Push the current project and its checked deployment changes. Preserve existing history.
Do not replace an existing remote repository without checking its contents.

DEP-002: Add a GitHub Actions workflow to build and deploy the static dist directory
on a push to the default branch. Supply a manual trigger for that branch.
Deploy only after the required checks pass. Do not publish project documents as site assets.

DEP-003: Retain WEB-001–006, the AIM-313 subset status, browser execution,
program import/export, and the Windows and Linux requirements.
The deployment task does not add historical language behavior.

DEP-004: Run automated tests, the production build, and a browser check at /Logo/
on Linux and Windows before deployment. After deployment, check the published page
and its browser execution on both platforms. Record failures and actual URLs.
This defines the order for WEB-007: the hosted check follows the first deployment.
Full language, accessibility, and all-browser acceptance remain separate open work.

DEP-005: Record the SDD gate, stage outcomes, input hashes, checks, and limits.
Verify the pushed commit against the remote branch. Report incomplete external actions.

## Design assumptions and required scenarios

A-DEP-001: Use the authenticated personal account. A public repository permits
public Pages hosting. Public visibility is a deployment choice for this request.
A-DEP-002: Use main as the default branch, Node.js 22, and current GitHub-hosted
Ubuntu and Windows runners. Use Playwright Chromium for this deployment check.
This test configuration does not claim support for every browser or OS version.
A-DEP-003: GitHub credentials must permit repository creation, push, Actions, and Pages.
Service failures must remain visible. The workflow cannot guarantee service availability.

Required scenarios: a main push and a manual main run can publish after success;
a failed Linux or Windows check prevents deployment; a non-main manual run cannot
publish; browser assets resolve under /Logo/; a prompt command produces text output;
the published entry page reloads without asset or script errors.

## Retained contract and previous state

The authoritative language and interface requirements remain in logo.md and its
linked requirement files. Earlier no-push and no-publication limits applied to
earlier tasks. The current user request replaces those limits for this delivery.
The previous project had no remote and no Actions workflow. WEB-007 had no hosted
result. The new workflow must record actual results without reusing stale receipts.
This independent deployment increment does not close historical language gaps.
Optional observability remains disabled under the retained project choice.

## Revision 2: public delivery without the PDF

Change: LOGO-DEPLOY-002. Date: 2026-12-26.
The user explicitly requested a publicly visible repository. The user also
requested removal of the PDF and inclusion of its link.

DEP-006: Exclude docs/AIM-313.pdf from the current project and every commit
sent to GitHub. Include the MIT source link in current documentation.
Keep the AIM-313 historical baseline and the recorded source hash.
DEP-001's history requirement now preserves history except for the PDF removal.
Keep a local recovery copy before rewriting unpublished history. Do not push it.
Public visibility is now supplied user intent, replacing A-DEP-001's assumption.
DEP-002–005 and the platform checks remain unchanged.

## Revision 3: Linux deployment checks

Change: LOGO-DEPLOY-003. Date: 2026-12-26.
The user stated that Windows tests are not required for this browser implementation.

DEP-004 revision 3: Run automated tests, the production build, and a browser check
at /Logo/ on Linux before deployment. After deployment, check the published page
and browser execution on Linux. Record failures and actual URLs.
Windows checks are not required for this delivery. This replaces the Windows
deployment acceptance obligation in revision 1 and WEB-007 for this task.
The Windows platform goal remains; no Windows result is claimed.
DEP-003 and A-DEP-002 no longer require Windows runners for this workflow.
The revised permission rule needs main eligibility and Linux success.
DEP-001–003 and DEP-005–006 otherwise remain unchanged. Public visibility and
PDF exclusion remain supplied requirements. Full historical acceptance stays open.
