import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as current from '../../../../src/logo.js';

const revision = '00934dce06a116594fdd36b5318fb26718058f52';
const source = readFileSync(process.argv[2]);
const previous = await import('data:text/javascript;base64,' + source.toString('base64'));

function compile(module, input, mode) {
  try {
    return [module.compile(input, new Map(), mode)];
  } catch (error) {
    if (!(error instanceof module.LogoError)) throw error;
    return [error.name, error.message, error.line];
  }
}

const inputs = [
  'TO PROBE :N\n10 IF :N = 1 [PRINT (SUM 1 2 3)]\nEND\nPROBE 1',
  'IF 1 = 2 THEN IF 1 = 1 [PRINT "INNER] ELSE PRINT "OUTER',
  '(IF 1 = 1 IFFALSE PRINT "THEN ELSE PRINT "ELSE) PRINT "AFTER',
  '(IF 1 = 1 [PRINT "A\nPRINT "B]) PRINT "AFTER',
  'REPEAT 2 [IF 1 = 1 [\nPRINT (GET "A 0)\n] PRINT "AFTER]',
  'IF 1 = 1 [PRINT "OPEN',
  '(IF 1 = 1 [PRINT "CLOSED]',
  'REPEAT 2 PRINT "MISSING',
  'PRINT (WORD "A(B) "C)',
  'PRINT (LIST ["A (B)] (SUM 1 -2))'
];

for (const form of ['(PRINT', '(DEFAR', '(STORE', 'PRINT (SUM', 'PRINT (GET']) {
  for (const args of ['', ' "A', ' 1', ' "A 0', ' "A 0 1', ' "A 0 1 2', ' "A 0 1 2 3']) {
    for (const end of ['', ')', ') PRINT "NEXT']) inputs.push(form + args + end);
  }
}

for (const depth of [127, 128, 129]) {
  inputs.push('REPEAT 1 [\n'.repeat(depth) + '\n]'.repeat(depth));
  inputs.push('IF 1 = 1 [\n'.repeat(depth) + '\n]'.repeat(depth));
  inputs.push('IF 1 = 1 '.repeat(depth) + 'PRINT "YES ELSE PRINT "NO');
  inputs.push('IFFALSE '.repeat(depth) + 'PRINT "YES');
  inputs.push('(IF 1 = 1 '.repeat(depth) + 'PRINT "YES' + ')'.repeat(depth));
}

let compiles = 0;
for (const input of inputs) {
  for (const mode of [undefined, 'commands', 'value']) {
    const expected = compile(previous, input, mode);
    const actual = compile(current, input, mode);
    assert.deepEqual(actual, expected, JSON.stringify({ mode, input }));
    assert.equal(JSON.stringify(actual), JSON.stringify(expected));
    compiles++;
  }
}

const completions = [
  'IF 1 = 1 [printe| 1]', '(IF 1 = 1 THEN pri|)', '(IF 1 = 1 PRINT 1 EL|)',
  'IF 1 = 1 [PRINT (SU| 1 2)]', '(PRINT (SU| 1 2))',
  'REPEAT 2 [IFFALSE PRIN|]', 'IF 1 = 1 [REPEAT 2 [probe| 1]]',
  'REPEAT 2 [PRINT :va|]', '(PRINT [SU|])', 'IF 1 = 1 [PRINT "SU|]',
  'PRINT (GET "A 0) PRIN|'
];

for (const marked of completions) {
  const caret = marked.indexOf('|');
  const input = marked.replace('|', '');
  const globals = new Map([['VALUE', '1']]);
  const complete = module => {
    const { procedures } = module.compile('TO PROBE1 :N\nPRINT :N\nEND');
    return module.promptCompletion(input, caret, procedures, globals);
  };
  assert.deepEqual(complete(current), complete(previous), marked);
}
console.log(JSON.stringify({ baseline: revision, compiles, completions: completions.length }));
