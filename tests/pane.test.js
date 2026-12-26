import test from 'node:test';
import assert from 'node:assert/strict';
import { fitPane, resizePane } from '../src/pane.js';
// PAN-003 / LQ-PAN-001: observe only rectangles; session state is outside this API.
const bounds = { left: 10, top: 80, width: 800, height: 500 };
const rect = { left: 100, top: 200, width: 400, height: 250 };
test('left and top resizing retain the opposite edges', () => {
  const next = resizePane(rect, 'nw', -45, -60, bounds);
  assert.deepEqual(next, { left: 55, top: 140, width: 445, height: 310 });
  assert.equal(next.left + next.width, rect.left + rect.width);
  assert.equal(next.top + next.height, rect.top + rect.height);
});
test('right and bottom resizing retain the origin', () => {
  assert.deepEqual(resizePane(rect, 'se', 60, 40, bounds), { ...rect, width: 460, height: 290 });
});
test('each edge saturates at bounds and minimum size for large drags', () => {
  for (const edge of ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se']) {
    for (const dx of [-10000, 0, 10000]) for (const dy of [-10000, 0, 10000]) {
      const next = resizePane(rect, edge, dx, dy, bounds);
      assert.ok(next.left >= 10 && next.top >= 80);
      assert.ok(next.width >= 240 && next.height >= 140);
      assert.ok(next.left + next.width <= 810 && next.top + next.height <= 580);
      if (!edge.includes('w') && !edge.includes('e')) assert.equal(next.width, rect.width);
      if (!edge.includes('n') && !edge.includes('s')) assert.equal(next.height, rect.height);
    }
  }
});
test('a smaller viewport contains a previously large pane', () => {
  assert.deepEqual(fitPane(rect, { left: 5, top: 65, width: 220, height: 100 }), { left: 5, top: 65, width: 220, height: 100 });
});
test('zero space and repeated clamping have finite stable results', () => {
  const empty = { left: 0, top: 20, width: 0, height: 0 };
  assert.deepEqual(fitPane(rect, empty), { ...empty });
  const fitted = fitPane(rect, bounds);
  assert.deepEqual(fitPane(fitted, bounds), fitted);
});
test('resize transitions leave input rectangles unchanged', () => {
  const original = { ...rect }, limit = { ...bounds };
  resizePane(rect, 'nw', 20, 30, bounds); fitPane(rect, bounds);
  assert.deepEqual(rect, original); assert.deepEqual(bounds, limit);
});
