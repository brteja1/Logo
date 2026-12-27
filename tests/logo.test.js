import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { compile, execute, createState } from '../src/logo.js';
function run(source) {
  const state = createState(), events = [];
  for (const _ of execute(compile(source), state, event => events.push(event))) { /* exhaust */ }
  return { state, events };
}
test('REPCOUNT and # follow the innermost active loop through calls and RUN', () => {
  const { events } = run(`TO CURRENTCOUNT
OUTPUT REPCOUNT
END
TO EXITLOOP
REPEAT 3 [STOP]
END
PRINT #
REPEAT 0 [PRINT "SKIPPED]
REPEAT 2 [
  REPEAT 2 [PRINT CURRENTCOUNT]
  EXITLOOP
  PRINT RUN [#]
]
PRINT REPCOUNT`);
  assert.equal(events.map(event => event.text).join(''), '-1\n1\n2\n1\n1\n2\n2\n-1\n');
});

test('LABEL draws at the current position with a retained height and no transcript', () => {
  const state = createState(), events = [];
  const step = source => [...execute(compile(source), state, event => events.push(event))];
  step('PU HT SETXY -20 30 SETHEADING 90 LABEL "FIRST');
  step('SETLABELHEIGHT 28 LABEL [MIXED [NESTED]]');
  for (const invalid of ['0', '-2', '1.5', '[10]', '2147483648']) {
    assert.throws(() => step('SETLABELHEIGHT ' + invalid), /positive integer/);
  }
  step('MAKE "S SNAP');
  assert.throws(() => step('LABEL LIST "DRAW :S'), /cannot print a snapshot/);
  step('WC LABEL "SECOND CS LABEL "THIRD');
  assert.deepEqual(events.filter(event => event.type !== 'clear'), [
    { type: 'label', at: [-20, 30], height: 15, text: 'FIRST' },
    { type: 'label', at: [-20, 30], height: 28, text: 'MIXED [NESTED]' },
    { type: 'label', at: [-20, 30], height: 28, text: 'SECOND' },
    { type: 'label', at: [0, 0], height: 28, text: 'THIRD' }
  ]);
  assert.deepEqual([state.x, state.y, state.heading, state.penDown, state.visible], [0, 0, 0, false, false]);
});

test('snapshots preserve label geometry, clipping and removal with line marks', () => {
  const { events, state } = run(`PU SETXY 190 20 NEWSNAP
LABEL "EDGE PD FD 10 PU MAKE "S SNAP
SETXY -50 -30 SETLABELHEIGHT 25 DISPLAY :S WIPE :S`);
  assert.deepEqual(events[2], { type: 'label', at: [-50, -30], text: 'EDGE',
    height: 15, clip: [-440, -250, -40, 150] });
  assert.deepEqual(events[3], { type: 'line', from: [-50, -30], to: [-50, -20] });
  assert.deepEqual(events[4], { type: 'remove-marks', marks: events.slice(0, 4) });
  assert.deepEqual([state.x, state.y], [-50, -20]);
});

test('both Berkeley example files finish within the bounded display', () => {
  for (const [file, count] of [['numbered-ring.logo', 12], ['label-spiral.logo', 40]]) {
    const source = readFileSync(new URL('../examples/' + file, import.meta.url), 'utf8');
    const { events } = run('NOWRAP\n' + source);
    assert.equal(events.filter(event => event.type === 'label').length, count);
  }
});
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
  for (const source of ['FD', 'TO A\nFD 1', 'END', 'BOGUS', 'TO FD\nEND', 'TO A :N :N\nEND', 'TO A\n20 FD 1\n10 FD 2\nEND']) {
    assert.throws(() => compile(source), /Line/);
  }
});
test('FMO-001–002: relative motion accepts fractional Logo numbers', () => {
  const source = 'TO MOVE :DISTANCE\nFD :DISTANCE BACKWARD .5\nEND\n' +
    'MOVE QUOTIENT 5. 2\nRUN [RT 90.5]\nLT 91.0 BK 1N1 FD .1';
  const { state, events } = run(source);
  near(state.x, 0); near(state.y, 2);
  assert.equal(state.heading, 359.5);
  assert.equal(events.length, 4);
  near(events[2].to[1], 2 - .1 * Math.cos(.5 * Math.PI / 180));
  assert.equal(run('RT 1N14').state.heading, 1e-14);
  assert.equal(run('FD 32767. BK 32768. * -1').state.y, 65535);
});
test('FMO-001–003: range and boundary rejection precede motion', () => {
  assert.throws(() => compile('LT [1.5]'), /needs a numeric input/);
  assert.throws(() => compile('SETY 1.5'), /integer inputs/);
  for (const [source, error] of [
    ['FD WORD "x "y', /needs a numeric input/],
    ['RT 32767.5', /between/],
    ['FD -32768.5', /between/],
    ['NOWRAP FD 200 FD .5', /display boundary/],
  ]) {
    const state = createState(), events = [];
    assert.throws(() => [...execute(compile(source), state, event => events.push(event))], error);
    const bounded = source.startsWith('NOWRAP');
    assert.deepEqual([state.x, state.y, state.heading], [0, bounded ? 200 : 0, 0]);
    assert.equal(events.length, bounded ? 1 : 0);
  }
  const wrapped = run('WRAP FD 199.75 FD .75');
  assert.equal(wrapped.state.y, -199.5);
  assert.deepEqual(wrapped.events.slice(1).map(({ from, to }) => [from[1], to[1]]),
    [[199.75, 200], [-200, -199.5]]);
  const raised = run('PU FD .5');
  assert.equal(raised.state.y, .5);
  assert.deepEqual(raised.events, []);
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
  const source = 'TO ADVANCE\nFD :N\nEND\nTO WALK :COUNT :N\n10 REPEAT :COUNT [\n20 REPEAT 2 [ADVANCE]\n30 ]\nEND\nWALK 3 5';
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
test('FXY-001–002: SETXY uses direct and computed fractional coordinates', () => {
  const { state, events } = run('RT 60 HT SETXY .25 -5N1 PU SETXY QUOTIENT 5. 2 3.75');
  assert.deepEqual(state, { ...createState(), x: 2.5, y: 3.75, heading: 60, penDown: false, visible: false });
  assert.deepEqual(events, [{ type: 'line', from: [0, 0], to: [.25, -.5] }]);
  const loop = run('MAKE "D 0\nREPEAT 100 [MAKE "D SUM :D 0.01 SETXY :D :D]');
  near(loop.state.x, 1);
  near(loop.state.y, 1);
  assert.equal(loop.events.length, 100);
  const edge = run('PU SETXY -32768. 32767.').state;
  assert.deepEqual([edge.x, edge.y], [-32768, 32767]);
});
test('FXY-001–003: SETXY validates inputs before motion and follows viewport modes', () => {
  for (const source of ['SETXY [1.5] 0', 'SETXY 0 "TEXT']) {
    assert.throws(() => compile(source), /SETXY needs a numeric input/);
  }
  for (const [source, diagnostic] of [
    ['SETXY .5 32767.5', /between/],
    ['SETXY -32768.5 .5', /between/],
    ['MAKE "BAD [1.5] SETXY .5 :BAD', /needs a numeric input/],
    ['NOWRAP SETXY 200.5 0', /display boundary/],
  ]) {
    const state = createState(), events = [];
    assert.throws(() => [...execute(compile(source), state, event => events.push(event))], diagnostic);
    assert.deepEqual([state.x, state.y, state.heading, state.penDown], [0, 0, 0, true]);
    assert.deepEqual(events, []);
  }
  const wrapped = run('WRAP SETXY 199.5 0 SETXY 200.5 0');
  assert.equal(wrapped.state.x, -199.5);
  assert.deepEqual(wrapped.events.slice(1), [
    { type: 'line', from: [199.5, 0], to: [200, 0] },
    { type: 'line', from: [-200, 0], to: [-199.5, 0] },
  ]);
  assert.equal(run('SETXY 200.5 0').state.x, 200.5);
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

test('arrays retain independent cells for all ranks and types', () => {
  const { events } = run(`
    DEFAR "A 2 0
    (DEFAR "B 2 3 1)
    (DEFINEARRAY "C 2 2 3 2)
    MAKE "A 8
    STORE "A 1 :A
    (STORE "B 1 2 2.5)
    (STORE "C 1 0 2 [DOG CAT])
    PRINT GET "A 0
    PRINT GET "A 1
    PRINT (GET "B 1 2)
    FPRINT (GET "C 1 0 2)
    PRINT (GET "C 1 1 2)
    FPRINT ASIZE "C
    (STORE "B 0 1 1E25)
    PRINT NUMBERP (GET "B 0 1)
  `);
  assert.deepEqual(events.map(event => event.text),
    ['0\n', '8\n', '2.5\n', '[DOG CAT]\n', '0\n', '[2 2 3]\n', 'TRUE\n']);
});

test('array errors preserve cells and budget across executions', () => {
  const state = createState(), events = [];
  const exec = source => [...execute(compile(source), state, event => events.push(event))];
  exec('DEFAR "A 1300 0 STORE "A 1 12');
  assert.throws(() => exec('STORE "A 1 2.5'), /require integers/);
  assert.throws(() => exec('STORE "A 1300 2'), /out of bounds/);
  assert.throws(() => exec('(STORE "A 1 0 2)'), /match array rank/);
  assert.throws(() => exec('DEFAR "A 1 2'), /already exists/);
  assert.throws(() => exec('DEFAR "B 1 2'), /workspace limit/);
  assert.throws(() => exec('PRINT GET "B 0'), /No array named B/);
  exec('PRINT GET "A 1');
  assert.deepEqual(events.map(event => event.text), ['12\n']);
  assert.throws(() => run('PRINT GET "A 1'), /No array named A/);
});

test('workspace inspection and erase respect burial and named access', () => {
  const { events } = run(`
    TO OPEN
    10 PRINT "OPEN
    END
    TO HIDDEN
    10 PRINT "HIDDEN
    END
    MAKE "N 6
    BURY HIDDEN
    FPRINT CONTENTS
    FPRINT BURIED
    FPRINT TEXT HIDDEN
    PO HIDDEN
    POTS
    ERASE ALL
    HIDDEN
    ER BURY HIDDEN
    FPRINT CONTENTS
  `);
  assert.deepEqual(events.map(event => event.text), [
    '[OPEN]\n', '[HIDDEN]\n', '[[10 PRINT "HIDDEN]]\n',
    'TO HIDDEN\n10 PRINT "HIDDEN\nEND\n', 'TO OPEN\n', 'HIDDEN\n', '[HIDDEN]\n'
  ]);
  assert.throws(() => run('TO A\nER A\nA\nEND\nA'), /No procedure named A/);
  assert.throws(() => run('TO A\nOUTPUT 3\nEND\nER A PRINT A'), /No procedure named A/);
});

test('SETASIZE clears the workspace after validation and stops the run', () => {
  const state = createState(), events = [];
  const program = compile(`
    TO A
    PRINT "A
    END
    MAKE "N 1
    DEFAR "DATA 2 2
    PO ARRAY "DATA
    SETASIZE 4000
    PRINT "UNREACHABLE
  `);
  [...execute(program, state, event => events.push(event))];
  assert.equal(program.procedures.size, 0);
  const exec = source => [...execute(compile(source), state, event => events.push(event))];
  assert.throws(() => exec('PRINT :N'), /No value for/);
  assert.throws(() => exec('PRINT ASIZE "DATA'), /No array named DATA/);
  exec('DEFAR "DATA 3500 2 STORE "DATA 3499 7');
  assert.throws(() => exec('SETASIZE 11001'), /between 1 and 11000/);
  exec('PRINT GET "DATA 3499 ER ARRAY "DATA DEFAR "MORE 4000 2 ERASE ARRAYS');
  assert.throws(() => exec('PRINT ASIZE "MORE'), /No array named MORE/);
  assert.deepEqual(events.map(event => event.text), ['DATA SIZE 2 TYPE POINTER\n', '7\n']);
});

test('console input suspends nested evaluation and consumes data without execution', () => {
  const events = [];
  const runner = execute(compile('FPRINT LIST REQUEST TYPEIN'), createState(),
    event => events.push(event));
  assert.deepEqual(runner.next().value, { input: 'REQUEST' });
  assert.deepEqual(runner.next('FD 30 [mixed Case]').value, { input: 'TYPEIN' });
  assert.equal(runner.next('dog cat').done, false);
  for (const _ of runner) {}
  assert.deepEqual(events.map(event => event.text), ['[[FD 30 [MIXED CASE]] DOG]\n']);
});

test('console input handles blank lines, malformed data and cancellation', () => {
  const events = [];
  const read = source => execute(compile(source), createState(), event => events.push(event));
  const blank = read('FPRINT REQUEST');
  blank.next();
  blank.next('');
  assert.equal(events[0].text, '[]\n');
  const typein = read('PRINT TYPEIN');
  typein.next();
  assert.throws(() => typein.next(''), /FIRST needs a nonempty/);
  const invalid = read('FPRINT REQUEST');
  invalid.next();
  assert.throws(() => invalid.next('[BAD'), /Missing closing bracket/);
  const cancelled = read('FPRINT REQUEST');
  cancelled.next();
  assert.equal(cancelled.return().done, true);
  assert.equal(cancelled.next('LATE').done, true);
  assert.equal(events.length, 1);
});

test('environment commands report call depth and signal a cancellable wait', () => {
  const text = [];
  const runner = execute(compile('TO N\nREPEAT 1 [PRINT LEVEL WAIT 30]\nEND\nN\nPRINT LEVEL'),
    createState(), event => text.push(event.text));
  let step;
  do { step = runner.next(); } while (!step.done && step.value?.waitMs === undefined);
  assert.deepEqual(step.value, { waitMs: 1000 });
  assert.deepEqual(text, ['1\n']);
  for (const _ of runner) {}
  assert.deepEqual(text, ['1\n', '0\n']);
  assert.throws(() => [...execute(compile('WAIT -1'))], /WAIT count/);
});

test('HELLO and GOODBYE clear the active workspace and exit', () => {
  for (const restart of ['HELLO', 'GOODBYE']) {
    const program = compile(`TO N\nPRINT 9\nEND\nMAKE "X 12\n${restart}\nFD 50`);
    const state = createState();
    for (const _ of execute(program, state)) {}
    assert.equal(program.procedures.size, 0);
    assert.equal(state.globals.size, 0);
    assert.equal(state.y, 0);
  }
});

test('RUN evaluates computed code, preserves quotes and shares procedure control', () => {
  const lines = [];
  const state = createState();
  const program = compile(`TO N :SIZE
RUN [REPEAT 2 [FD :SIZE]]
RUN [STOP]
FD 100
END
N 10
RUN [PRINT "WOW]
PRINT RUN (SE "SUM 18 5)`);
  for (const _ of execute(program, state, event => {
    if (event.type === 'text') lines.push(event.text);
  })) {}
  assert.equal(state.y, 20);
  assert.deepEqual(lines, ['WOW\n', '23\n']);
  assert.throws(() => [...execute(compile('PRINT RUN [1 2]'))], /complete value expression/);
  assert.throws(() => [...execute(compile('RUN 3'))], /RUN needs a list/);
});

test('TRACE reports values and STEP suspends once per direct source line', () => {
  const lines = [];
  const runner = execute(compile(`TO N :X
10 PRINT :X PRINT :X
20 OUTPUT :X
END
STEP N
PRINT N 7
ERASE STEP ALL
PRINT N 8`), createState(), event => lines.push(event.text));
  let step;
  do { step = runner.next(); } while (!step.done && !step.value?.input);
  assert.deepEqual(step.value, { input: 'STEP' });
  assert.deepEqual(lines, ['TRACE N 7\n', '10 PRINT :X PRINT :X\n']);
  do { step = runner.next(''); } while (!step.done && !step.value?.input);
  assert.deepEqual(step.value, { input: 'STEP' });
  assert.deepEqual(lines.slice(-3), ['7\n', '7\n', '20 OUTPUT :X\n']);
  for (const _ of runner) {}
  assert.deepEqual(lines.slice(-5), ['TRACE N OUTPUT 7\n', '7\n', '8\n', '8\n', '8\n']);
});

test('PAUSE reads call locals, survives prompt errors and resumes on the next line', () => {
  const lines = [];
  const runner = execute(compile(`TO CHECK :X
10 IF 1 = 1 THEN PAUSE PRINT "SKIP
20 PRINT :X
END
CHECK 7`), createState(), event => lines.push(event.text));
  function advance(response) {
    let step = runner.next(response);
    while (!step.done && !step.value?.input) step = runner.next();
    return step;
  }
  assert.deepEqual(advance().value, { input: 'PAUSE' });
  assert.deepEqual(advance('PRINT ! ignored ] ! :X').value, { input: 'PAUSE' });
  assert.deepEqual(advance('PRINT :MISSING').value, { input: 'PAUSE' });
  assert.deepEqual(advance('MAKE "X 8').value, { input: 'PAUSE' });
  assert.equal(advance('CO ! ignored [').done, true);
  assert.deepEqual(lines, ['7\n', '! Line 1: No value for :MISSING.\n', '8\n']);
});

test('DEBUG pauses the failing call and retains its caller', () => {
  const state = createState();
  for (const _ of execute(compile('DEBUG'), state)) {}
  const lines = [];
  const program = compile(`TO INNER :X
10 PRINT :MISSING PRINT "SKIP
20 PRINT :X
END
TO OUTER
INNER 4
PRINT "DONE
END
OUTER`);
  const runner = execute(program, state, event => lines.push(event.text));
  function advance(response) {
    let step = runner.next(response);
    while (!step.done && !step.value?.input) step = runner.next();
    return step;
  }
  assert.deepEqual(advance().value, { input: 'PAUSE' });
  assert.deepEqual(advance('PRINT :X').value, { input: 'PAUSE' });
  assert.equal(advance('CO').done, true);
  assert.deepEqual(lines, ['! Line 2: No value for :MISSING.\n', '4\n', '4\n', 'DONE\n']);
  for (const _ of execute(compile('DEBUG'), state)) {}
  assert.throws(() => [...execute(program, state)], /No value for :MISSING/);
});

test('ERSET can recover a numbered row with the failing call bindings', () => {
  const text = [];
  const source = `TO FIX
10 MAKE "X 42
20 ERRET ERLIN
END
TO SHOWX
10 LOCAL "X
20 PRINT :X
END
ERSET FIX
SHOWX
PRINT ERPRO
ERCLR`;
  for (const _ of execute(compile(source), createState(), event => text.push(event.text))) {}
  assert.deepEqual(text, ['42\n', 'SHOWX\n']);
});

test('error handlers can replace or retain diagnostics without recursion', () => {
  const program = body => compile(`TO HANDLE
${body}
END
ERSET HANDLE
PRINT :MISSING`);
  assert.throws(() => [...execute(program('STOP'), createState())], /No value for :MISSING/);
  assert.throws(() => [...execute(program('OUTPUT "CUSTOM'), createState())], /CUSTOM/);
  const text = [];
  assert.throws(() => [...execute(program('PRINT "ONCE PRINT :OTHER'), createState(), event => text.push(event.text))],
    /No value for :OTHER/);
  assert.deepEqual(text, ['ONCE\n']);
});

test('numbered rows and RUN can generate procedures in the active workspace', () => {
  const program = compile(`TO BUILD :N
10 RUN [TO RESULT]
20 20 PRINT "DONE
30 RUN SE [10 PRINT] :N
40 END
END
BUILD 73
RUN [RESULT]`);
  const text = [];
  for (const _ of execute(program, createState(), event => text.push(event.text))) {}
  assert.deepEqual(text, ['73\n', 'DONE\n']);
  assert.ok(program.procedures.has('RESULT'));
});

test('an invalid or unfinished definition does not publish a procedure', () => {
  const program = compile(`TO LEAVE
10 TO INCOMPLETE
20 STOP
END
LEAVE
RUN [TO BOGUS]
RUN [10 UNKNOWN]
RUN [END]`);
  assert.throws(() => [...execute(program, createState())], /Unknown command UNKNOWN/);
  assert.ok(!program.procedures.has('INCOMPLETE'));
  assert.ok(!program.procedures.has('BOGUS'));
});

test('programmatic editing preserves the installed procedure until END', () => {
  const program = compile(`TO REPORT :VALUE
10 PRINT "OLD
20 PRINT "REMOVE
END
TO REVISE
10 RUN [ED REPORT]
20 POT
30 10 PRINT :VALUE
40 POL 10
50 ERL 20
60 REPORT 42
70 END
END
BURY REPORT
REVISE
REPORT 42`);
  const text = [];
  for (const _ of execute(program, createState(), event => text.push(event.text))) {}
  assert.deepEqual(text, ['TO REPORT :VALUE\n', '10 PRINT :VALUE\n', 'OLD\n', 'REMOVE\n', '42\n']);
  assert.equal(program.procedures.get('REPORT').buried, true);
});

test('failed, abandoned, and conflicting edits never publish a candidate', () => {
  for (const [rows, error] of [
    ['20 10 BADCOMMAND\n30 END', /Unknown command BADCOMMAND/],
    ['20 10 PRINT "CHANGED\n30 STOP', null],
    ['20 ERASE REPORT\n30 END', /Procedure REPORT changed during EDIT/],
    ['20 ERL 99', /No numbered row 99/]
  ]) {
    const program = compile(`TO REPORT
10 PRINT "OLD
END
TO REVISE
10 EDIT REPORT
${rows}
END
REVISE`);
    const original = program.procedures.get('REPORT');
    const run = () => [...execute(program, createState())];
    if (error) assert.throws(run, error);
    else run();
    assert.equal(program.procedures.get('REPORT'), rows.includes('ERASE REPORT') ? undefined : original);
  }
});

test('a procedure edit preserves the body of a call already in progress', () => {
  const program = compile(`TO REPORT :VALUE
10 REVISE
20 PRINT "OLD
END
TO REVISE
10 EDIT REPORT
20 ERL 10
30 20 PRINT :VALUE
40 END
END
REPORT 42
REPORT 73`);
  const text = [];
  for (const _ of execute(program, createState(), event => text.push(event.text))) {}
  assert.deepEqual(text, ['OLD\n', '73\n']);
});

test('line and title commands also use a pending TO definition', () => {
  const program = compile(`RUN [TO REPORT :VALUE]
POT
RUN [20 PRINT "REMOVE]
RUN [10 PRINT "OLD]
RUN [10 PRINT :VALUE]
POL 10
ERL 20
RUN [END]
RUN [REPORT 42]`);
  const text = [];
  for (const _ of execute(program, createState(), event => text.push(event.text))) {}
  assert.deepEqual(text, ['TO REPORT :VALUE\n', '10 PRINT :VALUE\n', '42\n']);
});

test('source comments ignore delimiters and preserve physical diagnostic lines', () => {
  const source = [
    '! TO WRONG [',
    'TO WALK ! ]',
    '10 FD ! ignored [ ! 4',
    '! END',
    'END ! ]',
    'WALK',
    'PRINT "HELLO!',
  ].join('\r\n');
  const { state, events } = run(source);
  assert.equal(state.y, 4);
  assert.ok(events.some(event => event.text === 'HELLO!\n'));
  assert.throws(() => compile(source + '\r\nUNRECOGNIZED'), /Line 8:/);
});

test('RUN and generated procedures ignore comments in evaluated source', () => {
  const { state } = run(`RUN (LIST "TO "WALK "!hidden)
RUN (LIST "10 "FD "!hidden! 4)
RUN (LIST "END "!hidden)
RUN [WALK]
RUN (LIST "FD "!hidden! 2)`);
  assert.equal(state.y, 6);
});

test('infinite canvas suspends movement boundaries and snapshots until return to the square', () => {
  const state = createState(), events = [];
  const step = source => [...execute(compile(source), state, event => events.push(event))];
  step('WRAP SETXY 190 0 MAKE "FINITE SNAP');
  events.length = 0;

  state.infiniteCanvas = true;
  step('NOWRAP WRAP NEWSNAP MAKE "INERT SNAP SETXY 420 0');
  assert.equal(state.wrap, true);
  assert.equal(state.bounded, false);
  assert.equal(state.x, 420);
  assert.deepEqual(events, [{ type: 'line', from: [190, 0], to: [420, 0] }]);
  step('DISPLAY :FINITE WIPE :FINITE DISPLAY :INERT WIPE :INERT');
  assert.equal(state.x, 420);
  assert.equal(events.length, 1);
  assert.throws(() => step('DISPLAY 1'), /needs a snapshot/);

  state.infiniteCanvas = false;
  step('DISPLAY :INERT WIPE :INERT');
  assert.equal(state.x, 420);
  assert.equal(events.length, 1);
  step('PU SETXY 0 0 DISPLAY :FINITE');
  assert.equal(state.x, 190);
  assert.deepEqual(events.at(-1), { type: 'line', from: [0, 0], to: [190, 0] });

  step('NOWRAP');
  state.infiniteCanvas = true;
  step('WRAP NOWRAP SETXY 500 0');
  assert.equal(state.x, 500);
  assert.equal(state.bounded, true);
  state.infiniteCanvas = false;
  assert.throws(() => step('SETXY 510 0'), /movement exceeds the display boundary/);
  step('SETXY 0 0');
  assert.equal(state.x, 0);
});
