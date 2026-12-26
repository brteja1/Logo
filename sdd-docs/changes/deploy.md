# Deployment change impact

The user changed delivery scope from local work to repository creation, push,
and Pages publication. LOGO-DEPLOY-001 records the specification-first gate.
The previous code inventory has no drift. Many old stage records are stale;
their earlier results are not used as new deployment evidence.

Affected inputs: the new workflow, browser checker, deployment contract, and
project navigation. Existing app and build source remain unchanged. All automated
tests and the build rerun. The project-path browser check is new.
Remote checks and publication must be recorded after actual execution.
No knowledge-base write, catalog edit, external listener, or optional work log is added.

Repository creation was rejected by automatic approval review because public
visibility was not explicit in the request. The concrete local implementation
is committed. Publication awaits the user's visibility choice. No remote exists.

The user then explicitly approved public visibility and PDF exclusion.
Gate LOGO-DEPLOY-002 records that revision. The PDF was removed from main history;
a recovery bundle is retained under /tmp. Commit IDs changed during filtering.
Earlier commit IDs in historical evidence describe the earlier local history.
The current app and workflow bytes did not change. Existing local test results
therefore remain applicable to those exact inputs. A new remote run is still required.

LOGO-DEPLOY-003: the user removed Windows tests for this browser deployment.
The revised workflow uses Linux for pre-deployment and hosted browser checks.
The earlier cross-platform run was canceled and retained as historical evidence.
Only workflow scheduling changes. The app, build script, and browser checker
remain unchanged. The Linux gate and main branch restriction remain required.

Run 51927534883 passed for 98d3e03. Linux tests, build, project-path browser
check, publication, and hosted browser check all passed. The final documentation
commit retains exact external results without another deployment. Its [skip ci]
marker avoids a duplicate build of unchanged runtime assets.
