import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import * as current from '../../../../src/logo.js';

const previous = await import(pathToFileURL(process.argv[2]));
const inputs = [
  '-32769', '-32768', '-32767.75', '-0.0', '0', '1.25', '32766.75',
  '32767', '32767.25', '32768', '2147483648', '1N2', '"BAD', '[1]', 'SUM 1 2',
];
const cases = [];
for (const name of ['FD', 'BACKWARD', 'RT', 'LT', 'SETX', 'SETY', 'SETHEADING', 'REPEAT']) {
  for (const value of inputs) {
    const body = name === 'REPEAT' ? ' [PRINT REPCOUNT TOPLEVEL]' : '';
    cases.push(`${name} ${value}${body}`);
    cases.push(`MAKE "INPUT ${value}\n${name} :INPUT${body}`);
  }
}
for (const x of inputs) {
  for (const y of inputs) {
    cases.push(`SETXY ${x} ${y}`);
    cases.push(`MAKE "X ${x}\nMAKE "Y ${y}\nSETXY :X :Y`);
  }
}
for (const value of inputs.filter(value => value !== 'SUM 1 2')) {
  cases.push(`SETT [${value} 1.25 2.5]`, `SETT [1.25 ${value} 2.5]`, `SETT [1.25 2.5 ${value}]`);
}
cases.push('SETT [1 2]', 'SETT "BAD', 'SETT [32768 BAD 0]');
for (const mode of ['WRAP', 'NOWRAP']) {
  for (const pen of ['PD', 'PU']) {
    for (const command of ['SETXY 201.5 0.25', 'SETT [201.5 0.25 90.5]', 'FD 1.75', 'RT 361.5']) {
      cases.push(`${mode} ${pen} HT SETXY 199.75 0.25 SETHEADING 90\n${command}`);
    }
  }
}

function observe(interpreter, source) {
  const state = interpreter.createState();
  const events = [], yields = [];
  let phase = 'compile';
  try {
    const program = interpreter.compile(source);
    phase = 'execute';
    for (const item of interpreter.execute(program, state, event => events.push(event))) {
      yields.push(item);
    }
    return { state, events, yields };
  } catch (error) {
    if (!(error instanceof interpreter.LogoError)) throw error;
    return { state, events, yields, phase, message: error.message, line: error.line };
  }
}

for (const source of cases) {
  assert.deepStrictEqual(observe(current, source), observe(previous, source), source);
}
console.log(`Compared ${cases.length} programs. All observations match.`);
