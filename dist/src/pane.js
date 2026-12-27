// PAN-003: presentation-only rectangle transitions; session state is not an input.
const clamp = (value, low, high) => Math.max(low, Math.min(high, value));
export function fitPane(rect, bounds) {
  const width = clamp(rect.width, Math.min(240, bounds.width), bounds.width);
  const height = clamp(rect.height, Math.min(140, bounds.height), bounds.height);
  return { left: clamp(rect.left, bounds.left, bounds.left + bounds.width - width),
    top: clamp(rect.top, bounds.top, bounds.top + bounds.height - height), width, height };
}
export function resizePane(rect, edge, dx, dy, bounds) {
  const start = fitPane(rect, bounds);
  let { left, top, width, height } = start;
  if (edge.includes('w')) {
    left = clamp(start.left + dx, bounds.left, start.left + start.width - Math.min(240, bounds.width));
    width = start.left + start.width - left;
  } else if (edge.includes('e')) width = clamp(start.width + dx, Math.min(240, bounds.width), bounds.left + bounds.width - left);
  if (edge.includes('n')) {
    top = clamp(start.top + dy, bounds.top, start.top + start.height - Math.min(140, bounds.height));
    height = start.top + start.height - top;
  } else if (edge.includes('s')) height = clamp(start.height + dy, Math.min(140, bounds.height), bounds.top + bounds.height - top);
  return { left, top, width, height };
}
export function installPane(pane, surface, header) {
  let manual = false, drag = null;
  const rectangle = () => {
    const r = pane.getBoundingClientRect(), s = surface.getBoundingClientRect();
    return { left: r.left - s.left, top: r.top - s.top, width: r.width, height: r.height };
  };
  const bounds = () => {
    const s = surface.getBoundingClientRect(), h = header.getBoundingClientRect();
    const css = getComputedStyle(surface);
    const left = parseFloat(css.paddingLeft), top = Math.min(s.height, h.bottom - s.top + parseFloat(css.rowGap));
    return { left, top, width: Math.max(0, s.width - left - parseFloat(css.paddingRight)),
      height: Math.max(0, s.height - top - parseFloat(css.paddingBottom)) };
  };
  const apply = rect => {
    manual = true;
    pane.classList.add('resized');
    for (const [name, value] of Object.entries(rect)) pane.style[name] = `${value}px`;
  };
  const finish = event => {
    if (!drag || event.pointerId !== drag.id) return;
    const { handle, id } = drag;
    drag = null;
    pane.classList.remove('resizing');
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
  };
  const names = { n: 'top', e: 'right', s: 'bottom', w: 'left', nw: 'top left', ne: 'top right', sw: 'bottom left', se: 'bottom right' };
  for (const [edge, name] of Object.entries(names)) {
    const handle = document.createElement('button');
    handle.type = 'button'; handle.className = `pane-resize pane-${edge}`;
    handle.dataset.edge = edge;
    handle.setAttribute('aria-label', `Resize command pane ${name}`);
    handle.setAttribute('aria-describedby', 'pane-resize-help');
    handle.title = `Resize ${name} · Arrow keys resize · Home restores size`;
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag) return;
      event.preventDefault();
      drag = { id: event.pointerId, handle, edge, x: event.clientX, y: event.clientY, rect: rectangle() };
      handle.setPointerCapture(event.pointerId);
      pane.classList.add('resizing');
    });
    handle.addEventListener('pointermove', event => {
      if (!drag || event.pointerId !== drag.id) return;
      apply(resizePane(drag.rect, drag.edge, event.clientX - drag.x, event.clientY - drag.y, bounds()));
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) handle.addEventListener(type, finish);
    handle.addEventListener('keydown', event => {
      if (event.key === 'Home') {
        event.preventDefault(); manual = false;
        pane.classList.remove('resized');
        for (const name of ['left', 'top', 'width', 'height']) pane.style[name] = '';
      } else if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
        event.preventDefault();
        const dx = event.key === 'ArrowLeft' ? -16 : event.key === 'ArrowRight' ? 16 : 0;
        const dy = event.key === 'ArrowUp' ? -16 : event.key === 'ArrowDown' ? 16 : 0;
        apply(resizePane(rectangle(), edge, dx, dy, bounds()));
      }
    });
    pane.append(handle);
  }
  const reclamp = () => {
    if (drag) finish({ pointerId: drag.id });
    if (manual) apply(fitPane(rectangle(), bounds()));
  };
  new ResizeObserver(reclamp).observe(header);
  window.addEventListener('resize', reclamp);
}

// EOG-001–003: geometry stays local to the dialog.
export function installEditorGeometry(dialog, moveHandle, resizeHandle) {
  let adjusted = null;
  let drag = null;
  const bounds = () => ({
    left: 0, top: 0,
    width: document.documentElement.clientWidth,
    height: document.documentElement.clientHeight
  });
  const place = () => {
    dialog.classList.toggle('adjusted', adjusted !== null);
    const rect = adjusted && fitPane(adjusted, bounds());
    for (const property of ['left', 'top', 'width', 'height']) {
      dialog.style[property] = rect ? `${rect[property]}px` : '';
    }
  };
  const adjust = (handle, start, dx, dy) => {
    const limit = bounds();
    adjusted = handle === resizeHandle
      ? resizePane(start, 'se', dx, dy, limit)
      : fitPane({ left: start.left + dx, top: start.top + dy,
        width: start.width, height: start.height }, limit);
    place();
  };
  const finish = () => {
    if (!drag) return;
    const { handle, id } = drag;
    drag = null;
    if (handle.hasPointerCapture(id)) handle.releasePointerCapture(id);
  };
  const directions = {
    ArrowLeft: [-16, 0], ArrowRight: [16, 0],
    ArrowUp: [0, -16], ArrowDown: [0, 16]
  };
  for (const handle of [moveHandle, resizeHandle]) {
    handle.addEventListener('pointerdown', event => {
      if (event.button !== 0 || drag) return;
      event.preventDefault();
      drag = {
        handle, id: event.pointerId, start: dialog.getBoundingClientRect(),
        x: event.clientX, y: event.clientY
      };
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', event => {
      if (drag?.id !== event.pointerId) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!dx && !dy && !drag.moved) return;
      drag.moved = true;
      adjust(handle, drag.start, dx, dy);
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      handle.addEventListener(type, event => {
        if (drag?.id === event.pointerId) finish();
      });
    }
    handle.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key === 'Home') {
        event.preventDefault();
        finish();
        adjusted = null;
        place();
      } else if (Object.hasOwn(directions, event.key)) {
        event.preventDefault();
        finish();
        adjust(handle, dialog.getBoundingClientRect(), ...directions[event.key]);
      }
    });
  }
  dialog.addEventListener('close', finish);
  window.addEventListener('resize', () => {
    finish();
    if (adjusted) place();
  });
}
