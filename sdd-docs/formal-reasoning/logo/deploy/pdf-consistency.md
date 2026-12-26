# Public delivery and PDF removal review

Gate: LOGO-DEPLOY-002. Method: same-agent document review.
The complete deployment contract now includes DEP-006. The user supplied both
public visibility and PDF exclusion. The previous version preserved all history;
the new version permits rewriting unpublished history only to exclude the PDF.
A local recovery copy is outside the repository and must not be pushed.
The source register retains its original hash and inspection provenance.
The MIT source link identifies the same AIM-313 baseline. Direct page access
failed; search metadata confirms the title, report number and date.

DEP-001 and DEP-006 are compatible under the explicit history exception.
DEP-002–005, platform checks, app behavior and deployment permission inputs remain
unchanged. No runtime guarantee depends on the PDF: scripts/build.mjs copies
only the nine app assets. Required scenarios remain inhabited: a public repository
can receive the filtered history and publish dist; a failed platform check still
prevents deployment. Git history and object enumeration will check PDF exclusion.
Historical PDF path strings in evidence remain provenance, not bundled PDF bytes.
This review admits the complete deployment change, not full language acceptance.
No new mathematical theorem or compiled proof is claimed.
