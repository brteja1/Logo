# Catalog lookups

Queries used the mathematical-abstractions `scripts/catalog.py` tool.

| Query | Selected concept or operation | Application |
| --- | --- | --- |
| `get Sequence --sections operations` | `urn:csabs:concept/Sequence`, `sequence-length`, `Sequence-prefix`, `Sequence-take`, `Sequence-drop`, `sequence-concatenation` | PUI-001 numbers ordered rows. PUI-002 and PUI-003 match prefixes and keep the two parts outside an edit. |
| `get Dictionary --sections operations` | `urn:csabs:concept/Map`, `Map-lookup` | PUI-002 reads names from the current workspace maps. |
| `get ContextFreeGrammar --sections operations` | `urn:csabs:concept/ContextFreeGrammar` | PUI-002 identifies instruction and value positions. The implementation follows the existing parser, which also uses workspace and line context. The catalog concept alone does not model those rules. |
| `get LabelledTransitionSystem --sections operations` | `urn:csabs:concept/LabelledTransitionSystem`, `LabelledTransitionSystem-postAction` | PUI-003 and PUI-004 compare before and after observations for Tab, motion commands, the checkbox and Reset. |

The Sequence prefix and Map interfaces cover the intended checks without
a Trie representation. `list --search prefix` and `get Trie --sections operations`
returned a Trie candidate. FiniteMap and FiniteStateMachine did not resolve
as names. Dictionary and LabelledTransitionSystem resolved the applicable
needs. No theorem or proof witness was used.
