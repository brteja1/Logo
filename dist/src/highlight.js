const commands = new Set(('FD FORWARD BK BACK BACKWARD RT RIGHT LT LEFT PU PENUP PD PENDOWN CS CLEARSCREEN WC WIPECLEAN HOME SETX SETY SETXY SETHEADING HT HIDETURTLE ST SHOWTURTLE').split(' '));
for (const name of 'COUNT FIRST F LAST L BUTFIRST BF BUTLAST BL WORD SENTENCE SE LIST FPUT LPUT WORDP LISTP EMPTYP EQUAL NUMBERP SUM DIFFERENCE PRODUCT QUOTIENT REMAINDER GREATER LESS RANDOM INTEGER BOTH EITHER NOT SIN COS PRINT PR TYPE FPRINT'.split(' ')) commands.add(name);
const control = new Set(['TO', 'END', 'STOP', 'REPEAT', 'IF', 'THEN', 'ELSE', 'TEST', 'IFTRUE', 'IFT', 'IFFALSE', 'IFF']);
const escape = text => text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// Highlighting never parses, rewrites, or executes the program.
export function highlight(source) {
  return (source.match(/\s+|:[A-Za-z][A-Za-z0-9_]*|[+-]?(?:\d+\.\d*|\.\d+|\d+)(?:[EN]\d+)?|[A-Za-z][A-Za-z0-9_]*|./gsu) ?? []).map(token => {
    const upper = token.toUpperCase();
    const kind = control.has(upper) ? 'control' : commands.has(upper) ? 'command' : /^:/.test(token) ? 'input' : /^[+-]?\d/.test(token) ? 'number' : /^[\[\]]$/.test(token) ? 'bracket' : /^[A-Za-z]/.test(token) ? 'name' : null;
    return kind ? `<span class="syntax-${kind}">${escape(token)}</span>` : escape(token);
  }).join('');
}
