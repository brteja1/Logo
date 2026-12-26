# Bracketed IF design

Gate LOGO-BRACKET-IF-001 passed. Requirements: USR-036, BIF-001–003.
After parsing IF arguments and optional THEN, inspect the next token. For [, parse with the existing instruction-list body parser and use the result as thenBody, with an empty elseBody. Retain grouped closing-parenthesis checks. Otherwise retain line/group parsing unchanged. Reuse the runtime IF frame and STOP handling. No new evaluator, state carrier or mathematical law is required. The existing conditional contract is the oracle. Update the IF assistance hint; highlighting already recognizes IF and brackets.

BIF-001 maps to compiler body and existing execute IF handling. BIF-002 maps to the unchanged line/group path. BIF-003 maps to conditional tests, assistance tests, build and browser checks. Trust native JavaScript and Chrome behavior. No proof is claimed.
