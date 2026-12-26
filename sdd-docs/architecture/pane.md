# Pane design

PAN-001: Use a 72-percent opaque dark pane background with sharp text. Reduced transparency and forced colors use an opaque background. The canvas remains behind the pane.
PAN-002: Remove the Output button and its reset/click code. Keep the transcript and limit notice. Manual pane height gives the transcript flexible space. Keep the initial compact layout and exact requested status.
PAN-003: Add eight thin edge/corner buttons with resize cursors, accessible names and visible keyboard focus. Pointer capture keeps the selected edge active until release, cancellation or lost capture. An eight-pixel edge area separates resizing from native text selection. Arrow keys on a focused edge move that edge by 16 pixels. Home restores the automatic compact layout. Keep these keys off the prompt. Pane contents have a separate internal scroll region.

Before manual resizing, retain the current flex layout. After resizing, use a bounded absolute rectangle below the header and inside workspace padding. Keep the opposite edge fixed during each drag. Minimum width is 240 pixels or available width; minimum height is 140 pixels or available height. Clamp coordinates after window or header size changes. Small rectangles allow internal scrolling. Do not observe pane size with its own layout observer. No session or renderer state changes.

Mapping: LQ-PAN-001 maps presentation-only transitions; rectangle comparisons use CSS pixels with one-pixel browser tolerance. Pointer and keyboard transitions share the geometry function in src/pane.js. Catalog rules do not prove browser geometry. No new network dependency. Next: contract checks, implementation and finite Linux evidence.
