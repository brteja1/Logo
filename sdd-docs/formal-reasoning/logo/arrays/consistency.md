# Array specification review

Reviewed ARR-001–005 against chapter 6 of AIM-313 and the retained
requirements in requirements/logo.md. The definition rule accepts one,
two, and three dimensions. A 2 by 2 integer array uses eight words and
admits coordinates (1, 1). It returns zero before STORE and the stored
integer after STORE. Coordinate (1, 2) fails without changing any cell.
The word budget limits allocation before a definition changes the session.

Each accepted operation has a defined result or state change. Names,
rank, coordinates, cell types, duplicate declarations, and excess
allocation have explicit checks. Array names do not change dynamic
variable lookup. The list result of ASIZE can use existing list operations.
Array state does not change procedure control, movement, file contents,
or snapshot references. Reset starts an empty array namespace.
The resource and type choices apply only to the implemented browser
subset. The retained historical target still includes workspace commands.
This is a same-author clause review with an example, without formal proof.
