# Array coordinate model

ARR-001–002 use finite coordinate intervals and their Cartesian product.
Use one interval for rank one. For rank three, product the rank two
domain with the third interval. The cell vector uses row order, with
the last coordinate varying fastest. After each coordinate, multiply the
offset by the next dimension length and add the next coordinate. Each
step appends one digit in the radix of that dimension.

Catalog lookup: `scripts/catalog.py list --search Cartesian` and
`scripts/catalog.py get CartesianProduct --sections operations`. See
../formal-reasoning/logo/arrays/catalog.json for the retrieved structure.
The offset mapping and storage checks use direct reasoning and tests.
