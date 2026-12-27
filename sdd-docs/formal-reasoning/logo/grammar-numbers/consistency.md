# Grammar and numbers consistency review

Reviewed the current requirements and the new file against AIM-313
PDF10, 14 and 16–20. VAL-001 and GRN-001 agree on whitespace and
brackets. In an expression group, the added delimiter rule selects the
group closer in `(PRINT "YES)`. At the top level, `PRINT "A(B)`
preserves both parentheses. In `FPRINT [A(B) [C]]` the parentheses
stay in the list word. The comment rule and procedure labels precede
these grammar rules.

GRN-002 preserves the MTH-002 precedence levels. In `4*5-4*5`
both products occur before subtraction. In `SETXY -2 -3` the
second sign starts another operand. A malformed exponent such as
`3E5.1` cannot be an operand without a quote. It can be a word.

GRN-003 narrows the allowed input set in MTH-001. The integer
endpoints and decimal zero still work. For example, `2E38` was a
number before this change. Its magnitude exceeds the new bound, so
it becomes a word for WORDP and NUMBERP. It gives a numeric input
error in arithmetic. The old finite range is thus expressly replaced.
The accepted FMO movement range has many inputs in common with the
new numeric range. Test their retained motion effects and bounds.

GRN-004 makes the interval from 2.9387N39 through values below
1.N38 reachable by arithmetic. One example is `1N38 / 2`. The
result is a number. The typed spelling `5N39` is a word. A separate
calculated value is sufficient to satisfy both requirements. Test its
use in a binding, a list and a float array. The syntax and browser
formatting rules admit zero and the change from decimal to exponential
notation. A result can round for output without rounding its stored value.

Retrieved ContextFreeGrammar and Binary64 with catalog.py get and
the operations section. ContextFreeGrammar-generates applies only
to the unsigned numeric productions. It does not model grouping by
known procedure input count. Binary64 applies to the stored floating
value and arithmetic. Neither concept establishes the AIM-313 lexer,
range, decimal text or exact PDP-11 arithmetic. These examples and the
clause review establish the scope of the gate. They are finite checks
and give no exhaustive proof or platform acceptance.
