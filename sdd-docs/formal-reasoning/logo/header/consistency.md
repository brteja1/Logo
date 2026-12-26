# Consistency review: LOGO-HEADER-001

Scope: complete revised requirement set in `sdd-docs/requirements/logo.md`, adding `USR-031` and `HDR-001–003`.

## Precedence and retained guarantees

`USR-031` and `HDR-001–003` replace the narrow and short viewport hiding of `.identity h1` in `UIF-002` and earlier layout rules.
They refine `TBR-001–002` by collapsing the four toolbar buttons behind one expandable toggle button when viewport width is `<= 480px`.
All `TBR-001–003` execution, file, confirmation, Reset, icon, and 32 CSS pixel minimum target rules remain intact.
`FOC-001`, `PAN-001–004`, `UIF-001–004` (remaining clauses), `SES-001–012`, and all Logo language requirements are unchanged.

## Nonvacuity and satisfiability

1. Desktop and medium viewports (`> 480px`, e.g., `1280x900`, `640x480`): `LOGO` heading is visible at top left; toggle button is hidden; four toolbar buttons render inline at top right.
2. Narrow viewports (`<= 480px`, e.g., `360x480`, `320x240`): `LOGO` heading remains visible at top left; toggle button (`aria-expanded="false"`) is visible at top right; four toolbar buttons are collapsed until expanded (`aria-expanded="true"`).
3. Short viewports (`<= 360px` height, e.g., `640x320`, `640x200`): `LOGO` heading remains visible at top left; header and terminal fit within the viewport.
4. State transitions: expanding, activating an action, pressing `Escape`, or clicking outside updates `aria-expanded` and visibility without blocking `Run/Stop`, `Import`, `Export`, or `Reset`.

## Limits

This review is a manual requirement consistency check over the UI layout and interaction rules.
Browser verification on Linux Chrome and Windows acceptance remain required after implementation.
