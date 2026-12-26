"""Enumerate the finite deployment permission contract, DEP-002 and DEP-004."""
import itertools
import json

rows = []
for main, linux, windows in itertools.product((False, True), repeat=3):
    deploy = main and linux and windows
    assert not deploy or (main and linux and windows)
    assert deploy or not (main and linux and windows)
    rows.append(dict(main=main, linux=linux, windows=windows, deploy=deploy))
assert sum(row['deploy'] for row in rows) == 1
print(json.dumps(dict(result='pass', valuations=rows), indent=2))
