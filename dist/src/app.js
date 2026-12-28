import { installEditorGeometry, installPane } from './pane.js';
import { createState, execute, maskComments, promptCompletion, setWrap } from './logo.js';
import { Session } from './session.js';
import { highlight } from './highlight.js';
import { installAssistance } from './assist.js';
const element = id => document.getElementById(id);
const editor = element('expanded-source');
const highlightLayer = element('expanded-highlight');
const lineNumbers = element('line-numbers');
const prompt = element('prompt');
const promptMarker = document.querySelector('label[for="prompt"]');
const overlay = element('expanded-program');
const editorMove = element('editor-move');
const editorResize = element('editor-resize');
installEditorGeometry(overlay, editorMove, editorResize);
overlay.addEventListener('keydown', event => {
  if (event.key !== 'F6' || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  if (event.target === editor) editorMove.focus();
  else if (event.target === editorMove) editorResize.focus();
  else editor.focus();
});
const session = new Session(editor.value);
let state = createState();
element('wrap').addEventListener('change', event => { setWrap(state, event.target.checked); render(); });
const screen = element('screen');
const ctx = screen.getContext('2d');
const marks = new Set();
const initialView = { x: 0, y: 0, zoom: 1 };
let view = { ...initialView };
let waitTimer;
let runner = null, generation = 0, busy = false, waitingForInput = false;
let editorAssistance;
let saveNotice = null;
let historyIndex = 0;
let historyDraft;
function message(text) {
  element('message').textContent = element('expanded-message').textContent = text;
}
function transcript(text) {
  const output = element('output');
  const combined = output.textContent + text;
  if (combined.length > 100000) element('output-limit').hidden = false;
  output.textContent = combined.slice(-100000);
  element('transcript').scrollTop = element('transcript').scrollHeight;
}
function failure(error) { message(error.message); transcript(`! ${error.message}\n`); }
function sourceStatus() {
  const labels = [session.dirty ? 'Unsaved changes' : '', session.unapplied ? 'Changes not applied' : ''].filter(Boolean).join(' · ');
  element('source-status').textContent = element('editor-state').textContent = labels || 'Saved source · Applied';
  element('filename').textContent = session.filename || 'Untitled';
  element('save-status').textContent = saveNotice?.source === session.draft ? saveNotice.text : '';
}
function paintSource() {
  highlightLayer.innerHTML = highlight(editor.value) + '\n';
  const rowCount = editor.value.split('\n').length;
  lineNumbers.textContent = Array.from({ length: rowCount }, (_, index) => index + 1).join('\n');
  scrollSource();
}
function scrollSource() {
  highlightLayer.style.width = editor.clientWidth + 'px';
  highlightLayer.style.height = editor.clientHeight + 'px';
  highlightLayer.scrollTop = editor.scrollTop;
  highlightLayer.scrollLeft = editor.scrollLeft;
  lineNumbers.style.transform = `translateY(${-editor.scrollTop}px)`;
}
function changed() { session.draft = editor.value; paintSource(); sourceStatus(); }
function syncDraft() { editor.value = session.draft; paintSource(); sourceStatus(); editorAssistance?.hide(); }
editor.addEventListener('input', changed);
editor.addEventListener('scroll', scrollSource);
new ResizeObserver(scrollSource).observe(editor);
function controls() {
  const locked = !!runner || busy;
  element('wrap').disabled = locked || state.infiniteCanvas;
  element('infinite-canvas').disabled = locked;
  element('load').disabled = locked;
  element('apply').disabled = locked;
  element('edit').disabled = busy;
  for (const id of ['reset', 'save', 'minimize']) element(id).disabled = busy;
  const execution = element('run');
  execution.disabled = busy;
  execution.dataset.action = runner ? 'stop' : 'run';
  execution.title = runner ? 'Stop execution' : 'Run program';
  execution.setAttribute('aria-label', execution.title);
  execution.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${runner
    ? '<rect x="5" y="5" width="14" height="14" fill="currentColor" stroke="none"/>'
    : '<path d="M7 4 21 12 7 20Z" fill="currentColor" stroke="none"/>'}</svg>`;
  editor.readOnly = locked;
  prompt.readOnly = busy || (!!runner && !waitingForInput);
  if (prompt.readOnly || waitingForInput) prompt.removeAttribute('aria-describedby');
  else prompt.setAttribute('aria-describedby', 'prompt-key-help');
  promptMarker.textContent = waitingForInput ? '>' : '?';
  prompt.setAttribute('aria-label', waitingForInput ? 'Logo input' : 'Logo command');
  prompt.placeholder = waitingForInput ? 'Enter a response' : 'Enter a command · EDIT opens your program';
  if (locked) { editorAssistance?.hide(); }
  sourceStatus();
}
function canvasView() {
  const { width, height } = screen.getBoundingClientRect();
  return { width, height, scale: Math.min(width, height) * view.zoom / 400 };
}

function paintCanvas() {
  const { width, height, scale } = canvasView();
  if (!scale) return;
  const ratio = window.devicePixelRatio || 1;
  const pixelWidth = Math.max(1, Math.round(width * ratio));
  const pixelHeight = Math.max(1, Math.round(height * ratio));
  if (screen.width !== pixelWidth || screen.height !== pixelHeight) {
    screen.width = pixelWidth; screen.height = pixelHeight;
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.fillStyle = '#070e09'; ctx.fillRect(0, 0, width, height);
  ctx.save();
  if (!state.infiniteCanvas) {
    const size = Math.min(width, height);
    ctx.beginPath();
    ctx.rect((width - size) / 2, (height - size) / 2, size, size);
    ctx.clip();
  }
  ctx.fillStyle = ctx.strokeStyle = '#a9dcb4';
  ctx.lineWidth = scale;
  const x = value => width / 2 + (value - view.x) * scale;
  const y = value => height / 2 - (value - view.y) * scale;
  let fontMetrics;
  for (const event of marks) {
    if (event.type === 'line') {
      ctx.beginPath();
      ctx.moveTo(x(event.from[0]), y(event.from[1]));
      ctx.lineTo(x(event.to[0]), y(event.to[1]));
      ctx.stroke();
      continue;
    }
    ctx.save();
    if (event.clip) {
      const [left, bottom, right, top] = event.clip;
      ctx.beginPath();
      ctx.rect(x(left), y(top), (right - left) * scale, (top - bottom) * scale);
      ctx.clip();
    }
    ctx.font = '100px monospace';
    ctx.textBaseline = 'alphabetic';
    fontMetrics ??= ctx.measureText('Mg');
    const { fontBoundingBoxAscent: ascent, fontBoundingBoxDescent: descent } = fontMetrics;
    const fontScale = event.height * scale / (ascent + descent);
    ctx.translate(x(event.at[0]), y(event.at[1]));
    ctx.scale(fontScale, fontScale);
    ctx.fillText(event.text, 0, -descent);
    ctx.restore();
  }
  if (state.visible) {
    ctx.save(); ctx.translate(x(state.x), y(state.y));
    ctx.rotate(state.heading * Math.PI / 180);
    ctx.strokeStyle = '#d6f6a6'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -11); ctx.lineTo(8, 8); ctx.lineTo(0, 4); ctx.lineTo(-8, 8); ctx.closePath(); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}

function render() {
  paintCanvas();
  element('wrap').checked = !state.infiniteCanvas && state.wrap;
  const wrapStatus = state.infiniteCanvas ? 'off (infinite canvas)'
    : state.wrap ? 'on' : state.bounded ? 'off (NOWRAP)' : 'off';
  element('position').textContent = `X ${state.x.toFixed(2)} · Y ${state.y.toFixed(2)} · Heading ${state.heading}° · Pen ${state.penDown ? 'down' : 'up'} · Wrap ${wrapStatus}`;
}

function panView(dx, dy) {
  const { scale } = canvasView();
  if (!scale) return;
  view.x -= dx / scale;
  view.y += dy / scale;
  paintCanvas();
}

function zoomView(factor, dx = 0, dy = 0) {
  const zoom = Math.min(32, Math.max(1 / 8, view.zoom * factor));
  const { scale } = canvasView();
  if (!scale || view.zoom === zoom) return;
  const shift = (1 - view.zoom / zoom) / scale;
  view = { x: view.x + dx * shift, y: view.y - dy * shift, zoom };
  paintCanvas();
}

function resetView() {
  view = { ...initialView };
  paintCanvas();
}

let drag;
screen.addEventListener('pointerdown', event => {
  if (!state.infiniteCanvas || drag || !event.isPrimary || event.button !== 0) return;
  event.preventDefault();
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
  screen.setPointerCapture(drag.id);
  screen.focus({ preventScroll: true });
});
screen.addEventListener('pointermove', event => {
  if (event.pointerId !== drag?.id) return;
  panView(event.clientX - drag.x, event.clientY - drag.y);
  drag.x = event.clientX;
  drag.y = event.clientY;
});
screen.addEventListener('lostpointercapture', event => {
  if (event.pointerId === drag?.id) drag = undefined;
});
screen.addEventListener('wheel', event => {
  if (!state.infiniteCanvas || event.ctrlKey || event.metaKey || !event.deltaY) return;
  event.preventDefault();
  const { left, top, width, height } = screen.getBoundingClientRect();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? height : 1;
  zoomView(Math.exp(-event.deltaY * unit / 400),
    event.clientX - left - width / 2, event.clientY - top - height / 2);
}, { passive: false });
const zoomStep = 1.25;
const viewKeys = new Map([
  ['ArrowLeft', () => panView(48, 0)],
  ['ArrowRight', () => panView(-48, 0)],
  ['ArrowUp', () => panView(0, 48)],
  ['ArrowDown', () => panView(0, -48)],
  ['+', () => zoomView(zoomStep)],
  ['=', () => zoomView(zoomStep)],
  ['-', () => zoomView(1 / zoomStep)],
  ['0', resetView],
]);
screen.addEventListener('keydown', event => {
  if (!state.infiniteCanvas || event.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
  const action = viewKeys.get(event.key);
  if (!action) return;
  event.preventDefault();
  action();
});
element('zoom-in').onclick = () => zoomView(zoomStep);
element('zoom-out').onclick = () => zoomView(1 / zoomStep);
element('reset-view').onclick = resetView;
element('infinite-canvas').onchange = event => {
  state.infiniteCanvas = event.target.checked;
  if (drag && screen.hasPointerCapture(drag.id)) screen.releasePointerCapture(drag.id);
  drag = undefined;
  view = { ...initialView };
  screen.tabIndex = state.infiniteCanvas ? 0 : -1;
  screen.toggleAttribute('data-infinite', state.infiniteCanvas);
  for (const id of ['zoom-in', 'zoom-out', 'reset-view']) element(id).disabled = !state.infiniteCanvas;
  controls();
  render();
};

function emit(event) {
  if (event.type === 'text') { transcript(event.text); return; }
  if (event.type === 'clear') { marks.clear(); return; }
  if (event.type === 'remove-lines') {
    for (const line of event.lines) marks.delete(line);
    return;
  }
  if (event.type === 'remove-marks') {
    for (const mark of event.marks) marks.delete(mark);
    return;
  }
  marks.add(event);
}

function finish(text) {
  runner = null; waitingForInput = false;
  controls(); render(); message(text);
}
function tick(id, response) {
  if (id !== generation || !runner) return;
  try {
    const started = performance.now();
    for (let count = 0; count < 100 && performance.now() - started < 8; count++) {
      const step = runner.next(response);
      response = undefined;
      if (step.done) { finish('Finished.'); return; }
      if (step.value?.waitMs !== undefined) {
        render();
        waitTimer = setTimeout(() => tick(id), Math.ceil(step.value.waitMs));
        return;
      }
      if (step.value?.input) {
        waitingForInput = true;
        clearHistoryPosition();
        prompt.value = '';
        controls(); render();
        message(`Waiting for ${step.value.input}.`);
        prompt.focus();
        return;
      }
    }
    render(); setTimeout(() => tick(id), 0);
  } catch (error) { finish(error.message); failure(error); }
}
function start(program) {
  runner = execute(program, state, emit); controls(); message('Running…'); tick(++generation);
}
function stop() {
  clearTimeout(waitTimer);
  generation++;
  runner?.return();
  if (waitingForInput) prompt.value = '';
  finish('Stopped. Completed effects and procedures are retained.');
}
function run() {
  if (runner || busy) return;
  try { const program = session.apply(); sourceStatus(); start(program); }
  catch (error) { failure(error); }
}
function openEditor(selection) {
  if (busy) return;
  if (!overlay.open) overlay.showModal();
  editor.focus();
  if (selection) editor.setSelectionRange(selection.start, selection.end);
  paintSource();
}
element('apply').onclick = () => {
  if (runner || busy) return;
  try {
    session.apply(); sourceStatus();
    message('Program applied.');
  } catch (error) { failure(error); }
};
element('minimize').onclick = () => overlay.close();
overlay.addEventListener('close', () => { editorAssistance?.hide(); prompt.focus(); });
element('edit').onclick = () => { setToolbarExpanded(false); openEditor(); };
element('run').onclick = () => {
  if (busy) return;
  setToolbarExpanded(false);
  if (runner) stop(); else run();
};
function ask(id) {
  const dialog = element(id);
  return new Promise(resolve => {
    dialog.addEventListener('close', () => resolve(dialog.returnValue), { once: true });
    dialog.returnValue = 'cancel'; dialog.showModal();
  });
}
async function save() {
  const source = session.draft;
  saveNotice = null; sourceStatus();
  let url;
  try {
    if (typeof window.showSaveFilePicker === 'function') {
      const handle = await window.showSaveFilePicker({
        suggestedName: session.filename || 'program.logo',
        types: [{ description: 'Logo program', accept: { 'text/plain': ['.logo', '.txt'] } }]
      });
      const writable = await handle.createWritable();
      await writable.write(source);
      await writable.close();
      session.confirmSaved(source);
      if (handle.name) session.filename = handle.name;
      saveNotice = { source, text: `Saved ${handle.name || session.filename || 'program.logo'}.` };
      sourceStatus();
      message(session.unapplied ? `Saved ${handle.name || 'program'} with unapplied edits.` : `Saved ${handle.name || 'program'}.`);
      return true;
    }
    element('save-name').value = session.filename || 'program.logo';
    if (await ask('save-as') !== 'save') return false;
    const chosen = element('save-name').value.trim() || session.filename || 'program.logo';
    url = URL.createObjectURL(new Blob([source], { type: 'text/plain;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url; link.download = chosen; document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    saveNotice = { source, text: `Download started: ${chosen}.` };
    sourceStatus();
    message('Download started. Source retained until storage is confirmed or changes are discarded.');
    return false;
  } catch (error) {
    if (url) URL.revokeObjectURL(url);
    if (error?.name === 'AbortError') return false;
    failure(new Error(`Save failed: ${error.message}`)); return false;
  }
}
async function protect() {
  if (!session.dirty) return true;
  const choice = await ask('unsaved');
  if (choice === 'discard') return true;
  return choice === 'save' && await save();
}
async function transaction(action, allowRunning = false) {
  if (busy || (runner && !allowRunning)) return;
  busy = true; controls();
  try { await action(); } catch (error) { failure(error); }
  finally { busy = false; controls(); }
}
element('save').onclick = () => transaction(save, true);
element('load').onclick = () => {
  if (runner || busy) return;
  element('file').value = ''; element('file').click();
};
element('file').onchange = () => transaction(async () => {
  const file = element('file').files[0];
  if (!file) return;
  let candidate;
  try {
    const source = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
    if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(source)) throw new Error('The file is not plain program text.');
    candidate = session.prepareLoad(source, file.name);
  } catch (error) { failure(new Error(`Load failed: ${error.message}`)); return; }
  if (!await protect()) return;
  saveNotice = null; session.commitLoad(candidate); syncDraft(); message(`Loaded ${file.name}. Use Run to execute it.`);
});
element('reset').onclick = () => transaction(async () => {
  if (!await protect()) return;
  clearTimeout(waitTimer);
  generation++; runner?.return(); runner = null; waitingForInput = false;
  saveNotice = null; session.reset();
  state = { ...createState(), wrap: state.wrap, infiniteCanvas: state.infiniteCanvas };
  marks.clear();
  view = { ...initialView };
  prompt.value = ''; editor.value = ''; editor.setSelectionRange(0, 0);
  editor.scrollTop = editor.scrollLeft = 0;
  prompt.setSelectionRange(0, 0); prompt.scrollTop = 0;
  clearHistoryPosition();
  element('output').textContent = ''; element('output-limit').hidden = true;
  element('transcript').scrollTop = 0;
  if (overlay.open) overlay.close();
  syncDraft(); editorAssistance.hide();
  render(); message('Session reset.'); prompt.focus();
  element('syntax-hint').textContent = '';
}, true);
async function submit() {
  if (waitingForInput && !busy) {
    const response = prompt.value;
    transcript(`> ${response}\n`);
    prompt.value = '';
    waitingForInput = false;
    controls(); message('Running…');
    tick(generation, response);
    return;
  }
  if (runner || busy || !prompt.value.trim()) return;
  const source = prompt.value;
  const instruction = maskComments(source);
  session.remember(source);
  clearHistoryPosition();
  transcript(`? ${source}\n`);
  if (/^HELP$/i.test(instruction.trim())) {
    prompt.value = '';
    element('logo-help').click();
    return;
  }
  const edit = /^\s*(?:EDIT|ED)(?:\s+([A-Za-z][A-Za-z0-9_]*))?\s*$/i.exec(instruction);
  if (edit) {
    try {
      const selection = edit[1] ? session.editSelection(edit[1].toUpperCase()) : undefined;
      openEditor(selection);
      message(edit[1] && !selection ? 'The active definition is absent from this draft.' : '');
      prompt.value = '';
    } catch (error) { failure(error); }
    return;
  }
  if (/^\s*TO(?:\s|$)/i.test(instruction)) {
    let accepted = false;
    await transaction(async () => {
      if (!await protect()) return;
      session.draft = source; syncDraft(); prompt.value = ''; accepted = true;
      // The transaction blocks edits until it completes; opening follows below.
    });
    if (accepted) { openEditor(); message(''); }
    return;
  }
  try {
    const program = session.command(source);
    session.program.procedures = program.procedures;
    prompt.value = '';
    start(program);
  }
  catch (error) { failure(error); }
}
editorAssistance = installAssistance(editor, element('completion-list'), element('syntax-hint'), changed);
function clearHistoryPosition() {
  historyIndex = session.history.length;
  historyDraft = undefined;
}

function moveHistory(direction, caretAtStart = false) {
  const latest = session.history.length;
  const next = Math.max(0, Math.min(latest, historyIndex + direction));
  if (next === latest && historyIndex === latest) return;
  if (historyIndex === latest) {
    historyDraft = {
      text: prompt.value,
      start: prompt.selectionStart,
      end: prompt.selectionEnd,
      direction: prompt.selectionDirection
    };
  }
  historyIndex = next;
  prompt.value = session.history[next] ?? historyDraft.text;
  const caret = caretAtStart ? 0 : prompt.value.length;
  prompt.setSelectionRange(caret, caret);
}

prompt.addEventListener('keydown', event => {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229 || prompt.readOnly) return;
  if (event.key === 'Enter' && (!event.shiftKey || waitingForInput)) {
    event.preventDefault();
    submit();
    return;
  }
  if (waitingForInput) return;
  if (event.key === 'Tab' && !event.ctrlKey && !event.altKey && !event.metaKey) {
    event.preventDefault();
    if (event.shiftKey) {
      if (historyIndex === session.history.length) moveHistory(-1);
      else {
        prompt.value = historyDraft.text;
        prompt.setSelectionRange(historyDraft.start, historyDraft.end, historyDraft.direction);
        clearHistoryPosition();
      }
    } else {
      const edit = prompt.selectionStart === prompt.selectionEnd
        ? promptCompletion(prompt.value, prompt.selectionStart, session.program.procedures, state.globals)
        : null;
      if (edit) prompt.setRangeText(edit.text, edit.start, edit.end, 'end');
      else moveHistory(-1);
    }
    return;
  }
  if (event.key === 'Escape' && toolbarActions.hidden) {
    event.preventDefault();
    element('edit').focus();
    return;
  }
  if (prompt.selectionStart !== prompt.selectionEnd) return;
  if (event.key === 'ArrowUp' && prompt.selectionStart === 0) {
    event.preventDefault();
    moveHistory(-1, true);
  }
  if (event.key === 'ArrowDown' && prompt.selectionEnd === prompt.value.length) {
    event.preventDefault();
    moveHistory(1);
  }
});
const toolbar = document.querySelector('.toolbar');
const toolbarToggle = element('toolbar-toggle');
const toolbarActions = element('toolbar-actions');
function setToolbarExpanded(open) {
  toolbarActions.hidden = !open;
  toolbarToggle.setAttribute('aria-expanded', String(open));
}
toolbarToggle.onclick = () => setToolbarExpanded(toolbarActions.hidden);
toolbarActions.addEventListener('click', event => {
  if (!event.target.closest('button')) return;
  setToolbarExpanded(false);
  toolbarToggle.focus();
}, { capture: true });
document.addEventListener('pointerdown', event => {
  if (!toolbarActions.hidden && !toolbar.contains(event.target)) setToolbarExpanded(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !toolbarActions.hidden && !overlay.open) {
    event.preventDefault();
    setToolbarExpanded(false);
    toolbarToggle.focus();
  }
});
window.addEventListener('beforeunload', event => { if (session.dirty) { event.preventDefault(); event.returnValue = ''; } });
new ResizeObserver(paintCanvas).observe(screen);
installPane(document.querySelector('.terminal'), document.querySelector('.surface'), document.querySelector('.workspace-header'));
syncDraft(); controls(); render(); prompt.focus();
