const clockOrigin = performance.now();
const aliases = {
  FD: 'FORWARD', BK: 'BACK', BACKWARD: 'BACK', RT: 'RIGHT', LT: 'LEFT',
  PU: 'PENUP', PD: 'PENDOWN', CS: 'CLEARSCREEN', WC: 'WIPECLEAN', HT: 'HIDETURTLE', ST: 'SHOWTURTLE', PR: 'PRINT', F: 'FIRST', L: 'LAST', BF: 'BUTFIRST', BL: 'BUTLAST', SE: 'SENTENCE',
  IFT: 'IFTRUE', IFF: 'IFFALSE', SETT: 'SETTURTLE', DEFAR: 'DEFINEARRAY', PO: 'PRINTOUT', ER: 'ERASE', CO: 'CONTINUE', ED: 'EDIT',
  '#': 'REPCOUNT'
};
const arity = { FORWARD: 1, BACK: 1, RIGHT: 1, LEFT: 1,
  PENUP: 0, PENDOWN: 0, CLEARSCREEN: 0, WIPECLEAN: 0, STOP: 0, REPEAT: 1, HOME: 0, SETX: 1, SETY: 1, SETXY: 2, SETHEADING: 1,
  HIDETURTLE: 0, SHOWTURTLE: 0, IF: 1, ELSE: 0, TEST: 1, IFTRUE: 0, IFFALSE: 0 };
const reporters = { COUNT: 1, FIRST: 1, LAST: 1, BUTFIRST: 1, BUTLAST: 1,
  WORD: 2, SENTENCE: 2, LIST: 2, FPUT: 2, LPUT: 2, WORDP: 1, LISTP: 1, EMPTYP: 1, EQUAL: 2,
  SUM: 2, DIFFERENCE: 2, PRODUCT: 2, QUOTIENT: 2, REMAINDER: 2, GREATER: 2, LESS: 2,
  RANDOM: 0, INTEGER: 1, NUMBERP: 1, BOTH: 2, EITHER: 2, NOT: 1, SIN: 1, COS: 1 };
Object.assign(arity, { PRINT: 1, TYPE: 1, FPRINT: 1, LABEL: 1, SETLABELHEIGHT: 1 });
const variable = new Set(['WORD', 'SENTENCE', 'LIST', 'FPUT', 'LPUT', 'PRINT', 'TYPE', 'SUM', 'PRODUCT']);
const oneOrMore = new Set(['SUM', 'PRODUCT']);
Object.assign(arity, { MAKE: 2, LOCAL: 1, OUTPUT: 1, GO: 1, TOPLEVEL: 0, SETTURTLE: 1, WRAP: 0, NOWRAP: 0, DISPLAY: 1, WIPE: 1, NEWSNAP: 0 });
Object.assign(reporters, { THING: 1, XCOR: 0, YCOR: 0, HEADING: 0, HERE: 0, PENP: 0, SNAP: 0, REPCOUNT: 0 });
Object.assign(arity, { DEFINEARRAY: 3, STORE: 3 });
Object.assign(reporters, { GET: 2, ASIZE: 1, CONTENTS: 0, TEXT: 1, BURIED: 0, REQUEST: 0, TYPEIN: 0, CLOCK: 0, DATE: 0, TIME: 0, LEVEL: 0, RUN: 1, ERLIN: 0, ERPRO: 0 });
Object.assign(arity, { PRINTOUT: 1, ERASE: 1, BURY: 1, POTS: 0, SETASIZE: 1, WAIT: 1, HELLO: 0, GOODBYE: 0, RUN: 1, TRACE: 1, STEP: 1, PAUSE: 0, CONTINUE: 0, DEBUG: 0, ERSET: 1, ERCLR: 0, ERRET: 1, EDIT: 1, ERL: 1, POL: 1, POT: 0 });
const workspaceCommands = new Set(['PRINTOUT', 'ERASE', 'BURY', 'POTS', 'TRACE', 'STEP']);
const groupedArrays = { DEFINEARRAY: [3, 5], STORE: [3, 5], GET: [2, 4] };
const longCommands = {
  'ERASE LINE': 'ERL', 'PRINTOUT LINE': 'POL', 'PRINTOUT TITLE': 'POT'
};
const workspaceSelectors = {
  PRINTOUT: ['ALL', 'ARRAY', 'ARRAYS', 'NAMES', 'PROCEDURES', 'TITLES'],
  ERASE: ['ALL', 'ARRAY', 'ARRAYS', 'BURY', 'NAME', 'NAMES', 'PROCEDURES', 'STEP', 'TRACE'],
  BURY: ['ALL'], STEP: ['ALL'], TRACE: ['ALL'],
  'ERASE BURY': ['ALL'], 'ERASE STEP': ['ALL'], 'ERASE TRACE': ['ALL']
};
export const primitiveNames = Object.freeze({
  ...Object.fromEntries([...Object.keys(arity), ...Object.keys(reporters)].map(name => [name, name])),
  ...aliases
});
export function selectorNames(command) {
  const [head, ...tail] = command.split(' ');
  const form = [primitiveNames[head] ?? head, ...tail].join(' ');
  return [...(Object.hasOwn(workspaceSelectors, form) ? workspaceSelectors[form] : []),
    ...Object.keys(longCommands).filter(name => name.startsWith(form + ' ')).map(name => name.split(' ')[1])];
}
const supportsCommandGrouping = name => ['IF', 'PRINT', 'TYPE'].includes(name) || own(groupedArrays, name);
function checkArrayArity(name, count, line) {
  const [min, max] = groupedArrays[name];
  if (count < min || count > max) fail(`${name} needs ${min} to ${max} inputs.`, line);
}
const UNASSIGNED = Symbol('unassigned local');
const MAX_INT = 2147483647;
const MAX_FLOAT = 1.7014e38;
const MIN_FLOAT_INPUT = 1e-38;
const MIN_FLOAT_RESULT = 2.9387e-39;
const integerSpelling = /^[+-]?\d+$/;
const numericSpelling = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[EN]\d+)?$/i;
const numericMotionCommands = new Set(['FORWARD', 'BACK', 'RIGHT', 'LEFT', 'SETXY']);
const integerCommands = new Set(['SETX', 'SETY', 'SETHEADING', 'REPEAT']);
class Snapshot {
  constructor(marks, picture, displacement, inert = false) {
    this.id = Symbol('snapshot');
    this.marks = marks;
    this.picture = picture;
    this.displacement = displacement;
    this.inert = inert;
  }
}
const viewport = [-200, -200, 200, 200];
function clipLabel(mark) {
  if (!mark.clip) return viewport;
  const [left, bottom, right, top] = mark.clip;
  const clipped = [Math.max(-200, left), Math.max(-200, bottom),
    Math.min(200, right), Math.min(200, top)];
  return clipped[0] < clipped[2] && clipped[1] < clipped[3] ? clipped : null;
}
function translateLabel(mark, x, y, clip) {
  return { ...mark, at: [mark.at[0] + x, mark.at[1] + y],
    clip: [clip[0] + x, clip[1] + y, clip[2] + x, clip[3] + y] };
}
class FloatWord {
  constructor(value, text) {
    this.value = value;
    this.text = text;
  }

  toString() { return this.text; }
}
const word = value => typeof value === 'string' || typeof value === 'number' || value instanceof FloatWord;
const containsSnapshot = value => value instanceof Snapshot ||
  (Array.isArray(value) && value.some(containsSnapshot));
const textOf = value => String(value);
function parseLogoNumber(value) {
  if (value instanceof FloatWord) return { value: value.value, isFloat: true };
  if (typeof value === 'number') return Number.isInteger(value) && Math.abs(value) <= MAX_INT ? { value, isFloat: false } : null;
  if (typeof value !== 'string' || !numericSpelling.test(value)) return null;
  if (integerSpelling.test(value)) {
    const n = Number(value);
    return Number.isSafeInteger(n) && Math.abs(n) <= MAX_INT ? { value: n, isFloat: false } : null;
  }
  const n = Number(value.toUpperCase().replace('N', 'e-').replace('E', 'e+'));
  const magnitude = Math.abs(n);
  const zero = n === 0 && !/[1-9]/.test(value.split(/[EN]/i, 1)[0]);
  return zero || (magnitude >= MIN_FLOAT_INPUT && magnitude <= MAX_FLOAT) ? { value: n, isFloat: true } : null;
}
function isIntegerInput(value) {
  return !Array.isArray(value) && integerSpelling.test(String(value)) && Number.isSafeInteger(Number(value));
}

function outsideMotionRange(value) {
  return value < -32768 || value > 32767;
}

function scalarMotionInputs(name, args, line) {
  const values = integerCommands.has(name) ? args : args.map(value => {
    const number = parseLogoNumber(value);
    if (!number) fail(`${name} needs a numeric input.`, line);
    return number.value;
  });
  if (values.some(outsideMotionRange)) fail(`${name} input must be between -32768 and 32767.`, line);
  return values;
}

function formatFloat(n, line) {
  const magnitude = Math.abs(n);
  if (!Number.isFinite(n) || magnitude > MAX_FLOAT || (magnitude > 0 && magnitude < MIN_FLOAT_RESULT)) {
    fail('Floating-point result is out of range.', line);
  }
  const rounded = Number(n.toPrecision(7));
  const [mantissa, power] = rounded.toExponential().split('e');
  const exponent = Number(power);
  const integerDigits = Math.max(0, exponent + 1);
  const fractionalDigits = Math.max(0, (mantissa.split('.')[1]?.length ?? 0) - exponent);
  if (integerDigits + fractionalDigits <= 7) {
    const decimal = rounded.toFixed(fractionalDigits);
    return new FloatWord(n, fractionalDigits === 0 ? decimal + '.' : decimal);
  }
  return new FloatWord(n, mantissa + (exponent < 0 ? 'N' : 'E') + Math.abs(exponent));
}
function requireIntegerResult(n, line) {
  if (!Number.isSafeInteger(n) || Math.abs(n) > MAX_INT) fail(`Integer result must be between -${MAX_INT} and ${MAX_INT}.`, line);
  return n === 0 ? 0 : n;
}
const equal = (a, b) => {
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((v, i) => equal(v, b[i]));
  if (a instanceof Snapshot || b instanceof Snapshot) return a === b;
  if (!word(b)) return false;
  const na = parseLogoNumber(a), nb = parseLogoNumber(b);
  if (na && nb) return na.value === nb.value;
  return textOf(a) === textOf(b);
};
const format = (value, full = false) => Array.isArray(value) ? (full ? '[' : '') + value.map(v => format(v, true)).join(' ') + (full ? ']' : '') : textOf(value).replaceAll('%', ' ');
function report(name, args, line) {
  const first = args[0], seq = word(first) ? textOf(first) : first;
  const truth = value => value ? 'TRUE' : 'FALSE';
  const num = (v, op = name) => {
    const parsed = parseLogoNumber(v);
    if (!parsed) fail(`${op} requires numeric inputs.`, line);
    return parsed;
  };
  const bool = v => {
    if (!word(v)) fail(`${name} inputs must be TRUE or FALSE.`, line);
    const u = textOf(v).toUpperCase();
    if (u === 'TRUE') return true;
    if (u === 'FALSE') return false;
    fail(`${name} inputs must be TRUE or FALSE.`, line);
  };
  if (name === 'WORDP') return truth(word(first));
  if (name === 'LISTP') return truth(Array.isArray(first));
  if (name === 'NUMBERP') return truth(parseLogoNumber(first) !== null);
  if (name === 'EMPTYP') return truth(seq.length === 0);
  if (name === 'EQUAL') return truth(equal(first, args[1]));
  if (name === 'GREATER' || name === 'LESS') {
    const a = num(first), b = num(args[1]);
    return truth(name === 'GREATER' ? a.value > b.value : a.value < b.value);
  }
  if (name === 'BOTH' || name === 'EITHER') {
    const a = bool(first), b = bool(args[1]);
    return truth(name === 'BOTH' ? a && b : a || b);
  }
  if (name === 'NOT') return truth(!bool(first));
  if (name === 'RANDOM') return Math.floor(Math.random() * 10);
  if (name === 'INTEGER') {
    const { value } = num(first);
    return requireIntegerResult(Math.abs(value) > MAX_INT ? value : Math.trunc(value), line);
  }
  if (name === 'SIN' || name === 'COS') {
    const deg = num(first).value;
    const mod = ((deg % 360) + 360) % 360;
    if (name === 'SIN') {
      if (mod === 0 || mod === 180) return '0.';
      if (mod === 90) return '1.';
      if (mod === 270) return '-1.';
      return formatFloat(Math.sin(deg * Math.PI / 180), line);
    }
    if (mod === 90 || mod === 270) return '0.';
    if (mod === 0) return '1.';
    if (mod === 180) return '-1.';
    return formatFloat(Math.cos(deg * Math.PI / 180), line);
  }
  if (name === 'SUM' || name === 'PRODUCT') {
    const nums = args.map(v => num(v));
    const isFloat = nums.some(n => n.isFloat);
    const total = name === 'SUM' ? nums.reduce((acc, n) => acc + n.value, 0) : nums.reduce((acc, n) => acc * n.value, 1);
    return isFloat ? formatFloat(total, line) : requireIntegerResult(total, line);
  }
  if (name === 'DIFFERENCE' || name === 'QUOTIENT' || name === 'REMAINDER') {
    const a = num(first), b = num(args[1]);
    if (name === 'DIFFERENCE') {
      const diff = a.value - b.value;
      return a.isFloat || b.isFloat ? formatFloat(diff, line) : requireIntegerResult(diff, line);
    }
    if (b.value === 0) fail('Cannot divide by zero.', line);
    if (name === 'REMAINDER') {
      if (a.isFloat || b.isFloat) fail('REMAINDER requires integer inputs.', line);
      return requireIntegerResult(a.value % b.value, line);
    }
    return a.isFloat || b.isFloat ? formatFloat(a.value / b.value, line) : requireIntegerResult(Math.trunc(a.value / b.value), line);
  }
  if (name === 'COUNT') {
    if (first instanceof Snapshot) fail('COUNT needs a word or list.', line);
    return seq.length;
  }
  if (['FIRST', 'LAST', 'BUTFIRST', 'BUTLAST'].includes(name)) {
    if (first instanceof Snapshot) fail(`${name} needs a word or list.`, line);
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
  if (name === 'SENTENCE') return args.flatMap(v => Array.isArray(v) ? v : [v]);
  const last = args.at(-1);
  if (!Array.isArray(last)) fail(`${name} last input must be a list.`, line);
  return name === 'FPUT' ? [...args.slice(0, -1), ...last] : [...last, ...args.slice(0, -1)];
}
const own = (object, key) => Object.hasOwn(object, key);
const namePattern = /^[A-Z][A-Z0-9_]*$/;
const lineBreak = /\r\n?|\n/;
export class LogoError extends Error {
  constructor(message, line) { super(`Line ${line}: ${message}`); this.line = line; }
}
const fail = (message, line) => { throw new LogoError(message, line); };

// Keep source offsets and line endings for title selection and diagnostics.
export function maskComments(source) {
  return source.replace(
    /(?<!\S)![^!\r\n]*!?/g,
    comment => comment.replace(/\S/g, ' ')
  );
}

function isDefinitionRow(source) {
  return /^(?:TO(?:\s|$)|END$|\d+(?:\s|$))/i.test(source);
}

function procedureSource(header, rows = []) {
  return [header, ...rows, 'END'].join('\n');
}

function tokenize(rows) {
  const tokens = [];
  const groupDepth = [0];
  const spelling = /"[^\s\[\]]*|[\[\]()+\-*/\\=<>]|[^\s\[\]()+\-*/\\=<>]+/g;
  for (const { text, line, definition } of rows) {
    if (definition) {
      tokens.push({ text, line });
      continue;
    }
    spelling.lastIndex = 0;
    let match;
    while ((match = spelling.exec(text))) {
      let token = match[0];
      const level = groupDepth.length - 1;
      if (token[0] === '"' && groupDepth[level] > 0) {
        let wordDepth = 0;
        for (let i = 1; i < token.length; i++) {
          if (token[i] === '(') wordDepth++;
          if (token[i] !== ')') continue;
          if (wordDepth === 0) {
            token = token.slice(0, i);
            spelling.lastIndex = match.index + i;
            break;
          }
          wordDepth--;
        }
      } else if (token === '[') groupDepth.push(0);
      else if (token === ']' && level > 0) groupDepth.pop();
      else if (token === '(') groupDepth[level]++;
      else if (token === ')' && groupDepth[level] > 0) groupDepth[level]--;
      tokens.push({ text: token, line, start: match.index, end: spelling.lastIndex });
    }
  }
  return tokens;
}

function numericOperand(spelling) {
  const number = parseLogoNumber(spelling);
  return number && !number.isFloat ? { number: number.value || 0 } : { literal: spelling };
}

export function promptCompletion(source, caret, procedures, globals) {
  const rows = maskComments(source).split(lineBreak).map((text, index) => ({ text, line: index + 1 }));
  const beforeCaret = source.slice(0, caret).split(lineBreak);
  const line = beforeCaret.length;
  const column = beforeCaret.at(-1).length;
  const token = tokenize(rows).find(part => part.line === line && part.start < column && column <= part.end);
  if (!token || !/^:?[a-z][a-z0-9_]*$/i.test(token.text)) return null;

  const offset = caret - column;
  const start = offset + token.start;
  const end = offset + token.end;
  const prefix = source.slice(start, caret).toUpperCase();
  const probe = { line, start: rows[line - 1].text.slice(0, token.start).toUpperCase().length };
  try {
    // The parser stops at the name before it tries to resolve the partial spelling.
    compile(source.slice(0, end), procedures, 'commands', probe);
  } catch (error) {
    if (error !== probe && !(error instanceof LogoError)) throw error;
  }
  const procedureNames = [...procedures.keys()];
  let names;
  if (prefix.startsWith(':')) {
    if (probe.kind !== 'value') return null;
    names = Array.from(globals ?? [], ([name]) => ':' + name);
  } else if (probe.kind === 'value') {
    names = [...procedureNames, ...Object.keys(primitiveNames).filter(name => own(reporters, primitiveNames[name]))];
  } else if (probe.kind === 'selector') {
    names = [...procedureNames, ...probe.extra];
  } else if (probe.kind === 'instruction') {
    names = Object.keys(primitiveNames).filter(name => name !== 'ELSE' && own(arity, primitiveNames[name]));
    if (probe.grouped) names = names.filter(name => supportsCommandGrouping(aliases[name] ?? name));
    else names.push(...procedureNames);
    names.push(...probe.extra);
    if (!maskComments(source.slice(0, start)).trim()) names.push('TO');
  } else return null;

  const matches = [...new Set(names)].filter(name => name.startsWith(prefix));
  if (!matches.length) return null;
  let text = matches[0];
  while (!matches.every(name => name.startsWith(text))) text = text.slice(0, -1);
  if (text === token.text.toUpperCase() || (matches.length > 1 && text === prefix)) return null;
  return { start, end, text };
}

// Compilation is separate from execution so syntax errors have no drawing effects.
export function compile(source, active = new Map(), runMode, completion) {
  // Copy records so prompt compilation cannot mutate the active program.
  const procedures = runMode ? active : new Map([...active].map(([name, procedure]) => [name, { ...procedure }]));
  const main = [];
  let current = null;
  let brackets = 0;
  const lines = maskComments(source).split(lineBreak);
  for (let index = 0; !runMode && index < lines.length; index++) {
    let text = lines[index].trim().toUpperCase();
    const line = index + 1;
    if (!text) continue;
    if (!brackets && /^TO(?:\s|$)/.test(text)) {
      if (current) fail('Nested TO is not supported.', line);
      const [, name, ...inputs] = text.split(/\s+/);
      if (!namePattern.test(name ?? '') || own(arity, name) || own(reporters, name) || own(aliases, name) || name === 'THEN') fail('Invalid procedure name.', line);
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
    let label;
    if (current) {
      const numbered = /^(\d+)\s+(.*)$/.exec(text);
      if (numbered) {
        const number = Number(numbered[1]);
        if (!Number.isSafeInteger(number) || number <= current.lastNumber) fail('Procedure line numbers must increase.', line);
        current.lastNumber = number;
        if (!brackets) label = number;
        text = numbered[2];
      }
    }
    if (label !== undefined && isDefinitionRow(text)) {
      current.rows.push({ text, line, label, definition: true });
      continue;
    }
    brackets += (text.match(/\[/g) ?? []).length - (text.match(/\]/g) ?? []).length;
    (current ? current.rows : main).push({ text, line, label });
  }
  if (current) fail(`Missing END for ${current.name}.`, current.line);
  function commands(rows) {
    const definitions = new Map(rows.filter(row => row.definition).map(row => [row.line, row.text]));
    const tokens = tokenize(rows);
    let cursor = 0;
    function complete(token, kind, extra = [], grouped = false) {
      if (completion && token?.line === completion.line && token?.start === completion.start) {
        Object.assign(completion, { kind, extra, grouped });
        throw completion;
      }
    }
    const canBinarySign = () => {
      const op = tokens[cursor], prev = tokens[cursor - 1], next = tokens[cursor + 1];
      if (!op || !['+', '-'].includes(op.text)) return false;
      const spaceBefore = !prev || prev.line !== op.line || prev.end < op.start;
      const tightAfter = next && next.line === op.line && op.end === next.start;
      return !(spaceBefore && tightAfter && numericSpelling.test(next.text));
    };
    function procedureSelector(line, command = '') {
      const token = tokens[cursor++];
      const extra = completion && command ? selectorNames(command) : [];
      if (token?.line === line) complete(token, 'selector', extra);
      const name = token?.text.replace(/^"/, '');
      if (!name || token.line !== line || !namePattern.test(name)) fail('Expected a literal workspace name.', line);
      return { literal: name };
    }
    function primary(depth = 0) {
      const token = tokens[cursor++];
      const line = token?.line ?? tokens.at(-1)?.line ?? 1;
      if (depth >= 128) fail('Host expression nesting limit reached (128).', line);
      if (!token) fail('Missing value input.', line);
      complete(token, 'value');
      const value = token.text;
      if (value.startsWith('"')) return { literal: value.slice(1) };
      if (/^:[A-Z][A-Z0-9_]*$/.test(value)) return { ref: value.slice(1) };
      if (numericSpelling.test(value)) return numericOperand(value);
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
        if ((variable.has(next) || next === 'GET') && own(reporters, next)) {
          cursor++;
          const args = groupedInputs(depth + 1);
          const min = oneOrMore.has(next) ? 1 : 2;
          if (next === 'GET') checkArrayArity(next, args.length, line);
          else if (args.length < min) fail(`${next} currently needs at least ${min === 1 ? 'one input' : 'two inputs'}.`, line);
          result = { reporter: next, args };
        } else result = expression(depth + 1);
        if (tokens[cursor++]?.text !== ')') fail('Missing closing parenthesis.', line);
        return result;
      }
      const name = aliases[value] ?? value;
      if (procedures.has(name)) {
        const count = procedures.get(name).inputs.length;
        return { call: name, line, args: Array.from({ length: count }, () => expression(depth + 1)) };
      }
      if (name === 'TEXT') return { reporter: name, args: [procedureSelector(line)] };
      if (!own(reporters, name)) fail(`Expected a value, got ${value}.`, line);
      return { reporter: name, args: Array.from({ length: reporters[name] }, () => expression(depth + 1)) };
    }
    function unary(depth = 0) {
      const sign = tokens[cursor];
      if (!sign || !['+', '-'].includes(sign.text)) return primary(depth);
      if (depth >= 128) fail('Host expression nesting limit reached (128).', sign.line);
      const next = tokens[++cursor];
      if (next?.line === sign.line && next.start === sign.end && numericSpelling.test(next.text)) {
        cursor++;
        return numericOperand(sign.text + next.text);
      }
      const operand = unary(depth + 1);
      return sign.text === '-' ? { reporter: 'DIFFERENCE', args: [{ number: 0 }, operand] } : operand;
    }
    function multiplicative(depth = 0) {
      let left = unary(depth);
      const ops = { '*': 'PRODUCT', '/': 'QUOTIENT', '\\': 'REMAINDER' };
      while (own(ops, tokens[cursor]?.text)) {
        const op = ops[tokens[cursor++].text];
        left = { reporter: op, args: [left, unary(depth + 1)] };
      }
      return left;
    }
    function additive(depth = 0) {
      let left = multiplicative(depth);
      const ops = { '+': 'SUM', '-': 'DIFFERENCE' };
      while (canBinarySign()) {
        const op = ops[tokens[cursor++].text];
        left = { reporter: op, args: [left, multiplicative(depth + 1)] };
      }
      return left;
    }
    function expression(depth = 0) {
      let left = additive(depth);
      const ops = { '<': 'LESS', '>': 'GREATER', '=': 'EQUAL' };
      while (own(ops, tokens[cursor]?.text)) {
        const op = ops[tokens[cursor++].text];
        left = { reporter: op, args: [left, additive(depth + 1)] };
      }
      return left;
    }
    function groupedInputs(depth = 0) {
      const args = [];
      while (cursor < tokens.length && tokens[cursor].text !== ')') args.push(expression(depth));
      return args;
    }
    function body(depth = 0, openingLine = 1, stop = {}) {
      if (depth > 128) fail('Host instruction-list nesting limit reached (128).', openingLine);
      const result = [];
      let activeLine = stop.line ?? null;
      while (cursor < tokens.length) {
        if (activeLine !== null && tokens[cursor].line !== activeLine) break;
        if (stop.onElse && tokens[cursor].text === 'ELSE') break;
        if (stop.onParen && tokens[cursor].text === ')') break;
        if (tokens[cursor].text === ']' && (activeLine !== null || stop.onElse || stop.onParen)) break;
        const sourceLine = tokens[cursor].line;
        if (definitions.has(sourceLine)) {
          while (tokens[cursor]?.line === sourceLine) cursor++;
          result.push({ name: 'define-row', args: [], line: sourceLine, source: definitions.get(sourceLine) });
          continue;
        }
        const instruction = tokens[cursor++];
        let { text: token, line } = instruction;
        const grouped = token === '(';
        const commandName = grouped ? tokens[cursor++] : instruction;
        complete(commandName, 'instruction', stop.onElse && !grouped ? ['ELSE'] : [], grouped);
        token = commandName?.text;
        if (token === ']') {
          if (!depth) fail('Unexpected closing bracket.', line);
          return result;
        }
        if (token === 'ELSE') fail('ELSE needs a matching IF.', line);
        if (token === 'THEN') fail('THEN needs a matching IF.', line);
        const part = tokens[cursor];
        if (part?.line === line) {
          const longName = token + ' ' + part.text;
          const shortName = longCommands[longName];
          if (shortName) {
            token = shortName;
            cursor++;
          }
        }
        const name = aliases[token] ?? token;
        const count = own(arity, name) ? arity[name] : procedures.get(name)?.inputs.length;
        if (count === undefined) fail(`Unknown command ${token}.`, line);
        let args = [];
        if (grouped) {
          if (name === 'IF') {
            args.push(expression());
          } else {
            if (!supportsCommandGrouping(name)) fail(`${name} does not support command grouping.`, line);
            args = groupedInputs();
            if (!args.length || tokens[cursor++]?.text !== ')') fail('Missing command input or closing parenthesis.', line);
            if (own(groupedArrays, name)) checkArrayArity(name, args.length, line);
          }
        } else if (name === 'EDIT') {
          const target = tokens[cursor++];
          if (target?.line === line) complete(target, 'selector');
          if (target?.line !== line || !namePattern.test(target.text)) fail('EDIT needs an unquoted procedure name.', line);
          args.push({ literal: target.text });
        } else if (name === 'ERSET') {
          const token = tokens[cursor++];
          if (token?.line === line) complete(token, 'selector');
          if (token?.line !== line || !namePattern.test(token.text)) fail('ERSET needs an unquoted procedure name.', line);
          args.push({ literal: token.text });
        } else if (workspaceCommands.has(name) && name !== 'POTS') {
          args.push(procedureSelector(line, name));
          const selector = args[0].literal;
          if (name === 'ERASE' && ['BURY', 'TRACE', 'STEP'].includes(selector)) {
            args.push(procedureSelector(line, `ERASE ${selector}`));
          }
          if ((name === 'ERASE' && selector === 'NAME') || (name !== 'BURY' && selector === 'ARRAY')) {
            args.push(expression());
          }
        } else for (let n = 0; n < count; n++) args.push(expression());
        if (numericMotionCommands.has(name) && args.some(a => 'literal' in a && !parseLogoNumber(a.literal))) {
          fail(`${name} needs a numeric input.`, line);
        }
        if (integerCommands.has(name) && args.some(a => 'literal' in a && !isIntegerInput(a.literal))) {
          fail('Numeric commands require integer inputs.', line);
        }
        const command = { name, args, line };
        if (name === 'IF') {
          const branchStart = tokens[cursor];
          const onConditionLine = branchStart?.line === (tokens[cursor - 1]?.line ?? line);
          complete(branchStart, 'instruction', grouped || onConditionLine ? ['THEN', 'ELSE'] : ['THEN']);
          if (tokens[cursor]?.text === 'THEN') cursor++;
          let elseBody = [];
          if (tokens[cursor]?.text === '[') {
            cursor++;
            command.thenBody = body(depth + 1, line);
          } else {
            const branchLine = grouped ? null : (tokens[cursor - 1]?.line ?? line);
            command.thenBody = body(depth + 1, line, { line: branchLine, onElse: true, onParen: grouped });
            if (tokens[cursor]?.text === 'ELSE' && (branchLine === null || tokens[cursor].line === (tokens[cursor - 1]?.line ?? branchLine))) {
              cursor++;
              const elseLine = grouped ? null : (tokens[cursor - 1]?.line ?? line);
              elseBody = body(depth + 1, line, { line: elseLine, onElse: stop.onElse, onParen: grouped });
            }
          }
          command.elseBody = elseBody;
          if (grouped && tokens[cursor++]?.text !== ')') fail('Missing closing parenthesis.', line);
          if (activeLine !== null) activeLine = tokens[cursor - 1]?.line ?? activeLine;
        } else if (name === 'IFTRUE' || name === 'IFFALSE') {
          const branchLine = stop.onParen ? null : (tokens[cursor - 1]?.line ?? line);
          command.body = body(depth + 1, line, { line: branchLine, onElse: stop.onElse, onParen: stop.onParen });
          if (activeLine !== null) activeLine = tokens[cursor - 1]?.line ?? activeLine;
        } else if (name === 'REPEAT') {
          if (tokens[cursor++]?.text !== '[') fail('REPEAT needs a bracketed instruction list.', line);
          command.body = body(depth + 1, line);
          if (activeLine !== null) activeLine = tokens[cursor - 1]?.line ?? activeLine;
        }
        result.push(command);
      }
      if (depth && !stop.line && !stop.onElse && !stop.onParen) fail('Missing closing bracket.', openingLine);
      return result;
    }
    if (runMode === 'value') {
      const result = expression();
      if (cursor !== tokens.length) fail('RUN needs one complete value expression.', tokens[cursor].line);
      return result;
    }
    return body();
  }

  if (runMode) return commands(lines.map((text, index) => ({ text: text.toUpperCase(), line: index + 1 })));
  for (const procedure of procedures.values()) {
    if (active.has(procedure.name)) continue;
    procedure.body = commands(procedure.rows);
    const labels = new Map(procedure.rows.filter(row => row.label !== undefined).map(row => [row.line, row.label]));
    procedure.targets = new Map();
    procedure.body.forEach((command, index) => {
      const label = labels.get(command.line);
      if (label !== undefined && !procedure.targets.has(label)) procedure.targets.set(label, index);
    });
  }
  return { main: commands(main), procedures };
}

const drawings = new WeakMap();
const arrayRegistries = new WeakMap();
const ARRAY_WORD_LIMIT = 2600;

function runSource(value, line) {
  if (!Array.isArray(value)) fail('RUN needs a list.', line);
  const parts = [];
  let length = 0;
  function append(text) {
    length += text.length;
    if (length > 100000) fail('RUN source limit reached (100000 characters).', line);
    parts.push(text);
  }
  function writeList(list, depth) {
    if (depth > 128) fail('RUN list nesting limit reached (128).', line);
    for (let index = 0; index < list.length; index++) {
      if (index) append(' ');
      const item = list[index];
      if (Array.isArray(item)) {
        append('[');
        writeList(item, depth + 1);
        append(']');
      } else {
        if (item instanceof Snapshot) fail('RUN cannot evaluate a snapshot.', line);
        append(String(item));
      }
    }
  }
  writeList(value, 0);
  return parts.join('');
}

function parseResponse(text, line) {
  if (typeof text !== 'string') fail('Console input needs a response line.', line);
  if (text.length > 100000 || /[\r\n]/.test(text)) fail('Console input needs one line of at most 100000 characters.', line);
  const lists = [[]];
  for (const token of text.toUpperCase().matchAll(/\[|\]|[^\s\[\]]+/g)) {
    const word = token[0];
    if (word === '[') {
      if (lists.length > 128) fail('Console input list nesting limit reached (128).', line);
      const list = [];
      lists.at(-1).push(list);
      lists.push(list);
    } else if (word === ']') {
      if (lists.length === 1) fail('Unexpected closing bracket in console input.', line);
      lists.pop();
    } else {
      lists.at(-1).push(word);
    }
  }
  if (lists.length !== 1) fail('Missing closing bracket in console input.', line);
  return lists[0];
}

function arrayInteger(value, message, line) {
  const number = parseLogoNumber(value);
  if (!number || number.isFloat) fail(message, line);
  return number.value;
}

function cellOffset(array, coordinates, line) {
  if (coordinates.length !== array.dimensions.length) fail('Coordinate count must match array rank.', line);
  return array.dimensions.reduce((offset, length, axis) => {
    const coordinate = arrayInteger(coordinates[axis], 'Array coordinates must be integers.', line);
    if (coordinate < 0 || coordinate >= length) fail('Array coordinate is out of bounds.', line);
    return offset * length + coordinate;
  }, 0);
}

// Intersect a line segment with both axis intervals of the viewport.
function clipSegment({ from, to }) {
  let start = 0, end = 1;
  const delta = to.map((value, axis) => value - from[axis]);
  for (let axis = 0; axis < 2; axis++) {
    if (delta[axis] === 0) {
      if (Math.abs(from[axis]) > 200) return null;
      continue;
    }
    const a = (-200 - from[axis]) / delta[axis];
    const b = (200 - from[axis]) / delta[axis];
    start = Math.max(start, Math.min(a, b));
    end = Math.min(end, Math.max(a, b));
    if (start > end) return null;
  }
  const point = fraction => from.map((value, axis) => value + fraction * delta[axis]);
  return [point(start), point(end)];
}
const wrappedCoordinate = value => ((value + 200) % 400 + 400) % 400 - 200;
function normalizeMotionStart(state) {
  if (state.infiniteCanvas || !state.wrap) return;
  if (Math.abs(state.x) > 200) state.x = wrappedCoordinate(state.x);
  if (Math.abs(state.y) > 200) state.y = wrappedCoordinate(state.y);
}
const errorContexts = new WeakMap();
export function createState() { return { x: 0, y: 0, heading: 0, penDown: true, visible: true, wrap: false, bounded: false, infiniteCanvas: false, debug: false }; }
export function setWrap(state, enabled) {
  if (state.infiniteCanvas) return;
  const wasWrapped = state.wrap;
  state.wrap = enabled;
  state.bounded = false;
  if (enabled && !wasWrapped) {
    state.x = wrappedCoordinate(state.x);
    state.y = wrappedCoordinate(state.y);
  }
}
function moveTo(state, x, y, emit, sourceLine) {
  if (!state.infiniteCanvas && state.bounded) {
    const tolerance = 1e-9;
    if (Math.abs(x) > 200 + tolerance || Math.abs(y) > 200 + tolerance) {
      fail('NOWRAP: movement exceeds the display boundary.', sourceLine);
    }
    x = Math.max(-200, Math.min(200, x));
    y = Math.max(-200, Math.min(200, y));
  }
  let dx = x - state.x, dy = y - state.y;
  const line = (a, b) => { if (state.penDown) emit({ type: 'line', from: a, to: b }); };
  if (state.infiniteCanvas || !state.wrap) {
    line([state.x, state.y], [x, y]); Object.assign(state, { x, y }); return;
  }
  for (;;) {
    const tx = dx > 0 ? (200 - state.x) / dx : dx < 0 ? (-200 - state.x) / dx : Infinity;
    const ty = dy > 0 ? (200 - state.y) / dy : dy < 0 ? (-200 - state.y) / dy : Infinity;
    const t = Math.max(0, Math.min(1, tx, ty));
    const from = [state.x, state.y];
    state.x += dx * t; state.y += dy * t;
    if (t > 0 || (dx === 0 && dy === 0)) line(from, [state.x, state.y]);
    if (t === 1) return;
    if (tx <= ty) state.x = dx > 0 ? -200 : 200;
    if (ty <= tx) state.y = dy > 0 ? -200 : 200;
    dx *= 1 - t; dy *= 1 - t;
  }
}
export function* execute(program, state = createState(), emit = () => {}) {
  if (!drawings.has(state)) drawings.set(state, {
    marks: new Map(), pending: new Set(), origin: [0, 0], labelHeight: 15
  });
  const drawing = drawings.get(state);
  const draw = (event, snapshotId = null) => {
    drawing.marks.set(event, snapshotId);
    drawing.pending.add(event);
    emit(event);
  };
  const capture = () => {
    if (state.infiniteCanvas) return new Snapshot(new Set(), [], [0, 0], true);
    const marks = new Set(), picture = [];
    const [x, y] = drawing.origin;
    for (const mark of drawing.pending) {
      if (mark.type === 'label') {
        const clip = clipLabel(mark);
        if (!clip) continue;
        picture.push(translateLabel(mark, -x, -y, clip));
      } else {
        const segment = clipSegment(mark);
        if (!segment) continue;
        const [[fx, fy], [tx, ty]] = segment;
        picture.push({ type: 'line', from: [fx - x, fy - y], to: [tx - x, ty - y] });
      }
      marks.add(mark);
    }
    return new Snapshot(marks, picture, [state.x - x, state.y - y]);
  };
  const frames = [{ body: program.main, pc: 0, inputs: new Map(), kind: 'call', testBox: false }];
  if (!state.globals) Object.defineProperty(state, 'globals', { value: new Map(), writable: true });
  const bindingName = (value, line) => {
    if (!word(value) || !namePattern.test(String(value).toUpperCase())) fail('Name must be an identifier word.', line);
    return String(value).toUpperCase();
  };
  if (!arrayRegistries.has(state)) arrayRegistries.set(state, { arrays: new Map(), limit: ARRAY_WORD_LIMIT });
  const registry = arrayRegistries.get(state);
  const { arrays } = registry;
  const { procedures } = program;
  const namedArray = (value, line) => {
    const key = bindingName(value, line);
    const array = arrays.get(key);
    if (!array) fail(`No array named ${key}.`, line);
    return array;
  };
  const namedProcedure = (key, line) => {
    const procedure = procedures.get(key);
    if (!procedure) fail(`No procedure named ${key}.`, line);
    return procedure;
  };
  const selectedProcedures = (buried = false) =>
    [...procedures.values()].filter(procedure => Boolean(procedure.buried) === buried);
  const titleOf = procedure => ['TO', procedure.name, ...procedure.inputs.map(key => ':' + key)].join(' ');
  const rowsOf = procedure => procedure.rows.map(row =>
    row.label === undefined ? row.text : `${row.label} ${row.text}`);
  const definitionOf = procedure => procedureSource(titleOf(procedure), rowsOf(procedure));
  const arrayDescriptor = ([key, array]) =>
    `${key} SIZE ${array.dimensions.join(' ')} TYPE ${['INTEGER', 'FLOATING POINT', 'POINTER'][array.type]}`;
  const printWorkspace = (selector, input, line) => {
    let lines = [];
    if (selector === 'ARRAY') {
      lines.push(arrayDescriptor([bindingName(input, line), namedArray(input, line)]));
    } else if (selector === 'ARRAYS') {
      lines = [...arrays].map(arrayDescriptor);
    } else if (selector === 'TITLES') {
      lines = selectedProcedures().map(titleOf);
    } else if (selector === 'ALL' || selector === 'NAMES' || selector === 'PROCEDURES') {
      if (selector !== 'PROCEDURES') {
        for (const [key, value] of state.globals) {
          lines.push(`${key} ${containsSnapshot(value) ? '<SNAPSHOT>' : format(value, true)}`);
        }
      }
      if (selector !== 'NAMES') lines.push(...selectedProcedures().map(definitionOf));
    } else {
      lines.push(definitionOf(namedProcedure(selector, line)));
    }
    if (lines.length) emit({ type: 'text', text: lines.join('\n') + '\n' });
  };
  const eraseWorkspace = (selector, input, line) => {
    switch (selector) {
      case 'ALL':
      case 'PROCEDURES':
        for (const procedure of selectedProcedures()) procedures.delete(procedure.name);
        if (selector === 'ALL') state.globals.clear();
        break;
      case 'NAMES': state.globals.clear(); break;
      case 'NAME': {
        const key = bindingName(input, line);
        if (!state.globals.delete(key)) fail(`No global name ${key}.`, line);
        break;
      }
      case 'ARRAYS': arrays.clear(); break;
      case 'ARRAY':
        namedArray(input, line);
        arrays.delete(bindingName(input, line));
        break;
      case 'BURY':
        if (input === 'ALL') {
          for (const procedure of selectedProcedures(true)) procedure.buried = false;
        } else namedProcedure(input, line).buried = false;
        break;
      default:
        namedProcedure(selector, line);
        procedures.delete(selector);
    }
  };
  const bindingMap = name => {
    for (let n = frames.length - 1; n >= 0; n--) if (frames[n].inputs.has(name)) return frames[n].inputs;
    return state.globals;
  };
  const readBinding = (name, line) => {
    const map = bindingMap(name);
    if (!map.has(name) || map.get(name) === UNASSIGNED) fail(`No value for :${name}.`, line);
    return map.get(name);
  };
  const currentCall = () => {
    for (let n = frames.length - 1; n >= 0; n--) if (frames[n].kind === 'call') return frames[n];
    return frames[0];
  };
  const evalBool = (value, name, line) => {
    if (!word(value)) fail(`${name} input must be TRUE or FALSE.`, line);
    const u = textOf(value).toUpperCase();
    if (u === 'TRUE') return true;
    if (u === 'FALSE') return false;
    fail(`${name} input must be TRUE or FALSE.`, line);
  };
  const traceValue = value => containsSnapshot(value) ? '<SNAPSHOT>' : format(value, true);
  const diagnostic = text => emit({ type: 'text', text: text + '\n' });
  function selectDiagnostic(mode, target, enabled, line) {
    const selected = target === 'ALL' ? procedures.values() : [namedProcedure(target, line)];
    for (const procedure of selected) procedure[mode.toLowerCase()] = enabled;
  }
  const handledErrors = new WeakSet();
  let recovery = null;
  const noResult = Symbol('no result');
  const exit = Symbol('TOPLEVEL');
  let runValueDepth = 0;
  function checkExecutionDepth(depth, line) {
    if (depth >= 256) fail('Host execution depth limit reached (256).', line);
  }
  function pushBlockFrame(block) {
    frames.push({ ...block, pc: 0, inputs: new Map() });
  }
  function pushCommandFrame(source, kind) {
    pushBlockFrame({ body: compile(source, procedures, 'command'), kind });
  }
  function pushBranchFrame(body, line) {
    if (body.length === 0) return;
    checkExecutionDepth(frames.length, line);
    pushBlockFrame({ body, kind: 'branch' });
  }
  function* inputsOf(args, line) {
    const values = [];
    for (const arg of args) values.push(yield* valueOf(arg, line));
    return values;
  }
  function* invoke(name, args, line, needsValue) {
    checkExecutionDepth(frames.length, line);
    const proc = namedProcedure(name, line);
    const base = frames.length;
    const traced = proc.trace || proc.step;
    if (traced) diagnostic(['TRACE', name, ...args.map(traceValue)].join(' '));
    frames.push({
      body: proc.body, targets: proc.targets, pc: 0,
      stepRows: proc.step ? new Map(rowsOf(proc).map((text, index) => [proc.rows[index].line, text])) : null,
      inputs: new Map(proc.inputs.map((key, index) => [key, args[index]])),
      kind: 'call', procedure: proc, testBox: false
    });
    yield { ...state };
    const result = yield* run(base);
    if (traced && result !== noResult) diagnostic(`TRACE ${name} OUTPUT ${traceValue(result)}`);
    if (needsValue === true && result === noResult) fail(`${name} did not output a value.`, line);
    if (needsValue === false && result !== noResult) fail(`Unused output from ${name}.`, line);
    return result;
  }
  function* valueOf(arg, line) {
    if ('number' in arg) return arg.number;
    if ('literal' in arg) return arg.literal;
    if ('call' in arg) {
      const values = yield* inputsOf(arg.args, arg.line);
      return yield* invoke(arg.call, values, arg.line, true);
    }
    if ('reporter' in arg) {
      const values = yield* inputsOf(arg.args, line);
      if (arg.reporter === 'ERLIN' || arg.reporter === 'ERPRO') {
        const context = errorContexts.get(state);
        if (!context) fail('No handled error.', line);
        return arg.reporter === 'ERLIN' ? context.line : context.procedure;
      }
      if (arg.reporter === 'THING') return readBinding(bindingName(values[0], line), line);
      const turtleNumber = n => Number.isInteger(n) && Math.abs(n) <= MAX_INT ? n : formatFloat(n, line);
      switch (arg.reporter) {
        case 'REPCOUNT': {
          const repeat = frames.findLast(frame => frame.kind === 'repeat');
          return repeat ? turtleNumber(repeat.count - repeat.remaining + 1) : -1;
        }
        case 'RUN': {
          checkExecutionDepth(frames.length + runValueDepth, line);
          const expression = compile(runSource(values[0], line), procedures, 'value');
          runValueDepth++;
          try { return yield* valueOf(expression, line); }
          finally { runValueDepth--; }
        }
        case 'CLOCK': return Math.floor((performance.now() - clockOrigin) * 60 / 1000);
        case 'DATE': {
          const date = new Date();
          return [date.getMonth() + 1, date.getDate(), date.getFullYear()];
        }
        case 'TIME': {
          const date = new Date();
          return [date.getHours(), date.getMinutes(), date.getSeconds()];
        }
        case 'LEVEL': return frames.filter(frame => frame.kind === 'call').length - 1;
        case 'XCOR': return turtleNumber(state.x);
        case 'YCOR': return turtleNumber(state.y);
        case 'HEADING': return turtleNumber(state.heading);
        case 'HERE': return [state.x, state.y, state.heading].map(turtleNumber);
        case 'SNAP': return capture();
        case 'REQUEST':
        case 'TYPEIN': {
          const text = yield { input: arg.reporter };
          const list = parseResponse(text, line);
          return arg.reporter === 'REQUEST' ? list : report('FIRST', [list], line);
        }
        case 'CONTENTS': return selectedProcedures().map(procedure => procedure.name);
        case 'BURIED': return selectedProcedures(true).map(procedure => procedure.name);
        case 'TEXT': return rowsOf(namedProcedure(values[0], line)).map(row => row.split(/\s+/));
        case 'ASIZE': return namedArray(values[0], line).dimensions.slice();
        case 'GET': {
          const array = namedArray(values[0], line);
          const value = array.cells[cellOffset(array, values.slice(1), line)];
          return array.type === 1 ? formatFloat(value, line) : value;
        }
        case 'PENP': return state.penDown ? 'TRUE' : 'FALSE';
        default: return report(arg.reporter, values, line);
      }
    }
    return readBinding(arg.ref, line);
  }
  let pendingDefinition = null;
  function openDefinition(line) {
    if (pendingDefinition && !frames.includes(pendingDefinition.owner)) pendingDefinition = null;
    if (pendingDefinition) fail('A procedure definition or edit is already open.', line);
    return currentCall();
  }
  function ownedDefinition(line) {
    if (!pendingDefinition || pendingDefinition.owner !== currentCall()) {
      fail('No procedure definition or edit is open in this call.', line);
    }
    return pendingDefinition;
  }
  function checkDefinitionLength(length, line) {
    if (length > 100000) fail('Generated procedure source limit reached (100000 characters).', line);
  }
  function editProcedure(name, line) {
    const owner = openDefinition(line);
    const original = namedProcedure(name, line);
    if (original.rows.some(row => row.label === undefined || row.label > 32767)) {
      fail('EDIT needs a procedure with numbered rows from 1 to 32767.', line);
    }
    const header = titleOf(original);
    const numbered = rowsOf(original);
    const length = procedureSource(header, numbered).length;
    checkDefinitionLength(length, line);
    const rows = new Map(original.rows.map((row, index) => [row.label, numbered[index]]));
    pendingDefinition = { owner, name, header, rows, length, original };
  }
  function editDetail(command, input, line) {
    const candidate = ownedDefinition(line);
    if (command === 'POT') {
      emit({ type: 'text', text: candidate.header + '\n' });
      return;
    }
    const label = arrayInteger(input, `${command} needs an integer line number.`, line);
    if (label < 1 || label > 32767) fail('Line number must be between 1 and 32767.', line);
    const row = candidate.rows.get(label);
    if (!row) fail(`No numbered row ${label}.`, line);
    if (command === 'POL') emit({ type: 'text', text: row + '\n' });
    else {
      candidate.rows.delete(label);
      candidate.length -= row.length + 1;
    }
  }
  function installDefinition({ name, header, rows, original }, line) {
    pendingDefinition = null;
    let workspace = procedures;
    if (original) {
      if (procedures.get(name) !== original) fail(`Procedure ${name} changed during EDIT.`, line);
      workspace = new Map(procedures);
      workspace.delete(name);
    }
    const numbered = [...rows.keys()].sort((a, b) => a - b).map(label => rows.get(label));
    const candidate = compile(procedureSource(header, numbered), workspace);
    const updated = candidate.procedures.get(name);
    procedures.set(name, original ? { ...original, ...updated } : updated);
  }
  function defineRow(source, line) {
    if (/^TO(?:\s|$)/i.test(source)) {
      const owner = openDefinition(line);
      const headerSource = procedureSource(source);
      const title = compile(headerSource, procedures);
      const name = source.split(/\s+/)[1].toUpperCase();
      pendingDefinition = {
        owner, name, header: titleOf(title.procedures.get(name)), rows: new Map(), length: headerSource.length
      };
      return;
    }
    const candidate = ownedDefinition(line);
    if (source.toUpperCase() === 'END') {
      installDefinition(candidate, line);
      return;
    }
    const match = /^(\d+)\s+(\S.*)$/.exec(source);
    const label = Number(match?.[1]);
    if (!match || label < 1 || label > 32767) fail('A generated row needs a line number from 1 to 32767 and an instruction.', line);
    const previous = candidate.rows.get(label);
    const length = candidate.length - (previous ? previous.length + 1 : 0) + source.length + 1;
    checkDefinitionLength(length, line);
    candidate.rows.set(label, source);
    candidate.length = length;
  }
  function* pauseConsole(line) {
    const base = frames.length;
    for (;;) {
      const source = yield { input: 'PAUSE' };
      if (/^\s*(?:CONTINUE|CO)\s*$/i.test(maskComments(source ?? ''))) return;
      if (!source?.trim()) continue;
      try {
        checkExecutionDepth(base, line);
        pushCommandFrame(source, 'prompt');
        yield* run(base);
      } catch (error) {
        if (!(error instanceof LogoError)) throw error;
        frames.length = base;
        diagnostic(`! ${error.message}`);
      }
    }
  }
  function skipSourceRow(base) {
    const call = frames[base];
    const sourceLine = call.body[call.pc - 1].line;
    frames.length = base + 1;
    while (call.body[call.pc]?.line === sourceLine) call.pc++;
  }
  function* handleError(base, error) {
    const call = frames[base];
    const handler = procedures.get(state.errorHandler);
    handledErrors.add(error);
    if (!handler || handler.inputs.length) throw error;
    const sourceLine = call.body[call.pc - 1]?.line ?? error.line;
    const row = call.procedure?.rows.find(row => row.line === sourceLine);
    errorContexts.set(state, { line: row?.label ?? sourceLine, procedure: call.procedure?.name ?? '' });
    const depth = frames.length;
    recovery = { call, target: undefined, signal: Symbol('ERRET') };
    try {
      const result = yield* invoke(handler.name, [], error.line, null);
      if (result === noResult) throw error;
      if (containsSnapshot(result)) fail('An error handler cannot print a snapshot.', error.line);
      throw new Error(format(result, true));
    } catch (failure) {
      if (failure !== recovery.signal) {
        if (failure instanceof LogoError) handledErrors.add(failure);
        throw failure;
      }
      frames.length = base + 1;
      call.pc = recovery.target;
      call.stepLine = undefined;
    } finally {
      if (frames.length > depth) frames.length = depth;
      recovery = null;
    }
  }
  function* run(base) {
    for (;;) {
      try {
        return yield* runCommands(base);
      } catch (error) {
        if (!(error instanceof LogoError) || recovery || handledErrors.has(error) ||
            frames.some(frame => frame.kind === 'prompt')) throw error;
        if (state.errorHandler && frames[base]?.kind === 'call') {
          yield* handleError(base, error);
          continue;
        }
        if (!state.debug || base === 0 || frames[base]?.kind !== 'call') throw error;
        diagnostic(`! ${error.message}`);
        skipSourceRow(base);
        yield* pauseConsole(error.line);
      }
    }
  }
  function* runCommands(base) {
    while (frames.length > base) {
      const frame = frames.at(-1);
      if (frame.pc === frame.body.length) {
        if (frame.kind === 'repeat' && --frame.remaining > 0) frame.pc = 0;
        else frames.pop();
        yield { ...state };
        continue;
      }
      const command = frame.body[frame.pc++];
      const { name, line } = command;
      if (frame.stepRows && frame.stepLine !== line) {
        frame.stepLine = line;
        diagnostic(frame.stepRows.get(line));
        yield { input: 'STEP' };
      }
      if (name === 'OUTPUT' && (base === 0 || frames[base].kind !== 'call')) fail('OUTPUT needs a procedure call.', line);
      if (name === 'TOPLEVEL') throw exit;
      let args = yield* inputsOf(command.args, line);
      if (integerCommands.has(name)) {
        args = args.map(value => {
          if (!isIntegerInput(value)) fail('Numeric commands require integer inputs.', line);
          return Number(value);
        });
      }
      if (name === 'define-row') {
        defineRow(command.source, line);
      } else if (name === 'EDIT') {
        editProcedure(args[0], line);
      } else if (name === 'ERL' || name === 'POL' || name === 'POT') {
        editDetail(name, args[0], line);
      } else if (name === 'RUN') {
        checkExecutionDepth(frames.length + runValueDepth, line);
        const source = runSource(args[0], line).trim();
        const instruction = maskComments(source).trim();
        if (isDefinitionRow(instruction)) defineRow(instruction, line);
        else pushCommandFrame(source, 'run');
      } else if (name === 'PAUSE') {
        const call = frames[base];
        if (base === 0 || call.kind !== 'call') fail('PAUSE needs a procedure call.', line);
        skipSourceRow(base);
        yield* pauseConsole(line);
      } else if (name === 'ERSET') {
        const handler = namedProcedure(args[0], line);
        if (handler.inputs.length) fail('ERSET needs a procedure with no inputs.', line);
        state.errorHandler = handler.name;
      } else if (name === 'ERCLR') {
        delete state.errorHandler;
      } else if (name === 'ERRET') {
        const label = parseLogoNumber(args[0]);
        const target = label && !label.isFloat ? recovery?.call.targets?.get(label.value) : undefined;
        if (target === undefined) fail('ERRET needs a numbered row in the failing procedure.', line);
        recovery.target = target;
        throw recovery.signal;
      } else if (name === 'DEBUG') {
        state.debug = !state.debug;
      } else if (name === 'CONTINUE') {
        fail('CONTINUE needs a paused prompt.', line);
      } else if (name === 'WAIT') {
        const intervals = arrayInteger(args[0], 'WAIT needs an integer count.', line);
        if (intervals < 0 || intervals > 32767) fail('WAIT count must be between 0 and 32767.', line);
        yield { waitMs: intervals * 1000 / 30 };
      } else if (name === 'SETASIZE' || name === 'HELLO' || name === 'GOODBYE') {
        const limit = name === 'SETASIZE'
          ? arrayInteger(args[0], 'SETASIZE needs an integer word limit.', line)
          : ARRAY_WORD_LIMIT;
        if (limit < 1 || limit > 11000) fail('SETASIZE limit must be between 1 and 11000.', line);
        procedures.clear();
        state.globals.clear();
        arrays.clear();
        registry.limit = limit;
        throw exit;
      } else if (name === 'TRACE' || name === 'STEP') {
        selectDiagnostic(name, args[0], true, line);
      } else if (name === 'ERASE') {
        if (['TRACE', 'STEP'].includes(args[0])) selectDiagnostic(args[0], args[1], false, line);
        else eraseWorkspace(args[0], args[1], line);
      } else if (name === 'PRINTOUT' || name === 'POTS') {
        printWorkspace(name === 'POTS' ? 'TITLES' : args[0], args[1], line);
      } else if (name === 'BURY') {
        const targets = args[0] === 'ALL' ? selectedProcedures() : [namedProcedure(args[0], line)];
        for (const procedure of targets) procedure.buried = true;
      } else if (name === 'DEFINEARRAY') {
        const key = bindingName(args[0], line);
        if (arrays.has(key)) fail(`Array ${key} already exists.`, line);
        const type = arrayInteger(args.at(-1), 'Array type must be 0, 1, or 2.', line);
        if (type < 0 || type > 2) fail('Array type must be 0, 1, or 2.', line);
        const dimensions = args.slice(1, -1).map(value => {
          const length = arrayInteger(value, 'Array dimensions must be positive integers.', line);
          if (length < 1) fail('Array dimensions must be positive integers.', line);
          return length;
        });
        const count = dimensions.reduce((product, length) => product * length, 1);
        const words = count * (type === 2 ? 1 : 2);
        let used = 0;
        for (const array of arrays.values()) used += array.words;
        if (words + used > registry.limit) fail(`Array workspace limit reached (${registry.limit} words).`, line);
        arrays.set(key, { dimensions, type, cells: Array(count).fill(0), words });
      } else if (name === 'STORE') {
        const array = namedArray(args[0], line);
        const offset = cellOffset(array, args.slice(1, -1), line);
        let value = args.at(-1);
        if (array.type === 0) value = arrayInteger(value, 'Integer array cells require integers.', line);
        if (array.type === 1) {
          const number = parseLogoNumber(value);
          if (!number) fail('Floating array cells require numbers.', line);
          value = number.value;
        }
        array.cells[offset] = value;
      } else if (name === 'MAKE') {
        const key = bindingName(args[0], line);
        bindingMap(key).set(key, args[1]);
      } else if (name === 'LOCAL') {
        const key = bindingName(args[0], line);
        const call = currentCall();
        if (call === frames[0]) fail('LOCAL needs a procedure call.', line);
        call.inputs.set(key, UNASSIGNED);
      } else if (name === 'REPEAT') {
        const count = args[0];
        if (!Number.isSafeInteger(count) || count < 0) fail('REPEAT count must be a nonnegative safe integer.', line);
        if (count > 0) {
          checkExecutionDepth(frames.length, line);
          pushBlockFrame({ body: command.body, kind: 'repeat', count, remaining: count });
        }
      } else if (!own(arity, name)) {
        yield* invoke(name, args, line, false);
      } else if (name === 'IF') {
        const branch = evalBool(args[0], 'IF', line) ? command.thenBody : command.elseBody;
        pushBranchFrame(branch, line);
      } else if (name === 'TEST') {
        currentCall().testBox = evalBool(args[0], 'TEST', line);
      } else if (name === 'IFTRUE' || name === 'IFFALSE') {
        const box = currentCall().testBox;
        if (name === 'IFTRUE' ? box : !box) pushBranchFrame(command.body, line);
      } else if (name === 'STOP' || name === 'OUTPUT') {
        frames.length = base;
        return name === 'OUTPUT' ? args[0] : noResult;
      } else if (name === 'GO') {
        const target = parseLogoNumber(args[0]);
        const call = frames[base];
        const next = target && !target.isFloat ? call.targets?.get(target.value) : undefined;
        if (next === undefined) fail('GO needs an existing numbered line in the current procedure.', line);
        frames.length = base + 1;
        call.pc = next;
        call.stepLine = undefined;
      } else if (['PRINT', 'TYPE', 'FPRINT'].includes(name)) {
        if (args.some(containsSnapshot)) fail(`${name} cannot print a snapshot.`, line);
        emit({ type: 'text', text: args.map(value => format(value, name === 'FPRINT')).join(' ') + (name === 'TYPE' ? '' : '\n') });
      } else if (name === 'LABEL') {
        if (containsSnapshot(args[0])) fail('LABEL cannot print a snapshot.', line);
        const text = format(args[0]);
        if (text) draw({ type: 'label', at: [state.x, state.y], text, height: drawing.labelHeight });
      } else if (name === 'SETLABELHEIGHT') {
        const height = parseLogoNumber(args[0]);
        if (!height || height.isFloat || height.value <= 0) fail('SETLABELHEIGHT needs a positive integer.', line);
        drawing.labelHeight = height.value;
      } else if (name === 'NEWSNAP') {
        if (!state.infiniteCanvas) {
          drawing.origin = [state.x, state.y];
          drawing.pending.clear();
        }
      } else if (name === 'DISPLAY' || name === 'WIPE') {
        const snapshot = args[0];
        if (!(snapshot instanceof Snapshot)) fail(`${name} needs a snapshot.`, line);
        if (!state.infiniteCanvas && !snapshot.inert) {
          if (name === 'DISPLAY') {
            const translate = ([x, y]) => [state.x + x, state.y + y];
            for (const mark of snapshot.picture) {
              if (mark.type === 'label') draw(translateLabel(mark, state.x, state.y, mark.clip), snapshot.id);
              else draw({ type: 'line', from: translate(mark.from), to: translate(mark.to) }, snapshot.id);
            }
            [state.x, state.y] = translate(snapshot.displacement);
          } else {
            const removed = [];
            for (const [mark, source] of drawing.marks) {
              if (source !== snapshot.id && !snapshot.marks.has(mark)) continue;
              drawing.marks.delete(mark);
              drawing.pending.delete(mark);
              removed.push(mark);
            }
            if (removed.some(mark => mark.type === 'label')) emit({ type: 'remove-marks', marks: removed });
            else if (removed.length) emit({ type: 'remove-lines', lines: removed });
          }
        }
      } else if (name === 'WRAP') setWrap(state, true);
      else if (name === 'NOWRAP') {
        if (!state.infiniteCanvas) {
          setWrap(state, false);
          state.bounded = true;
        }
      } else if (name === 'SETTURTLE') {
        const pose = args[0];
        if (!Array.isArray(pose) || pose.length !== 3) fail('SETTURTLE needs a list of three numbers.', line);
        const values = pose.map(parseLogoNumber);
        if (values.some(n => !n)) fail('SETTURTLE needs a list of three numbers.', line);
        if (values.some(n => outsideMotionRange(n.value))) fail('SETTURTLE inputs must be between -32768 and 32767.', line);
        const [x, y, heading] = values.map(n => n.value);
        normalizeMotionStart(state);
        moveTo(state, x, y, draw, line);
        state.heading = ((heading % 360) + 360) % 360;
      } else if (name === 'PENUP') state.penDown = false;
      else if (name === 'PENDOWN') state.penDown = true;
      else if (name === 'HIDETURTLE') state.visible = false;
      else if (name === 'SHOWTURTLE') state.visible = true;
      else if (['SETX', 'SETY', 'SETXY', 'SETHEADING'].includes(name)) {
        const [first, second] = scalarMotionInputs(name, args, line);
        if (name === 'SETHEADING') state.heading = ((first % 360) + 360) % 360;
        else {
          normalizeMotionStart(state);
          const x = name === 'SETY' ? state.x : first;
          const y = name === 'SETX' ? state.y : name === 'SETY' ? first : second;
          moveTo(state, x, y, draw, line);
        }
      } else if (name === 'HOME') {
        if (state.penDown) draw({ type: 'line', from: [state.x, state.y], to: [0, 0] });
        Object.assign(state, { x: 0, y: 0, heading: 0 });
      } else if (name === 'CLEARSCREEN' || name === 'WIPECLEAN') {
        if (name === 'CLEARSCREEN') {
          Object.assign(state, { x: 0, y: 0, heading: 0 });
          drawing.origin = [0, 0];
        }
        drawing.marks.clear();
        drawing.pending.clear();
        emit({ type: 'clear' });
      } else {
        const [amount] = scalarMotionInputs(name, [args[0]], line);
        if (name === 'RIGHT' || name === 'LEFT') {
          const turn = name === 'RIGHT' ? amount : -amount;
          const heading = (state.heading + turn) % 360;
          state.heading = heading < 0 ? (heading + 360) % 360 : heading + 0;
        } else {
          normalizeMotionStart(state);
          const distance = name === 'BACK' ? -amount : amount;
          const angle = state.heading * Math.PI / 180;
          const x = state.x + distance * Math.sin(angle);
          const y = state.y + distance * Math.cos(angle);
          moveTo(state, x, y, draw, line);
        }
      }
      yield { ...state };
    }
    return noResult;
  }
  try {
    yield* run(0);
  } catch (error) {
    if (error !== exit) throw error;
  }
  return state;
}
