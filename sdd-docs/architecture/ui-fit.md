# UI fit design

UIF-001: Set the prompt outer height to one 24-pixel line plus 4 pixels of vertical padding. Use internal text scrolling and retain the textarea and keyboard handlers.

UIF-002: Use a viewport-sized grid with a bounded header, flexible canvas space and bounded terminal. Group identity and toolbar in a wrapping header. Let long text and panel contents scroll. Keep the existing full canvas and equal-scale renderer. Use bounded completion regions instead of an absolute popup that can leave the viewport.

UIF-003: Remove the example aside, import, event handlers and disabled-control entry. Keep examples.js and initial source. Make the native editor dialog a grid when open, with header, flexible source and bounded message. The source body has one column. Preserve source text layers and assistance. Small windows use internal scroll. No interpreter/session changes.

Mapping: LQ-UI-001 in formal-reasoning/logo/ui-fit/catalog-lookup-log.md. Presentation is part of the browser state; resize preserves source and turtle observations. CSS pixel geometry is checked in Chrome, not proved by the catalog. Same-agent design; Windows and full historical acceptance remain open. Next: plan and implementation.
