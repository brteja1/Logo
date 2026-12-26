import test from 'node:test';
import assert from 'node:assert/strict';
import { compile, execute, createState } from '../src/logo.js';

function run(source) {
  const state = createState(), events = [];
  for (const _ of execute(compile(source), state, e => events.push(e))) {}
  return { state, events, text: events.filter(e => e.type === 'text').map(e => e.text).join('') };
}

test('AIM-313 IF, ELSE, and optional THEN noise word', () => {
  const source = [
    'TO CHECK :W',
    '10 IF WORDP :W PRINT "WORD ELSE PRINT "NOWORD',
    'END',
    'CHECK "FOO',
    'CHECK [THIS LIST]',
  ].join('\n');
  assert.equal(run(source).text, 'WORD\nNOWORD\n');

  const withoutElse = 'IF 3 > 5 PRINT "NO\nPRINT "YES';
  assert.equal(run(withoutElse).text, 'YES\n');
});

test('stacked and parenthesized IF-ELSE pairs (AIM-313 BETTERCHECK)', () => {
  const source = [
    'TO BETTERCHECK :W',
    '10 IF NOT EMPTYP :W THEN (IF WORDP :W THEN PRINT "WORD',
    '   ELSE PRINT "NOWORD) ELSE PRINT "EMPTY',
    'END',
    'BETTERCHECK "HI',
    'BETTERCHECK [A B]',
    'BETTERCHECK "',
    'BETTERCHECK []',
  ].join('\n');
  assert.equal(run(source).text, 'WORD\nNOWORD\nEMPTY\nEMPTY\n');
});

test('TEST, IFTRUE (IFT), and IFFALSE (IFF) with procedure-local test box', () => {
  const defaultBox = 'IFTRUE PRINT "T\nIFFALSE PRINT "F';
  assert.equal(run(defaultBox).text, 'F\n');

  const isolation = [
    'TO INNER',
    'TEST "FALSE',
    'IFF PRINT "INNER_F',
    'END',
    'TO OUTER',
    'TEST 5 > 2',
    'INNER',
    'IFTRUE PRINT "OUTER_T',
    'IFFALSE PRINT "OUTER_F',
    'END',
    'OUTER',
  ].join('\n');
  assert.equal(run(isolation).text, 'INNER_F\nOUTER_T\n');
});

test('STOP inside IF or IFTRUE exits the enclosing procedure and REPEAT', () => {
  const source = [
    'TO COUNTDOWN :N',
    'IF :N = 0 STOP',
    'PRINT :N',
    'COUNTDOWN :N - 1',
    'END',
    'COUNTDOWN 3',
    'TO LOOPSTOP',
    'TEST "TRUE',
    'REPEAT 5 [IFT STOP FD 10]',
    'END',
    'LOOPSTOP',
  ].join('\n');
  const res = run(source);
  assert.equal(res.text, '3\n2\n1\n');
  assert.equal(res.state.y, 0);
});

test('conditional syntax and runtime validation errors', () => {
  for (const bad of ['ELSE PRINT 1', 'THEN PRINT 1', 'TO IF\nEND', 'TO ELSE\nEND', 'TO THEN\nEND', 'TO TEST\nEND', 'TO IFT\nEND', 'TO IFF\nEND']) {
    assert.throws(() => compile(bad));
  }
  for (const badRuntime of ['IF 1 PRINT "A', 'IF [TRUE] PRINT "A', 'TEST "MAYBE']) {
    assert.throws(() => run(badRuntime), /TRUE or FALSE/);
  }
});

// BIF-001..003: browser extension; existing line/group tests remain above.
test('bracketed IF bounds execution and supports nested multiline bodies', () => {
  assert.equal(run('IF "TRUE [PRINT 1] PRINT 2\nIF "FALSE [PRINT 3] PRINT 4').text, '1\n2\n4\n');
  assert.equal(run('IF "TRUE [\nIF "FALSE [PRINT 9]\nREPEAT 2 [IF "TRUE [PRINT 5]]\n] PRINT 6').text, '5\n5\n6\n');
  assert.equal(run('IF "TRUE [] PRINT 7\n(IF "TRUE [PRINT 8]) PRINT 9').text, '7\n8\n9\n');
});
test('bracketed IF retains procedure STOP and rejects malformed inputs', () => {
  assert.equal(run('TO P :N\nIF :N < 5 [PRINT :N STOP]\nPRINT 99\nEND\nP 2 PRINT 3').text, '2\n3\n');
  for (const source of ['IF 1 [PRINT 1]', 'IF "TRUE [PRINT 1', 'IF "TRUE [UNKNOWN]', 'IF "FALSE [PRINT]', 'IF "TRUE [] ELSE PRINT 1']) assert.throws(() => run(source));
});

test('bracketed IF retains depth bounds and yields for cancellation', () => {
  assert.throws(() => compile('IF "TRUE ['.repeat(130) + ']'.repeat(130)), /nesting limit/);
  const it = execute(compile('REPEAT 100000000 [IF "TRUE []]'));
  for (let i = 0; i < 100; i++) assert.equal(it.next().done, false);
  assert.equal(it.return().done, true);
});
