# Default tree change plan

Gate: LOGO-DEFAULT-TREE-001. Reviewed before the startup-source edit.

1. DFT-001–002: copy the approved source into #expanded-source in index.html.
   Keep interpreter and named-example code unchanged. Check exact source equality.
2. DFT-002–003: run the existing tests and build dist. Check built source equality.
3. DFT-003: open the local built page in Linux Chrome. Check that it does not
   execute before Run. Use Run and check completion, drawing, final state and errors.
4. DFT-001–003: record results and input hashes in the existing SDD database.

Dependencies follow this order. Every edit and check maps to DFT-001–003.
No architecture or API change is needed: Session still reads #expanded-source.
Optional observability stays off. Do not commit or publish this local change.
