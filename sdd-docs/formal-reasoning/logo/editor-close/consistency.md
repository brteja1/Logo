# Consistency review: LOGO-EDITOR-CLOSE-001

Scope: complete revised requirement set in `sdd-docs/requirements/logo.md`, adding `USR-034` and `EDX-001–003`.

## Precedence and retained guarantees

`USR-034` and `EDX-001–003` replace the overlay `Apply`, `Run`, and `Stop` buttons in `SES-006` and `TBR-001`, leaving `#minimize` with an `X` SVG icon in `.editor-actions`.
`Run / Stop` on the main toolbar retains draft application and execution.
`EDX-002` extends `SES-008` and `TBR-003` to use `window.showSaveFilePicker` when supported, with the existing blob download + `#retained` dialog as fallback when unavailable.
No Logo language, session-reset, or excluded-device/file rule is weakened.

## Nonvacuity and satisfiability

1. `.editor-actions` contains only `#minimize` (`aria-label="Close program editor"`), rendered as an icon button.
2. When `showSaveFilePicker` is present, `#save` writes `session.draft` to the selected handle and updates `session.saved` and `session.filename`; `AbortError` leaves the session unchanged.
3. When `showSaveFilePicker` is absent, `#save` falls back to blob download and `#retained`.

## Limits

This review is a manual requirement consistency check.
Automated tests, production build, and Linux Chrome checks are required after implementation; Windows acceptance remains open.
