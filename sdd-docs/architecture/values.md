# Value design and mapping

Gate LOGO-VALUES-003 passed. Requirements VAL-001–007 apply.

Represent words with strings and existing integer literals with numbers. Both are Logo words. Represent finite nested lists with arrays. The source parser creates separate expression nodes and command nodes. A list literal never becomes a command body by evaluation. REPEAT retains its distinct compiled body. Runtime reporters return fresh list arrays; inputs and existing lists are not changed.

Catalog lookup: `catalog.py get Sequence --sections operations --view full`. Full output is in ../formal-reasoning/logo/values/sequence.json and was read in full. List resolves to urn:csabs:concept/Sequence. Earlier invalid `identity,operations` section syntax was rejected; it supplied no semantic evidence. The list search was too broad; no search snippets are relied on.

Map sequence-length to COUNT; sequence-index to FIRST/LAST on a nonempty list; Sequence-drop to BUTFIRST; Sequence-take to BUTLAST; Sequence-cons to FPUT with one item; sequence-concatenation to SENTENCE after converting each word to a singleton list. LIST constructs a sequence of its inputs, preserving nested arrays. Equality is structural over arrays and string content for word values. Strings represent finite character sequences; numeric values use their decimal word representation. This is a representation mapping, not a proof. No catalog theorem is claimed for the source interpreter. Numeric coercion outside this integer/data profile remains open.

The current explicit execution stack remains. Expression evaluation uses bounded recursion after a compile-time limit of 128. Commands obtain completed values before side effects. Numeric commands reject lists and non-integer words. Output is emitted as text events. The browser displays a capped text buffer in a collapsed details element. Source editing, export, input locking, cancellation and drawing remain in their current owners.

Checks cover empty data, nested lists, aliases, composition, equality, type errors, compile-before-draw, list nesting, read-only inputs, existing examples, and console text safety. Full historical numeric formatting, full Unicode character rules, minimum variable arities outside VAL-007, and other remaining commands are not established by this mapping.
