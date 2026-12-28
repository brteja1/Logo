# Recursive drawings in Help

The user asked to add the Koch snowflake, Hilbert curve and Sierpiński
triangle to Help. HLP-001 covers their source and explanations. HLP-004
covers build and publication. Gate LOGO-HELP-001 applies to this content
update. The page uses its existing program blocks. The browser test
runs the source from each block in a fresh session.

The spec-driven development maintenance, implementation, test and review
stages apply because the guide and checks change under the same contract.
The previous receipts apply to the original guide.

The assurance runner requires a catalog mapping. The command
`python3 /linuxdev/github/mathematical-abstractions/scripts/catalog.py get TransitionSystem --view full`
retrieved `urn:csabs:concept/TransitionSystem` for the browser check.
The mapping describes one observed run per program. The check uses no
catalog theorem or proof witness.
