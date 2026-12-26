# Workspace specification review

Reviewed WSP-001–006 and the retained clauses in requirements/logo.md.
A workspace can contain a visible procedure and a buried procedure at
the same time. ERASE ALL removes the first procedure and global names.
The second procedure remains callable. Direct ERASE can remove it.
Array commands refer to a separate namespace. SETASIZE clears all three
namespaces before the next command can use the new budget. Reset and
SETASIZE have distinct scopes. Draft and saved source are independent
of runtime state, so Apply and Run can install editor definitions again.
Runtime erase cannot produce a new call to an absent body. Active frames
retain their body and local inputs. These requirements admit empty
workspaces and define results for missing direct targets. Browser choices
are separate from source claims. This is same-author review and examples.
