# Catalog lookup log

LOOK-DEP-001: Python standard-library catalog backend. Commands:

```sh
python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py check
python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get PropositionalLogic --sections operations
```

Check result: 310 concepts, 3058 nodes, no errors. The focused result is retained
in evidence/propositional-logic.json. Selected IDs:
urn:csabs:concept/PropositionalLogic,
urn:csabs:operation/PropositionalLogic-basis-evaluate,
urn:csabs:operation/PropositionalLogic-semantic-queries.
No separate law or theorem is used. No retrieval gap or truncation remains.

Domain inventory: deploy.md DEP-002/004 permission conjunction maps to total Boolean
valuations. Branch guards and needs edges implement that conjunction. Browser assets,
HTTP responses, prompt output, and GitHub repository state use direct API and browser
observations. These external operations are trusted calls, not mathematical proofs.
Preserved Logo numeric, file, and UI behavior uses the existing regression suite;
this task makes no new claims about those semantics.
