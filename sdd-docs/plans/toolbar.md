# Compact toolbar plan

1. Check the complete revised contract under LOGO-TOOLBAR-001. Preserve the earlier commit.
2. Map TBR-001–003 to controls(), the shared click handler, toolbar markup and CSS. Remove Edit references. Keep command editor access. Build the static assets.
3. Adapt earlier checks for the replaced controls. Add shared-button state transitions, selected file icon and size checks. Run automated tests, build and Linux Chrome checks for TBR-004.
4. Review reverse trace and source protection. Record hashes, stage outcomes and platform limits in the SDD database.

Plan review: all tasks map to TBR clauses or required checks. Step 2 depends on the gate and this design. Step 3 depends on built assets. Step 4 depends on fresh checks. Historical language, browser files and window bounds are retained. Windows acceptance remains open. No push is authorized. The new toolbar change is separate from commit c36488e.
