const entries = [];
function add(names, signature, hint, template) {
  for (const name of names.split(' ')) entries.push({ name, signature: `${name}${signature}`, hint, template });
}
add('FORWARD FD BACK BK BACKWARD', ' distance', 'Move with the current pen state. Use an integer input.');
add('RIGHT RT LEFT LT', ' degrees', 'Turn clockwise with RIGHT or counterclockwise with LEFT.');
add('PENUP PU', '', 'Move without drawing.');
add('PENDOWN PD', '', 'Draw while moving.');
add('CLEARSCREEN CS', '', 'Clear the drawing and return to the center, facing up.');
add('WIPECLEAN WC', '', 'Clear the drawing without moving the turtle.');
add('HOME', '', 'Return to the center, facing up. Draw if the pen is down.');
add('SETX SETY', ' coordinate', 'Set one coordinate in the range -200 to 200.');
add('SETXY', ' x y', 'Move to two coordinates in the range -200 to 200.');
add('SETHEADING', ' degrees', 'Set the clockwise heading from north.');
add('HIDETURTLE HT', '', 'Hide the turtle. Drawing remains enabled.');
add('SHOWTURTLE ST', '', 'Show the turtle.');
add('STOP', '', 'Exit the current procedure.');
add('END', '', 'End a procedure definition.');
add('TO', ' NAME :SIZE … END', 'Define a procedure. Replace NAME and edit its inputs and body.', 'TO NAME :SIZE\n  FD :SIZE\nEND');
add('REPEAT', ' count [instructions]', 'Repeat an instruction list. Count must be a nonnegative integer.', 'REPEAT 4 [FD 40 RT 90]');
add('IF', ' condition command ELSE command', 'IF condition [commands] runs the bracketed body only if TRUE. Line IF also supports ELSE.');
add('TEST', ' condition', 'Store TRUE or FALSE in the local procedure test box.');
add('IFTRUE IFT IFFALSE IFF', ' command', 'Run the rest of the line when the local test box is TRUE or FALSE.');
add('COUNT FIRST F LAST L BUTFIRST BF BUTLAST BL WORDP LISTP EMPTYP', ' value', 'Inspect a word or list. Selectors require a nonempty input.');
add('WORD SENTENCE SE LIST EQUAL', ' first second', 'Combine or compare Logo values. Parentheses enable multiple inputs for constructors.');
add('FPUT LPUT', ' value list', 'Insert values at the front or end of a list.');
add('SUM PRODUCT', ' first second', 'Add or multiply numbers. Parentheses allow one or more inputs.');
add('DIFFERENCE QUOTIENT REMAINDER GREATER LESS', ' first second', 'Subtract, divide, take remainder, or compare two numbers.');
add('INTEGER NUMBERP NOT SIN COS', ' value', 'Convert to integer, test for number, negate logic, or compute trig in degrees.');
add('BOTH EITHER', ' first second', 'Combine two TRUE or FALSE values.');
add('RANDOM', '', 'Output a single-digit random integer from 0 to 9.');
add('PRINT PR TYPE FPRINT', ' value', 'Write to Output. FPRINT retains list brackets; TYPE omits the newline.');
export function tokenAt(source, position) {
  const left = source.slice(0, position).match(/[A-Za-z0-9_:]*$/)[0];
  const right = source.slice(position).match(/^[A-Za-z0-9_]*/)[0];
  return { start: position - left.length, end: position + right.length, prefix: left, token: left + right };
}
export function vocabulary(source) {
  const result = [...entries];
  for (const match of source.matchAll(/^\s*TO\s+([A-Za-z][A-Za-z0-9_]*)([^\n]*)/gim)) {
    const inputs = match[2].match(/:[A-Za-z][A-Za-z0-9_]*/g) ?? [];
    if (!result.some(item => item.name === match[1].toUpperCase())) result.push({ name: match[1].toUpperCase(), signature: [match[1].toUpperCase(), ...inputs].join(' '), hint: 'Call a procedure defined in this program.' });
    for (const input of inputs) if (!result.some(item => item.name === input.toUpperCase())) result.push({ name: input.toUpperCase(), signature: input.toUpperCase(), hint: 'Use a procedure input value.' });
  }
  return result;
}
export function suggestions(source, position, explicit = false) {
  const { prefix } = tokenAt(source, position);
  if (!prefix && !explicit) return [];
  return vocabulary(source).filter(item => item.name.startsWith(prefix.toUpperCase()));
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
export function installAssistance(input, list, hint, onChange, options = {}) {
  let candidates = [], selected = 0, dismissed = true, composing = false, forced = false;
  const allItems = () => options.vocabulary ? options.vocabulary() : vocabulary(input.value);
  const help = (options.prompt ? 'Enter: execute · Shift+Enter: new line' : 'Enter: indent') + ' · Tab: complete or indent · Shift+Tab: unindent · Ctrl+Space: suggestions · Esc: dismiss';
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
    const { prefix } = tokenAt(input.value, input.selectionStart);
    candidates = prefix || forced ? allItems().filter(item => item.name.startsWith(prefix.toUpperCase())) : [];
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
      const word = tokenAt(input.value, input.selectionStart).token.toUpperCase();
      const line = input.value.slice(input.value.lastIndexOf('\n', input.selectionStart - 1) + 1, input.selectionStart);
      const all = allItems();
      const item = all.find(item => item.name === word) ?? line.toUpperCase().split(/\s+/).reverse().map(token => all.find(item => item.name === token)).find(Boolean);
      hint.textContent = item ? `${item.signature} — ${item.hint}` : help;
    }
  }
  input.addEventListener('compositionstart', () => { composing = true; hide(); });
  input.addEventListener('compositionend', () => { composing = false; onChange(); refresh(); });
  input.addEventListener('input', () => {
    if (input.readOnly || composing) return;
    if (options.prompt) { selected = 0; dismissed = false; refresh(); return; }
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
      if (options.prompt) {
        if (!event.shiftKey) { event.preventDefault(); hide(); options.submit?.(); }
      } else { event.preventDefault(); apply(newlineEdit(input.value, input.selectionStart, input.selectionEnd)); hide(); }
    }
  });
  for (const type of ['click', 'keyup', 'focus']) input.addEventListener(type, () => refresh());
  input.addEventListener('blur', hide);
  hint.textContent = help;
  return { refresh, hide, get open() { return list.childElementCount > 0; } };
}
