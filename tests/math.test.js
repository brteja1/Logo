import test from 'node:test';
import assert from 'node:assert/strict';
import { compile, execute, createState } from '../src/logo.js';

function run(source) {
  const state = createState(), events = [];
  for (const _ of execute(compile(source), state, e => events.push(e))) {}
  return { state, events, text: events.filter(e => e.type === 'text').map(e => e.text).join('') };
}

test('infix arithmetic, unary minus, and AIM-313 precedence', () => {
  assert.equal(run('PRINT 1+2\nPRINT 4*5-4*5\nPRINT 4*(5-4)*5\nPRINT 3/4\nPRINT 3\\4\nPRINT -7/2\nPRINT -7\\2\nPRINT -5\nPRINT -(3+4)').text,
    '3\n0\n20\n0\n3\n-3\n-1\n-5\n-7\n');
});

test('prefix arithmetic and parenthesized variable-arity SUM and PRODUCT', () => {
  assert.equal(run('PRINT SUM 1 2\nPRINT (SUM 96)\nPRINT (SUM 1 2 3 4 5 6 7)\nPRINT DIFFERENCE 10 3\nPRINT PRODUCT 3 4\nPRINT (PRODUCT 5)\nPRINT (PRODUCT 2 3 4)\nPRINT QUOTIENT 7 2\nPRINT REMAINDER 7 2').text,
    '3\n96\n28\n7\n12\n5\n24\n3\n1\n');
});

test('floating-point notation, INTEGER, SIN, COS, RANDOM, and numbers as words', () => {
  assert.equal(run('PRINT 3./4\nPRINT 4. * 1.\nPRINT 3E4 + 1\nPRINT 4N2 + 0.\nPRINT .5 * 2\nPRINT INTEGER 4.56\nPRINT INTEGER -4.56\nPRINT INTEGER 3.4E2').text,
    '0.75\n4.\n30001.\n0.04\n1.\n4\n-4\n340\n');
  assert.equal(run('PRINT (WORD 12 34) + (WORD 56 78)').text, '6912\n');
  assert.equal(run('PRINT SIN 0\nPRINT SIN 90\nPRINT COS 0\nPRINT COS 90\nPRINT SIN 30\nPRINT COS 60').text,
    '0.\n1.\n1.\n0.\n0.5\n0.5\n');
  for (let i = 0; i < 20; i++) {
    const n = Number(run('PRINT RANDOM').text.trim());
    assert.ok(Number.isInteger(n) && n >= 0 && n <= 9);
  }
});

test('numeric comparisons, NUMBERP, and logical BOTH/EITHER/NOT', () => {
  assert.equal(run('PRINT 100 = 100\nPRINT 100 > 100\nPRINT 3 < 4\nPRINT 2 + 3 = 5\nPRINT "FOOEY = "FOOEY\nPRINT GREATER 5 3\nPRINT LESS 5 3').text,
    'TRUE\nFALSE\nTRUE\nTRUE\nTRUE\nTRUE\nFALSE\n');
  assert.equal(run('PRINT NUMBERP 42\nPRINT NUMBERP -4N3\nPRINT NUMBERP 999999999999\nPRINT NUMBERP "ABC\nPRINT NUMBERP [1]').text,
    'TRUE\nTRUE\nFALSE\nFALSE\nFALSE\n');
  assert.equal(run('PRINT BOTH (3 < 4) (5 = 5)\nPRINT BOTH "TRUE "FALSE\nPRINT EITHER "FALSE "TRUE\nPRINT EITHER "FALSE "FALSE\nPRINT NOT "TRUE\nPRINT NOT (3 > 5)').text,
    'TRUE\nFALSE\nTRUE\nFALSE\nFALSE\nTRUE\n');
});

test('arithmetic integrates with movement and rejects invalid operations', () => {
  const moved = run('FD 20 + 30\nREPEAT 2 * 2 [FD 10 RT 90]\nSETXY -15 -100');
  assert.equal(moved.state.x, -15);
  assert.equal(moved.state.y, -100);
  for (const bad of ['PRINT "APPLE > "PEAR', 'PRINT 3 / 0', 'PRINT 3 \\ 0', 'PRINT 3. \\ 2', 'PRINT 2147483647 + 1', 'PRINT 999999999999 + 1', 'PRINT BOTH 1 "TRUE', 'PRINT NOT "MAYBE']) {
    assert.throws(() => run(bad));
  }
});

// MTH-004: both inputs require validation, including a decisive first input.
test('BOTH and EITHER validate both Boolean inputs', () => {
  for (const a of ['TRUE', 'FALSE']) {
    for (const b of ['TRUE', 'FALSE']) {
      assert.equal(run(`PRINT BOTH "${a} "${b}`).text,
        `${a === 'TRUE' && b === 'TRUE' ? 'TRUE' : 'FALSE'}\n`);
      assert.equal(run(`PRINT EITHER "${a} "${b}`).text,
        `${a === 'TRUE' || b === 'TRUE' ? 'TRUE' : 'FALSE'}\n`);
    }
  }
  for (const op of ['BOTH', 'EITHER']) {
    for (const good of ['"TRUE', '"FALSE']) {
      for (const bad of ['"MAYBE', '1', '[TRUE]']) {
        for (const args of [`${good} ${bad}`, `${bad} ${good}`]) {
          assert.throws(() => run(`PRINT ${op} ${args}`), /inputs must be TRUE or FALSE/);
        }
      }
    }
  }
});
