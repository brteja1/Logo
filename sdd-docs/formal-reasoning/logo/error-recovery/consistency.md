# Error handler consistency

Reviewed the full revised contract with ERR-001–004. A missing variable
at numbered row 20 can invoke a handler that assigns the variable and
returns to row 20. This preserves the existing dynamic scope and numbered
row contracts. Handler output and STOP give distinct terminal results.
Handler errors terminate once. Ordinary debug pauses still apply when
no handler is selected. The existing Stop operation cancels the runner
even when a handler waits. Reviewed clauses and scenarios without a proof.
