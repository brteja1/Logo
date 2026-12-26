# Words, lists and text output

Gate LOGO-VALUES-003 validates VAL-001–007 before implementation. The failed LOGO-VALUES-002 attempt remains in history. It changed a plan before validation. A new checkpoint corrected the order. No runtime code was written before the successful gate.

The interpreter now supports nested word/list values, COUNT, FIRST/F, LAST/L, BUTFIRST/BF, BUTLAST/BL, WORD, SENTENCE/SE, LIST, FPUT, LPUT, WORDP, LISTP, EMPTYP and EQUAL. PRINT/PR, TYPE and FPRINT emit inert text. Numbers remain words in data operations. Movement retains its restricted integer range. Lists remain data and never execute through these reporters. Procedure inputs can carry values. The editor highlights these names and supplies signatures.

The browser console starts collapsed. It retains the last 100000 characters and shows a truncation notice. Interpreter text events are not capped. Drawing, source protection, file export, Run/Stop and editor locks retain their existing owners.

## Evidence

All 38 automated tests pass: 25 core, 5 editor, 7 values and 1 production asset test. The production build passes. Linux Chrome passes 52 interaction assertions plus native Escape and the 640 by 480 overlay check. See ../formal-reasoning/logo/values/tests.txt, build.txt and browser-result.txt. The browser runner and page are retained beside them. Screenshots are retained for the current build.

The first browser test used a fixed delay for 4000 output commands. It failed before all output was emitted. The retained check waits for completion and emits over 100000 characters with four large PRINT commands. No application change was needed for this test failure. This check does not establish a loop throughput guarantee.

## Limits

Windows is untested. The user confirmed that no Windows machine is available. Full historical grammar, small variable arities outside VAL-007, arithmetic, variable assignment, OUTPUT, arrays, control flow and remaining graphics are open. The current quote lexer consumes punctuation through whitespace or brackets. Put a space before a closing parenthesis after a quoted word. No full historical compatibility claim follows from these checks.

The Sequence mapping in ../architecture/values.md is a representation mapping. It is not a compiled theorem or proof of the interpreter. Older stage records with changed inputs remain stale. This review records completed checks after execution; it does not invent earlier live telemetry.
