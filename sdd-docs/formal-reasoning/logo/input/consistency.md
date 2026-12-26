# Console input specification review

Reviewed INP-001–003 and the retained requirements in requirements/logo.md.
A prompt submission of DOG CAT can produce [DOG CAT] for REQUEST and DOG
for TYPEIN. A blank response can resume REQUEST with an empty list.
Response data cannot execute source or alter the history. A cancellation
has no pending continuation to resume. Existing Stop and Reset effects
remain defined. Numeric consumers can parse a response word with the
existing number parser. The limits bound response work before conversion.
This is a same-author review with examples.
