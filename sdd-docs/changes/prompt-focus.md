# Command focus appearance change

The user requested removal of the command entry border highlight. USR-029 and FOC-001 record this appearance change under validated gate LOGO-PROMPT-FOCUS-001. The command field keeps its native caret and keyboard focus.

Read [implementation](../implementation/prompt-focus.md), [tests](../tests/prompt-focus.md) and [review](../reviews/prompt-focus.md). Detailed evidence is in ../formal-reasoning/logo/prompt-focus/. Linux checks pass: 52 automated tests, 152 browser checks and build. Earlier evidence remains historical for changed hashes. Windows and broad acceptance gaps remain open. Optional observability is off. No commit or push is authorized. The loopback preview remains available.
