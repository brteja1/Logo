const aliases = {
  FD: 'FORWARD', BK: 'BACK', BACKWARD: 'BACK', RT: 'RIGHT', LT: 'LEFT',
  PU: 'PENUP', PD: 'PENDOWN', CS: 'CLEARSCREEN', WC: 'WIPECLEAN', HT: 'HIDETURTLE', ST: 'SHOWTURTLE', PR: 'PRINT', F: 'FIRST', L: 'LAST', BF: 'BUTFIRST', BL: 'BUTLAST', SE: 'SENTENCE'
};
const arity = { FORWARD: 1, BACK: 1, RIGHT: 1, LEFT: 1,
  PENUP: 0, PENDOWN: 0, CLEARSCREEN: 0, WIPECLEAN: 0, STOP: 0, REPEAT: 1, HOME: 0, SETX: 1, SETY: 1, SETXY: 2, SETHEADING: 1,
  HIDETURTLE: 0, SHOWTURTLE: 0 };
const reporters = { COUNT: 1, FIRST: 1, LAST: 1, BUTFIRST: 1, BUTLAST: 1,
  WORD: 2, SENTENCE: 2, LIST: 2, FPUT: 2, LPUT: 2, WORDP: 1, LISTP: 1, EMPTYP: 1, EQUAL: 2 };
Object.assign(arity, { PRINT: 1, TYPE: 1, FPRINT: 1 });
const variable = new Set(['WORD', 'SENTENCE', 'LIST', 'FPUT', 'LPUT', 'PRINT', 'TYPE']);
const word = value => !Array.isArray(value);
const textOf = value => String(value);
const equal = (a, b) => Array.isArray(a) ? Array.isArray(b) && a.length === b.length && a.every((v, i) => equal(v, b[i])) : word(b) && textOf(a) === textOf(b);
const format = (value, full = false) => Array.isArray(value) ? (full ? '[' : '') + value.map(v => format(v, true)).join(' ') + (full ? ']' : '') : textOf(value).replaceAll('%', ' ');
function report(name, args, line) {
  const first = args[0], seq = word(first) ? textOf(first) : first;
  const truth = value => value ? 'TRUE' : 'FALSE';
  if (name === 'WORDP') return truth(word(first));
  if (name === 'LISTP') return truth(!word(first));
  if (name === 'EMPTYP') return truth(seq.length === 0);
  if (name === 'EQUAL') return truth(equal(first, args[1]));
  if (name === 'COUNT') return seq.length;
  if (['FIRST', 'LAST', 'BUTFIRST', 'BUTLAST'].includes(name)) {
    if (!seq.length) fail(`${name} needs a nonempty word or list.`, line);
    if (name === 'FIRST') return seq[0];
    if (name === 'LAST') return seq.at(-1);
    return name === 'BUTFIRST' ? seq.slice(1) : seq.slice(0, -1);
  }
  if (name === 'WORD') {
    if (!args.every(word)) fail('WORD inputs must be words.', line);
    return args.map(textOf).join('');
  }
  if (name === 'LIST') return args.slice();
  if (name === 'SENTENCE') return args.flatMap(v => word(v) ? [v] : v);
  const last = args.at(-1);
  if (!Array.isArray(last)) fail(`${name} last input must be a list.`, line);
  return name === 'FPUT' ? [...args.slice(0, -1), ...last] : [...last, ...args.slice(0, -1)];
}
const own = (object, key) => Object.hasOwn(object, key);
const namePattern = /^[A-Z][A-Z0-9_]*$/;
export class LogoError extends Error {
  constructor(message, line) { super(`Line ${line}: ${message}`); this.line = line; }
}
const fail = (message, line) => { throw new LogoError(message, line); };

// Compilation is separate from execution so syntax errors have no drawing effects.
export function compile(source, active = new Map()) {
  // Copy records so prompt compilation cannot mutate the active program.
  const procedures = new Map([...active].map(([name, procedure]) => [name, { ...procedure }]));
  const main = [];
  let current = null;
  let brackets = 0;
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  for (let index = 0; index < lines.length; index++) {
    let text = lines[index].trim().toUpperCase();
    const line = index + 1;
    if (!text) continue;
    if (!brackets && /^TO(?:\s|$)/.test(text)) {
      if (current) fail('Nested TO is not supported.', line);
      const [, name, ...inputs] = text.split(/\s+/);
      if (!namePattern.test(name ?? '') || own(arity, name) || own(reporters, name) || own(aliases, name)) fail('Invalid procedure name.', line);
      if (procedures.has(name)) fail(`Duplicate procedure ${name}.`, line);
      if (inputs.some(input => !/^:[A-Z][A-Z0-9_]*$/.test(input)) || new Set(inputs).size !== inputs.length) fail('Use unique colon-prefixed procedure inputs.', line);
      current = { name, inputs: inputs.map(input => input.slice(1)), rows: [], lastNumber: 0, line };
      procedures.set(name, current);
      continue;
    }
    if (!brackets && text === 'END') {
      if (!current) fail('END needs TO.', line);
      current = null;
      continue;
    }
    if (current) {
      const numbered = /^(\d+)\s+(.*)$/.exec(text);
      if (numbered) {
        const number = Number(numbered[1]);
        if (!Number.isSafeInteger(number) || number <= current.lastNumber) fail('Procedure line numbers must increase.', line);
        current.lastNumber = number;
        text = numbered[2];
      }
    }
    brackets += (text.match(/\[/g) ?? []).length - (text.match(/\]/g) ?? []).length;
    (current ? current.rows : main).push({ text, line });
  }
  if (current) fail(`Missing END for ${current.name}.`, current.line);
  function commands(rows) {
    const tokens = rows.flatMap(({ text, line }) =>
      [...text.matchAll(/\"[^\s\[\]]*|[\[\]()]|[^\s\[\]()]+/g)].map(m => ({ text: m[0], line, start: m.index, end: m.index + m[0].length })));
    let cursor = 0;
    function expression(depth = 0) {
      const token = tokens[cursor++];
      const line = token?.line ?? tokens.at(-1)?.line ?? 1;
      if (depth >= 128) fail('Host expression nesting limit reached (128).', line);
      if (!token) fail('Missing value input.', line);
      const value = token.text;
      if (value.startsWith('"')) return { literal: value.slice(1) };
      if (/^:[A-Z][A-Z0-9_]*$/.test(value)) return { ref: value.slice(1) };
      if (/^[+-]?\d+$/.test(value) && Number.isSafeInteger(Number(value))) return { number: Number(value) };
      if (value === '[') {
        function literalList(n) {
          if (n > 128) fail('Host list nesting limit reached (128).', line);
          const values = [];
          while (cursor < tokens.length) {
            let token = tokens[cursor++], item = token.text;
            if (item === ']') return values;
            if (item === '[') values.push(literalList(n + 1));
            else {
              while (cursor < tokens.length && !['[',']'].includes(tokens[cursor].text) && tokens[cursor].line === token.line && tokens[cursor].start === token.end) {
                token = tokens[cursor++]; item += token.text;
              }
              values.push(item);
            }
          }
          fail('Missing closing bracket.', line);
        }
        return { literal: literalList(1) };
      }
      if (value === '(') {
        const next = aliases[tokens[cursor]?.text] ?? tokens[cursor]?.text;
        let result;
        if (variable.has(next) && own(reporters, next)) {
          cursor++;
          const args = [];
          while (cursor < tokens.length && tokens[cursor].text !== ')') args.push(expression(depth + 1));
          if (args.length < 2) fail(`${next} currently needs at least two inputs.`, line);
          result = { reporter: next, args };
        } else result = expression(depth + 1);
        if (tokens[cursor++]?.text !== ')') fail('Missing closing parenthesis.', line);
        return result;
      }
      const name = aliases[value] ?? value;
      if (!own(reporters, name)) fail(`Expected a value, got ${value}.`, line);
      return { reporter: name, args: Array.from({ length: reporters[name] }, () => expression(depth + 1)) };
    }
    function body(depth = 0, openingLine = 1) {
      const result = [];
      while (cursor < tokens.length) {
        let { text: token, line } = tokens[cursor++];
        const grouped = token === '(';
        if (grouped) token = tokens[cursor++]?.text;
        if (token === ']') {
          if (!depth) fail('Unexpected closing bracket.', line);
          return result;
        }
        const name = aliases[token] ?? token;
        const count = own(arity, name) ? arity[name] : procedures.get(name)?.inputs.length;
        if (count === undefined) fail(`Unknown command ${token}.`, line);
        const args = [];
        if (grouped) {
          if (!['PRINT', 'TYPE'].includes(name)) fail('Only PRINT and TYPE support command grouping in this increment.', line);
          while (cursor < tokens.length && tokens[cursor].text !== ')') args.push(expression());
          if (!args.length || tokens[cursor++]?.text !== ')') fail('Missing command input or closing parenthesis.', line);
        } else for (let n = 0; n < count; n++) args.push(expression());
        if ((name === 'REPEAT' || ['FORWARD','BACK','RIGHT','LEFT','SETX','SETY','SETXY','SETHEADING'].includes(name)) && args.some(a => 'literal' in a && (Array.isArray(a.literal) || !/^[+-]?\d+$/.test(a.literal)))) fail('Numeric commands require integer inputs.', line);
        const command = { name, args, line };
        if (name === 'REPEAT') {
          if (tokens[cursor++]?.text !== '[') fail('REPEAT needs a bracketed instruction list.', line);
          if (depth >= 128) fail('Host instruction-list nesting limit reached (128).', line);
          command.body = body(depth + 1, line);
        }
        result.push(command);
      }
      if (depth) fail('Missing closing bracket.', openingLine);
      return result;
    }
    return body();
  }

  for (const procedure of procedures.values()) {
    if (!active.has(procedure.name)) procedure.body = commands(procedure.rows);
  }
  return { main: commands(main), procedures };
}

export function createState() { return { x: 0, y: 0, heading: 0, penDown: true, visible: true }; }
export function* execute(program, state = createState(), emit = () => {}) {
  const frames = [{ body: program.main, pc: 0, inputs: new Map(), kind: 'call' }];
  const valueOf = (arg, line) => {
    if ('number' in arg) return arg.number;
    if ('literal' in arg) return arg.literal;
    if ('reporter' in arg) return report(arg.reporter, arg.args.map(a => valueOf(a, line)), line);
    for (let n = frames.length - 1; n >= 0; n--) {
      if (frames[n].inputs.has(arg.ref)) return frames[n].inputs.get(arg.ref);
    }
    fail(`No value for :${arg.ref}.`, line);
  };
  while (frames.length) {
    const frame = frames.at(-1);
    if (frame.pc === frame.body.length) {
      if (frame.kind === 'repeat' && --frame.remaining > 0) frame.pc = 0;
      else frames.pop();
      yield { ...state };
      continue;
    }
    const command = frame.body[frame.pc++];
    const { name, line } = command;
    let args = command.args.map(arg => valueOf(arg, line));
    if (['FORWARD','BACK','RIGHT','LEFT','SETX','SETY','SETXY','SETHEADING','REPEAT'].includes(name)) {
      args = args.map(value => {
        if (Array.isArray(value) || !/^[+-]?\d+$/.test(String(value)) || !Number.isSafeInteger(Number(value))) fail('Numeric commands require integer inputs.', line);
        return Number(value);
      });
    }
    if (name === 'REPEAT') {
      const count = args[0];
      if (!Number.isSafeInteger(count) || count < 0) fail('REPEAT count must be a nonnegative safe integer.', line);
      if (count > 0) {
        if (frames.length >= 256) fail('Host execution depth limit reached (256).', line);
        frames.push({ body: command.body, pc: 0, inputs: new Map(), kind: 'repeat', remaining: count });
      }
    } else if (program.procedures.has(name)) {
      if (frames.length >= 256) fail('Host execution depth limit reached (256).', line);
      const proc = program.procedures.get(name);
      frames.push({ body: proc.body, pc: 0, inputs: new Map(proc.inputs.map((key, n) => [key, args[n]])), kind: 'call' });
    } else if (name === 'STOP') {
      while (frames.at(-1)?.kind === 'repeat') frames.pop();
      frames.pop();
    } else if (['PRINT', 'TYPE', 'FPRINT'].includes(name)) {
      emit({ type: 'text', text: args.map(value => format(value, name === 'FPRINT')).join(' ') + (name === 'TYPE' ? '' : '\n') });
    } else if (name === 'PENUP') state.penDown = false;
    else if (name === 'PENDOWN') state.penDown = true;
    else if (name === 'HIDETURTLE') state.visible = false;
    else if (name === 'SHOWTURTLE') state.visible = true;
    else if (['SETX', 'SETY', 'SETXY', 'SETHEADING'].includes(name)) {
      if (args.some(value => value < -32768 || value > 32767)) fail(`${name} input must be between -32768 and 32767.`, line);
      if (name === 'SETHEADING') state.heading = ((args[0] % 360) + 360) % 360;
      else {
        const x = name === 'SETY' ? state.x : args[0];
        const y = name === 'SETX' ? state.y : name === 'SETY' ? args[0] : args[1];
        if (Math.abs(x) > 200 || Math.abs(y) > 200) fail('NOWRAP: movement exceeds the display boundary.', line);
        if (state.penDown) emit({ type: 'line', from: [state.x, state.y], to: [x, y] });
        Object.assign(state, { x, y });
      }
    } else if (name === 'HOME') {
      if (state.penDown) emit({ type: 'line', from: [state.x, state.y], to: [0, 0] });
      Object.assign(state, { x: 0, y: 0, heading: 0 });
    } else if (name === 'CLEARSCREEN' || name === 'WIPECLEAN') {
      if (name === 'CLEARSCREEN') Object.assign(state, { x: 0, y: 0, heading: 0 });
      emit({ type: 'clear' });
    } else {
      const amount = args[0];
      if (amount < -32768 || amount > 32767) fail(`${name} input must be between -32768 and 32767.`, line);
      if (name === 'RIGHT' || name === 'LEFT') state.heading = ((state.heading + (name === 'RIGHT' ? amount : -amount)) % 360 + 360) % 360;
      else {
        const distance = name === 'BACK' ? -amount : amount;
        const angle = state.heading * Math.PI / 180;
        let x = state.x + distance * Math.sin(angle);
        let y = state.y + distance * Math.cos(angle);
        const epsilon = 1e-9;
        if (Math.abs(x) > 200 + epsilon || Math.abs(y) > 200 + epsilon) fail('NOWRAP: movement exceeds the display boundary.', line);
        x = Math.max(-200, Math.min(200, x)); y = Math.max(-200, Math.min(200, y));
        if (state.penDown) emit({ type: 'line', from: [state.x, state.y], to: [x, y] });
        Object.assign(state, { x, y });
      }
    }
    yield { ...state };
  }
  return state;
}
