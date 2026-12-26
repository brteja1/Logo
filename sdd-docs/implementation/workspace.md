# Workspace implementation

The interpreter stores burial on procedure records and the word limit
with the array registry. The prompt adopts the validated procedure map
used by the runner. Erasure changes that map while active frames retain
their bodies. SETASIZE validates the limit, clears active workspace maps,
and exits through the TOPLEVEL path.
