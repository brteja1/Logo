# Visible window review

The repair satisfies UIF-002 in the checked Linux scenarios. The toolbar now has its own row on narrow windows. Output stays inside the available window height and uses internal scrolling. No requirement changed. Gate LOGO-UI-FIT-001 remains validated.

The earlier UI fit review missed ancestor clipping. The reproduced defects are linked to UIF-002 in ../changes/viewport-repair.md. Before: 110 of 118 checks passed. After: all 118 pass, including a stronger check that suggestions have positive visible height. All 46 automated tests and the production build pass. Eight generated assets match the sources. Local document links are checked in the evidence receipt.

Source review maps each CSS change to header allocation, output allocation or short-window padding. There are no unrelated runtime edits in this repair. The prior user changes remain in the worktree. Native textarea behavior, icon names and 40-pixel targets, interpreter, source transactions and file protection are retained. Both directions of the mapping are covered by ../implementation/viewport-repair.md and ../tests/viewport-repair.md.

Screenshots show the final controls inside the tested window. The 320 by 200 case uses a small scroll region for suggestions. This does not establish all possible window, font, zoom or keyboard states. Windows, real mobile and broad accessibility remain open. Same agent performed implementation and review; this is not independent review or a software proof. Full historical core acceptance remains open. New prose uses short technical sentences; full ASD-STE100 dictionary compliance was not checked.

Next: user review. No commit, push or publication is part of this repair.
