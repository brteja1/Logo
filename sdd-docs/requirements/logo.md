# Logo requirements — revision 2

Current baseline: AIM-313, December 1974, approved by the user on 2026-12-25.
Revision 1 is retained below as historical requirements; its 1970–1971 baseline and source-access gaps are superseded as described in revision 2. Stable obligation IDs remain in use.

## Retained revision 1

Date: 2026-12-25. Status: INCOMPLETE; historical conformance is not established.
This is the initial specification. There is no previous language contract or implementation.

## Authority and interpretation

| ID | Origin | Requirement |
| --- | --- | --- |
| USR-001 | User | Plan the full project before implementation. |
| USR-002 | User | Obtain programming-language-semantics at /linuxdev/localgit/programming-language-semantics and follow its rules. |
| USR-003 | User | Specify the full historical Logo language and its interface in detail. |
| USR-004 | User selection | Use earliest documented MIT turtle Logo, circa 1970–1971. |
| USR-005 | User | Use specification-driven development, mymem guidance, and observability. |
| USR-006 | User | Supply AGENTS.md. do not implement yet. |

These clauses specify the required evidence and acceptance checks. They do not confirm command spellings for the selected dialect. The UI clauses are proposals from the agent. They are not historical facts or approved user requirements. Use an example as a historical reference only if it has a dated source locator.

## Historical profile and evidence

HIS-001: Identify each baseline artifact by title, author, date, machine, revision, source location and access status. A date range alone does not identify a single executable dialect.

HIS-002: Build a source-to-feature inventory from a contemporary manual and, where available, matched source code. Record all documented language operations, aliases, editor commands, terminal controls, device commands, limitations and errors. Record page/section or immutable source lines for each entry. Explain omissions.

HIS-003: Do not combine BBN Logo, MIT CLOGO, PDP-11 Logo or later educational Logo into a synthetic historical baseline. Each borrowed feature requires explicit profile status and provenance. A later manual can resolve a question only after evidence of continuity with the selected version.

HIS-004: Separate historical language semantics, historical terminal/device behavior and a proposed modern interface. Report implementation limits separately from historical language errors. Full compatibility requires all three historical inventories and explicit device coverage.

HIS-005: Each inventory row must contain these fields: stable ID; exact spelling and aliases; source locator; profile; syntax; arity; input types; result or command effect; evaluation order; errors; state read/write; boundary behavior; acceptance cases; unresolved conflicts. Do not implement an operation while a required field is unknown.

See sources.md for source coverage. The inventory is incomplete. Each language row below specifies required research. Historical details remain unknown.

## Language contract to extract

| ID | Area | Required decisions and acceptance observations |
| --- | --- | --- |
| LNG-001 | Character and token rules | Accepted character set. case folding. whitespace. line endings. separators. comments. escape rules. maximum lengths. Compare spelling variants and malformed tokens at exact source spans. |
| LNG-002 | Literal data | Number syntax and ranges. words. empty words. flat and nested lists. quotation and name-reference syntax. representation versus evaluation. Observe read/print round trips where historically supported. |
| LNG-003 | Grammar | Publish a complete grammar tied to primitive arities and procedure definitions. Resolve line boundaries, grouping, infix forms, precedence and associativity. Include incomplete-input versus invalid-input rules. |
| LNG-004 | Evaluation | Resolve command versus value contexts, input evaluation order, variable lookup, coercions, truth representation, unused results and missing inputs. State when side effects occur before an error. |
| LNG-005 | Procedures | Definition and termination forms. formal parameters. invocation. return/stop behavior. recursion. redefinition. forward references. visibility and name collisions. Observe nested calls and incorrect arity. |
| LNG-006 | Bindings | Scope and extent. local and global variables. assignment. unbound names. shadowing. procedure/data namespaces. Supply a nested-call witness that distinguishes scope models. |
| LNG-007 | Arithmetic | Inventory operators and mathematical operations. numeric representation, division, rounding, comparisons, overflow and domain errors. Supply zero, negative and boundary cases. Do not choose floating point solely for convenience. |
| LNG-008 | Words and lists | Inventory constructors, selectors, predicates, equality and editing operations. Resolve empty inputs, nested values, element indexing, word/list distinctions, mutation and output formatting. |
| LNG-009 | Control | Inventory conditionals, repetition, instruction-list execution, termination and error handling. Resolve lazy inputs, loop count conversion, nested control and nontermination interruption. |
| LNG-010 | Text input/output | Inventory printing, input and prompt behavior. Resolve characters versus words/lists, blocking input, end-of-file, newline behavior and read errors. Preserve separation of program output and diagnostic output. |
| LNG-011 | Turtle motion | Inventory motion and turn operations. Resolve distance and angle units. starting position and heading. positive directions. fractional/negative inputs. absolute versus relative operations. Compare state as well as drawing. |
| LNG-012 | Turtle drawing | Inventory pen states, marking, clearing, reset/home behavior and visible turtle controls. Resolve travel with pen raised. retraced lines. clipping and coordinate boundaries. Do not assume color, fill, wrapping or multiple turtles. |
| LNG-013 | Physical devices | Establish whether each source describes floor turtle, display turtle or both. Record physical distance calibration, movement completion, device availability and unsupported operations. Simulated motion must not claim physical equivalence. |
| LNG-014 | Workspace and editor | Inventory procedure listing, inspection, edit, erase, load/save and session commands actually present. Resolve replacement, file errors, partial loads, and persistence scope. A modern file panel does not establish historical commands. |
| LNG-015 | Errors and recovery | Inventory historical messages where available. Define category, source location, active call context, state after failure and recovery prompt. Keep host failures distinct. |
| LNG-016 | Other facilities | Inspect sources for random behavior, time, sound, music, external devices and introspection. Include supported features with evidence. mark absence unproved until the inventory is complete. Do not generate protected musical examples. |
| LNG-017 | Limits | Record historical memory, nesting, recursion, procedure and input limits separately from chosen host limits. A host limit requires an explicit diagnostic and a published profile difference. |

## Turtle observation schema

LNG-018: The contract must specify observations for these comparisons: position, heading, pen state, drawing actions, and text output. It must also specify observations for waiting, termination, and errors. This requirement defines reference results. It does not select an internal architecture.

LNG-019: For every motion sequence record initial state, inputs, ordered effects, final state and numeric tolerance justified by the source/device. Candidate probes include opposite turns, forward/backward travel, closed paths, pen-up travel and reset after drawing. Expected results remain unknown until sources confirm units, directions, and reset effects.

## Proposed modern learner interface

These proposals add access to the historical profile. They do not add language primitives.

| ID | Proposed behavior | Acceptance scenario |
| --- | --- | --- |
| UI-001 | Show the exact selected profile, evidence revision and unresolved compatibility status. | Opening the environment shows incomplete status while HIS-002 remains unresolved. |
| UI-002 | Provide a command input, procedure text editor, text transcript and turtle view with named controls. | A learner can reach each area by keyboard and identify its purpose. Layout may adapt to window width. |
| UI-003 | Provide Submit, Run, Stop and Reset with visible execution state. | Invalid source gives a located diagnostic. An active program cannot start a second overlapping run. |
| UI-004 | Preserve editable source after parse and execution errors. | Correcting an error does not require re-entering the program. Transcript entries retain order and distinguish input, output and diagnostics. |
| UI-005 | Stop execution cooperatively with a host budget where necessary. | Infinite execution can be interrupted. The transcript reports interruption and identifies retained workspace/drawing state. Maximum response time and budget remain open. |
| UI-006 | Distinguish reset of execution, workspace and drawing. | Each destructive reset identifies what it clears. unsaved procedure text requires a save/discard/cancel decision. Exact control labels remain design work. |
| UI-007 | Save/load plain source with an explicit encoding and profile identifier or companion metadata. | Save failure retains source and reports the cause. Malformed input reports the location. no partial replacement without an explicit documented transaction policy. |
| UI-008 | Supply source help and primitive help from the approved inventory. | Help reports syntax, inputs, effects, errors, source and compatibility status for every supported operation. |
| UI-009 | Provide text alternatives for turtle position, heading, pen and execution state. | State can be inspected without interpreting color or the turtle image. Focus is visible and controls have accessible names. |
| UI-010 | Keep program execution local by default. do not send source or learner content to a service without an explicit feature decision. | Running and saving to a chosen local destination require no remote execution. Deployment and storage technology are undecided. |
| UI-011 | Preserve drawing coordinates when the view resizes or zooms. | Resizing changes presentation only. Exact clipping and world boundary behavior comes from LNG-012. |
| UI-012 | Identify unsupported device features before attempting them. | A physical-device request without a driver gives a clear capability diagnostic. It is not silently treated as successful simulated work. |

## Acceptance gate and open inputs

ACC-001: Full historical coverage requires a complete HIS-005 inventory. Map each row to language requirements, implementation symbols, and independent acceptance cases. Counts alone do not prove coverage.

ACC-002: Parser acceptance requires both positive and negative cases for every grammar form, literal boundary and arity rule. Get expected results from the selected profile. Do not get them from the parser under test.

ACC-003: Runtime acceptance requires procedure/scope witnesses, arithmetic boundaries, list/word boundaries, control interruption and recovery, turtle state/effect sequences, workspace round trips and applicable device behavior.

ACC-004: Interface acceptance requires keyboard workflows, errors/recovery, unsaved changes, persistence failures, viewport changes and status visibility. Proposed UI acceptance does not establish historical compatibility.

ACC-005: Preserve failures, execution commands, tool versions and evidence provenance. Distinguish finite tests, manual review, model results and proofs. No implementation or historical conformance check has run in this revision.

| Gap | Missing input | Effect |
| --- | --- | --- |
| GAP-01 | Accessible contemporary MIT manual/source with exact version and complete text | Blocks grammar, primitive inventory and historical completeness. |
| GAP-02 | Evidence linking the chosen artifact to 1970–1971 turtle behavior | Blocks choice of exact executable profile and device oracle. |
| GAP-03 | Historical numeric, scope, evaluation and error rules | Blocks evaluator design. |
| GAP-04 | Target deployment, physical device scope and host limits | Blocks interface implementation and performance thresholds. |
| GAP-05 | Requested external checkout download and verification | Blocked by network and destination write restrictions. existing checkout is reference-only. |
| GAP-06 | Local loopback service availability | Browser launch denied by sandbox. file records remain available. |

Source research can resolve GAP-01 through GAP-03. Do not ask the user to invent historical semantics. Make the GAP-04 project decision after the historical inventory is available. This document does not authorize language implementation.


# Revision 2: AIM-313 manual profile

Change ID: LOGO-AIM313-002. The user supplied docs/AIM-313.pdf and selected it as the baseline. USR-004 now specifies the December 1974 MIT PDP-11/45 LOGO in AIM-313. This requirement replaces the 1970–1971 requirement. USR-001–003 and USR-005–006 remain in effect. UI-001–012 remain proposals. This revision does not authorize implementation.

Source: L. E. Goodman, LOGO Manual, MIT Artificial Intelligence Laboratory Memo 313 / LOGO Memo 7, December 1974. The agent visually examined all 84 PDF pages. The locators below use PDF page numbers because some scanned page headers differ. Section numbers give additional locations. Chapter 20 lists system operations on PDF page 79. Chapter 21 introduces the primitive index on PDF page 80. The index tables are on PDF pages 81–84.

## Resolved language clauses

| ID | Source | Required behavior |
| --- | --- | --- |
| A74-001 | pp.3–6 §§1–2 | Console accepts immediate commands and procedure definitions. `?` marks top level. Procedure definition begins with TO and ends with END. instructions have line numbers. Definitions are retained for later calls. Procedure names in TO and editing commands are not quoted. |
| A74-002 | pp.7–9 §3 | Support title and numbered-line editing, replacing/inserting/deleting lines, and printing one line or the title. Editing an existing procedure differs from starting a new definition. Preserve the manual's EDIT TITLE/LINE and PRINTOUT TITLE/LINE forms and abbreviations. |
| A74-003 | pp.10–12 §4 | Values include words, numbers and lists. A quote introduces a literal word. brackets delimit literal lists. colon names a value. Word/list construction and selection preserve the distinction between a character in a word and an element in a list. Empty inputs need operation-specific handling. |
| A74-004 | pp.12,62–64 §§4,15 | FIRST/LAST select an outer element or character. BUTFIRST/BUTLAST remove it. COUNT counts outer elements or characters. SENTENCE concatenates list elements and converts word inputs to one-element lists. WORD concatenates words. LIST preserves each input as one element. FPUT/LPUT insert at front/end. the last input must be a list. Parenthesized variable-input forms are supported where indexed. PRINT omits outer list brackets, retaining inner brackets. |
| A74-005 | pp.13–15 §5 | REQUEST waits for a line and returns a list. TYPEIN returns a word. TYPE prints without the normal trailing newline. PRINT adds the newline. FPRINT supplies formatted printing. implement its documented format processing rather than substituting host formatting. |
| A74-006 | pp.16–18 §6 | SUM, DIFFERENCE, PRODUCT, QUOTIENT, REMAINDER and comparisons have prefix and documented infix forms. Integer/integer quotient is integer division. floating input enables floating division. Multiplication/division bind before addition/subtraction. parentheses change grouping. Equality/comparison must use Logo values, not host object identity. Negative-division rounding, overflow and complete coercion boundaries still require explicit resolution. |
| A74-007 | pp.19–20 §7 | Support floating point and INTEGER conversion. INTEGER discards the fractional part as illustrated. Do not replace the historical numeric profile with arbitrary host precision without declaring a difference. RANDOM has no input. NUMBERP, WORDP and LISTP classify values as documented. |
| A74-008 | pp.21–24 §8 | DEFINEARRAY/DEFAR declares one-, two- or three-dimensional arrays, with the array name followed by dimension sizes. Indices start at zero. GET reads an indexed cell. STORE writes one. ASIZE reads dimensions and SETASIZE changes them as documented. Array names are quoted literal names in examples. Array contents cannot be persisted with WRITE. Do not treat arrays as lists. |
| A74-009 | pp.25–28 §9 | MAKE takes name and value. colon is an abbreviation for THING. Input names are local to each call. LOCAL introduces locals. Name lookup can see a caller's local name. locals cease to exist on return. This is dynamic visibility, not lexical closure capture. MAKE modifies the visible binding. document unbound-name creation and duplicate-local details before implementation. |
| A74-010 | pp.29–30 §10 | GO changes the next numbered line. STOP ends the current procedure without a value. OUTPUT returns a value and exits. TOPLEVEL exits to console. A procedure that reaches END stops. Ordinary commands cannot be substituted for value-producing operations. |
| A74-011 | pp.31–32 §10 | IF consumes a predicate. on false it skips the rest of the current line until ELSE when present. On true it executes that branch and omits the alternative. TEST saves a predicate result for IFTRUE/IFT and IFFALSE/IFF. Each procedure's saved test state is local, so a called procedure's TEST does not destroy the caller's state. This is not a modern bracket-block IF grammar. |
| A74-012 | pp.34–37 §11 | Workspace includes procedures and names. CONTENTS reports contents. PRINTOUT/PO supports ALL, NAMES, PROCEDURES and individual objects. ERASE supports matching categories. TEXT returns procedure text. BURY hides objects from bulk workspace operations. BURIED reports them. ERASE BURY removes burial. Do not silently delete buried definitions on an ordinary ERASE ALL. |
| A74-013 | pp.38–42 §11 | Filing uses WRITE, READ, ERASE FILE, PRINTOUT FILE and an index tree. USE chooses the user tree. CRINDEX creates branches. PRINTOUT INDEX/TREE inspects them. SETINDEX/SETI changes the current root. File paths can be lists. The up-arrow moves toward the parent. Erasing a nonempty index is invalid. WRITE does not save arrays or SNAP objects. |
| A74-014 | pp.42–45 §11 | .OPENW opens for writing from the beginning. .OPENA appends. .FILEP writes a list or executes a named procedure and writes its output. One write emits a line of at most 190 characters. .OPENR opens input. .FILER reads successive lines, returns a blank line at EOF and closes the file. It may execute a procedure name read from a file. .CLOSEF closes the current file. absent file is ignored. LOGIN sets user identity, USE and initialization/mail behavior. READPTR and WRITEPTR support paper tape independently of disk filing. |
| A74-015 | pp.46–50 §12 | Physical TURTLE selects a numbered device. NOTURTLE releases it. FD/BK and RT/LT take numbers in -32768..32767. RT is clockwise, LT counterclockwise. PENUP/PENDOWN control marking. LAMPON/LAMPOFF, TOOT, touch predicates, LIGHT, SWITCH, RELAY and BITOUT address device-specific facilities. LIGHT reports 0..63. switch positions are 0..15. A seeing-eye turtle changes the meaning of motion commands when its eye is enabled. preserve that device mode distinction. |
| A74-016 | pp.51–52 §13 | Display world is 400 by 400 units, centered at [0,0], corners [-200,-200] and [200,200]. Heading zero points up. headings increase clockwise. CLEARSCREEN/CS clears and places the turtle at center pointing up. WIPECLEAN/WC clears without relocating it. STARTDISPLAY 0 uses half-size presentation. 1 uses full-size. NODISPLAY turns the display off. |
| A74-017 | pp.51–55 §13 | Display motion accepts integer and floating inputs. PU/PD change pen state. PENP reports it. WRAP crosses an edge to the opposite side. NOWRAP makes an edge crossing an error. HT/ST alter turtle visibility while preserving drawing. HERE returns [x y heading]. SETTURTLE/SETT sets all three, drawing if the pen is down. HOME is SETT [0 0 0]. XCOR/YCOR/HEADING read state. SETX/SETY/SETXY/SETHEADING update it. |
| A74-018 | pp.53–54 §13 | SNAP returns a reference to the current drawing. DISPLAY draws the referenced snapshot at current turtle position, then moves the turtle to its end. current heading does not rotate the snapshot. WIPE removes all appearances of that snapshot. NEWSNAP excludes existing display content from subsequent snapshots and changes their origin to current turtle position. SNAP values cannot be saved with WRITE and cannot be printed as ordinary text, including inside a list. |
| A74-019 | pp.55–56 §13 | PLOTTER/NOPLOTTER select/release plotter. Display-only commands are ignored by plotter as listed in the manual. plotter numeric range is more restricted. ALSO acquires another device. CNTRL switches command destination among acquired devices. Owning a device does not make it the active destination. |
| A74-020 | pp.57–61 §14 | Music-box operations include NOTE, PM, VOICE, VLEN, MLEN, NVOICES, NOMUSIC, MCLEAR, MUTYO and MUCTRL. NOTE compiles pitch/duration pairs. PM plays and consumes buffered events. VOICE selects 1..4. NVOICES supports 1,2,4, clears storage and resets voice 1. Nominal tick duration changes with voice multiplexing. This specification includes command semantics only. no musical piece is reproduced or generated. |
| A74-021 | pp.65–67 §16 | PAUSE returns to a numbered-level console where local names are visible. CONTINUE/CO resumes at the next line, so PAUSE should be last on its line. Ctrl-G stops. Ctrl-Z pauses. DEBUG toggles error-induced pauses. TRACE reports calls, inputs and outputs. STEP prints each line and waits for return. Ctrl-G stops and Ctrl-Z pauses. ALL and ERASE variants apply to tracing and stepping. |
| A74-022 | pp.68–71 §17 | ERSET names a procedure invoked on errors and Ctrl-G/Z. Its output replaces the usual error message. no output retains the usual message. Errors inside the handler and SYSTEM BUG errors are not recursively handled. ERCLR deactivates the handler. ERRET resumes at a chosen numbered line. ERLIN identifies error line. ERNAM, ERPRO, ERBRK, ERNUM, ERTOK, ERLOC and ILINE expose error context. ERBRK is 1 for Ctrl-G, -1 for Ctrl-Z, 0 otherwise. |
| A74-023 | pp.72–74 §18 | RUN evaluates a list as console source and can itself return a value if the list specifies an operation. Literal quote characters inside the list are semantically significant. Procedures may define and edit procedures. Do not force all RUN results into command-only evaluation. |
| A74-024 | pp.75–78 §19 | BELL rings console bell. CLOCK counts 1/60 seconds. WAIT uses 1/30-second intervals. DATE/TIME return three-element lists. HELLO and GOODBYE restart the workspace. LEVEL reports call depth. PEEK reports status. MAIL/SEND/SYSPR are historical user communication operations. SIN/COS use degrees. |
| A74-025 | pp.76–78 §19 | .TYO/.TYI access named/numbered devices, .CLOSE releases them. .CTYO/.CTYI use the console. CTYOWAIT/TYOWAIT synchronize output. .GUN restarts a specified user's session. .CASES W is not a spelling: the scan indexes `.CASESW`, toggling uppercase conversion. `.ECHOSW` toggles echo suppression. These operations need explicit platform emulation, not direct host privileges. |
| A74-026 | p.79 §20 | Include the separately listed system operations in coverage: .STF, .CTF, .SGCF, .CGCF, .SPNF, .CPNF, .STATUS, .PWRCLR, .RUG, .SETTV, .GCOLL, .EXAMINE, .DEPOSIT, .NODES, .VERSION, .VALUE, .USRTIME. Their PDP-11 core/debugger/garbage-collector observations need source or an explicit compatibility decision. |

## Index coverage register

The index tables on PDF pages 81–84 give primitive spellings, aliases, arities, and output flags. They do not give a complete formal grammar. The groups below include operations other than turtle primitives. Before implementation, make a separate HIS-005 row for each operation.

| Owner | Additional indexed operations/forms to retain | Locator |
| --- | --- | --- |
| A74-004 | FIRST/F, BUTFIRST/BF, LAST, BUTLAST/BL, COUNT, WORD, WORDP, SENTENCE/SE, LIST, LISTP, FPUT, LPUT, EMPTYP | pp.81–84 |
| A74-005 | PRINT/PR, TYPE, FPRINT, REQUEST, TYPEIN | pp.81–84 |
| A74-006/007 | SUM/+, DIFFERENCE/-, PRODUCT/*, QUOTIENT, REMAINDER, EQUAL/=, GREATER/>, LESS/<, INTEGER, RANDOM, NUMBERP, BOTH, EITHER, NOT | pp.81–84. §§6,7,10 |
| A74-008 | DEFINEARRAY/DEFAR, GET, STORE, ASIZE, SETASIZE. PRINTOUT ARRAY/ARRAYS. ERASE ARRAY/ARRAYS | pp.81–84 |
| A74-009/010/011 | MAKE and assignment abbreviation, THING, LOCAL, TO, END, OUTPUT, STOP, GO, TOPLEVEL, IF, ELSE, TEST, IFTRUE/IFT, IFFALSE/IFF | pp.81–84 |
| A74-012/013/014 | CONTENTS, TEXT, BURY, BURIED, ERASE BURY/BURY ALL, PO ALL/NAME/PROCEDURES/TITLE/TITLES/LINE/FILE/INDEX/TREE, ERASE ALL/NAME/NAMES/PROCEDURES/LINE/FILE, USE, WRITE, READ, CRINDEX, SETINDEX/SETI, LOGIN, READPTR, WRITEPTR | pp.81–84 |
| A74-015/019 | TURTLE, NOTURTLE, PLOTTER, NOPLOTTER, ALSO, CNTRL, FTOUCH, BTOUCH, RTOUCH, LTOUCH, LIGHT, LAMPON, LAMPOFF, TOOT, SWITCH, RELAY, BITOUT | §§12–13, pp.81–84 |
| A74-016/017/018 | FORWARD/FD, BACK/BK, RIGHT/RT, LEFT/LT, PENUP/PU, PENDOWN/PD, PENP, WRAP, NOWRAP, HIDETURTLE/HT, SHOWTURTLE/ST, CLEARSCREEN/CS, WIPECLEAN/WC, STARTDISPLAY, NODISPLAY, SNAP, DISPLAY, WIPE, NEWSNAP, HERE, HOME, XCOR, YCOR, SETX, SETY, SETXY, SETTURTLE/SETT, HEADING, SETHEADING | §§12–13, pp.81–84 |
| A74-021/022/023 | PAUSE, CONTINUE/CO, DEBUG, TRACE/TRACE ALL, STEP/STEP ALL, ERASE TRACE/TRACE ALL/STEP/STEP ALL, ERSET, ERCLR, ERRET, ERLIN, ERNAM, ERNUM, ERPRO, ERBRK, ERTOK, ERLOC, ILINE, RUN | pp.81–84 |

Record differences between the index and the main text. Compare output flags and input counts for MAKE, RUN, device waits, and file opening commands. Do not use a possible typing error as a language rule without evidence.

## Required source-based acceptance scenarios

These scenarios are for later checks. They have not been executed.

- A74-006: integer QUOTIENT on positive integers differs from the corresponding floating-input case; grouping distinguishes SUM followed by PRODUCT from explicitly grouped addition.
- A74-009: a called procedure reads a caller-local name; after the caller returns that local no longer exists. A lexical-scope evaluator must fail this distinction.
- A74-011: a callee's TEST does not overwrite the caller's saved condition; IF/ELSE selects only one remainder-of-line branch.
- A74-008: the zero cell is valid, an out-of-range cell is diagnosed, and WRITE does not persist the array.
- A74-016/017: CS restores origin/zero heading; WC preserves position; NOWRAP reports an edge crossing while WRAP crosses to the opposite edge.
- A74-018: DISPLAY after a heading change preserves snapshot orientation; printing a list that contains a snapshot reports an error.
- A74-021/022: PAUSE exposes locals and CO resumes at the next line; handler failure does not recursively invoke itself; Ctrl-G/Z remain distinguishable in ERBRK.
- A74-013/014: nonempty index deletion fails, append preserves old contents, and end-of-file closes input as specified.

## Revision 2 gap and validation disposition

GAP-01: the complete primary text is available locally. The agent examined all page images. Source access is complete. Grammar extraction is incomplete.
GAP-02: the user selected the 1974 profile. Evidence of continuity with 1971 is no longer required.
GAP-03: substantially reduced by A74-001–026, but not closed. Remaining work includes formal grammar and all lexical boundaries, full per-operation HIS-005 rows, numeric precision/overflow and negative division, array initialization/resizing boundaries, format directives, editing/control-character details, initial mode defaults, and index/prose conflicts.
GAP-04–06 remain: platform/device choices and host limits, reference checkout download, and browser access. Physical calibration and PDP-11 core observations cannot be inferred from a modern UI.

Complete requirement review: this revision replaces only USR-004 and its source access assumptions. All previous acceptance and evidence requirements remain. There is no implementation, so no implementation guarantee is removed. Manual examples show possible historical scenarios. They do not prove project behavior. The complete language contract remains INCONCLUSIVE until the listed gaps are closed. The design and implementation gates have not passed.

## Document language requirement

Change ID: LOGO-STE-001. Date: 2026-12-25.

USR-007: Write all project documents in ASD-STE100 English. The user supplied this requirement.
Use short sentences and consistent technical terms. Keep identifiers, commands, formulas, source titles, and diagnostics exact.
Keep supplied historical evidence in its original form. Record technical terms and language review limits.
This language requirement does not change USR-001–006 or the language and interface requirements.
It does not close the semantic gaps or authorize implementation.
The language edit also corrects the index page description to agree with the existing source locators.

The previous document text is retained in the LOGO-STE-001 change record.

## Required platforms

Change ID: LOGO-PLATFORM-001. Date: 2026-12-25.

USR-008: The implementation must build and operate on Windows and Linux. The user supplied this requirement.

PLAT-001: Supply documented build instructions for Windows and Linux. Include the required tools, dependencies, and build commands.
PLAT-002: A clean build must succeed on each supported platform. Record the platform version, processor type, tool versions, commands, and results.
PLAT-003: Run the applicable language and interface acceptance checks on both platforms. The required language behavior must be the same. Record failures and platform differences.
PLAT-004: Do not require tools or services available on only one platform for required operation. Any optional platform feature must have a stated availability limit.
PLAT-005: Specify and check file paths, line endings, text encoding, file access, and keyboard input on each platform. Preserve historical language rules.
PLAT-006: Select supported Windows versions, Linux distributions, processor types, and build tool versions before architecture approval. Installer formats and physical device drivers also remain open decisions.

These requirements add platform coverage. They retain all previous language, evidence, interface, and acceptance requirements.
They do not select an implementation language or authorize implementation.
No build or execution result is available because no implementation exists.

## Preferred implementation and deployment

Change ID: LOGO-PAGES-001. Date: 2026-12-25.

USR-009: Prefer a TypeScript/JavaScript solution that can be deployed through GitHub Pages. The user supplied this preference.
This preference replaces the earlier open language comparison as the current implementation direction.
It does not select a framework, build tool, or supported browser version.

WEB-001: The deployment output must contain static HTML, CSS, JavaScript, and required assets suitable for GitHub Pages.
TypeScript source must be compiled to JavaScript before deployment.
The deployed application must not require an application server to execute Logo.
Build tools can require a development runtime. Visitors must not need that runtime installed.

WEB-002: Execute Logo in the visitor's browser. Retain UI-010's restriction on sending learner content to a service.
Loading site assets from GitHub Pages is separate from sending learner programs for execution.
Do not claim that browser execution makes the hosted site available without a network connection.
Offline use needs a separate decision.

WEB-003: Retain Windows and Linux build and operation requirements in USR-008 and PLAT-001–006.
For this deployment, operation means use through supported browsers on those systems.
A native desktop installer is not required by this preference.
Supported browser versions, operating system versions, and development tool versions remain open decisions.

WEB-004: Check deployment at a GitHub Pages project path, such as /Logo/.
Required scripts, styles, images, and execution resources must load from that path.
Opening and reloading the published entry page must work.
A project path is an acceptance scenario. It does not select a repository or site address.

WEB-005: Document and check the chosen browser file import, export, and storage behavior.
Do not assume unrestricted access to local files, historical devices, or operating system services.
Retain HIS-004, LNG-013–017, UI-007, UI-012, and the A74 device and filing obligations.
Record any missing capability and the proposed compatibility treatment before implementation.
This deployment preference does not remove historical coverage requirements.

WEB-006: Retain interruption, error recovery, and interface responsiveness requirements.
Long Logo execution must not prevent use of the Stop control.
Execution scheduling, state recovery, and response time limits remain design decisions.
Do not use JavaScript numeric behavior as evidence of historical Logo arithmetic.

WEB-007: Before deployment, record a successful production build and hosted acceptance results.
Check the supported browser combinations on Windows and Linux.
Record the build commands, versions, deployment path, asset failures, and runtime failures.
No such check has run because there is no implementation.

Source: GitHub Docs, What is GitHub Pages?, accessed 2026-12-25.
https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages
The source identifies Pages as static hosting for HTML, CSS, and JavaScript.
It also documents repository paths for project sites.

GAP-04 is reduced: the preferred language family and hosting service are now known.
Browser versions, file storage, physical device treatment, resource limits, and exact build tools remain open.
USR-001–008 and all retained historical and acceptance requirements remain in effect.
UI-001–012 retain their proposal status except where a supplied requirement independently applies.
This change does not authorize implementation or publication.
The complete semantic consistency result remains INCONCLUSIVE because GAP-03 is open.

## Required program loading and saving

Change ID: LOGO-FILES-001. Date: 2026-12-25.

USR-010: The user must be able to load and save the programs they create. The user supplied this requirement.
Program loading and saving are required features. They are no longer optional interface proposals.
This requirement promotes the program file capability in UI-007 to required status.
The acceptance criteria below refine the supplied requirement. They do not select browser APIs or storage libraries.

FILE-001: Supply named Load and Save controls that the user can operate with a keyboard.
Load must let the user select a program file from their computer.
Save must let the user export the current program as a file on their computer.
The required capability must work on supported browsers on Windows and Linux through the GitHub Pages application.
Browser storage alone does not satisfy the file save requirement.

FILE-002: Save the complete editable program source. Preserve procedure definitions and source text needed to load the program again.
Use a documented text encoding and file format. Identify the selected Logo profile in the file or documented companion information.
The exact extension, encoding, and metadata representation remain open decisions under UI-007.
Program source saving does not imply saving execution state, drawings, snapshots, arrays, or device state.
Any additional workspace persistence needs a separate specification. Retain the historical WRITE restrictions in A74-008, A74-013, and A74-018.

FILE-003: Loading a program must make its source available for inspection and editing.
Do not execute the loaded program automatically.
Check the selected file before replacing the current program.
An unreadable file, unsupported format, or canceled selection must leave the current source unchanged.
If readable source contains language errors, preserve it for correction and report those errors before execution.
Distinguish file format errors from Logo language errors.

FILE-004: Before loading replaces unsaved source, offer Save, Discard, and Cancel.
Discard must require a deliberate user choice. Cancel must preserve the current program.
Do not replace unsaved source if the requested save is canceled or reports failure.
A Save and Load sequence must allow the user to recover the same program source.

FILE-005: Report load and save failures in clear language. Keep the editable source after a save failure.
Distinguish preparation of an export from confirmed file storage.
Do not claim that a file was written if the browser cannot confirm that result.
The save completion policy must be specified for the selected browser method before implementation.
Automatic browser storage, if added, must be identified separately from an exported program file.

FILE-006: Check these scenarios on supported Windows and Linux browsers:

- Create a program with multiple procedures. Save it, load it in a new session, and compare the source.
- Load a program, edit it, save it, and load the edited version.
- Cancel file selection and confirm that the source is unchanged.
- Choose each unsaved change action and check its result.
- Load an unreadable or unsupported file and confirm that the source is unchanged.
- Load readable source with a language error. Confirm that it remains editable and does not execute automatically.
- Simulate a save failure. Confirm that source remains available and no false success is reported.
- Check the selected encoding with supported characters and both Windows and Linux line endings.

These scenarios are acceptance obligations. They have not been executed.
USR-001–009, the historical requirements, and all other acceptance obligations remain in effect.
This revision does not authorize implementation. GAP-03 still blocks complete semantic validation.
GAP-04 now has a required local file capability. File format, browser versions, and save completion policy remain open.

## Required screen layout

Change ID: LOGO-LAYOUT-001. Date: 2026-12-25.

USR-011: The interface must have the appearance requested by the user: a rectangular canvas with a small turtle initially at its center, a rectangular area for program entry, and buttons to the right of that area to run, stop, and clear the program text.
The user described this as the original Logo screen.
This description supplies the required layout. It does not establish an exact reproduction of a particular historical terminal.
Historical screen details still require evidence from the selected source.

LAY-001: Show a rectangular drawing canvas. In the initial state, show a small, visible turtle at its center.
The turtle must move and turn according to the specified Logo commands during execution.
The initial placement does not constrain the turtle to remain at the center.
Retain the historical coordinate and heading requirements in A74-016. The initial turtle points up.
The exact canvas size, colors, border, and turtle image remain design decisions.

LAY-002: Show a rectangular program editor where the user can enter and edit multiple lines of program text.
Place buttons labeled Run, Stop, and Clear Program to the right of this editor.
Keep these controls visible and identifiable within the supported window sizes.
The relative placement of the canvas and editor, minimum window size, and small window behavior remain open decisions.
Any later responsive layout must preserve this requested right-side button placement unless the user approves a change.

LAY-003: Run starts the program entered in the editor. Stop interrupts program execution.
Retain WEB-006's requirement that Stop remains usable during long execution.
Do not start a second overlapping run of the same workspace.
The entry procedure convention, interruption state, and response time remain open semantic and design decisions.
These controls do not define missing historical language rules.

LAY-004: Clear Program clears the editable program text. Its label and behavior must distinguish it from clearing the canvas or resetting execution.
Before clearing unsaved source, offer Save, Discard, and Cancel, consistent with FILE-004.
Cancel or a failed save must preserve the source. Discard must require a deliberate user choice.
Clearing program text must not itself erase the drawing or reset the turtle.
The availability of Clear Program during execution must be specified before implementation.

LAY-005: Retain the required Load and Save capability in USR-010 and FILE-001–006.
Their placement remains open. They must not replace the three requested buttons.
Supply keyboard access, visible focus, and accessible names for the editor and required controls.
Provide a text description of turtle position and heading for users who cannot use the turtle image.
These accessibility criteria refine the requested layout.

LAY-006: Check the following interface scenarios on supported Windows and Linux browsers:

- Open the application. Confirm a rectangular canvas, a small turtle initially at its center, and a rectangular program editor.
- Confirm Run, Stop, and Clear Program buttons appear to the right of the editor at each supported window size.
- Enter a program. Use Run and confirm the specified execution behavior. Use Stop during long execution and confirm interruption.
- Use Clear Program with saved text. Confirm that the editor is cleared and the drawing and turtle state are retained.
- Use Clear Program with unsaved text. Check Save, Discard, and Cancel, including a canceled or failed save.
- Reach and operate all required controls with the keyboard. Confirm visible focus and meaningful control names.
- Confirm Load and Save remain available in this layout.

USR-011 and the specified layout are supplied requirements. The behavior and accessibility criteria above refine them.
UI-002 and UI-003 are required only to the extent that USR-011 and LAY-001–006 independently require their features.
The source protection and reset distinctions in UI-006 apply to Clear Program as stated above.
Other proposed interface features retain their proposal status.
All previous historical, file, platform, and acceptance obligations remain in effect.
No interface has been implemented or tested. Complete semantic validation remains blocked by GAP-03.

## Requested command and procedure implementation

Change ID: LOGO-CORE-001. Date: 2026-12-25.

USR-012: Implement Logo movement commands, including FD/FORWARD, BK/BACKWARD, and RT/RIGHT, together with user procedures.
The user supplied this requirement and authorized implementation of these capabilities.
The phrase "etc." does not establish a complete command inventory.
LT/LEFT is a proposed companion movement command. Other commands require an explicit inventory before implementation.
Retain the TypeScript/JavaScript and GitHub Pages direction, required screen layout, program file capability, and Windows and Linux requirements.
The request does not by itself establish missing grammar, numeric rules, or historical device behavior.

CORE-001: Treat each specified short and long movement name as an alias for the same operation.
Use the selected historical source to specify arguments, movement direction, heading changes, and error behavior.
A movement implementation must update the displayed turtle and the drawing according to the specified pen state.

CORE-002: Support user-defined procedures. Specify definition syntax, invocation, inputs, name lookup, nested calls, termination, and diagnostics before implementation.
Preserve procedure source through editing, saving, and loading.
Check procedure calls that contain movement commands and procedure calls with inputs.
Do not infer the historical procedure contract from JavaScript function behavior.

CORE-003: Define a finite first implementation inventory and its acceptance checks before coding.
Identify every unsupported feature explicitly. Do not claim complete AIM-313 compatibility for an implementation of a subset.
The current complete-set validation gate remains unresolved. An incremental contract requires an explicit decision about its relation to that gate.
This request supersedes the earlier absence of user authorization for implementation. It does not establish successful semantic validation.

## Core language scope and delivery increments

Change ID: LOGO-CORE-002. Date: 2026-12-25.

USR-013: Implement the original core language behavior. Physical devices and PDP-11 file operations are outside the requested scope. The user supplied this change after the proposal to implement validated subsets.
Browser program Load and Save remain required. They are separate from historical file operations.
This change authorizes core implementation in increments. Validate each increment before coding it.
Complete historical coverage is a future completion criterion, not a prerequisite to the first increment.
Do not claim that an incomplete increment implements the complete core language.

SCOPE-001: Withdraw physical turtle hardware, plotters, music hardware, paper tape, PDP-11 file trees and raw device input/output from required implementation and acceptance coverage.
Retain the display turtle, procedure language, numeric and data operations, variables, control flow, and text output as core language work.
Retain the historical clauses as source records. Their physical and PDP-11 system obligations no longer require implementation.
This scope rule takes precedence over earlier full-device and full-system coverage clauses.

SCOPE-002: The first increment covers FD/FORWARD, BK/BACK/BACKWARD, RT/RIGHT, LT/LEFT, PU/PENUP, PD/PENDOWN, CS/CLEARSCREEN, WC/WIPECLEAN, numbered TO/END procedures with inputs, calls, and STOP.
BACK is the manual's name. BACKWARD is the user-requested additional alias.
Procedure inputs are colon-prefixed names. Lookup searches the current call then callers. END and STOP return without a value.
Definitions can be placed before calls in the same source. Procedure body line numbers must increase. The browser editor also accepts unnumbered body lines as an explicit convenience extension.
Compile the complete source before execution. A syntax error must not erase existing drawing or editable source.
Commands accept numeric literals or colon references to procedure inputs. Unknown commands and unresolved values must produce errors.
Additional expression, variable assignment, data, recursion, return-value, and control features remain required future core increments. Do not silently substitute modern dialect forms.

SCOPE-003: The display starts at [0,0], heading zero up, pen down. CS clears and resets position and heading. WC clears without moving or turning.
The initial display uses the 400 by 400 coordinate world from A74-016.
For the first increment, reject movement beyond the display boundary before drawing that movement. WRAP remains future work. Label this initial NOWRAP mode explicitly.
FD/BACK and RIGHT/LEFT take one numeric input, with the -32768 to 32767 command input range documented on PDF page 46.
Until the historical floating representation is resolved, the first increment accepts integer inputs only and rejects fractional inputs explicitly. This is a coverage limit, not a different claimed historical arithmetic rule.
Render geometry with browser arithmetic. Do not claim bit-for-bit PDP-11 geometry.

SCOPE-004: Use cooperative execution that yields to the browser between bounded command batches. Stop cancels execution while retaining completed drawing and editable source.
Limit procedure call depth and report a host resource limit. Such a limit is not a claim about original machine limits.
No physical-device requirement or missing historical numeric detail blocks this restricted increment.
Numeric profile, complete grammar, and the remaining core inventory must be resolved before their respective increments.

SCOPE-005: Preserve USR-007–012, PLAT, WEB, FILE, and LAY requirements as applicable. Program files use UTF-8 plain text with the .logo extension and the documented AIM-313 core profile. Accept CRLF and LF line endings.
The user explicitly selects a file to load. Loading only edits source. Save exports source and reports export preparation without claiming confirmed disk storage.
For unsaved replacement or clearing, offer Save, Discard, and Cancel. After Save, require explicit confirmation that the user retained the export before destructive replacement.
Disable Load and Clear Program during execution. The editor is read-only during execution. Stop stays available.
The first supported window width is 640 CSS pixels or greater. At smaller widths, allow horizontal scrolling to keep buttons to the editor's right.
Runtime browser and operating-system checks remain required before a deployment claim. Do not publish as part of this work.

The full historical specification gaps remain open for later increments. The first increment is admissible only within SCOPE-002–005.
Requirements consistency is separate from historical completeness and implementation conformance.

## REPEAT extension

Change ID: LOGO-REPEAT-001. Date: 2026-12-25.

USR-014: Implement REPEAT. The user supplied this extension request.
The current source register does not establish REPEAT as an AIM-313 primitive.
This explicit request permits adding it without claiming historical provenance.

REP-001: Accept REPEAT count [commands]. Count is an integer literal or a colon reference to a procedure input.
Evaluate count once when execution reaches REPEAT. Require a nonnegative safe integer.
Zero runs the body zero times. A positive count runs the body exactly that many times unless execution stops or an error occurs.
A negative count is an error before any body effect. Fractional, missing, and malformed inputs are errors.

REP-002: Accept nested REPEAT, multiple commands per body, and bodies that span source lines.
Allow REPEAT in procedures and procedure calls in REPEAT bodies. Resolve input references through the existing dynamic call chain.
The body requires balanced square brackets. Diagnose malformed nesting with a source line before executing the program.
Procedure definitions inside instruction lists are not supported. Existing procedure line-number rules remain in effect.
Limit instruction-list nesting to 128 levels and total execution frame depth to 256. Report these as host limits.

REP-003: Execute loops without expanding the body into a count-sized array.
Yield between iterations even for an empty body, and after executed commands, so the browser Stop control can cancel large loops.
STOP inside a loop exits the current procedure, including loops active within that procedure. At top level it ends the run.
STOP in a called procedure returns to the caller's loop. Browser Stop cancels the entire run and retains completed state.

REP-004: Check a square, zero count, nested loops, a procedure-input count, multiline bodies, STOP at each scope, invalid counts, missing brackets, and cancellation of large empty and nonempty loops.
Retain previous command, source protection, file, layout, platform, and deployment requirements.
SCOPE-002's finite implementation inventory now also includes REPEAT. Other future core operations remain pending.

## Wider layout and combined Run/Stop control

Change ID: LOGO-LAYOUT-003. Date: 2026-12-25.

USR-015: Use more of the browser width for the canvas, with a small outer margin.
Use two button columns to the right of the editor. Reduce the editor and button text sizes.
Change Run to Stop during execution and restore Run when execution ends.

LAY-007: Replace the fixed 760-pixel main width with the available window width, less a 12-pixel margin on each side.
Use a rectangular canvas across this width. Its height adapts to the window height.
Keep the turtle at the center initially. Preserve the existing coordinate range and equal horizontal and vertical drawing scales.
Resizing must retain completed drawing and turtle state.
The canvas and editor remain above and below each other.
The existing 640-pixel minimum supported width and horizontal scrolling rule remain in effect.

LAY-008: Replace the separate Run and Stop buttons with one button.
Show Run while idle, including after completion, cancellation, syntax errors, or runtime errors.
Show Stop while running. The button cancels the current run when it shows Stop.
Do not disable this button during execution. Disable Run during file replacement transactions.
Keep Clear Program below this button in the first column.
Put Load and Save in the second column. Both columns remain to the right of the editor.
This explicitly replaces the separate-button wording in LAY-002 and LAY-006.
The retained UI-003 and LAY-003 functions use this combined control.

LAY-009: Use 13-pixel editor text and 12-pixel button text, smaller than the prior 16-pixel defaults.
Keep visible keyboard focus, native button keyboard operation, clear text labels, and the existing source protection behavior.
No interpreter, program-file, or execution-state semantics change in this increment.

## Compact program editor and clear label

Change ID: LOGO-LAYOUT-004. Date: 2026-12-25.

USR-016: Limit the program editor width to the width of the two-column button area.
Rename Clear Program to Clear Prg. Keep the label on one line without increasing button width.

LAY-010: Use a 216-pixel editor column and a 216-pixel control area beside it.
Retain the existing gap and two equal button columns. The canvas keeps its full available width.
The narrow editor retains horizontal source scrolling and vertical resizing.
This replaces the flexible editor width from the preceding layout. Window minimum-width rules remain in effect.

LAY-011: The program-text clear button displays Clear Prg on one line.
Its action and source protection rules remain unchanged. This label replaces Clear Program in the visible interface requirements, including LAY-002, LAY-004, LAY-006, and LAY-008.
Keep the control area and individual button widths unchanged.

## Corrected program editor dimensions

Change ID: LOGO-LAYOUT-005. Date: 2026-12-25.

USR-017: The user corrected USR-016. Match the editor height to the button-column height, not its width. Add a scrollbar to the program editor.

LAY-012: Replace LAY-010's fixed editor width with the available workspace width beside the 216-pixel control area. Retain the 12-pixel gap and the two button columns.
Set the editor text area height to the height of those columns, excluding the Program label. Align its top and bottom edges with the button area.
Disable manual editor resizing so this height match is retained. This replaces the earlier vertical-resizing provision in LAY-010.
The canvas keeps its full available width. Clear Prg remains on one line.

LAY-013: Show a vertical scrollbar in the program text area. Allow vertical scrolling when source exceeds the visible height and horizontal scrolling for long unwrapped lines.
Retain the text, selection, keyboard editing, source protection, file actions, and Run/Stop behavior. Existing font sizes and supported viewport widths remain unchanged.

## Graphics viewport height

Change ID: LOGO-LAYOUT-006. Date: 2026-12-25.

USR-018: Size the graphics viewport to the browser window height with a small buffer, as with its width.

LAY-014: Replace LAY-007's earlier partial-window canvas height with a graphics area that fills the visible window below the header, leaving approximately 12 pixels at the bottom.
Adapt this height when the browser window changes. Retain a minimum graphics area height of 240 pixels for very short windows, where page scrolling is allowed.
Keep the editor and controls below the graphics area. They can require page scrolling.
Retain the full available graphics width, centered origin, equal drawing scales, coordinate range, and drawing preservation on resize.
This supersedes the earlier 48-percent viewport height and 640-pixel maximum. Editor height and scrolling requirements remain unchanged.

## Fit the complete workspace to the window

Change ID: LOGO-LAYOUT-007. Date: 2026-12-25.

USR-019: Fit the graphics viewport, program editor, and both button columns within the browser window height together.

LAY-015: Replace LAY-014's graphics-only window height. Size the complete main workspace to the available window height with 12-pixel outer margins.
Reserve space for the header, position, compact editor and controls, status, and collapsed command help. Give the remaining height to the graphics viewport.
At window sizes of at least 640 by 480 CSS pixels, show the entire workspace without page scrolling when help is collapsed.
Below those dimensions, allow page scrolling to retain access to controls. Expanded help can also require scrolling.
Retain equal editor and button-area heights, the flexible editor width, two button columns, Clear Prg, editor scrollbars, and Run/Stop behavior.
Keep the graphics area at least 120 pixels high. This replaces the earlier 240-pixel graphics minimum.
Resize the complete workspace with the browser window, preserving drawing, turtle state, and source.

## HOME increment

Change ID: LOGO-HOME-001. Date: 2026-12-25.

USR-020: Implement HOME.

HOM-001: HOME takes no inputs. Set x and y to zero and heading to zero.
Retain the pen state and existing drawing. When the pen is down, draw a straight segment from the previous position to the origin. When the pen is up, move without drawing.
Source: supplied AIM-313, PDF page 54, section 13.4. HOME is equivalent to SETT [0 0 0]. SETT draws if the pen is down. This implements the HOME portion of A74-017.

HOM-002: Accept HOME in main source, procedures, and REPEAT bodies. Reserve HOME as a primitive name. Yield after executing it through the existing cancelable execution interface.
Extend the finite implementation inventory in SCOPE-002 with HOME. Retain all other incremental and platform obligations.

## Complete manual command request

Change ID: LOGO-ALL-001. Date: 2026-12-25.

USR-021: Implement all commands in the supplied AIM-313 manual.
The user made this request after requesting HOME. The scope of the earlier physical-device and PDP-11 operation exclusions requires clarification.
Do not silently interpret this request as permission to invent browser simulations.

ALL-001: Account for each primitive and indexed subcommand in manual-command-inventory.md. Retain aliases, source locators, implementation status, and unresolved source conflicts.
The inventory is a coverage checklist. It does not replace command semantics or establish implementation correctness.

ALL-002: Before each implementation group, resolve its source contract, validate the revised requirements, and test its value, side effect, error, and control-flow behavior as applicable.
Do not mark a name implemented because it parses or produces a generic unsupported-command message.
Keep the existing browser UI, files, platform, source protection, and user-requested extensions.
Report incomplete full-command coverage explicitly. Scope-dependent device and system behavior remains pending clarification.

ALL-003: The user confirmed that the earlier exclusions remain. Implement all remaining language and graphics commands. Retain SCOPE-001's exclusion of physical devices and PDP-11 file operations. Do not implement browser simulations for excluded operations.
Source contracts for each remaining group still require validation. Command-index presence does not settle its semantics.

Scope checkpoint: LOGO-ALL-002 records the confirmed exclusions after the earlier LOGO-ALL-001 checkpoint. ALL-003 is authoritative for the expanded task.

## Elementary graphics increment

GFX-001: Add SETX, SETY, SETXY, SETHEADING, HIDETURTLE/HT and SHOWTURTLE/ST. Sources: A74-017 and AIM-313 PDF pages 52, 54–55.
GFX-002: SETX changes only x. SETY changes only y. SETXY takes x then y. These commands draw from the previous position when the pen is down. They retain heading and pen state. NOWRAP errors leave the position and drawing unchanged.
GFX-003: SETHEADING sets clockwise heading from north. Normalize it to [0,360). Do not move or draw. HT/ST change only turtle visibility. A hidden turtle still draws. New state starts visible. HOME, CS and WC retain visibility.
GFX-004: This increment retains integer literal/input-reference parsing and existing numeric/boundary limits. It does not claim the manual's full floating-point, value-reporter, or WRAP support. Those remain required by ALL-001–003. New primitive names and aliases are reserved. Preserve cancellation between commands and procedure/REPEAT use.

## Highlighted and expanded program editor

USR-022: Add syntax highlighting in the program window. Add a button that opens a larger rectangular overlay with the full program. Add a Minimize button that closes the overlay. Show example Logo programs for different functions in the overlay.
EDT-001: Keep source text editable and exact. Highlight supported commands, procedure names, control words, input references, numbers and brackets. Highlighting is visual only. Do not execute, rewrite or validate source through highlighting. Treat source as text, including HTML characters.
EDT-002: Add Expand beside the program label. Open a modal overlay with a larger editable source area. Show the same complete source in both views. Synchronize edits immediately. Minimize and Escape close the overlay without losing edits. Restore focus to Expand. Scroll long lines and programs in both views. Retain the compact editor height and existing canvas layout.
EDT-003: Provide named examples with short descriptions for movement, procedures with inputs, nested REPEAT, pen controls, absolute position, visibility, and the Christmas tree. Selecting an example does not execute or replace the program. An explicit Use Example action protects unsaved source with the existing Save/Discard/Cancel flow. Cancellation retains the full source in both views. Loaded examples remain unsaved source until export confirmation. Do not clear the drawing on example selection or insertion.
EDT-004: Use the existing source for Run and Save in both views. Keep editors read-only during execution and replacement transactions. Keep example insertion disabled then. Provide Run/Stop in the overlay. Existing Stop, file errors, dirty tracking, Load/Save, and console state remain unchanged. Native keyboard textarea editing and modal focus containment remain available. Highlight layers are hidden from assistive technology.
EDT-005: Use static assets with relative paths and no new network dependency. Each example must compile and finish within the existing NOWRAP boundary and current command profile. Retain Windows/Linux browser and build requirements. Browser evidence on Linux alone does not establish Windows acceptance.

USR-023: The overlay program editor must support automatic indentation, completion of language constructs, and syntax hints.
EDT-006: On Enter in the overlay, indent two spaces per open procedure or instruction-list level. Handle a closing bracket after the caret on its own dedented line. Dedent a standalone END or closing bracket from its preceding context. Tab indents two spaces and Shift+Tab removes up to two leading spaces, including selected lines. Do not reformat loaded files or unrelated lines automatically.
EDT-007: Show completion suggestions for supported commands, aliases, procedure names and colon input references. Typed prefixes filter suggestions. Ctrl+Space opens suggestions explicitly. Up/Down selects, Tab accepts, and Escape dismisses suggestions before closing the overlay. Pointer selection also accepts. Do not use Enter to accept suggestions. Insert TO and REPEAT templates with editable placeholders. Completion does not execute source or imply support for unimplemented primitives.
EDT-008: Show syntax signatures and short input/behavior hints near the overlay editor for the token at the caret and selected completion. Retain native textarea keyboard editing and source synchronization. Suggestions and hint text must be accessible. Keep assistance inactive when read-only and during input-method composition. Minimize/Escape and all EDT-001–005 requirements remain in effect. Assistance changes are normal unsaved edits. Keep this assistance scoped to the overlay.


## Values and expression increment

Change LOGO-VALUES-001 implements an independently sourced part of ALL-001–003. This does not close the full language target. Retain all earlier accepted file, interface, cancellation, platform and scope clauses. Numeric movement inputs remain integers in their existing range. The integer-only argument parser restriction is replaced by expression evaluation for these inputs. Retain literal-integer syntax validation for movement and REPEAT where possible. Full floating-point execution, arithmetic overflow behavior, negative division and duplicate LOCAL semantics remain unresolved and are not implemented by this increment.

VAL-001: Words, integer values and nested lists are distinct from executable command bodies. A quote introduces a literal word through the next whitespace or bracket. Numbers are words as in AIM-313 PDF20 §5.8. Bracketed list literals preserve nested structure and do not evaluate their elements. Empty word and empty list differ. Words are case-insensitive in this profile. PDF10–12 §§4.1–4.3.

VAL-002: Support COUNT, FIRST/F, LAST/L, BUTFIRST/BF, BUTLAST/BL, WORD, SENTENCE/SE, LIST, FPUT and LPUT. FIRST/LAST/BUTFIRST/BUTLAST reject empty words/lists. COUNT counts outer elements or characters. WORD concatenates words. SENTENCE flattens only the outer list level and treats a word as one element. LIST retains each input as one element. FPUT/LPUT require a list as their second input. Support parenthesized variable-input WORD, SENTENCE and LIST. Resolve minimum counts from main text before implementing them. PDF12–14 §§4.3–4.5, PDF62–64 §15.

VAL-003: Support WORDP, LISTP, EMPTYP and EQUAL. Return the Logo words TRUE or FALSE. EQUAL compares nested structure and word content, not JavaScript array identity. Numbers remain words. Do not infer unsupported numeric coercion or floating precision equivalence. PDF17 §5.4, PDF20 §5.8, PDF30–31 §9.1.

VAL-004: Support expression composition for the above reporters, including passing reporter results as procedure inputs or movement/REPEAT inputs. A reporter used as a command must be rejected. A command used where a value is required must be rejected. Compile known syntax errors before drawing. Retain dynamic input lookup, depth limits and cancellation between executable commands. Unimplemented expressions remain explicit errors.

VAL-005: PRINT/PR emits its input and a newline. TYPE emits it without a newline. PRINT/TYPE omit only the outer list brackets and retain nested brackets. FPRINT prints list brackets. A percent sign in a word prints as a space. These behaviors come from PDF10–15 §§4.1–4.5. This corrects the earlier A74-005 description of FPRINT as a format-directive interpreter. The inspected main text defines Full PRINT, with no such format-directive contract. Preserve the earlier wording as history. Show output in an accessible expandable console that does not alter the initial collapsed workspace fit. Output must be text, never HTML. Clear Prg retains output and drawing. Future interactive input and full console controls remain open.

VAL-006: This increment does not implement MAKE/LOCAL, OUTPUT, arrays, general arithmetic, complete input or debugging. It establishes the word/list evaluation boundary used by their later increments. The full core target remains required. Retain integer-literal and safe REPEAT count constraints for existing programs. Host limits and output-resource limits must be explicit rather than causing unbounded browser DOM growth.


VAL-007 (LOGO-VALUES-002 clarification): For this increment, parenthesized WORD, SENTENCE, LIST, FPUT and LPUT accept two or more inputs. Parenthesized PRINT and TYPE accept one or more inputs, separated by a printed space, with one trailing newline only for PRINT. The manual examples establish these cases (PDF14 §4.4, PDF62–63 §15). Smaller variable-input cases remain unresolved historical coverage. This is an explicit partial implementation boundary, not a claim that the manual rejects smaller forms. Preserve VAL-002's historical obligation for any later sourced cases. Limit expression/list nesting to 128. Keep at most the latest 100000 output characters in the browser console and show that older output was removed. This resource policy does not alter the interpreter's emitted text events.


LOGO-VALUES-003 carries VAL-001–007 unchanged after a failed workflow checkpoint. LOGO-VALUES-002 rejected a premature work-plan file before validation. No runtime code was changed. Keep that failure record. The new checkpoint includes those existing artifacts as its starting state. Requirement consistency and the implementation boundary remain unchanged.


## Responsive interface and canvas navigation

Change ID: LOGO-MOBILE-001. Date: 2026-12-26.
USR-024: The user approved a modern interface that works on Android phones, with mouse and touch canvas scrolling, plus and minus zoom controls. These are browser interface features, not historical Logo primitives.

MOB-001: Support widths of 320 CSS pixels and greater. On narrow screens, provide Draw, Code and Output views, with one view shown at a time. On screens at least 960 pixels wide and 600 pixels high, show Code and Draw side by side. Preserve source, selection, editor scroll position, output and drawing when switching views or rotating. Run retains the selected view. Show an unread indicator for new output outside Output.
MOB-002: Keep Run/Stop and a Program menu accessible above the active view. Put Load, Save, Examples and Clear Prg in this menu. Retain existing unsaved-source checks and file behavior. Use controls at least 48 by 48 CSS pixels. Use a neutral background, clear borders, a distinct Run control, sans-serif controls and monospace source. Provide light and dark themes and adjustable editor text.
MOB-003: Provide a full-height Code editor with highlighting, indentation, completion and syntax hints in the main view and overlay. Provide touch controls for brackets, colon, quote, indentation and completion. Retain native textarea editing and input-method composition. Adapt the active area to the visual viewport when the phone keyboard opens. Keep the editing area and Run/Stop reachable; allow internal scrolling and page scrolling on very short screens.
NAV-001: Mouse drag and one-finger touch drag inside the canvas pan the view. Gestures outside the canvas retain normal page scrolling. Provide visible Zoom in, Zoom out and Reset view buttons. Zoom is centered on the visible canvas center, limited to 0.5 through 8 times the fitted scale. Reset view restores fitted scale and centered origin. Provide arrow-key panning and plus, minus and 0 keyboard alternatives on the focused canvas.
NAV-002: Pan, zoom, resizing and view switching affect presentation only. Retain interpreter coordinates, heading, pen, drawing, NOWRAP bounds and execution state. Keep equal axis scales. Retain the selected view transform during Run. Store pan offsets as fractions of canvas dimensions to retain relative position on resize.
MOB-004: Check narrow portrait, landscape, desktop split view, long source, source protection, Run/Stop, output, pointer/touch pan, zoom/reset and keyboard controls. Check Android keyboard, file import/export and TalkBack on a real device before claiming Android acceptance. Keep Windows acceptance open until checked on Windows. Linux emulation is limited evidence.

Replacement rules: MOB-001–003 replace the size, placement, margin, font and minimum-window rules in LAY-001–002, LAY-006–015 and EDT-002. LAY-008's combined Run/Stop behavior and LAY-011's Clear Prg label remain. Native editing, scrollbars and file protection remain. MOB-003 extends EDT-006–008 assistance to the main editor and replaces its overlay-only restriction. MOB-001 replaces VAL-005's expandable console placement with a dedicated Output view, retaining text safety and limits. Retain Expand/Minimize and all other EDT behavior. All language, historical evidence, platform, file, scope and future-core obligations remain unchanged. Earlier revisions above remain historical where explicitly replaced.

## Layout rollback

Change ID: LOGO-LAYOUT-REVERT-001. Date: 2026-12-26.
USR-025: The user rejected the responsive layout and requested a rollback. Restore the interface from commit 55a6fc2. Withdraw USR-024 and MOB-001–004/NAV-001–002 from the current implementation contract. The preceding section remains a historical revision. Its replacement rules no longer apply. The earlier LAY, EDT and VAL layout and assistance clauses apply again. Restore the compact editor, button columns, expanded editor assistance and expandable output. Remove the new view, theme, touch-tool and pan/zoom controls. Retain the language implementation, browser Load/Save, unsaved-source protection, drawing, cancellation and platform obligations. Keep the separately requested document move to docs/spec.md and docs/architecture.md. No new language behavior is selected.

## Continuous canvas and shared interpreter session

Change ID: LOGO-SESSION-001. Date: 2026-12-26.
USR-026: The user approved the continuous canvas, lower `?` prompt, small Run/Stop/Load/Save icons, filename, shared procedure workspace, prompt completion, EDIT overlay, transparent blurred editor and complete session Reset. The user authorized implementation after the proposed interaction rules and consistency corrections.

SES-001: Show one continuous graphics surface. Remove the permanent source panel and button columns. Overlay the prompt near the bottom of this surface. Put compact Run, Stop, Load, Save, Edit and Reset controls in a corner and the filename in another corner. Icons have accessible names, tooltips, visible focus and hit areas at least 40 CSS pixels. Keep all controls reachable at 640 by 480; smaller windows allow internal scrolling. Retain centered origin, equal scales, NOWRAP bounds, drawing and state on resize. Pan/zoom and the withdrawn mobile design remain outside this increment.
SES-002: Enter at `?` executes the complete prompt command against active procedures and the current turtle state. Shift+Enter inserts a newline. Run applies valid program edits and executes only the program's top-level commands. Commands are serialized. Stop cancels the current execution and retains definitions, source and completed drawing. An error returns control to the prompt and retains completed effects. Known compile errors have no execution effects. The prompt does not implicitly clear the drawing or replay earlier top-level commands.
SES-003: Keep one program draft and one last-valid active program. Apply validates the complete draft before replacing active definitions together. Invalid edits retain the draft, old active program and drawing. Close/Escape retains the draft without applying it, then focuses the prompt. Run performs Apply before execution. Changes not applied and Unsaved changes are distinct visible states. Editing is read-only during execution or a replacement transaction. Apply, Load, new prompt requests, Run and example insertion are blocked then; Stop and Reset remain available except during an open confirmation transaction.
SES-004: Bare EDIT opens the complete program draft. EDIT name and ED name select the already active named procedure in that same draft; unknown names and primitive names fail without opening another draft. An optional bare ED is the same browser shortcut as bare EDIT. Names are unquoted. No separate procedure copies exist. If the draft has removed that procedure, open the same draft and report that its active definition is absent there. END remains the source definition terminator. Native overlay close is not a Logo END command.
SES-005: AIM-313 PDF page 6 §3.1 defines EDIT/ED with one existing procedure name and prohibits a primitive name. The index on PDF81 lists EDIT, EDIT LINE and EDIT TITLE separately. Bare EDIT/ED, selecting source in a modal, Apply and draft transactions are browser extensions approved here. Full terminal edit-buffer commands, programmatic EDIT, immediate numbered-line editing and interactive line-by-line TO mode remain future historical core work. Do not claim them implemented. At the prompt, the TO completion inserts a complete template; submitting a TO-led draft opens it in the editor for Apply, without installing it or executing it. Protect unsaved source before replacing that draft. Missing or invalid source stays editable in the overlay.
SES-006: Prompt completion uses implemented primitives, aliases and current active procedures with their inputs. It must not use inactive draft definitions or expose procedure-local input references as top-level values. Overlay completion uses its draft. Prefix typing, Ctrl+Space, Up/Down, Tab and Escape retain EDT-007 behavior; Enter at the prompt executes rather than accepting a suggestion. Suggestions never execute code. Suppress assistance during composition and read-only states. Use safe text for suggestions and output. EDIT/ED suggestions are prompt-only browser commands. Current TO/REPEAT templates remain available.
SES-007: Show recent prompt commands, emitted text and errors above the prompt within the continuous surface. Allow access to older output through internal scrolling and expansion. Keep at most 100000 output characters and show truncation. Keep at most 100 prompt history items for Up/Down recall when suggestions are closed and the caret is at a boundary. Keep text output distinct from status diagnostics. The initial console is compact and does not displace the drawing surface.
SES-008: Load decodes UTF-8 plain text and validates it before committing replacement. Protect unsaved draft with Save/Discard/Cancel. A successful Load atomically replaces the draft, active definitions, loaded baseline and filename. It does not execute top-level commands or clear drawing, output or turtle state. Invalid, unreadable or cancelled Load retains those values. This explicitly replaces the former behavior of loading invalid files for editing. Save exports the exact current draft under the loaded filename (or program.logo). Warn when exporting unapplied edits. Export preparation is not proof that a file was saved; retain the existing saved-file confirmation before protected replacement. Saving does not Apply. Use an explicit saved-file confirmation to change the saved baseline. Replacement cancellation retains source and active definitions even if a separate Save was confirmed.
SES-009: The overlay shows the full draft, syntax colors, indentation, assistance, examples, Apply, Run, Stop and Close. Its background has slight transparency and backdrop blur. Text and controls remain sharp and readable. Use an opaque background if blur is unavailable or reduced transparency is requested. The viewport remains visible beneath the overlay. Native dialog focus containment and Escape dismissal apply; dismiss completion before closing the overlay.
SES-010: Reset session is a separate button available during execution. If draft source is unsaved, first offer Save/Discard/Cancel; cancellation does not stop or change the session. After approval, cancel the current generation and clear procedures, draft, active source, filename, input, output, history, selections, hints, dirty/applied state and drawing. Close the editor, restore the initial visible turtle at (0,0), heading 0, pen down, and focus `?`. Reset does not delete downloaded files. An already running program can progress while the confirmation is open; cancellation itself has no effect on execution.
SES-011: At initial page load, keep the existing example source as a clean draft and install its valid definitions without executing its top-level instructions. Filename is Untitled. Reset instead creates an empty clean session. Keep memory for the current page session only. Do not add persistent storage or a network dependency. Browser extensions do not change existing Logo value, procedure-call, movement, execution-depth or numerical rules.
SES-012: Check active procedure retention across prompt calls; invalid Apply/Load isolation; source/active/saved distinction; completion freshness; EDIT selection and errors; closing drafts; prompt composition; Run/Stop; Reset success/cancellation during execution; example/file source protection; text safety; resize; transparency fallback; keyboard focus and compact layout. Run the automated suite, static build and focused Linux browser checks. Windows acceptance remains required and open until checked there. Keep historical terminal, full-core and other platform gaps explicit.

Precedence: USR-026 and SES-001–012 replace the current layout/control placement and compact-editor dimensions in LAY-001–015, USR-025's restored-layout placement, EDT-002's dual views and focus target, EDT-004's combined Run/Stop placement, EDT-008's overlay-only assistance, and VAL-005's expandable-console placement. Separate Run and Stop replace combined-control rules. SES-008 replaces source-only/invalid-file Load behavior and fixes saved-baseline confirmation. Retain EDT-001,003,005–008 except for those explicit changes. Retain text safety, source protection, cancellation, drawing rules, static deployment, language subsets, historical evidence, excluded devices/files and Windows/Linux obligations. USR-025's withdrawal of MOB/NAV remains. Earlier clauses remain historical where replaced; unknown historical language behavior remains open rather than selected by this browser contract.

## Prompt height and visible window, 2026-12-26

Origin: the user's next UI update request. These are browser interface requirements.
USR-027: Reduce the `?` text editor height to the input text font height plus a small buffer. Fit all screen elements inside the visible browser window. Remove examples from the overlay editor window.

UIF-001: Give the prompt one visible text line plus a small vertical buffer. The buffer size is an implementation choice. Retain Enter execution, Shift+Enter newlines, exact command text, composition, completion and history. Scroll multiline input inside the prompt without increasing its outer height.
UIF-002: Size the drawing surface and workspace to the visible browser window. Do not force page overflow through fixed minimum workspace dimensions. Keep the toolbar, filename/status, prompt, output control and position status inside that window. Expanded output, long text and suggestions use bounded internal scrolling. Retain the 640 by 480 control access requirement and 40 CSS pixel icon targets. Smaller windows may use internal scrolling to keep controls reachable. Resize changes presentation only; preserve drawing, state and equal coordinate scales.
UIF-003: Remove the example selector, descriptions and insertion action from the overlay. Give the source editor the available overlay width. Keep the overlay and its Apply, Run, Stop and Close controls inside the visible window. Use internal scrolling for source, hints and long messages. Retain exact draft text, highlighting, indentation, completion, modal focus, source protection and transparency fallback. Keep the initial clean example source required by SES-011.
UIF-004: Check prompt line height and multiline scrolling, window fit with collapsed and expanded output, long filenames/messages, suggestions and the open editor. Check resize and short/narrow windows, retained keyboard actions and source state. Run the existing automated suite, build and focused Linux browser checks. Windows acceptance remains required and open until checked there.

Precedence: USR-027 and UIF-001–004 replace the prompt height and overflow choices in SES-001, the example UI in SES-009 and EDT-003, and the related example-insertion checks in SES-012 and EDT-004. They replace the overlay example request in USR-022. They do not withdraw the static example data or initial source in SES-011. Retain all other active clauses, the historical baseline, scope exclusions, platform duties and open acceptance gaps. Earlier revisions remain above. No language behavior changes. Supplied requirements: USR-027. Assumed requirements: none.

## Translucent, resizable command pane

Change ID: LOGO-PANE-001. Date: 2026-12-26.
USR-028: Make the output and command pane translucent. Remove the Output button. Allow pane resizing from its edges when the mouse is near them. Change the initial message to `Ready. Enter a command.`

PAN-001: Show the drawing through the pane background. Keep text and controls readable. Use an opaque background when reduced transparency or forced colors is active.
PAN-002: Remove the Output button. Keep output text, history, truncation notices and internal scrolling. Resize the pane to obtain more output space. The initial status text is exactly `Ready. Enter a command.`
PAN-003: Show a resize cursor near each outer edge and corner. Pointer dragging changes pane width or height from the selected edge. Stop resizing on release or cancellation. Keep ordinary text selection and prompt interaction outside the edge area. Provide a keyboard method to resize the pane. Bound resizing to the available workspace below the header. Keep the pane and toolbar inside the visible window, including after a window resize. On small windows, use internal scrolling to retain access to prompt and output. Resizing changes presentation only and retains command text, source, output, drawing and turtle state.
PAN-004: Check edge and corner dragging, release and cancellation, keyboard resizing, viewport bounds, window resizing, translucency and its fallback. Check exact initial status, absence of the Output button, output scrolling and retained command/session behavior. Run the automated suite, static build and focused Linux browser checks. Windows acceptance remains required and open until checked there.

Precedence: USR-028 and PAN-001–004 replace the Output control and fixed expansion mechanism in UIF-002, UIF-004, SES-007 and VAL-005. Expansion now uses pane resizing. They retain output limits, text safety, prompt line height and the other active requirements. No historical language rule changes. Supplied requirements: USR-028. Keyboard access, bounds and fallback refine the supplied interface request. Assumed language requirements: none.

## Command entry focus appearance

USR-029: Remove the highlighted border from the command entry field. The text caret identifies the active field.

FOC-001: The `?` command textarea has no focus outline, highlighted border or focus shadow. Keep its visible native text caret, keyboard focus, editing, completion and execution. Retain focus indicators on other controls and the source editor. This is a specific exception to earlier general visible-focus appearance rules for the command textarea only. All other active requirements remain. No language behavior changes. Check focused and unfocused styles, actual focus and command input in Linux Chrome. Windows acceptance remains open.

## Compact session toolbar

USR-030: Remove the top-right Edit icon. Use one Run/Stop button. Show Run when idle and Stop during execution. Offer alternative import/export icon designs. Make the toolbar icons smaller.

TBR-001: The session toolbar has one execution button, import, export and Reset. The execution button shows Run while idle and Stop while any program or command runs. Its label, tooltip and action match its state. Run uses the existing apply-and-run transaction. Stop retains completed effects and procedures. Restore Run after completion, Stop, error or approved Reset. Keep the button disabled during source confirmation transactions. Keep the overlay Run and Stop controls and their earlier rules.
TBR-002: Remove the toolbar Edit button. Keep editor access through existing EDIT/ED commands and definition entry. Retain modal focus, Apply, source protection and all editor features. Use smaller toolbar glyphs and smaller button boxes with keyboard access, accessible names and visible focus. Toolbar button targets may be smaller than the earlier 40 CSS pixel requirement. Keep them at least 32 CSS pixels. Other controls retain their earlier sizes.
TBR-003: Offer import/export icon alternatives for user selection. The selected design changes appearance only. Retain browser Load and Save operations, local file validation, exact source, saved confirmation and cancellation. Do not add import/export formats or actions through this change.
TBR-004: Check the idle, running, stopped, completed, failed and confirmation states of the shared button. Check prompt execution and overlay execution, editor access without an Edit icon, smaller controls, chosen file icons, source safeguards and visible-window fit. Run the existing automated suite, build and focused Linux browser checks. Windows acceptance remains required and open.

Precedence: USR-030 and TBR-001–004 replace the separate top-right Run/Stop and Edit controls in SES-001, SES-003, SES-012 and related layout clauses. They replace only the toolbar 40-pixel target minimum in SES-001 and UIF-002. Retain the other active clauses, command pane, command focus exception, historical baseline, excluded devices/files, static deployment and platform duties. No Logo language rule changes.

## Always-visible header title and collapsible narrow toolbar

USR-031: Keep the `LOGO` title on the top left always visible. When the width becomes too small, collapse the toolbar icons into one expandable button on demand.

HDR-001: Keep the `LOGO` heading (`h1` text `LOGO`) visible at the top left of the workspace header at all supported viewport widths and heights, including narrow (`<= 620px`) and short (`<= 360px`) viewports. Remove CSS rules that hide `.identity h1`. The subtitle `AIM-313 subset` may hide at narrow widths (`<= 750px`). Keep the `LOGO` title on the left and the toolbar on the right of the top header row without overlap or horizontal clipping. Keep filename and source-status labels readable inside the header.
HDR-002: When viewport width is `<= 480px`, collapse the four toolbar action buttons (`Run/Stop`, `Import`, `Export`, `Reset`) behind one expandable toggle button (`aria-expanded="false"`, `aria-controls="toolbar-actions"`). Activating the toggle button expands the four action buttons on demand (`aria-expanded="true"`). Activating the toggle button again, pressing `Escape`, or clicking outside collapses the expanded actions. Above `480px`, show the four toolbar buttons inline and hide the toggle button. Keep 32 CSS pixel minimum button boxes, 18 CSS pixel SVG glyphs, accessible names, keyboard access and visible focus indicators (`TBR-002`). Retain all `TBR-001`–`TBR-003` execution, file, confirmation and Reset behaviors.
HDR-003: Check `LOGO` visibility, non-overlap and toolbar expand/collapse behavior across desktop (`1280x900`), `640x480`, narrow (`480x480`, `360x480`, `320x240`) and short (`640x320`, `640x200`) viewports in automated checks and Linux Chrome. Windows acceptance remains required and open.

Precedence: USR-031 and HDR-001–003 replace the narrow and short viewport hiding of `.identity h1` in UIF-002 and earlier layout rules, and refine TBR-001–002 for narrow-width toolbar collapsing. Retain all other active clauses, command pane, command focus exception, historical baseline, excluded devices/files, static deployment and platform duties. No Logo language rule changes.

## Arithmetic, math, and logic

USR-032: Implement AIM-313 arithmetic, math, and logic primitives and infix operators.

MTH-001: Support integers (`-2147483647` through `2147483647`) and floating-point numbers (decimal notation containing `.` and exponential notation `<mantissa><E|N><int-exponent>`, within finite host bounds). Numbers remain Logo words (`AIM-313` 5.8) so word operations accept numbers and numeric words work in arithmetic. Out-of-range numeric words remain words and are rejected by arithmetic (`NUMBERP` returns `FALSE`).
MTH-002: Implement prefix reporters `SUM` (`2V`), `DIFFERENCE` (`2`), `PRODUCT` (`2V`), `QUOTIENT` (`2`), `REMAINDER` (`2`), `INTEGER` (`1`), `RANDOM` (`0`), `SIN` (`1`, degrees), and `COS` (`1`, degrees), plus infix `+`, `-`, `*`, `/`, `\`, and unary `-`. Operator precedence is: parentheses `( ... )` > unary `-` > `*`, `/`, `\` (left-to-right) > `+`, `-` (left-to-right) > `<`, `>`, `=` (left-to-right) > prefix calls. Integer `/` and `\` compute truncated quotient and remainder and reject divisor `0`. Floating-point `+`, `-`, `*`, `/` yield floating-point results; `\` requires integer operands. Parenthesized `(SUM ...)` and `(PRODUCT ...)` accept one or more inputs. `RANDOM` outputs a single-digit integer `0` through `9`. `INTEGER` truncates toward zero within integer bounds.
MTH-003: Implement `GREATER` (`2`, infix `>`), `LESS` (`2`, infix `<`), and infix `=` alongside `EQUAL` (`2`). `<` and `>` require numeric inputs and reject non-numbers. `=` and `EQUAL` compare any two Logo objects.
MTH-004: Implement `NUMBERP` (`1`), `BOTH` (`2`), `EITHER` (`2`), and `NOT` (`1`). `NUMBERP` outputs `TRUE` for valid in-range numbers and `FALSE` otherwise. `BOTH`, `EITHER`, and `NOT` require `TRUE` or `FALSE` inputs and reject other values.
MTH-005: Retain movement, setter, and `REPEAT` integer/range checks (`-32768`..`32767` and nonnegative safe integers) when inputs are computed by arithmetic expressions. Add the new primitives to syntax highlighting and completion.
MTH-006: Check integer/float parsing, `E`/`N` exponential notation, operator precedence, unary minus, `/` and `\` semantics, division by zero, `(SUM ...)` / `(PRODUCT ...)` variable arity, `RANDOM`, `INTEGER`, `SIN`, `COS`, `<`, `>`, `=`, `NUMBERP`, `BOTH`, `EITHER`, `NOT`, numbers-as-words, and error cases in automated tests, build, and Linux Chrome. Windows acceptance remains required and open.

Precedence: USR-032 and MTH-001–006 extend VAL-001–007 and CORE-001–003 with AIM-313 arithmetic, math, and logic. Retain all active UI, file, session, excluded-device/file, and platform requirements.

## Conditional branching (`IF`, `ELSE`, `TEST`, `IFTRUE`, `IFFALSE`)

USR-033: Implement AIM-313 conditional branching: `IF`, `ELSE`, `TEST`, `IFTRUE` (`IFT`), and `IFFALSE` (`IFF`).

CND-001: Implement `IF` (1 input) and `ELSE` (0-input delimiter) per `AIM-313` section 9.2(a) (pages 31–32). `IF` evaluates its input (requiring `TRUE` or `FALSE`; other values fail at runtime). If `TRUE`, execute the rest of the current source line (or parenthesized `(IF ...)` group) up to a matching `ELSE` on that line, if present, and skip the `ELSE` branch. If `FALSE`, skip the then-branch and execute the `ELSE` branch if present. Support optional noise word `THEN` immediately after the `IF` condition and stacked/nested `IF`–`ELSE` pairs on a line.
CND-002: Implement `TEST` (1 input), `IFTRUE` (`IFT`, 0 inputs), and `IFFALSE` (`IFF`, 0 inputs) per `AIM-313` section 9.2(b) (page 32). Each procedure/top-level call frame has a local test box initialized to `FALSE`. `TEST` evaluates its input (requiring `TRUE` or `FALSE`) and updates the current call frame's test box. `IFTRUE` executes the rest of the current line when the local test box is `TRUE`; `IFFALSE` executes the rest of the current line when the local test box is `FALSE`. Subprocedure `TEST` calls do not affect the caller's test box. `REPEAT` blocks share their enclosing procedure/top-level call frame's test box.
CND-003: Reserve `IF`, `THEN`, `ELSE`, `TEST`, `IFTRUE`, `IFT`, `IFFALSE`, and `IFF` as command/keyword names so they cannot be used as procedure names. Add them to syntax highlighting and completion.
CND-004: Check `IF` / `ELSE` / `THEN`, stacked `IF`–`ELSE` pairs, `(IF ...)` parenthesized forms, `TEST` / `IFTRUE` / `IFFALSE` default `FALSE`, subprocedure test-box isolation, `STOP` inside a conditional branch, and non-boolean error cases in automated tests and build. Windows acceptance remains required and open.

Precedence: USR-033 and CND-001–004 extend CORE-001–003 and MTH-001–006 with AIM-313 conditional execution. Retain all active UI, file, session, excluded-device/file, and platform requirements.

## Overlay close icon and Save file picker

USR-034: Keep only one Close icon button in the right corner of the overlay editor, and open a file browser on Save to choose a filename and folder.

EDX-001: Remove `Apply`, `Run`, and `Stop` buttons from the overlay editor header (`.editor-actions`), leaving only the `#minimize` Close button with an `X` SVG icon (`title="Close program editor"`, `aria-label="Close program editor"`). Retain `Escape` and `#minimize` closing the overlay without applying changes, and retain the main toolbar `Run / Stop` button for applying and running the draft.
EDX-002: When `#save` is activated, use `window.showSaveFilePicker` when available so the user can choose a filename and folder (`suggestedName` defaults to `session.filename || 'program.logo'`). Write `session.draft` to the chosen handle, confirm the saved baseline and update `session.filename` on completion, and treat `AbortError` cancellation as a clean cancel. When `window.showSaveFilePicker` is unavailable, fall back to blob download and the `#retained` confirmation dialog.
EDX-003: Check in automated tests, build, and Linux Chrome that `.editor-actions` contains only `#minimize` with an SVG icon, that closing retains the draft, and that `#save` uses `showSaveFilePicker` when available and falls back when absent. Windows acceptance remains required and open.

Precedence: USR-034 and EDX-001–003 replace the overlay `Apply`, `Run`, and `Stop` buttons in SES-006 and TBR-001, and extend SES-008 and TBR-003 for native file-picker saving when supported. Retain all other active UI, file, session, language, and platform requirements.

## Always-collapsed default toolbar

USR-035: Keep the top-right toolbar icon bar collapsed by default behind its expandable toggle button at all viewport sizes.

TBC-001: Collapse `.toolbar-actions` by default at all viewport widths behind `#toolbar-toggle` (`aria-expanded="false"`). Activating `#toolbar-toggle` expands `.toolbar-actions` (`aria-expanded="true"`) as a floating row below the toggle button. Activating `#toolbar-toggle` again, pressing `Escape`, or clicking outside collapses it. Remove the `480px`-only breakpoint restriction and the `matchMedia` auto-collapse listener for inline mode.
TBC-002: Check in automated tests, build, and Linux Chrome across `1280x900`, `640x480`, `360x480`, and `320x240` that `#toolbar-toggle` is visible and `.toolbar-actions` is collapsed by default, expands on click, and collapses on `Escape` and outside click, while `LOGO` stays visible at the top left. Windows acceptance remains required and open.

Precedence: USR-035 and TBC-001–002 replace the `> 480px` inline toolbar rule in HDR-002 and refine TBR-001–002. Retain all other active UI, file, session, language, and platform requirements.


## Bracketed IF browser extension

USR-036: Support IF condition [commands], as requested by the user.
BIF-001: After the Boolean condition and optional THEN, a square bracket opens an instruction body. Execute that body only for TRUE. For FALSE, skip it. Continue commands after the closing bracket in either case, unless STOP, cancellation or an error exits execution. Support empty, nested and multiline bodies, calls and REPEAT. STOP exits the enclosing procedure, as before. Require balanced brackets and retain the 128 nesting and 256 execution-frame limits.
BIF-002: Retain line-based and parenthesized IF, THEN, ELSE, TEST and call-local test state. This increment adds the one-body bracket form only. An ELSE attached to that form is not supported. A line-based enclosing IF can still own its matching ELSE. Do not infer two-body IF or IFELSE syntax.
BIF-003: Check TRUE/FALSE, following commands, nesting, multiline bodies, procedure STOP, invalid predicates, malformed brackets, old conditional forms and cancellation. Update assistance and profile documentation. Run automated tests, build and focused Linux Chrome checks. Windows acceptance remains required and open.

This is an approved browser extension, not an AIM-313 historical claim. It extends CND-001 without replacing the historical forms. Retain all other active requirements, source protection, platform duties and scope exclusions. The example token 3A remains invalid numeric input; do not change number syntax.


## Restore overlay Apply

USR-037: Restore the Apply button in the editor overlay.
APL-001: Show a named Apply button beside Close. Apply validates and installs the complete draft without running top-level commands, changing drawing or turtle state, closing the editor, or confirming saved source. Invalid source retains the draft and last valid active definitions and reports the diagnostic. Refresh applied-state labels and active prompt completion after success.
APL-002: Disable Apply during execution or source confirmation transactions. Retain main Run/Stop, Close, source protection, editor assistance and existing Session.apply semantics. Check successful and failed Apply, no execution effects, draft retention and execution locking in Linux Chrome. Run automated tests and build. Windows acceptance remains required and open.

Precedence: APL-001 replaces EDX-001's Close-only header restriction. Overlay Run and Stop remain absent. Retain all other active requirements and scope exclusions. No historical language rule changes.


## Apply icon and matching size

USR-038: Use an icon for overlay Apply and align its size with Close.
API-001: Replace visible Apply text with a check-mark SVG icon. Give Apply and Close equal 32 by 32 CSS pixel button boxes and 18 by 18 SVG glyphs, aligned in the same header row. Retain the accessible name and tooltip Apply program, keyboard focus and all APL behavior and lock states. Check computed sizes, alignment, icon/name and retained Apply behavior in Linux Chrome. Windows acceptance remains open. This refines APL-001 appearance only; all other active requirements remain.


## Remove command prompt completion

USR-039: Do not offer command completion in the command window.
NPC-001: Remove completion suggestions, completion acceptance and completion hints from the ? prompt. Do not install editor assistance on that textarea. Retain native exact-text entry, Enter execution, Shift+Enter newline, composition guards, history, EDIT/ED, TO dispatch and execution/source locks. Tab uses native focus navigation. Retain completion, indentation and syntax hints in the program editor.
NPC-002: Check no prompt suggestions for typed prefixes or Ctrl+Space, Enter execution, Shift+Enter newline, history, composition protection and retained editor completion in Linux Chrome. Run automated tests and build. Windows acceptance remains required and open.

Precedence: NPC-001 replaces prompt completion and prompt syntax-hint provisions in SES-006 and their later retained checks. It does not remove editor assistance or change Logo semantics. Retain all other active requirements, files and scope exclusions.


## Remove duplicate editor hint

USR-040: Remove the smaller-font duplicate hint at the end of the editor overlay.
HNT-001: Remove the static #editor-keys keyboard-help paragraph and its textarea description reference. Retain #syntax-hint, its keyboard-help fallback and context-sensitive syntax hints. Retain editor completion, indentation, keyboard actions and all source/control behavior. Remove styling used only by #editor-keys. Check the single retained hint, valid description reference and editor assistance in Linux Chrome; build the static assets. Windows acceptance remains open. This changes duplicate help presentation only and retains all other active requirements.


## Save status without completion confirmation

USR-041: Remove the Save completion confirmation dialog and show Save status at the left corner.
SAV-001: Remove #retained and its confirmation step. Keep the native save picker and fallback filename dialog as destination selection. After a successful native write and close, update the saved source and filename and show Saved <filename>. in a live status at the top-left header. Retain unapplied-state indication separately. Cancellation and write failure must not mark source saved. Clear stale Save status when source changes or the session is replaced/reset.
SAV-002: For browser downloads, initiate the exact draft download without a completion confirmation and show Download started: <filename>. at the same location. Do not claim disk completion or clear the unsaved baseline for an unconfirmed download. If Save was requested before destructive replacement, retain the current source when only a download could be initiated. The user can later choose Discard explicitly. Retain source protection and the native-picker cancellation/error rules.
SAV-003: Check native success/cancel/failure, fallback without completion confirmation, exact source, top-left status, stale-status clearing and protected replacement in Linux Chrome. Run automated tests and build. Windows acceptance remains open.

Precedence: SAV-001–003 replace the #retained completion-confirmation provisions in SES-008, EDX-002, TBR-003 and SCOPE-005. They retain FILE-005's distinction between export preparation and confirmed storage and all other active language, interface, file and scope requirements.

## USR-042: Optional viewport wrapping

Source: user request, 2026-12-26. Add a setting for wrap on and wrap off.
When wrap is off, drawing and turtle movement continue beyond the viewport.

VWP-001: Add an accessible Wrap checkbox. Default to off. This default is an agent interface choice. Retain the choice during execution and Reset. Disable the checkbox during execution. The choice applies to subsequent motion and position setters.
VWP-002: With Wrap off, retain world coordinates beyond the visible area. Clip presentation at the viewport. Preserve line data outside the viewport until clear or Reset. Do not report a display boundary error. Retain input range errors, command cancellation, heading, pen and visibility rules.
VWP-003: With Wrap on, use the square from -200 to 200 on each axis. Continue a crossing at the opposite edge. Draw separate segments at crossings; do not draw a connecting line across the square. An exact edge endpoint stays at that edge until motion continues outward. Handle corners and repeated crossings. When enabling Wrap outside this square, map coordinates modulo 400 into [-200,200) without drawing. Retain heading, pen and visibility. This coordinate normalization is an agent interface choice.
VWP-004: Setters follow the selected movement mode along the straight line from the old position to the destination. HOME still returns directly to the origin. CS and WC retain the setting. Offscreen drawing can be observed when a line returns into the viewport. Resizing changes presentation only.

Precedence: VWP-001–004 replace the boundary rejection rule in the first increment, GFX-002/004, SES-001 and docs/spec.md. Replace the future-only WRAP restriction for this browser setting. Retain EDT-005's bounded examples. Retain all other active requirements and historical obligations. Wrap off is a user-requested browser extension; it is not historical NOWRAP. No Logo WRAP or NOWRAP primitive is claimed by this increment. Retain earlier requirement revisions above. Full core compatibility and Windows acceptance remain open.

## Names and scope decisions, 2026-12-27

USR-043: The user approved these binding rules during the procedure-results,
control, names, scope and graphics implementation request. These are supplied
project decisions. They are not newly verified AIM-313 claims.

BND-001: LOCAL creates a binding in the current procedure call. The most recent
LOCAL binding of a name is active. It takes precedence over earlier bindings of
that name, including a procedure input. A local binding ends with its call.

BND-002: MAKE changes the most recent visible binding of its name. Search the
current call, then its callers, then global bindings. If no binding exists,
MAKE creates a global binding. LOCAL is the operation that creates local
bindings. Retain the dynamic visibility rule in A74-009.

BND-003: These decisions replace the unresolved binding-creation and duplicate
LOCAL rules in A74-009 and the duplicate-LOCAL gap in the values increment.
They do not establish rules for an unassigned local value, accepted name inputs,
or procedure result errors. Validate those contracts before dependent code.
Retain all other active requirements, browser scope and platform obligations.

### Binding execution contract

BND-004: For this increment, names supplied to MAKE, THING and LOCAL must be
words that match the existing identifier syntax: a letter followed by letters,
digits or underscores. Compare names without case. THING and colon references
use the same lookup. Reject invalid name inputs before changing bindings.

BND-005: A new LOCAL declaration has no value. Reading it reports an error;
it does not fall through to an older binding. MAKE can assign it a value.
A repeated LOCAL declaration replaces the active local binding with a new
unassigned binding. LOCAL at the console reports an error. These are explicit
browser contract choices derived for execution; they are not historical claims.

BND-006: Global bindings persist between commands in the shared browser session.
Reset clears them. A failed command retains changes from earlier commands.
Retain procedure cancellation and execution limits. This increment does not
implement workspace inspection or change the existing source save format.

## Procedure results and control increment, 2026-12-27

USR-044: Continue the authorized procedure results and control implementation.
Source: user request. Historical basis: A74-010, AIM-313 pp.29–30.

RES-001: OUTPUT takes one value. It ends the current procedure call immediately
and returns that value to its caller. Calls used as expressions must produce a
value. STOP and END end a procedure without a value. Report an error when a
value is required but the call ends without one. Do not substitute commands
for value-producing operations. Retain dynamic scope and BND-001–006.

RES-002: TOPLEVEL ends the current execution and returns control to the browser
prompt. It unwinds all active calls, loops and expression evaluation. Retain
completed state changes and global bindings. Discard exited local bindings.
Execution must still yield between commands, including commands in calls used
as expressions, so Stop can cancel recursive or looping value computation.

RES-003: GO takes a line number and changes the next executed line of the
current procedure. Preserve numbered line identity during compilation. A GO
inside a conditional or loop leaves those nested frames and resumes at the
specified procedure line. Resolve missing targets, invalid inputs and console
use before implementing GO. Do not invent those historical error rules.

RES-004: OUTPUT at console level, an unused procedure result and the accepted
GO input domain need source checks before affected implementation. These gaps
do not block independent RES-001 procedure call and result propagation work.
Retain all active file, interface, graphics, scope and platform requirements.
The earlier values increment's OUTPUT exclusion does not prohibit this later
increment. Full core compatibility and Windows acceptance remain open.

### Supported results and control inputs

RES-005: Support GO within a procedure when its input evaluates to an integer
that identifies a numbered source line in that procedure. A transfer starts
at the first instruction on that line. An unsupported input or context reports
a browser diagnostic and does not transfer control. This restriction does not
claim historical error behavior.

RES-006: A command-position procedure call must finish without a value.
A value-position call must finish with a value. Report a browser diagnostic for
a mismatch. Reject OUTPUT at the console before evaluating its input. These
diagnostics define the supported browser subset and leave exact historical
error behavior open. RES-005–006 resolve the implementation boundary in
RES-003–004. Keep the remaining historical questions open for later research.

RES-007: A call evaluates inputs from left to right in its caller before it
creates its own local bindings. A procedure result can supply an input to a
command, reporter or other procedure. Preserve the 256-frame execution limit
and command-level yields across command and value calls. A failed evaluation
retains effects from completed commands.

## Turtle language commands, 2026-12-27

USR-045: Implement the graphics language commands from the current request.
This increment covers turtle state and boundary modes in A74-016–017.
Retain drawing snapshots and display-device operations as separate work.

TUR-001: XCOR, YCOR and HEADING return the current coordinates and heading.
HERE returns a list with those three values in that order. PENP returns TRUE
when the pen is down and FALSE when it is up. Reporters have no inputs and
do not change turtle state. Use the existing browser number formats.

TUR-002: SETTURTLE and SETT take one list of three numbers: x, y and heading.
Use the current setter input range for each value. Accept supported float
syntax. Check the complete list before motion or heading changes. Follow the
active boundary mode for the position change. Draw only with the pen down.
Normalize the heading modulo 360. Retain pen and visibility.

TUR-003: WRAP selects VWP-003. NOWRAP selects bounded motion. A destination
outside the square fails before the command changes the turtle or draws.
Allow an endpoint at an edge within the existing numerical tolerance. A
turtle outside the square when NOWRAP is selected can move to an inside
destination. Selecting NOWRAP does not relocate it or draw. These last two
rules apply to the browser extension for offscreen motion.

TUR-004: Selecting or clearing the Wrap checkbox selects wrap or offscreen
motion respectively and cancels bounded motion. After a language command,
the checkbox shows whether wrap is active. Reset retains the checkbox choice
and clears the NOWRAP override. CS and WC retain the active motion mode.
The checkbox default remains offscreen motion. These are browser integration
rules. VWP-001–004 still define the two checkbox choices. TUR-003 replaces
the earlier restriction against language WRAP and NOWRAP.

## Drawing snapshots

Change LOGO-SNAPSHOTS-001. Source: AIM-313, PDF pages
51 and 53–54, sections 13.1 and 13.3. The local copy in Downloads
matches the SHA-256 in SRC-10.

- SNP-001. SNAP takes no inputs. It returns a reference to the drawing
  on the display at the time of the call. The default start point is the
  center. A program can assign the reference to a name and use it later.
- SNP-002. DISPLAY takes one snapshot reference. It draws a copy at the
  current turtle position and moves the turtle to the end of that copy.
  Keep the orientation of the original drawing. The user selected whole-picture
  translation in all movement modes. Clip the copy at the viewport. Do not
  wrap or reject the drawing when a copy crosses an edge.
- SNP-003. WIPE takes one snapshot reference and removes all appearances
  of that snapshot from the display.
- SNP-004. NEWSNAP takes no inputs. It keeps the current drawing visible,
  excludes that drawing from future snapshots, and sets their start point
  to the current turtle position. The user selected these rules after
  clearing the display. CLEARSCREEN resets the start point to the center.
  WIPECLEAN keeps the current start point.
- SNP-005. Lists can contain snapshot references. SENTENCE can introduce
  a snapshot as one element. A snapshot reference cannot be printed as
  text, including when it occurs in a list. See PDF pages 63–64. Browser Load and Save continue to use source
  text. AIM-313 WRITE is outside the implementation scope.

A snapshot keeps its captured picture independently. WIPE A removes the
original marks captured by A and direct copies of A. It leaves copies
of other snapshots intact, including snapshots that captured copies of A.
DISPLAY draws with either pen state and retains heading, pen state,
visibility, and movement mode. Its endpoint may be outside the viewport.
If the next motion uses WRAP, normalize the start point before applying
that motion. Capture only the part of each line inside the display.
Reset clears drawing, snapshot origin, and bindings. Reject non-snapshot
inputs to DISPLAY and WIPE before either command changes the drawing.

## Berkeley Logo extensions

Change LOGO-BERKELEY-EXTENSIONS-001. The user approved these three
operations and examples. See [Berkeley Logo 6.2](https://people.eecs.berkeley.edu/~bh/docs/html/usermanual.html)
under REPCOUNT, LABEL, and SETLABELHEIGHT. The wxWidgets implementation
in `graphics.c`, `wxTurtleGraphics.cpp`, and `wxterm.c` gives the drawing
position, orientation, pen color, and initial height.

- BER-001. REPCOUNT and its alias `#` take no inputs. They report the
  current iteration of the innermost active REPEAT, starting at 1.
  Procedure calls and RUN can read the active count. When an inner loop
  ends, the outer count applies again. With no active loop, report -1.
  REPEAT with count 0 does not execute its body.
- BER-002. LABEL takes one word or list. It uses PRINT text formatting
  without a final newline or transcript output. It draws horizontal text
  in the pen color, with its lower left at the turtle position. It works
  with either pen state and keeps the turtle state. A snapshot reference
  in the input gives an error before the command draws.
- BER-003. SETLABELHEIGHT takes one positive integer. It sets the target
  font height, including descenders, in turtle steps for later labels.
  Reject other inputs before changing the height. The initial height is
  15. CLEARSCREEN and WIPECLEAN keep the height. Reset restores 15.
- BER-004. Draw labels in the viewport and clip at its edges. Use a
  browser monospace font. Include visible label portions in SNAP.
  DISPLAY keeps their text, height, orientation, and captured clipping.
  WIPE, NEWSNAP, CLEARSCREEN, and WIPECLEAN apply the snapshot and
  drawing rules in SNP-001–005 to labels.
- BER-005. Include two runnable example files and list them with the
  other example programs. Open them with Import. Show the loop count
  in one and varying label height in the other.

The base profile remains AIM-313. These extensions use its REPEAT
control flow and the browser graphics display.

## Array data

Change LOGO-ARRAYS-001. AIM-313 PDF pages 21–24, chapter 6, refine A74-008.
The copy in Downloads matches the SHA-256 in SRC-10. SETASIZE changes
workspace allocation and reinitializes the workspace. It does not change
the shape of an existing array. This correction also applies to the backlog.

- ARR-001. DEFINEARRAY (DEFAR) takes a name, one to three dimensions,
  and a type code. Code 0 is integer, 1 is floating point, and 2 is pointer.
  Each cell initially contains zero. Use parentheses for two or three
  dimensions. STORE takes the name, coordinates, then the value. GET
  takes the name and coordinates and returns the cell value. Use parentheses
  for GET and STORE with more than one coordinate.
- ARR-002. The number of coordinates must match the rank. A coordinate is
  an integer from zero through one less than the dimension length.
  STORE checks all inputs before it changes a cell.
- ARR-003. ASIZE takes an array name and returns its dimensions. This
  increment uses a list in dimension order for all ranks. The manual
  describes the result as dimensions but gives no ASIZE output example.
- ARR-004. Browser limits and type rules for this increment: use the
  existing name syntax and integer range. Use positive integer dimensions
  and allow at most 2600 cell words per session. A pointer cell uses one
  word and a numeric cell uses two. This budget omits historical descriptor
  overhead. Reject an existing array name instead of replacing its contents.
  Integer cells accept integer values. Floating cells accept numeric
  values and use the existing floating result format. Pointer cells accept
  Logo values, including lists and references. A rejected definition
  leaves existing arrays intact.
- ARR-005. Array names are separate from variable names. Retain arrays
  between executions in a browser session. Reset removes them. Import,
  Apply and Save operate on source text and do not serialize array cells.
  SETASIZE, ERASE ARRAY, ERASE ARRAYS, and printing array descriptors
  stay open for the workspace increment.

## Workspace commands

Change LOGO-WORKSPACE-001. AIM-313 PDF pages 34–36, chapter 10, correct
the locator and refine A74-012. PDF pages 21–24 cover arrays and allocation.

- WSP-001. CONTENTS returns a list of visible procedure names. TEXT
  uses a literal procedure name and returns the numbered or unnumbered
  body lines as sublists, without TO or END. The exact list presentation
  is a browser choice. Direct lookup can find a buried procedure.
- WSP-002. PRINTOUT (PO) with a procedure name prints its definition.
  TITLES (also POTS) prints visible titles. PROCEDURES prints visible
  definitions. NAMES prints global names and values. ALL prints the
  NAMES and PROCEDURES results. ARRAY and ARRAYS print descriptors in
  the form NAME SIZE dimensions TYPE type. They do not print cells.
- WSP-003. ERASE (ER) with a procedure name deletes that definition.
  PROCEDURES erases visible definitions. NAMES erases global names.
  ALL combines these two operations. NAME takes a quoted name input.
  ARRAY takes an array name input. ARRAYS deletes all arrays.
  An explicit reference to an absent object gives an error.
- WSP-004. BURY accepts a procedure name or ALL. ERASE BURY accepts
  a name or ALL and removes burial. BURIED returns buried procedure
  names. Burial protects against bulk listing and erasure. It does not
  block direct calls, inspection or deletion. Procedure replacement by
  Apply or Load starts with visible procedures.
- WSP-005. Workspace changes affect active definitions, globals, and
  arrays. They leave the editor draft, saved source, and drawing intact.
  Existing frames finish from their loaded body. A later call to an
  erased procedure fails. Run applies the draft as specified by SES.
- WSP-006. SETASIZE takes an integer word limit from 1 to 11000.
  It clears procedures, globals and arrays, sets the limit, then
  exits to the prompt. Validate the input before clearing anything.
  Reset restores the default limit of 2600. The exact bounds and
  retained browser state are browser choices. This replaces the
  fixed budget and workspace deferrals in ARR-004–005.

## Console input

Change LOGO-INPUT-001. AIM-313 PDF pages 13–15, chapter 4, refine
A74-005. FPRINT means Full Print and retains list brackets. These pages
give no separate format directives.

- INP-001. REQUEST waits for one line and returns a list. The outer
  list needs no brackets. TYPEIN returns FIRST of that list. Blank
  REQUEST returns an empty list. Blank TYPEIN gives the FIRST error.
- INP-002. The browser uses the existing prompt with a > marker while
  it waits. Enter submits the response, including an empty line. The
  response is data and does not become a command or a history entry.
  Recognize whitespace between words and brackets for nested lists.
  Use the browser profile's uppercase conversion. An unmatched
  bracket or more than one line gives an error. The profile allows
  up to 100000 characters and 128 levels of list nesting.
- INP-003. The runner suspends without polling until it receives the
  line. Stop and Reset can cancel the wait. The next run starts with
  no pending response. Preserve interpreter effects completed before
  cancellation, subject to the existing Reset rules.

## Environment operations

ENV-001: CLOCK reports elapsed 60 Hz ticks from application startup. DATE
reports [month day year] in local time with the full year. TIME reports
[hour minute second] in local time with hours in the range 0 through 23.
LEVEL reports the number of active procedure calls. Console level is zero.

ENV-002: WAIT takes an integer from 0 through 32767 in units of 1/30 second.
Execution yields until the interval elapses. Stop and Reset cancel the wait.
Reject invalid input before scheduling any wait.

ENV-003: HELLO and GOODBYE use the SETASIZE workspace restart transition
with the default array capacity. Keep the editor draft and graphics.
End the current run. These commands do not reload the browser.

Source: AIM-313 PDF page 75, section 19.1. The clock origin, local calendar
formats, WAIT input bounds and browser restart policy are profile choices.
Physical console and inter-user commands remain outside this increment.

## Evaluate a list

RUN-001: RUN takes one list. Evaluate its content as Logo source at
execution time. Preserve quotes and nested lists. Resolve procedure
names against the current workspace. Share the current bindings,
turtle, output, and input. In command position execute commands. In
value position evaluate one expression and return its value.

RUN-002: Reject non-lists, snapshots, invalid source, and source longer
than 100000 characters. Retain the execution depth and cancellation
limits. Command lists share the enclosing procedure's STOP, OUTPUT,
and GO behavior. TOPLEVEL exits the run. Dynamic definitions and
edits are a separate increment.

Source: AIM-313 PDF pages 72–74, chapter 18. Explicit parser position,
limits, and sharing of enclosing control are browser profile rules.

## Procedure trace and step

TRC-001: TRACE takes a literal procedure name or ALL. Report entry with
inputs and report values from OUTPUT for selected calls. STEP selects
the same trace reports and prints each procedure source line before it
runs. Enter releases that line. Stop cancels the run. A GO transfer
opens a new step at its target, including a jump to the same line.

TRC-002: ALL selects the procedures in the active workspace at the
time of the command. ERASE TRACE and ERASE STEP take a procedure
name or ALL and remove the corresponding selection. Keep selections
with active procedure records. Abort and return behavior is unchanged.
Reset and workspace restart discard the selections.

Source: AIM-313 PDF pages 66–67, sections 16.3–16.4. Output spelling,
selection lifetime, and use of the browser input prompt are browser
profile choices. Pause and error recovery are separate increments.

## Pause console

PAU-001: AIM-313 pages 65–67 describe PAUSE and CONTINUE/CO.
PAUSE in a procedure suspends it and skips the rest of its current
source line. CONTINUE or CO resumes at the next procedure source
line. PAUSE at the top level reports an error.

PAU-002: The browser uses its existing prompt and Stop control.
A paused prompt accepts Logo commands with access to current local
and global names. A command error leaves the pause active. A standalone
CONTINUE or CO resumes execution. These words report an error in
ordinary execution. Stop cancels the suspended execution. This increment
does not specify DEBUG or the manual's control key bindings.

## Error pause

DBG-001: AIM-313 PDF page 66, section 16.2, defines DEBUG as a command
with no inputs. It toggles error pauses. The browser starts with this
mode off and Reset turns it off. The mode applies to subsequent
executions in the same session.

DBG-002: With the mode on, a Logo runtime error in a procedure reports
the error and opens the paused prompt at that call. CO resumes at
the next direct source row of that procedure. The program skips the
remainder of the failing row and retains completed effects. This
browser profile uses normal error handling for compilation errors,
top-level commands and commands submitted at a paused prompt.
Stop cancels a debug pause. Error handlers and control keys have
separate contracts.

DBG-003: Supply a standalone browser example. Show an error pause,
inspection of a local input and successful continuation.

## Runtime error handler

ERR-001: AIM-313 PDF pages 68–70, sections 17.1–17.3, specify ERSET,
ERCLR, ERRET, ERLIN and ERPRO. ERSET takes an unquoted name of an
existing procedure with no inputs. It selects that handler for the
session. ERCLR removes it. The browser starts and resets with no handler.

ERR-002: An ordinary Logo runtime error invokes the selected handler
once, with access to the failing call's local bindings. A handler that
outputs a printable value replaces the normal error text with that
value. A handler without output retains the original error. Either
result terminates execution. A handler error terminates execution with
that error. A registered handler takes precedence over DEBUG. Browser
Stop, compiler errors and errors in paused prompt commands use their
existing paths. If the handler procedure no longer exists or needs
inputs, report the original error.

ERR-003: ERLIN and ERPRO report the last handled error's numbered row
and procedure name. For an unnumbered row, ERLIN reports the physical
source row. At top level, ERLIN reports the physical source row and
ERPRO reports the empty word. Before a handled error, both reporters
report an error. Inside the active handler, ERRET takes an existing
numbered row in the failing procedure. It exits the handler and resumes
from the start of that row, retaining bindings and completed effects.
Outside that context, ERRET reports an error.

ERR-004: Supply a runnable example of recovery. Historical error codes,
token indices, core addresses, console input history and control keys
remain separate work.

## Procedure definitions during execution

GEN-001: AIM-313 PDF pages 72–74, section 18.2, shows procedures
defining procedures. A numbered procedure row can supply a TO header,
an inner numbered source row, or END. A command RUN can also supply
one of these rows from a list. Only one definition can be open.
Each inner row starts with a label in 1 through 32767. A new row
inserts that label. An existing label replaces that row.

GEN-002: END validates and installs the complete new procedure.
Use the existing compiler and procedures. Reject duplicate titles,
invalid rows, and a second open definition. A generated definition
belongs to the call that opens it, or to the current execution at
top level. Leaving that call or stopping execution discards an open
definition. If END fails validation, discard that candidate. Completed
definitions belong to the active workspace and are available to later
RUN commands and prompt submissions. The browser draft and Save
baseline retain their values. A subsequent Apply or toolbar Run
installs the editor draft under the existing rules.

GEN-003: Keep ordinary RUN commands and value evaluation. Calls to
a name unknown when the enclosing source compiles can use RUN after
installation. Supply a runnable example of a computed procedure.
Existing procedure editing remains a separate increment.

## Editing procedures during execution

PED-001: AIM-313 PDF pages 6–9 and 74 permit a running procedure
to open an existing procedure with EDIT (ED), change numbered rows,
and leave edit mode with END. Support EDIT with one unquoted procedure
name in program source and command RUN. A standalone prompt EDIT
continues to open the browser editor. This increment supports
definitions with numbered rows only. TO and EDIT share the single
open definition rule in GEN-001.

PED-002: In the call that opens the definition or edit, a numbered
source row inserts or replaces the row with that label. ERASE LINE
(ERL) removes an existing row. PRINTOUT LINE (POL) prints the
selected row with its label. PRINTOUT TITLE (POT) prints the TO
header. Line commands take one integer label from 1 through 32767.
Reject a missing label for ERL or POL. These commands can also
operate on a new pending TO definition.

PED-003: Apply GEN-002 validation and lifetime rules to the edit.
END installs the candidate only after successful compilation.
Keep the existing signature, workspace flags and editor draft.
Active calls retain their compiled bodies. Calls made after END
use the revised definition. If an operation removes or replaces the
original procedure before END, reject the edit at END. Until then,
ordinary calls use the installed definition. Staging and conflict
handling are browser rules. Edit buffer operations EDL and EDT,
title changes, and terminal control characters remain open. Supply
a runnable example.

## Fractional relative turtle motion

Change LOGO-FRACTIONAL-MOTION-001 extends the relative motion subset of
A74-017 (AIM-313 PDF pages 51–52, section 13.2). The manual permits integer
and floating-point inputs for these operations.

FMO-001: FORWARD (FD), BACK (BK), RIGHT (RT) and LEFT (LT) accept values
in the numeric format of MTH-001. This applies to direct and evaluated
inputs. The browser retains its existing inclusive input range
of -32768 to 32767. Reject nonnumeric inputs and inputs outside this
range. This replaces the integer-only input rule for these four
operations in GFX-004 and the LOGO-VALUES-001 introduction. The existing
BACKWARD spelling remains available.

FMO-002: A distance input moves the turtle along its current heading
(FORWARD) or in the opposite direction (BACK). A turn input changes its
heading clockwise (RIGHT) or counterclockwise (LEFT), in degrees
modulo 360. Use the fractional part of either input. Preserve the pen,
viewport and boundary rules in GFX, VWP and TUR. A rejected input has no
motion effect.

FMO-003: Check fractional literals and evaluated inputs, the shared
integer domain, and invalid inputs. Check fractional edge crossings
under WRAP and NOWRAP. Check the browser path on Linux and Windows.

## Editor line numbers, prompt completion and Wrap status

Change LOGO-PROMPT-UI-001 specifies browser interface behavior.

PUI-001: Show a line number for each source row in the editor overlay.
Start at 1. Count empty rows and a final empty row. Keep the numbers
aligned during vertical scrolling and visible during horizontal
scrolling. Keep the numbers out of the source and selection.

PUI-002: At the idle ? prompt, use unmodified Tab to complete a
partially entered name at the caret. Match names without case
sensitivity. Use supported instruction and value names in their
syntax positions, active procedure names in call and procedure-name
positions, and current global variable names for colon references in
value positions. Offer TO and EDIT at the start of the prompt.
Do not use inactive editor text or local variables. Leave literal
words, literal lists, comments and input responses alone. An
instruction list uses instruction syntax.

PUI-003: A unique match replaces the name through its end and keeps
the text outside it. Multiple matches can extend the typed prefix to
the longest common prefix. If Tab cannot change the text, use native
focus navigation. Shift+Tab uses native focus navigation. Keep
documented execution, newline, history, composition, and editor
behavior. Completion does not submit or change the active program.

PUI-004: Show Wrap on or off in the status bar at the bottom of the
command widget. Identify bounded NOWRAP when it is active. Track the
same state as the turtle and the checkbox after command execution,
checkbox changes and Reset.

PUI-005: Check row alignment, prompt syntax and name lifetime,
keyboard navigation and input guards, and each Wrap state. Run
automated tests and the build. Check the browser on Linux and Windows.

Precedence: PUI-002 and PUI-003 replace the ban on prompt completion
and the unconditional Tab rule in NPC-001. They also replace the
corresponding checks in NPC-002. Keep the other NPC provisions.
PUI-004 reports the modes in VWP and TUR. It does not change motion.

## Top-right controls

TBM-001: Show three buttons at the top right at all supported window
sizes. In order, show Edit program with a pencil, Run program with a play
triangle or Stop execution with a stop square, and More actions with
three dots. Keep each button target at least 32 by 32 CSS pixels.
Keep accessible names, tooltips, visible focus and keyboard access.

TBM-002: More actions opens a list below the top-right controls. The list
starts closed. In order, show Import, Export, Wrap and Reset session.
Separate Reset session with a divider. Use a checkbox and paired edges
with two arrows in the same direction for Wrap. Show the current
checkbox state when the list opens. Keep the bottom Wrap status.

TBM-003: More actions, Escape and outside pointer input close the list.
Escape returns focus to More actions. Tab reaches the available
controls. Selecting Import, Export or Reset session closes the list.
Changing Wrap keeps the list open so the user can see its new state.

TBM-004: Edit program opens the same editor as EDIT without a name
input. Keep the editor's source, lock state and draft rules. Keep the
existing execution, file, Wrap and Reset rules. Keep the LOGO heading
visible. Check controls, focus, state and retained operations with the
automated suite, build and Linux browser. Windows acceptance applies.

Precedence: TBM-001–004 replace TBR-002's Edit removal and the toolbar
layout and access rules in TBR-001, TBR-004, HDR-002–003 and TBC-001–002.
They retain the minimum button size, execution and file rules, HDR-001,
the applicable viewport checks, and PUI-004. All Logo language rules
continue to apply.

## Prompt history keys

PHK-001 (supplied): At the idle `?` prompt, Tab and Shift+Tab keep
focus in the prompt. Tab first tries completion. If completion makes
no change, Tab recalls older commands. Shift+Tab switches between
command history and the prompt draft.

PHK-002 (interface decision): The first recall shows the most recent
command. Tab stops at the oldest command. Shift+Tab from history
restores the draft text, its selection and the selection direction.
With empty history, both keys keep the current text and selection.
Retain Up and Down recall at the caret boundaries. Recall and
completion do not submit a command.

PHK-003 (interface decision): At the idle prompt, Escape moves focus to
Edit program or, if More actions is open, closes it and moves focus to
More actions. Describe the Escape key in the prompt's accessible help.
Keep input responses, composition, read-only input and other modified
Tab keys outside the new key handling.

PHK-004: Check completion priority, history boundaries, draft
restoration, keyboard exit, input guards and Reset. Run the automated
suite and build. Check the browser on Linux and Windows.

Precedence: PHK-001–003 replace the native Tab and Shift+Tab rules at
the idle prompt in PUI-003 and refine SES-007. Keep the other PUI and
SES provisions. No Logo language rule changes.

## Program editor position and size

EOG-001 (supplied): Let the user move and resize the program editor.
On each page load, use the existing centered position and responsive
size until the user adjusts the editor.

EOG-002 (interface decision): Give the move and resize controls
accessible names, visible focus, and pointer and keyboard access.
Keep the program editor inside the viewport at supported window sizes.
After a window resize, fit the adjusted editor to the available space.
Keep the header controls accessible and use internal scrolling where
necessary. Retain an adjustment when the editor closes and reopens
on the same page. Let the user restore the default position and size.

EOG-003: Adjust only the editor rectangle. Keep the current draft,
selection, editor assistance, Apply, Close, native modal focus rules,
and prompt focus on close. Do not submit the draft during adjustment.

EOG-004: Compare the initial rectangle with the previous build.
Check pointer and keyboard adjustment, restoration, reopening, and
wide and narrow viewport fit. Check retained editor behavior.
Run the automated suite and build. Check Linux and Windows browsers.

EOG-001–004 extend UIF-003, SES-003–004 and API-001. The default uses
the existing responsive geometry. All other active requirements apply.
No additional historical language rules or assumptions apply.

## Fractional SETXY coordinates

Change LOGO-FRACTIONAL-SETXY-001 accepts the user's request to remove
the integer restriction on SETXY. AIM-313 section 13.4 (PDF page 55)
specifies two numerical inputs.

FXY-001: SETXY accepts two numbers in the format of MTH-001. This
applies to direct and evaluated inputs. Use the fractional part of
each coordinate. Retain the inclusive range -32768 through 32767.
Reject either invalid input before motion. This replaces the
integer-only rule for SETXY in GFX-004 and MTH-005.

FXY-002: Retain coordinate order, pen state, heading, and movement
rules in GFX-002, VWP and TUR. In NOWRAP mode, reject a destination
outside the viewport before changing the drawing or position. Retain
the input rules for SETX, SETY, SETHEADING and REPEAT.

FXY-003: Check direct and computed fractions, integer coordinates,
invalid inputs, and fractional edge crossings. Check the browser
command path on Linux and Windows.

## Optional infinite 2D canvas

Change LOGO-INFINITE-CANVAS-002 records the user request for a 400 by
400 default display and an optional infinite canvas. This change
replaces the first infinite canvas proposal.

- ICV-001. By default, display the centered 400 by 400 logical
  square. Keep its existing clip, scale, movement rules, and
  snapshot rules. The Infinite canvas checkbox starts clear on
  page load.
- ICV-002. When selected, show retained marks and the visible turtle
  through the full rectangular canvas. Clip the display at the
  canvas edges. Pan on both axes with a mouse or touch drag. Zoom
  with the mouse wheel. Provide keyboard pan, zoom, and reset on
  the focused canvas. Provide named Zoom in, Zoom out, and Reset
  view controls for infinite mode.
- ICV-003. Use equal scales on both axes. On entry to infinite
  mode and on Reset view, center the origin and show 400 units
  along the shorter canvas axis. Resize preserves the world
  point at the center and the zoom relative to the initial scale.
  Session reset resets the view and keeps the canvas mode.
- ICV-004. Pan, zoom, and resize change presentation only. Canvas
  mode changes preserve the turtle pose, retained marks, and
  program. Browser Load and Save remain independent of the view.
  Disable canvas mode changes during execution.
- ICV-005. In infinite mode, WRAP and NOWRAP have no effect.
  Suspend the Wrap checkbox and the previous movement mode.
  Restore the previous movement mode when the user returns to
  the square. Apply its usual rules on subsequent movement.
  Retain numeric input and execution limits.
- ICV-006. In infinite mode, SNAP returns an inert snapshot
  reference. It captures no marks or displacement. DISPLAY and
  WIPE accept this reference without effects in either mode.
  In infinite mode DISPLAY, WIPE, and NEWSNAP leave snapshot
  drawing and capture state unchanged. Keep argument validation.
  Finite mode can still use snapshots captured in finite mode.
- ICV-007. Check both modes, mode changes, controls, resize, and
  reset. Check outside drawing and snapshot and movement behavior
  in both modes. Check the browser path on Linux and Windows under
  the applicable platform requirements.

These browser extension clauses take precedence over the affected
browser, movement, and snapshot rules while infinite mode is active.
A74-016 retains its historical meaning.

## Language help

Source: The user requested a deployed syntax guide with graphics
examples and access from the top-right toolbar or the `?` prompt.

HLP-001: Provide a static help page for the supported Logo syntax.
Explain how to enter commands and define procedures. Include runnable
graphics examples and explain the expected drawings. Identify the
applicable canvas modes and the extensions used in the examples.

HLP-002: Add a visible `?` control to the top-right toolbar with the
accessible name “Logo help”. Keep the existing controls and their target
size. Open the help page in a separate tab so that the current Logo
session stays open.

HLP-003: At the idle `?` prompt, Enter on the complete word `HELP`
opens the same page. Match case without regard to capitalization and
permit surrounding whitespace and comments. Keep Logo source execution,
console response handling, and composition guards. HELP is a browser
prompt action. The interpreter grammar stays the same.

HLP-004: Include the page and its assets in the existing GitHub Pages
build. Use links that work under the project path. Check both entry
points, the example programs, and publication. Windows acceptance
remains applicable.

Precedence: HLP-002 increases the TBM-001 toolbar count to four and adds
the help control after More actions. HLP-003 adds one browser dispatch
case to the idle prompt contract. Other toolbar and prompt rules apply.

Implementation choices: Provide both entry points. Use a static page
that can open directly and has a link back to the Logo app.
