import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { compile, execute, createState } from '../../../../src/logo.js';

const specification = await readFile('sdd-docs/requirements/default-tree.md', 'utf8');
const source = specification.match(/```text\n([\s\S]*?)\n```/)[1];
const state = createState();
const bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
let steps = 0, lines = 0;
for (const _ of execute(compile(source), state, event => {
  if (event.type === 'line') lines++;
})) {
  assert.ok(++steps < 100000, 'The example must complete within the check budget.');
  bounds.minX = Math.min(bounds.minX, state.x);
  bounds.maxX = Math.max(bounds.maxX, state.x);
  bounds.minY = Math.min(bounds.minY, state.y);
  bounds.maxY = Math.max(bounds.maxY, state.y);
  assert.ok(Math.abs(state.x) <= 200 && Math.abs(state.y) <= 200);
}
assert.ok(lines > 0);
assert.ok(Math.abs(state.x) < 1e-8);
assert.ok(Math.abs(state.y + 100) < 1e-8);
assert.equal(state.heading, 0);
assert.equal(state.penDown, true);
console.log(JSON.stringify({ result: 'pass', steps, lines, state, bounds }, null, 2));
