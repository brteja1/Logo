import { compile, createState, execute } from './logo.js';
import { highlight } from './highlight.js';
import { examples } from './examples.js';
import { installAssistance } from './assist.js';
const element = id => document.getElementById(id);
const editor = element('program');
const expanded = element('expanded-source');
const overlay = element('expanded-program');
let assistance = null;
function paintSource(input, output) {
  output.innerHTML = highlight(input.value) + '\n';
  output.scrollTop = input.scrollTop; output.scrollLeft = input.scrollLeft;
}
function syncSource() {
  if (expanded.value !== editor.value) expanded.value = editor.value;
  paintSource(editor, element('program-highlight'));
  paintSource(expanded, element('expanded-highlight'));
  assistance?.hide();
}
editor.addEventListener('input', syncSource);
expanded.addEventListener('input', () => { editor.value = expanded.value; syncSource(); });
for (const [input, id] of [[editor, 'program-highlight'], [expanded, 'expanded-highlight']]) {
  input.addEventListener('scroll', () => {
    element(id).scrollTop = input.scrollTop; element(id).scrollLeft = input.scrollLeft;
  });
}
element('expand').onclick = () => {
  syncSource(); expanded.setSelectionRange(editor.selectionStart, editor.selectionEnd);
  overlay.showModal(); expanded.focus();
};
element('minimize').onclick = () => overlay.close();
overlay.addEventListener('close', () => {
  editor.setSelectionRange(expanded.selectionStart, expanded.selectionEnd);
  element('expand').focus();
});
element('expanded-run').onclick = () => element('run').click();
const select = element('example-select');
for (const [index, example] of examples.entries()) {
  const option = document.createElement('option'); option.value = index; option.textContent = example.name; select.append(option);
}
select.onchange = () => { element('example-description').textContent = examples[select.value].description; };
select.onchange();
element('use-example').onclick = () => editTransaction(async () => {
  const example = examples[select.value];
  if (!await protect()) return;
  editor.value = example.source; syncSource();
  message(`Example: ${example.name}. Use Run to draw. Save to keep this program.`);
});
const screen = element('screen');
const ctx = screen.getContext('2d');
const state = createState();
// A backing canvas preserves drawings while the turtle overlay moves.
const drawing = document.createElement('canvas');
drawing.width = drawing.height = 800;
const ink = drawing.getContext('2d');
let baseline = editor.value;
let runner = null;
let generation = 0;
let busy = false;
const message = text => { element('message').textContent = text; element('expanded-message').textContent = text; };
function render() {
  const { width, height } = screen.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.max(1, Math.round(width * ratio));
  const pixelHeight = Math.max(1, Math.round(height * ratio));
  if (screen.width !== pixelWidth || screen.height !== pixelHeight) {
    screen.width = pixelWidth; screen.height = pixelHeight;
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = '#070e09'; ctx.fillRect(0, 0, width, height);
  const size = Math.min(width, height);
  const scale = size / 400;
  ctx.drawImage(drawing, (width - size) / 2, (height - size) / 2, size, size);
  if (state.visible) {
    ctx.save(); ctx.translate(width / 2 + state.x * scale, height / 2 - state.y * scale);
    ctx.rotate(state.heading * Math.PI / 180);
    ctx.strokeStyle = '#d6f6a6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(8, 8); ctx.lineTo(0, 4); ctx.lineTo(-8, 8); ctx.closePath(); ctx.stroke(); ctx.restore();
  }
  element('position').textContent = `X ${state.x.toFixed(2)} · Y ${state.y.toFixed(2)} · Heading ${state.heading}° · Pen ${state.penDown ? 'down' : 'up'}`;
}
function emit(event) {
  if (event.type === 'text') {
    const output = document.getElementById('output');
    const text = output.textContent + event.text;
    if (text.length > 100000) document.getElementById('output-limit').hidden = false;
    output.textContent = text.slice(-100000);
    output.scrollTop = output.scrollHeight;
    return;
  }
  if (event.type === 'clear') { ink.clearRect(0, 0, 800, 800); return; }
  ink.strokeStyle = '#a9dcb4'; ink.lineWidth = 2;
  ink.beginPath(); ink.moveTo(400 + event.from[0] * 2, 400 - event.from[1] * 2);
  ink.lineTo(400 + event.to[0] * 2, 400 - event.to[1] * 2); ink.stroke();
}
function controls() {
  const running = runner !== null;
  for (const id of ['load', 'clear']) element(id).disabled = running || busy;
  element('run').textContent = running ? 'Stop' : 'Run';
  element('run').disabled = busy;
  editor.readOnly = expanded.readOnly = running || busy;
  element('use-example').disabled = running || busy;
  element('expanded-run').textContent = running ? 'Stop' : 'Run';
  element('expanded-run').disabled = busy;
  element('minimize').disabled = busy;
  if (running || busy) assistance?.hide();
}
function finish(text) { runner = null; controls(); render(); message(text); }
function tick(id) {
  if (id !== generation || !runner) return;
  try {
    const started = performance.now();
    for (let count = 0; count < 100 && performance.now() - started < 8; count++) {
      if (runner.next().done) { finish('Finished.'); return; }
    }
    render(); setTimeout(() => tick(id), 0);
  } catch (error) { finish(error.message); }
}
element('run').onclick = () => {
  if (runner) {
    generation++; runner.return(); finish('Stopped. Completed drawing and program text are retained.');
    return;
  }
  if (busy) return;
  try {
    const program = compile(editor.value);
    runner = execute(program, state, emit);
    controls(); message('Running…'); tick(++generation);
  } catch (error) { message(error.message); }
};
function ask(id) {
  const dialog = element(id);
  return new Promise(resolve => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue), { once: true });
    dialog.returnValue = 'cancel'; dialog.showModal();
  });
}
function save() {
  let url;
  try {
    url = URL.createObjectURL(new Blob([editor.value], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url; link.download = 'program.logo'; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    message('Program export prepared. Check your browser downloads.');
    return true;
  } catch (error) {
    if (url) URL.revokeObjectURL(url);
    message(`Save failed: ${error.message}`); return false;
  }
}
element('save').onclick = save;
async function protect() {
  if (editor.value === baseline) return true;
  const choice = await ask('unsaved');
  if (choice === 'discard') return true;
  if (choice !== 'save' || !save()) return false;
  return await ask('retained') === 'yes';
}
async function editTransaction(action) {
  if (runner || busy) return;
  busy = true; controls();
  try { await action(); } catch (error) { message(error.message); }
  finally { busy = false; controls(); }
}
element('clear').onclick = () => editTransaction(async () => {
  if (await protect()) { editor.value = ''; baseline = ''; syncSource(); message('Program text cleared.'); }
});
element('load').onclick = () => { element('file').value = ''; element('file').click(); };
element('file').onchange = () => editTransaction(async () => {
  const file = element('file').files[0];
  if (!file) return;
  // Decode and validate the container before touching the existing source.
  let source;
  try {
    source = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(source)) throw new Error('The file is not plain program text.');
  } catch (error) { message(`Load failed: ${error.message}`); return; }
  if (!await protect()) return;
  editor.value = source; baseline = editor.value; syncSource();
  try { compile(source); message(`Loaded ${file.name}. Use Run to execute it.`); }
  catch (error) { message(`Loaded for editing. ${error.message}`); }
});
window.addEventListener('beforeunload', event => {
  if (editor.value !== baseline) { event.preventDefault(); event.returnValue = ''; }
});
new ResizeObserver(render).observe(screen);
controls(); render();

syncSource();

assistance = installAssistance(expanded, element('completion-list'), element('syntax-hint'), () => { editor.value = expanded.value; syncSource(); });
