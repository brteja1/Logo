# Shared session design

Gate LOGO-SESSION-001 is validated. Authority: USR-026 and SES-001–012 in requirements/logo.md. This mapping uses the state model in ../formal-reasoning/logo/session/consistency.md and lookup LQ-001. It does not prove implementation conformance.

DEC-001: A Session object owns draft, active compiled source, saved baseline, filename and command history. Apply and Load compile before assignment. Prompt compilation reads the active procedure map and forbids definition installation. This gives atomic failure isolation and prevents replay of main commands. The compiler copies procedure records before parsing a prompt; existing bodies are retained without mutation.

DEC-002: The app owns the turtle, backing drawing canvas, bounded transcript and execution generator. Each execution has a generation number. Stop and Reset invalidate the generation. Reset obtains source protection approval before stopping execution. The running generator can progress while a native confirmation is open. Confirmation cancellation itself changes no interpreter state.

DEC-003: One modal textarea is the only program editor. The prompt is a separate command buffer. Named EDIT selects the procedure header in the same draft using the active table as authority. TO submission protects and replaces only the draft. Assistance accepts an explicit vocabulary provider, prompt Enter policy and isolated option IDs. Active procedure signatures appear at the prompt without colon input-reference entries. The editor retains draft-based assistance.

DEC-004: Keep the canvas under the whole workspace. Put controls at top right, filename/status at top left and compact output/prompt at the bottom. A native editor dialog has translucent background and backdrop blur. A CSS feature check and reduced-transparency media query select an opaque fallback. Controls retain accessible names and keyboard focus. No new dependency is required.

| Requirements | API or surface | Failure outcome | Verification |
| --- | --- | --- | --- |
| SES-001,007,009 | index.html, style.css, render, transcript | Text-safe status; internal scroll | Browser layout, output, blur and focus checks |
| SES-002,003,011 | Session.apply, command, compile; run, tick, stop | Compile before execute; retain active state on failure | Session tests and browser actions |
| SES-004,005 | Session.editSelection; prompt dispatch | Error without source replacement | Named/bare EDIT and TO checks |
| SES-006 | installAssistance options; activeVocabulary | No execution from suggestion; IME suppression | Active versus draft checks |
| SES-008 | Session.prepareLoad, commitLoad; protect, save | Candidate validation before protected commit | Invalid/cancelled/valid file tests |
| SES-010 | resetSession and Session.reset | Cancel leaves generation alone | Running reset and cancellation checks |
| SES-012 | tests and evidence | Expose missing platform checks | Linux evidence; Windows remains open |

The retained interpreter owns all Logo value and numeric rules. The app reuses the existing renderer and generator scheduling budget. No pan, zoom, storage or full historical editor is added. Native browser file download confirmation is a user assertion, not a file-system proof.
