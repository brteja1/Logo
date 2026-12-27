# Editor geometry design and plan

- EOG-001. Keep the existing dialog size rules and native centering
  until a handle changes the rectangle. Move from the Program title
  area. Resize from the lower right corner.
- EOG-002. Use pointer capture for mouse, touch and pen. F6 cycles between source, move and resize.
  The arrow keys move or resize by 16 CSS pixels. Home restores the default.
  Keep the adjusted rectangle in page memory. Reuse `fitPane` and
  `resizePane` from `src/pane.js` with viewport bounds. Fit an
  adjusted rectangle again when the viewport changes.
- EOG-003. Install geometry handlers on the two handles. Keep the
  editor source, selection and focus rules in the existing dialog
  handlers. Pointer adjustments prevent the handle from taking
  source focus. The existing ResizeObserver updates source layers.
- EOG-004. Use the previous static site to compare default geometry
  at the same viewport sizes. Check pointer, keyboard and touch,
  viewport size changes, Apply and Close, and draft retention on the
  new site. Check build parity and run the full suite.

Order: validate the contract, review the geometry mapping, implement
the handles, and verify the resulting site. The helper and its caller
implement only the geometry obligations. The added styles keep handles
in the dialog and leave Apply and Close available. The test compares
bounds and source/focus observations in the same browser.
