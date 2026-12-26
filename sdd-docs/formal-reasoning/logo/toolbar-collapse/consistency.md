# Consistency review: LOGO-TOOLBAR-COLLAPSE-001

Scope: complete revised requirement set in `sdd-docs/requirements/logo.md`, adding `USR-035` and `TBC-001–002`.

## Precedence and retained guarantees

`USR-035` and `TBC-001–002` replace the `> 480px` inline toolbar rule in `HDR-002` and refine `TBR-001–002`.
The four action buttons (`Run/Stop`, `Import`, `Export`, `Reset`), `32x32` minimum button boxes, `18x18` SVG glyphs, and `LOGO` top-left visibility (`HDR-001`) remain intact.
No Logo language, file, session, or excluded-device/file rule is weakened.

## Nonvacuity and satisfiability

1. At all supported viewports (`1280x900`, `640x480`, `360x480`, `320x240`), `#toolbar-toggle` is visible with `aria-expanded="false"` and `.toolbar-actions` is collapsed (`display: none`).
2. Activating `#toolbar-toggle` expands `.toolbar-actions` (`aria-expanded="true"`) below the toggle button without overlapping `LOGO`.
3. Pressing `Escape`, clicking outside `.toolbar`, or clicking `#toolbar-toggle` again collapses `.toolbar-actions`.

## Limits

This review is a manual requirement consistency check.
Automated tests, production build, and Linux Chrome checks are required after implementation; Windows acceptance remains open.
