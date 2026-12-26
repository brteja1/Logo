# Shared session implementation

Authority: USR-026 and SES-001–012. Gate LOGO-SESSION-001 passed before design and code. See [design](../architecture/session.md), [plan](../plans/session.md), and [contract cases](../formal-reasoning/logo/session/contract-cases.md).

The app now has one continuous graphics canvas and a lower command prompt. The corner controls provide Edit, Run, Stop, Load, Save and Reset. The filename and source status remain separate from output. One native editor dialog has a slightly transparent background and a blurred view of the canvas. The text remains sharp. An opaque fallback applies when blur is absent or reduced transparency is selected.

`Session` in src/session.js owns the draft, active source, saved source, filename, procedure map and command history. Apply compiles before assignment. Prompt compilation uses active procedures without running the program's main commands. The compiler copies procedure records and retains existing compiled bodies. Failed compilation cannot replace the active map.

The app owns turtle state, drawing, output and execution. Stop and approved Reset invalidate the execution generation. Reset protects unsaved source before it stops execution. Cancellation leaves the running generator available. A confirmed reset clears source, procedures, history, prompt, drawing and output, and restores the initial turtle state.

Load validates text and compiles a candidate before protected replacement. Save exports the exact draft. A separate confirmation changes the saved baseline. Save does not apply source. EDIT and ED select an active procedure in the same draft. Bare EDIT and TO draft opening are browser extensions. Completion uses active procedure signatures at the prompt and draft definitions in the editor.

The build includes six JavaScript modules. Generated files are saved in dist/. No package dependency was added. See [test results](../tests/session.md) and [review limits](../reviews/session.md). The language remains a subset of AIM-313. Windows acceptance remains open.
