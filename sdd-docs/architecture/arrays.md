# Array design

Use a map per turtle state. A descriptor has dimensions, a type, a cell
vector, and a word cost. Validate each definition before allocation.
Use the existing parenthesized argument parser with array arity checks.
Use the existing number parser and name rules. Return a copy of the
dimension vector so the descriptor remains internal. Reset discards the
old state and its map.
