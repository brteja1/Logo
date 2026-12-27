import test from 'node:test';
import assert from 'node:assert/strict';
import { Session } from '../src/session.js';
import { createState, execute } from '../src/logo.js';
const initial = 'TO ADVANCE :N\nFD :N\nEND\nRT 90';
function run(program, state = createState()) {
  const events = [];
  for (const _ of execute(program, state, event => events.push(event))) { /* finish */ }
  return { state, events };
}
test('prompt calls retain procedures and turtle without replaying main', () => {
  const session = new Session(initial);
  const state = createState();
  run(session.command('ADVANCE 10'), state);
  run(session.command('ADVANCE 20'), state);
  assert.equal(state.y, 30); assert.equal(state.heading, 0);
  assert.equal(session.program.procedures.size, 1);
});
test('invalid Apply retains active definitions and saved state; valid Apply replaces all', () => {
  const session = new Session(initial), before = session.program;
  session.draft = 'TO BROKEN\nFD';
  assert.throws(() => session.apply(), /Missing END/);
  assert.equal(session.program, before); assert.equal(session.saved, initial);
  assert.equal(run(session.command('ADVANCE 15')).state.y, 15);
  session.draft = 'TO OTHER\nRT 40\nEND'; session.apply();
  assert.throws(() => session.command('ADVANCE 1'), /Unknown command/);
  assert.equal(run(session.command('OTHER')).state.heading, 40);
});
test('prompt compilation cannot mutate active bodies on success or failure', () => {
  const session = new Session(initial), procedure = session.program.procedures.get('ADVANCE');
  const body = procedure.body;
  session.command('ADVANCE 2');
  assert.throws(() => session.command('FD 4 MISSING'), /Unknown command/);
  assert.throws(() => session.command('TO ADVANCE :X\nRT :X\nEND'), /Duplicate/);
  assert.throws(() => session.command('TO NEW\nRT 1\nEND'), /Use TO/);
  assert.equal(procedure.body, body);
  assert.equal(run(session.command('ADVANCE 7')).state.y, 7);
});
test('Load validation precedes atomic commit and leaves existing state on failure', () => {
  const session = new Session(initial);
  session.draft += '\nFD 1';
  const before = [session.draft, session.activeSource, session.saved, session.program, session.filename];
  assert.throws(() => session.prepareLoad('TO X', 'bad.logo'), /Missing END/);
  assert.deepEqual([session.draft, session.activeSource, session.saved, session.program, session.filename], before);
  const candidate = session.prepareLoad('TO NEW\nRT 30\nEND\nFD 40', 'new.logo');
  assert.deepEqual([session.draft, session.activeSource, session.saved, session.program, session.filename], before);
  session.commitLoad(candidate);
  assert.equal(session.filename, 'new.logo'); assert.equal(session.dirty, false); assert.equal(session.unapplied, false);
  assert.equal(run(session.command('NEW')).state.heading, 30);
});
test('saved draft and active definitions have separate exact text baselines', () => {
  const session = new Session(initial);
  session.draft += '\r\n';
  assert.equal(session.dirty, true); assert.equal(session.unapplied, true);
  session.confirmSaved(session.draft);
  assert.equal(session.dirty, false); assert.equal(session.unapplied, true);
  session.apply(); assert.equal(session.unapplied, false);
  session.draft = initial; session.apply();
  assert.equal(session.dirty, true); assert.equal(session.unapplied, false);
});
test('prompt vocabulary uses active names and signatures without local references', () => {
  const session = new Session(initial);
  session.draft = 'TO DRAFT :LOCAL\nFD :LOCAL\nEND';
  let items = session.activeVocabulary();
  assert.equal(items.find(i => i.name === 'ADVANCE').signature, 'ADVANCE :N');
  assert.ok(!items.some(i => i.name === 'DRAFT' || i.name.startsWith(':')));
  session.apply(); items = session.activeVocabulary();
  assert.ok(items.some(i => i.name === 'DRAFT')); assert.ok(!items.some(i => i.name === 'ADVANCE'));
  assert.ok(items.some(i => i.name === 'EDIT'));
});
test('named EDIT selects the same draft and reports absent or invalid names', () => {
  const session = new Session(initial);
  const selection = session.editSelection('ADVANCE');
  assert.match(session.draft.slice(selection.start, selection.end), /TO ADVANCE :N/);
  assert.throws(() => session.editSelection('FD'), /No active procedure/);
  session.draft = '';
  assert.equal(session.editSelection('ADVANCE'), null);
  assert.equal(session.program.procedures.size, 1);
});
test('named EDIT locates the original commented title', () => {
  const title = '! before ! TO WALK ! after';
  const draft = `! TO WALK\r\n${title}\r\n10 FD 5\r\nEND`;
  const session = new Session(draft);
  const { start, end } = session.editSelection('WALK');
  assert.equal(session.draft, draft);
  assert.equal(session.saved, draft);
  assert.equal(session.draft.slice(start, end).trimEnd(), title);
});
test('history is bounded; Reset produces an empty clean session', () => {
  const session = new Session(initial);
  for (let i = 0; i < 105; i++) session.remember('RT ' + i);
  assert.equal(session.history.length, 100); assert.equal(session.history[0], 'RT 5');
  session.filename = 'old.logo'; session.draft = 'bad'; session.reset();
  assert.deepEqual([session.draft, session.activeSource, session.saved, session.filename], ['', '', '', '']);
  assert.equal(session.program.procedures.size, 0); assert.deepEqual(session.history, []);
  assert.equal(session.dirty, false); assert.equal(session.unapplied, false);
  assert.throws(() => session.command('ADVANCE 1'), /Unknown command/);
});
