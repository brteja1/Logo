# Values consistency review

Result: consistent for the complete revised incremental contract. This is a direct contract comparison, not a formal compatibility proof.

VAL-001–007 extend the current argument grammar. Old movement, procedure and REPEAT programs retain their meanings. No accepted input is removed. Values enter commands through the same range checks. Dynamic lookup and explicit execution frames remain. Literal invalid movement/repeat inputs still fail during compilation. A new value error occurs only for newly admitted data inputs, such as FD [A]. Such inputs were previously excluded. Syntax compilation still precedes drawing.

The revisions retain USR-001–023, SCOPE-001–005, ALL-001–003, FILE-001–006, current LAY-015 and EDT-001–008. Earlier superseded layout and baseline clauses remain history. Earlier drafts that say no implementation is authorized are superseded by the supplied incremental implementation authorization. Physical and PDP-11 operations remain excluded. Full original core remains a future obligation, not an achieved result or a prerequisite to each increment. This comparison does not claim full historical consistency outside the current contract.

FPRINT replaces the erroneous formatting-directive interpretation in A74-005 with the inspected PDF15 §4.5 contract. There is no user requirement for host formatting. Output uses text only and does not alter program source, file confirmation, cancellation or drawing state. A collapsed console preserves the normal window fit; expanded content may scroll as allowed by LAY-015. Capped browser display does not cap interpreter events.

Witness: PRINT COUNT [[A B] C] emits 2 and a newline. FD COUNT [A B] moves by 2 under the existing bounds. REPEAT COUNT [A B] [RT 90] turns by 180. These inputs admit execution without changing any retained guarantee. Invalid FIRST [] reports an error before a following drawing command. Syntax FD 10 BAD fails before any drawing. These are constructive contract witnesses; executable evidence follows in tests.

Numeric overflow, negative quotient, arrays, duplicate LOCAL and full grammar remain future work. They are not silently assigned behavior by this increment. Parenthesized minimum counts below VAL-007 remain explicitly unimplemented historical coverage. The before and after whole historical target is incomplete. Scope is complete-revised-set for the incremental contract, with no unsupported universal historical proof.
