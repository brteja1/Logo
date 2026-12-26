# Consolidation plan

1. Check the database, current gate and authoritative clauses. Preserve starting edits.
2. TBC-001–002: retain a failing browser baseline, then promote floating-toolbar CSS
   to all widths and remove the inline-mode listener. Keep action handlers.
3. MTH-004: reproduce the invalid-input defect, add Boolean regression assertions,
   then validate both inputs. This step depends on the retained contract only.
4. ACC-005, WEB and PLAT: run npm test, build and one Linux Chrome check session.
   Check TBC viewports, action transitions, arithmetic, conditional and Save paths.
5. USR-007, CORE-003: correct current summaries, check links and generated assets,
   review both trace directions, and record stage inputs and platform gaps.

Plan review: each task serves the listed contract or required evidence.
Every changed obligation has a check. Steps 2 and 3 require the checked gate;
step 4 requires their build; step 5 requires actual evidence.
No new historical behavior or platform claim is selected.
Windows acceptance remains required and open. No commit or push is requested.
