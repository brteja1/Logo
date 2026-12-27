import { primitiveNames, selectorNames } from './logo.js';

const entries = [];
function add(names, signature, hint, template) {
  for (const name of names.split(' ')) {
    entries.push({ name, signature: `${name}${signature}`, hint, template });
    for (const [alias, canonical] of Object.entries(primitiveNames)) {
      if (canonical === name && alias !== name) {
        entries.push({ name: alias, signature: `${alias}${signature}`, hint, template });
      }
    }
  }
}
add('FORWARD BACK', ' distance', 'Move with the current pen state. The distance can be fractional.');
add('RIGHT LEFT', ' degrees', 'Turn clockwise with RIGHT or counterclockwise with LEFT. The angle can be fractional.');
add('PENUP', '', 'Move without drawing.');
add('PENDOWN', '', 'Draw while moving.');
add('CLEARSCREEN', '', 'Clear the drawing and return to the center, facing up.');
add('WIPECLEAN', '', 'Clear the drawing without moving the turtle.');
add('HOME', '', 'Return to the center, facing up. Draw if the pen is down.');
add('SETX SETY', ' coordinate', 'Set one coordinate in the range -200 to 200.');
add('SETXY', ' x y', 'Move to x and y. Each coordinate can be fractional and must be between -32768 and 32767.');
add('SETHEADING', ' degrees', 'Set the clockwise heading from north.');
add('HIDETURTLE', '', 'Hide the turtle. Drawing remains enabled.');
add('SHOWTURTLE', '', 'Show the turtle.');
add('STOP', '', 'Exit the current procedure.');
add('END', '', 'End a procedure definition.');
add('TO', ' NAME :SIZE … END', 'Define a procedure. Replace NAME and edit its inputs and body.', 'TO NAME :SIZE\n  FD :SIZE\nEND');
add('REPEAT', ' count [instructions]', 'Repeat an instruction list. Count must be a nonnegative integer.', 'REPEAT 4 [FD 40 RT 90]');
add('REPCOUNT', '', 'Report the innermost repeat iteration, starting at 1. Report -1 outside a repeat.');
add('LABEL', ' text', 'Draw a word or list at the turtle position.');
add('SETLABELHEIGHT', ' height', 'Set the text height in turtle steps. Use a positive integer.');
add('IF', ' condition command ELSE command', 'IF condition [commands] runs the bracketed body only if TRUE. Line IF also supports ELSE.');
add('THEN', ' instructions', 'Optionally introduce the instructions when the IF condition is TRUE.');
add('ELSE', ' instructions', 'Introduce the instructions when a line or grouped IF condition is FALSE.');
add('TEST', ' condition', 'Store TRUE or FALSE in the local procedure test box.');
add('IFTRUE IFFALSE', ' command', 'Run the rest of the line when the local test box is TRUE or FALSE.');
add('COUNT FIRST LAST BUTFIRST BUTLAST WORDP LISTP EMPTYP', ' value', 'Inspect a word or list. Selectors require a nonempty input.');
add('WORD SENTENCE LIST EQUAL', ' first second', 'Combine or compare Logo values. Parentheses enable multiple inputs for constructors.');
add('FPUT LPUT', ' value list', 'Insert values at the front or end of a list.');
add('SUM PRODUCT', ' first second', 'Add or multiply numbers. Parentheses allow one or more inputs.');
add('DIFFERENCE QUOTIENT REMAINDER GREATER LESS', ' first second', 'Subtract, divide, take remainder, or compare two numbers.');
add('INTEGER NUMBERP NOT SIN COS', ' value', 'Convert to integer, test for number, negate logic, or compute trig in degrees.');
add('BOTH EITHER', ' first second', 'Combine two TRUE or FALSE values.');
add('RANDOM', '', 'Output a single-digit random integer from 0 to 9.');
add('PRINT TYPE FPRINT', ' value', 'Write to Output. FPRINT keeps list brackets. TYPE omits the newline.');
add('MAKE', ' name value', 'Set a named variable.');
add('LOCAL', ' name', 'Declare a local variable in the current procedure.');
add('THING', ' name', 'Report the value of a named variable.');
add('OUTPUT', ' value', 'Return a value from the current procedure.');
add('GO', ' label', 'Continue at a numbered line in the current procedure.');
add('TOPLEVEL', '', 'Exit the current run.');
add('SETTURTLE', ' position', 'Set the turtle coordinates and heading from a list.');
add('WRAP', '', 'Wrap turtle motion across the display edges.');
add('NOWRAP', '', 'Disable wrapping across the display edges.');
add('XCOR YCOR HEADING HERE PENP', '', 'Report the turtle coordinate, heading, position or pen state.');
add('SNAP', '', 'Report a snapshot of the drawing.');
add('DISPLAY', ' snapshot', 'Draw the snapshot from the current position.');
add('WIPE', ' snapshot', 'Remove all appearances of the snapshot.');
add('NEWSNAP', '', 'Start a new snapshot without clearing the display.');
add('DEFINEARRAY', ' name size type', 'Define an array. Use parentheses for multiple dimensions.');
add('STORE', ' array index value', 'Set an array cell. Use parentheses for multiple coordinates.');
add('GET', ' array index', 'Report an array cell. Use parentheses for multiple coordinates.');
add('ASIZE', ' array', 'Report the dimensions of an array.');
add('SETASIZE', ' limit', 'Clear the workspace and set its array word limit.');
add('CONTENTS BURIED', '', 'Report visible procedure names with CONTENTS or buried procedure names with BURIED.');
add('TEXT', ' procedure', 'Report the source rows of a named procedure.');
add('PRINTOUT', ' selector', 'Print procedure source, workspace information, or a pending edit row or title.');
add('ERASE', ' selector', 'Remove workspace items or settings, or delete a pending edit row.');
add('BURY', ' procedure', 'Hide a procedure from bulk listing and erase operations. ALL selects every visible procedure.');
add('POTS', '', 'Print the titles of visible procedures.');
add('REQUEST TYPEIN', '', 'Read input from the prompt.');
add('CLOCK DATE TIME LEVEL', '', 'Report the elapsed time, date, time of day or procedure depth.');
add('WAIT', ' duration', 'Wait for the specified number of 1/30-second intervals.');
add('HELLO GOODBYE', '', 'Clear the workspace and set its array word limit.');
add('RUN', ' list', 'Evaluate the list as instructions or as a single value expression.');
add('TRACE STEP', ' procedure', 'Trace calls or step through source rows. ALL selects all procedures.');
add('PAUSE', '', 'Pause execution and accept commands at the prompt.');
add('CONTINUE', '', 'Resume paused execution.');
add('DEBUG', '', 'Enable pauses on procedure errors.');
add('ERSET', ' procedure', 'Set the named error handler.');
add('ERCLR', '', 'Clear the error handler.');
add('ERRET', ' label', 'Resume at a numbered row in the failing procedure.');
add('ERLIN ERPRO', '', 'Report the last handled error line or procedure name.');
add('EDIT', ' procedure', 'Open a numbered procedure for editing.');
add('ERL', ' label', 'Remove a row from the pending definition or edit.');
add('POL', ' label', 'Print a row from the pending definition or edit.');
add('POT', '', 'Print the TO header of the pending definition or edit.');

function selectorEntries(source, start) {
  const line = source.slice(0, start).split(/\r\n?|\n/).at(-1).toUpperCase();
  const words = line.trimEnd().split(/[ \t\[]+/);
  if (!/[ \t]$/.test(line)) return [];
  let command = words.slice(-2).join(' ');
  let names = selectorNames(command);
  if (!names.length) {
    command = words.at(-1);
    names = selectorNames(command);
  }
  const spelling = command.split(' ')[0];
  const head = primitiveNames[spelling];
  return names.sort().map(name => {
    const short = name === 'LINE' ? (head === 'ERASE' ? 'ERL' : 'POL') : name === 'TITLE' ? 'POT' : null;
    const detail = entries.find(item => item.name === short);
    const suffix = detail ? detail.signature.slice(short.length) :
      name === 'ARRAY' ? ' array' : name === 'NAME' ? ' name' :
      head === 'ERASE' && ['BURY', 'STEP', 'TRACE'].includes(name) ? ' procedure' : '';
    return { name, signature: `${command} ${name}${suffix}`,
      hint: detail?.hint ?? entries.find(item => item.name === spelling).hint };
  });
}
export function tokenAt(source, position) {
  const left = source.slice(0, position).match(/[A-Za-z0-9_:]*$/)[0];
  const right = source.slice(position).match(/^[A-Za-z0-9_]*/)[0];
  return { start: position - left.length, end: position + right.length, prefix: left, token: left + right };
}
function vocabulary(source) {
  const result = [...entries];
  for (const match of source.matchAll(/^\s*TO\s+([A-Za-z][A-Za-z0-9_]*)([^\n]*)/gim)) {
    const inputs = match[2].match(/:[A-Za-z][A-Za-z0-9_]*/g) ?? [];
    if (!result.some(item => item.name === match[1].toUpperCase())) result.push({ name: match[1].toUpperCase(), signature: [match[1].toUpperCase(), ...inputs].join(' '), hint: 'Call a procedure defined in this program.' });
    for (const input of inputs) if (!result.some(item => item.name === input.toUpperCase())) result.push({ name: input.toUpperCase(), signature: input.toUpperCase(), hint: 'Use a procedure input value.' });
  }
  return result;
}
export function suggestions(source, position, explicit = false) {
  const { prefix, start } = tokenAt(source, position);
  if (!prefix && !explicit) return [];
  const contextual = selectorEntries(source, start);
  const names = new Set(contextual.map(item => item.name));
  const candidates = [...contextual, ...vocabulary(source).filter(item => !names.has(item.name))];
  return candidates.filter(item => item.name.startsWith(prefix.toUpperCase()));
}
export function depthAt(prefix) {
  let procedure = 0, brackets = 0;
  for (const line of prefix.split('\n')) {
    if (/^\s*TO\b/i.test(line)) procedure = 1;
    if (/^\s*END\b/i.test(line)) procedure = 0;
    for (const character of line) {
      if (character === '[') brackets++;
      else if (character === ']') brackets = Math.max(0, brackets - 1);
    }
  }
  return procedure + brackets;
}
export function newlineEdit(source, start, end = start) {
  const level = depthAt(source.slice(0, start));
  const suffix = source.slice(end);
  const indent = '  '.repeat(level);
  const close = /^\s*\]/.test(suffix) && !/^\s*\n/.test(suffix);
  return { start, end, text: '\n' + indent + (close ? '\n' + '  '.repeat(Math.max(0, level - 1)) : ''), caret: 1 + indent.length };
}
export function indentEdit(source, start, end, outdent = false) {
  const first = source.lastIndexOf('\n', start - 1) + 1;
  if (start === end && !outdent) return { start, end, text: '  ', caret: 2 };
  const last = end > start && source[end - 1] === '\n' ? end - 1 : end;
  const block = source.slice(first, last);
  const text = block.split('\n').map(line => outdent ? line.replace(/^ {1,2}/, '') : '  ' + line).join('\n');
  const removed = block.length - text.length;
  const leading = outdent ? Math.min(2, (block.match(/^ */) ?? [''])[0].length) : -2;
  return { start: first, end: last, text, selectStart: Math.max(first, start - leading), selectEnd: Math.max(first, end - removed) };
}
export function installAssistance(input, list, hint, onChange) {
  let candidates = [], selected = 0, dismissed = true, composing = false, forced = false;
  const help = 'Enter: indent · Tab: complete or indent · Shift+Tab: unindent · Ctrl+Space: suggestions · Esc: dismiss';
  function hide() { dismissed = true; forced = false; list.replaceChildren(); input.removeAttribute('aria-activedescendant'); }
  function apply(edit) {
    input.setRangeText(edit.text, edit.start, edit.end, 'end');
    if (edit.selectStart !== undefined) input.setSelectionRange(edit.selectStart, edit.selectEnd);
    else if (edit.caret !== undefined) input.setSelectionRange(edit.start + edit.caret, edit.start + edit.caret);
    onChange();
  }
  function accept(index) {
    if (input.readOnly || composing) return;
    const item = candidates[index];
    if (!item) return;
    const range = tokenAt(input.value, input.selectionStart);
    let text = item.template ?? item.name;
    if (item.template) {
      const base = '  '.repeat(depthAt(input.value.slice(0, range.start)));
      text = text.replace(/\n/g, '\n' + base);
    }
    apply({ ...range, text });
    if (item.template) {
      const placeholder = item.name === 'TO' ? 'NAME' : '4';
      const offset = text.indexOf(placeholder);
      input.setSelectionRange(range.start + offset, range.start + offset + placeholder.length);
    }
    hide(); hint.textContent = `${item.signature} — ${item.hint}`; input.focus();
  }
  function refresh(explicit = false) {
    if (input.readOnly || composing || input.ownerDocument.activeElement !== input) { hide(); return; }
    if (explicit) forced = true;
    candidates = suggestions(input.value, input.selectionStart, forced);
    selected = Math.min(selected, Math.max(0, candidates.length - 1));
    list.replaceChildren();
    if (!dismissed && candidates.length) {
      // Keep the active candidate visible while allowing the full vocabulary to scroll.
      candidates.forEach((item, index) => {
        const button = document.createElement('button'); button.type = 'button'; button.tabIndex = -1;
        button.id = `${list.id}-${index}`; button.setAttribute('role', 'option'); button.setAttribute('aria-selected', String(index === selected));
        button.textContent = item.signature;
        button.onmousedown = event => { event.preventDefault(); accept(index); };
        list.append(button);
      });
      const active = list.children[selected]; active.scrollIntoView({ block: 'nearest' });
      input.setAttribute('aria-activedescendant', active.id);
      hint.textContent = `${candidates[selected].signature} — ${candidates[selected].hint}`;
    } else {
      input.removeAttribute('aria-activedescendant');
      const { token, start } = tokenAt(input.value, input.selectionStart);
      const word = token.toUpperCase();
      const line = input.value.slice(input.value.lastIndexOf('\n', input.selectionStart - 1) + 1, input.selectionStart);
      const all = vocabulary(input.value);
      const item = selectorEntries(input.value, start).find(item => item.name === word)
        ?? all.find(item => item.name === word)
        ?? line.toUpperCase().split(/\s+/).reverse().map(token => all.find(item => item.name === token)).find(Boolean);
      hint.textContent = item ? `${item.signature} — ${item.hint}` : help;
    }
  }
  input.addEventListener('compositionstart', () => { composing = true; hide(); });
  input.addEventListener('compositionend', () => { composing = false; onChange(); refresh(); });
  input.addEventListener('input', () => {
    if (input.readOnly || composing) return;
    const position = input.selectionStart, first = input.value.lastIndexOf('\n', position - 1) + 1;
    const line = input.value.slice(first, input.value.indexOf('\n', first) < 0 ? undefined : input.value.indexOf('\n', first));
    if (/^\s*(END|\])\s*$/i.test(line)) {
      const spaces = line.match(/^ */)[0].length;
      const desired = 2 * Math.max(0, depthAt(input.value.slice(0, first)) - 1);
      if (spaces !== desired) {
        input.setRangeText(' '.repeat(desired), first, first + spaces, 'preserve');
        input.setSelectionRange(Math.max(first, position + desired - spaces), Math.max(first, position + desired - spaces));
        onChange();
      }
    }
    selected = 0; dismissed = false; refresh();
  });
  input.addEventListener('keydown', event => {
    if (input.readOnly || composing || event.isComposing || event.keyCode === 229) return;
    const open = list.childElementCount > 0;
    if (event.key === 'Escape' && open) { event.preventDefault(); event.stopPropagation(); hide(); return; }
    if ((event.ctrlKey || event.metaKey) && event.code === 'Space') { event.preventDefault(); dismissed = false; selected = 0; refresh(true); return; }
    if (open && ['ArrowDown', 'ArrowUp'].includes(event.key)) { event.preventDefault(); selected = (selected + (event.key === 'ArrowDown' ? 1 : -1) + candidates.length) % candidates.length; refresh(true); return; }
    if (event.key === 'Tab') {
      event.preventDefault();
      if (open && !event.shiftKey) accept(selected);
      else { apply(indentEdit(input.value, input.selectionStart, input.selectionEnd, event.shiftKey)); hide(); }
    } else if (event.key === 'Enter' && !event.ctrlKey && !event.metaKey && !event.altKey) {
      event.preventDefault();
      apply(newlineEdit(input.value, input.selectionStart, input.selectionEnd));
      hide();
    }
  });
  for (const type of ['click', 'keyup', 'focus']) input.addEventListener(type, () => refresh());
  input.addEventListener('blur', hide);
  hint.textContent = help;
  return { refresh, hide, get open() { return list.childElementCount > 0; } };
}
