import test from 'node:test';
import assert from 'node:assert/strict';
import { highlight } from '../src/highlight.js';
import { suggestions, newlineEdit, indentEdit, depthAt, tokenAt } from '../src/assist.js';
import { examples } from '../src/examples.js';
import { compile, createState, execute } from '../src/logo.js';
const edit = (source, action) => source.slice(0, action.start) + action.text + source.slice(action.end);
test('highlight escapes source without turning it into markup', () => {
  const source = '<img src=x onerror="alert(1)"> & \' TO A :N\n REPEAT 4 [FD :N]\nEND';
  const html = highlight(source);
  assert.ok(!html.includes('<img')); assert.ok(html.includes('&lt;')); assert.ok(html.includes('&amp;')); assert.ok(html.includes('syntax-input')); assert.ok(html.includes('syntax-control'));
});
test('newlines indent procedure and nested instruction lists', () => {
  assert.equal(edit('TO A :N', newlineEdit('TO A :N', 7)), 'TO A :N\n  ');
  const source = 'TO A\n  REPEAT 4 [';
  assert.equal(depthAt(source), 2); assert.equal(newlineEdit(source, source.length).text, '\n    ');
  const pair = 'REPEAT 4 []';
  assert.equal(edit(pair, newlineEdit(pair, 10)), 'REPEAT 4 [\n  \n]');
  assert.equal(depthAt('TO A\nREPEAT 2 []\nEND'), 0);
});
test('indent and outdent preserve selected source and line boundaries', () => {
  const source = 'FD 10\nRT 90\n';
  const action = indentEdit(source, 0, source.length);
  const indented = edit(source, action);
  assert.equal(indented, '  FD 10\n  RT 90\n');
  assert.equal(edit(indented, indentEdit(indented, 0, indented.length, true)), source);
  assert.equal(edit(' FD 10', indentEdit(' FD 10', 3, 3, true)), 'FD 10');
});
test('completion filters commands and discovers procedures and inputs', () => {
  assert.ok(suggestions('for', 3).some(item => item.name === 'FORWARD'));
  const source = 'TO BRANCH :SIZE\nFD :SIZE\nEND\nBR';
  assert.ok(suggestions(source, source.length).some(item => item.signature === 'BRANCH :SIZE'));
  assert.ok(suggestions('TO A :SIZE\n:SI', 14).some(item => item.name === ':SIZE'));
  assert.equal(suggestions('', 0).length, 0); assert.ok(suggestions('', 0, true).length > 10);
  assert.deepEqual(tokenAt('FORWARD', 3), {start:0,end:7,prefix:'FOR',token:'FORWARD'});
  for (const name of ['TO', 'REPEAT']) assert.ok(suggestions(name, name.length).find(item => item.name === name).template);
  assert.equal(suggestions('UNIMPLEMENTED', 13).length, 0);
});
test('all six examples compile and finish within NOWRAP bounds', () => {
  assert.equal(examples.length, 6);
  for (const example of examples) {
    const state = createState(); let ticks = 0;
    for (const _ of execute(compile(example.source), state)) assert.ok(++ticks < 5000, example.name);
    assert.ok(Math.abs(state.x) <= 200 && Math.abs(state.y) <= 200, example.name);
  }
});
