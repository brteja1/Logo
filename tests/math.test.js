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

test('GRN-001 quoted parentheses and list punctuation survive grouping and RUN', () => {
  assert.equal(run(`
    PRINT "A(B)
    PRINT "X)Y(
    PRINT (WORD "A(B) "C)
    PRINT (WORD 1 "2)+1
    REPEAT 1 [(PRINT "A(B) "C)]
    FPRINT [(HI) [X)Y(] "A(B)]
    RUN [PRINT (WORD "A(B) "C)]
  `).text,
    'A(B)\nX)Y(\nA(B)C\n13\nA(B) C\n[(HI) [X)Y(] "A(B)]\nA(B)C\n');
  assert.throws(() => compile('PRINT (WORD "A "B'), /Missing|Expected a value/);
});

test('GRN-002–003 numeric spellings and signed bounds', () => {
  const numbers = ['+2147483647', '-2147483647', '1.7014E38', '-1.7014E38',
    '1.N38', '-1.N38', '.5', '+4.', '-4N3', '-0N999'];
  for (const spelling of numbers) {
    assert.equal(run(`PRINT NUMBERP ${spelling}\nPRINT NUMBERP "${spelling}`).text, 'TRUE\nTRUE\n');
  }
  const words = ['2147483648', '-2147483648', '+2147483648', '-2E38', '2E38',
    '9N39', '-9N39', '1N999', '-1N999'];
  for (const spelling of words) {
    assert.equal(run(`PRINT ${spelling}\nPRINT WORDP ${spelling}\nPRINT NUMBERP ${spelling}`).text,
      `${spelling}\nTRUE\nFALSE\n`);
    assert.throws(() => run(`PRINT SUM ${spelling} 1`), /requires numeric inputs/);
  }
  for (const spelling of ['3E5.1', '2.7E-1', '10 E1']) {
    assert.throws(() => compile(`PRINT ${spelling}`));
  }
  assert.equal(run('PRINT 9-2\nPRINT 9 - 2\nPRINT - 2\nPRINT (SUM 9 -2 +3)').text,
    '7\n7\n-2\n10\n');
});

test('GRN-004 calculated floats keep their numeric value and format their text', () => {
  assert.equal(run(`
    PRINT 1. / 3
    PRINT 1000000. + 0
    PRINT 10000000. + 0
    PRINT 1N7 + 0
    PRINT 1N8 + 0
    PRINT -1. / 8
    MAKE "LOW 1N38 / 2
    PRINT :LOW
    PRINT NUMBERP FIRST LIST :LOW 0
    PRINT NUMBERP "5N39
    DEFAR "A 1 1
    STORE "A 0 :LOW
    PRINT (GET "A 0) * 2
    PRINT RUN [QUOTIENT 1N38 2]
    MAKE "THIRD 1. / 3
    PRINT :THIRD * 3 = 1
  `).text, '0.3333333\n1000000.\n1E7\n0.0000001\n1N8\n-0.125\n5N39\nTRUE\nFALSE\n1N38\n5N39\nTRUE\n');
  for (const expression of ['1E38*2', '-1E38*2', '1N38/4']) {
    assert.throws(() => run(`PRINT ${expression}`), /Floating-point result is out of range/);
  }
  for (const spelling of ['2147483647.5', '-2147483647.5']) {
    assert.throws(() => run(`PRINT INTEGER ${spelling}`), /Integer result must be between/);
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
