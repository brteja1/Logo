import test from 'node:test';
import assert from 'node:assert/strict';
import { compile, execute, createState } from '../src/logo.js';
function run(source) {
  const state = createState(), events = [];
  for (const _ of execute(compile(source), state, event => events.push(event))) { /* exhaust */ }
  return { state, events };
}
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} differs from ${b}`);
test('all movement aliases have matching effects', () => {
  for (const [a, b] of [['FD', 'FORWARD'], ['BK', 'BACK'], ['BACKWARD', 'BACK'], ['RT', 'RIGHT'], ['LT', 'LEFT']]) {
    assert.deepEqual(run(`${a} 30`), run(`${b} 30`));
  }
});
test('four procedure calls make a square', () => {
  const { state, events } = run('TO SIDE :N\n10 FD :N\n20 RT 90\nEND\nSIDE 40 SIDE 40 SIDE 40 SIDE 40');
  near(state.x, 0); near(state.y, 0); assert.equal(state.heading, 0); assert.equal(events.length, 4);
});
test('caller input is visible dynamically and callee input shadows it', () => {
  const source = 'TO INNER\nFD :N\nEND\nTO SHADOW :N\nINNER\nEND\nTO OUTER :N\nSHADOW 10\nINNER\nEND\nOUTER 20';
  assert.equal(run(source).state.y, 30);
  assert.throws(() => run(source + '\nINNER'), /No value/);
});
test('STOP exits just the current procedure', () => {
  assert.equal(run('TO WALK\nFD 10 STOP FD 100\nEND\nWALK FD 5').state.y, 15);
});
test('pen up moves without drawing', () => {
  const { events, state } = run('PU FD 10 PD BK 5');
  assert.equal(events.length, 1); assert.equal(state.y, 5);
});
test('WC retains location and heading; CS resets both', () => {
  const wiped = run('FD 10 RT 90 WC'); assert.equal(wiped.state.y, 10); assert.equal(wiped.state.heading, 90);
  const cleared = run('FD 10 RT 90 CS'); assert.equal(cleared.state.y, 0); assert.equal(cleared.state.heading, 0);
  assert.equal(cleared.events.at(-1).type, 'clear');
});
test('offscreen movement continues', () => {
  const result = run('FD 20 FD 190');
  assert.equal(result.state.y, 210); assert.equal(result.events.length, 2);
});
test('range and syntax errors are explicit', () => {
  for (const source of ['FD 32768', 'FD -32769']) assert.throws(() => run(source), /between/);
  for (const source of ['FD', 'FD 1.5', 'TO A\nFD 1', 'END', 'BOGUS', 'TO FD\nEND', 'TO A :N :N\nEND', 'TO A\n20 FD 1\n10 FD 2\nEND']) {
    assert.throws(() => compile(source), /Line/);
  }
});
test('CRLF, lower case, unnumbered procedures and negative movement', () => {
  assert.equal(run('to walk :n\r\nfd :n\r\nend\r\nwalk -20').state.y, -20);
});
test('recursion uses an explicit host limit and can be canceled', () => {
  const program = compile('TO FOREVER\nRT 1 FOREVER\nEND\nFOREVER');
  const state = createState(), iterator = execute(program, state);
  for (let n = 0; n < 10; n++) iterator.next();
  iterator.return(); assert.equal(iterator.next().done, true);
  assert.throws(() => [...execute(program)], /depth limit/);
});
test('syntax failure prevents starting execution', () => {
  const state = createState();
  assert.throws(() => compile('FD 10\nBAD'), /Line 2/);
  assert.deepEqual(state, createState());
});
test('REPEAT draws a square and accepts adjacent brackets', () => {
  const { state, events } = run('REPEAT 4[FD 40 RT 90]');
  near(state.x, 0); near(state.y, 0); assert.equal(state.heading, 0); assert.equal(events.length, 4);
});
test('nested multiline loops use dynamic procedure inputs', () => {
  const source = 'TO STEP\nFD :N\nEND\nTO WALK :COUNT :N\n10 REPEAT :COUNT [\n20 REPEAT 2 [STEP]\n30 ]\nEND\nWALK 3 5';
  assert.equal(run(source).state.y, 30);
  assert.equal(run('REPEAT 0 [FD :MISSING] FD 1').state.y, 1);
});
test('STOP in a loop leaves the current procedure and its loop frames', () => {
  assert.equal(run('TO WALK\nREPEAT 5 [REPEAT 2 [FD 1 STOP] FD 50] FD 100\nEND\nWALK FD 5').state.y, 6);
  assert.equal(run('REPEAT 5 [FD 1 STOP] FD 100').state.y, 1);
  assert.equal(run('TO WALK\nFD 1 STOP FD 100\nEND\nREPEAT 3 [WALK] FD 5').state.y, 8);
});
test('REPEAT rejects malformed lists and inputs before body effects', () => {
  for (const source of ['REPEAT', 'REPEAT 2 FD 1', 'REPEAT 2 [FD 1', 'REPEAT 2 [FD 1]]', '[FD 1]', 'REPEAT 1.5 []', 'REPEAT 9007199254740992 []', 'REPEAT 1 [\nTO BAD\nEND\n]']) {
    assert.throws(() => compile(source), /Line/);
  }
  const state = createState();
  assert.throws(() => [...execute(compile('REPEAT -1 [FD 10]'), state)], /nonnegative/);
  assert.deepEqual(state, createState());
  assert.throws(() => run('REPEAT :MISSING []'), /No value/);
});
test('large loops yield and can be canceled without expanding bodies', () => {
  for (const body of ['', 'RT 1']) {
    const iterator = execute(compile(`REPEAT 9007199254740991 [${body}]`));
    for (let i = 0; i < 20; i++) assert.equal(iterator.next().done, false);
    iterator.return(); assert.equal(iterator.next().done, true);
  }
});
test('instruction list nesting has an explicit host limit', () => {
  assert.doesNotThrow(() => compile('REPEAT 1 ['.repeat(128) + ']'.repeat(128)));
  assert.throws(() => compile('REPEAT 1 ['.repeat(129) + ']'.repeat(129)), /nesting limit/);
});
test('HOME returns to the origin, faces up, and draws without clearing', () => {
  const { state, events } = run('FD 20 RT 90 FD 10 HOME');
  assert.deepEqual(state, createState());
  assert.equal(events.length, 3);
  assert.deepEqual(events.at(-1), { type: 'line', from: [10, 20], to: [0, 0] });
  assert.ok(events.every(event => event.type === 'line'));
});
test('HOME retains pen up and works in procedures and repeat bodies', () => {
  const up = run('PU FD 30 RT 45 HOME');
  assert.deepEqual(up.state, { ...createState(), penDown: false });
  assert.equal(up.events.length, 0);
  const loop = run('TO RETURN\nHOME\nEND\nREPEAT 3 [FD 10 RT 45 RETURN]');
  assert.deepEqual(loop.state, createState()); assert.equal(loop.events.length, 6);
});
test('HOME is a reserved zero-input command and can be canceled after execution', () => {
  assert.throws(() => compile('TO HOME\nEND'), /Invalid procedure name/);
  assert.throws(() => compile('HOME 10'), /Unknown command/);
  const state = createState();
  const iterator = execute(compile('PU FD 20 HOME FD 100'), state);
  iterator.next(); iterator.next(); iterator.next(); iterator.return();
  assert.deepEqual(state, { ...createState(), penDown: false });
});
test('coordinate setters retain heading and pen, draw each destination', () => {
  const { state, events } = run('RT 90 SETX 10 SETY 20 SETXY -30 40');
  assert.deepEqual(state, { ...createState(), x: -30, y: 40, heading: 90 });
  assert.deepEqual(events.map(e => e.to), [[10,0], [10,20], [-30,40]]);
  assert.equal(run('PU SETXY 10 20 SETX 30 SETY -40').events.length, 0);
});
test('absolute heading normalizes without moving or drawing', () => {
  assert.deepEqual(run('SETHEADING -90').state, { ...createState(), heading: 270 });
  assert.equal(run('SETHEADING 720').state.heading, 0);
  assert.equal(run('SETHEADING 180').events.length, 0);
});
test('turtle visibility does not control ink or reset with HOME/CS/WC', () => {
  assert.deepEqual(run('HT FD 10'), run('HIDETURTLE FD 10'));
  const hidden = run('HT FD 10 HOME CS WC');
  assert.equal(hidden.state.visible, false);
  assert.equal(hidden.events.filter(e => e.type === 'line').length, 2);
  assert.deepEqual(run('HT ST'), run('HIDETURTLE SHOWTURTLE'));
  assert.equal(run('HT ST').state.visible, true);
});
test('setter failure is atomic and reports both coordinate ranges', () => {
  for (const source of ['SETXY 1 32768', 'SETHEADING 32768']) {
    const state = createState(), events = [];
    assert.throws(() => [...execute(compile(source), state, e => events.push(e))], /NOWRAP|between/);
    assert.deepEqual(state, createState()); assert.deepEqual(events, []);
  }
});
test('graphics commands use procedure inputs and yield for cancellation', () => {
  const result = run('TO PLACE :X :Y\nSETXY :X :Y SETHEADING :X HT\nEND\nREPEAT 2 [PLACE 90 20] ST');
  assert.deepEqual(result.state, { ...createState(), x:90, y:20, heading:90 });
  const state = createState(); const iterator = execute(compile('HT SETXY 10 20 ST'), state);
  iterator.next(); iterator.return(); assert.equal(state.visible, false); assert.equal(state.x, 0);
  for (const name of ['SETX', 'SETY', 'SETXY', 'SETHEADING', 'HT', 'ST', 'HIDETURTLE', 'SHOWTURTLE']) assert.throws(() => compile(`TO ${name}\nEND`), /Invalid procedure name/);
});
test('wrap splits crossings and retains exact edge endpoints', () => {
  const state = createState(), events = []; state.wrap = true;
  const go = source => [...execute(compile(source), state, e => events.push(e))];
  go('FD 200'); assert.equal(state.y, 200);
  go('FD 10'); assert.equal(state.y, -190);
  assert.deepEqual(events.at(-1), { type: 'line', from: [0,-200], to: [0,-190] });
  go('CS FD 1000'); assert.equal(state.y, 200);
  go('CS SETXY 250 250'); assert.deepEqual([state.x,state.y], [-150,-150]);
  assert.deepEqual(events.at(-2).to, [200,200]);
  assert.deepEqual(events.at(-1).from, [-200,-200]);
  go('CS PU BK 1000'); assert.equal(state.y, -200);
  const count = events.length; go('RT 90 FD 1000'); assert.equal(events.length,count);
  assert.ok(Math.abs(state.x-200)<1e-8);
});
test('wrap mode switch normalizes without a line and retains flags', async () => {
  const { setWrap } = await import('../src/logo.js');
  const state = run('PU HT SETXY 850 -610 RT 30').state;
  setWrap(state,true);
  assert.equal(state.x,50); assert.equal(state.y,190);
  assert.equal(state.heading,30); assert.equal(state.penDown,false); assert.equal(state.visible,false);
  setWrap(state,false); assert.equal(state.x,50);
});


test('MAKE and THING share globals across executions', () => {
  const state = createState(), events = [];
  for (const source of ['MAKE "N 12', 'PRINT THING "N FD :N']) {
    for (const _ of execute(compile(source), state, event => events.push(event))) {}
  }
  assert.equal(state.y, 12);
  assert.equal(events[0].text, '12\n');
});
test('LOCAL shadows inputs and globals and MAKE updates caller locals', () => {
  const source = `TO CHILD
MAKE "N 7
END
TO PARENT :N
LOCAL "N
MAKE "N 3
CHILD
PRINT :N
END
MAKE "N 1
PARENT 2
PRINT :N`;
  assert.deepEqual(run(source).events.map(e => e.text), ['7\n', '1\n']);
});
test('repeated LOCAL hides the prior value and rejects unassigned reads', () => {
  assert.throws(() => run('TO P :N\nLOCAL "N MAKE "N 3 LOCAL "N PRINT :N\nEND\nP 2'), /No value/);
  assert.throws(() => run('LOCAL "N'), /needs a procedure/);
  assert.throws(() => run('MAKE [N] 1'), /identifier word/);
  assert.throws(() => run('PRINT THING "ABSENT'), /No value/);
});
test('locals disappear after STOP and unbound MAKE in a call creates a global', () => {
  assert.equal(run('TO P\nLOCAL "N MAKE "N 3 MAKE "OTHER 5 STOP\nEND\nP FD :OTHER').state.y, 5);
  assert.throws(() => run('TO P\nLOCAL "N MAKE "N 3 STOP\nEND\nP PRINT :N'), /No value/);
});

test('recursive OUTPUT supplies a value and keeps caller scope', () => {
  const { state, events } = run(`TO TOTAL :N
IF :N = 0 [OUTPUT :SEED]
OUTPUT SUM :N TOTAL (:N - 1)
END
TO DRAW :SEED
FD TOTAL 3
END
DRAW 4`);
  assert.equal(state.y, 10);
  assert.equal(events.length, 1);
});

test('procedure results require a matching use', () => {
  assert.throws(() => run('TO P\nSTOP\nEND\nFD P'), /did not output/);
  assert.throws(() => run('TO P\nEND\nFD P'), /did not output/);
  assert.throws(() => run('TO P\nOUTPUT 5\nEND\nP'), /Unused output/);
  assert.throws(() => run('OUTPUT THING "X'), /needs a procedure/);
});

test('GO jumps out of a loop to the first instruction on a numbered line', () => {
  const { state } = run(`TO P
10 REPEAT 2 [FD 1 GO 30 FD 100]
20 FD 100
30 FD 2 FD 3
END
P`);
  assert.equal(state.y, 6);
  assert.throws(() => run('TO P\n10 GO 20\nEND\nP'), /existing numbered line/);
  assert.throws(() => run('GO 10'), /existing numbered line/);
});

test('TOPLEVEL unwinds a value call and preserves completed effects', () => {
  const { state, events } = run(`TO P
MAKE "SAVED 9
FD 1
TOPLEVEL
OUTPUT 2
END
FD P
FD 100`);
  assert.equal(state.y, 1);
  assert.equal(state.globals.get('SAVED'), 9);
  assert.equal(events.length, 1);
});

test('recursive value calls yield and obey the shared frame limit', () => {
  const program = compile('TO P\nOUTPUT P\nEND\nPRINT P');
  const iterator = execute(program);
  for (let step = 0; step < 20; step++) assert.equal(iterator.next().done, false);
  iterator.return();
  assert.throws(() => [...execute(program)], /depth limit/);
});

test('turtle reporters read fractional pose and pen state', () => {
  const { state, events } = run('PU HT SETT [10.5 -20 450] FPRINT HERE PRINT PENP PRINT XCOR PRINT YCOR PRINT HEADING');
  assert.deepEqual(events.map(event => event.text), ['[10.5 -20 90]\n', 'FALSE\n', '10.5\n', '-20\n', '90\n']);
  assert.equal(state.visible, false);
  assert.equal(state.penDown, false);
});

test('SETTURTLE rejects invalid lists and bounded targets before drawing', () => {
  for (const [input, message] of [['SETT [5 6 X]', /three numbers/], ['NOWRAP SETT [5 201 90]', /NOWRAP/]]) {
    const state = createState(), events = [];
    assert.throws(() => [...execute(compile(input), state, event => events.push(event))], message);
    assert.deepEqual([state.x, state.y, state.heading, events.length], [0, 0, 0, 0]);
  }
  const { state, events } = run('SETT [5 6 90]');
  assert.deepEqual([state.x, state.y, state.heading], [5, 6, 90]);
  assert.deepEqual(events, [{ type: 'line', from: [0, 0], to: [5, 6] }]);
});

test('language boundary modes switch between wrap and atomic rejection', () => {
  const state = createState(), events = [];
  const exec = source => [...execute(compile(source), state, event => events.push(event))];
  exec('FD 210 NOWRAP');
  assert.equal(state.y, 210);
  assert.throws(() => exec('FD 1'), /NOWRAP/);
  assert.equal(events.length, 1);
  exec('SETY 200');
  assert.equal(state.y, 200);
  exec('WRAP CS FD 200 WRAP');
  assert.equal(state.y, 200);
  exec('FD 10');
  assert.equal(state.y, -190);
  assert.equal(state.wrap, true);
});

test('WIPE removes direct appearances and preserves independent captures', () => {
  const { events, state } = run(`
    FD 10 MAKE "A SNAP
    PU SETXY 20 0 NEWSNAP DISPLAY :A MAKE "B SNAP
    SETXY 40 0 DISPLAY :B WIPE :A
    SETXY 60 0 DISPLAY FIRST SENTENCE :B [OTHER]
  `);
  const marks = events.filter(event => event.type === 'line');
  const removal = events.find(event => event.type === 'remove-lines');
  assert.deepEqual(removal.lines, marks.slice(0, 2));
  assert.deepEqual(marks.slice(2).map(mark => [mark.from, mark.to]), [
    [[40, 0], [40, 10]], [[60, 0], [60, 10]]
  ]);
  assert.deepEqual([state.x, state.y, state.heading, state.penDown], [60, 10, 0, false]);
});

test('WC preserves the capture origin and CS restores it', () => {
  const { events } = run(`
    PU SETXY 30 40 NEWSNAP WC PD FD 10 MAKE "A SNAP
    CS PU DISPLAY :A PRINT HERE
    CS PD FD 5 MAKE "B SNAP PU SETXY 10 0 DISPLAY :B PRINT HERE
  `);
  assert.deepEqual(events.filter(event => event.type === 'text').map(event => event.text),
    ['0 10 0\n', '10 5 0\n']);
});

test('SNAP clips visible geometry and DISPLAY translates through the boundary', () => {
  const { events } = run(`
    FD 210 MAKE "A SNAP PU WRAP SETXY 10 100
    DISPLAY :A PRINT HERE FD 10 PRINT HERE
    CS NOWRAP SETXY 10 100 DISPLAY :A PRINT HERE
  `);
  const lines = events.filter(event => event.type === 'line');
  assert.deepEqual(lines.slice(1).map(line => [line.from, line.to]), [
    [[10, 100], [10, 300]], [[10, 100], [10, 300]]
  ]);
  assert.deepEqual(events.filter(event => event.type === 'text').map(event => event.text),
    ['10 310 0\n', '10 -80 0\n', '10 310 0\n']);
});

test('snapshot references keep their type and fail text conversion', () => {
  assert.deepEqual(run('MAKE "A SNAP PRINT WORDP :A PRINT LISTP :A PRINT EQUAL :A :A')
    .events.map(event => event.text), ['FALSE\n', 'FALSE\n', 'TRUE\n']);
  for (const source of ['DISPLAY [1 2]', 'WIPE "A']) {
    assert.throws(() => run(source), /needs a snapshot/);
  }
  assert.throws(() => run('MAKE "A SNAP PRINT LIST "PICTURE :A'), /cannot print a snapshot/);
});
