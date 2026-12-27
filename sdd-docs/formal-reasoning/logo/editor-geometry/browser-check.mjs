import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const baseline = resolve(process.argv[2]);
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const server = createServer(async (request, response) => {
  try {
    let { pathname } = new URL(request.url, 'http://127.0.0.1');
    const base = pathname.startsWith('/before/') ? baseline : root;
    if (base === baseline) pathname = pathname.slice('/before'.length);
    const file = resolve(base, '.' + (pathname === '/' ? '/index.html' : pathname));
    assert.ok(file.startsWith(base + sep));
    const bytes = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    response.end(bytes);
  } catch {
    response.writeHead(404).end();
  }
});

let browser;
try {
  await new Promise((accept, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', accept);
  });
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ?? '/usr/bin/google-chrome'
  });
  const page = await browser.newPage();
  page.setDefaultTimeout(7000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const overlay = page.locator('#expanded-program');
  const source = page.locator('#expanded-source');
  const move = page.getByRole('group', { name: 'Move program editor' });
  const resize = page.getByRole('group', { name: 'Resize program editor' });
  const close = page.getByRole('button', { name: 'Close program editor' });
  const apply = page.getByRole('button', { name: 'Apply program' });
  const open = () => page.getByRole('button', { name: 'Edit program' }).click();
  const rect = () => overlay.boundingBox();
  const viewports = [
    { width: 1280, height: 900 }, { width: 640, height: 480 },
    { width: 320, height: 280 }, { width: 240, height: 180 }
  ];
  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    await page.goto(url + 'before/');
    await open();
    const prior = await rect();
    await page.goto(url);
    await open();
    assert.deepEqual(await rect(), prior, JSON.stringify(viewport));
  }
  console.log('Default geometry matches the prior build at all four viewport sizes.');

  await page.setViewportSize(viewports[0]);
  const initial = await rect();
  const draft = 'PRINT 10\nPRINT 20';
  await source.fill(draft);
  await source.evaluate(input => input.setSelectionRange(2, 7, 'backward'));
  const selection = () => source.evaluate(input => [input.selectionStart, input.selectionEnd, input.selectionDirection]);
  const drag = async (handle, dx, dy, steps = 5) => {
    const box = await handle.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await page.mouse.move(box.x + box.width / 2 + dx, box.y + box.height / 2 + dy, { steps });
    await page.mouse.up();
  };
  await drag(move, 63, -24);
  const moved = { ...initial, x: initial.x + 63, y: initial.y - 24 };
  assert.deepEqual(await rect(), moved);
  await drag(resize, -100, -140);
  assert.deepEqual(await rect(), { ...moved, width: moved.width - 100, height: moved.height - 140 });
  assert.equal(await source.inputValue(), draft);
  assert.deepEqual(await selection(), [2, 7, 'backward']);
  assert.equal(await page.evaluate(() => document.activeElement.id), 'expanded-source');

  await page.keyboard.press('F6');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'editor-move');
  const custom = await rect();
  await page.keyboard.press('ArrowRight');
  assert.deepEqual(await rect(), { ...custom, x: custom.x + 16 });
  await page.keyboard.press('F6');
  assert.equal(await page.evaluate(() => document.activeElement.id), 'editor-resize');
  await page.keyboard.press('ArrowDown');
  const adjusted = { ...custom, x: custom.x + 16, height: custom.height + 16 };
  assert.deepEqual(await rect(), adjusted);
  await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.activeElement.id === 'prompt');
  await open();
  assert.deepEqual(await rect(), adjusted);
  assert.equal(await source.inputValue(), draft);
  assert.deepEqual(await selection(), [2, 7, 'backward']);
  console.log('Mouse and keyboard adjust geometry and retain draft, selection and focus behavior.');

  for (const viewport of viewports.slice(1)) {
    await page.setViewportSize(viewport);
    await page.waitForFunction(() => {
      const box = document.querySelector('#expanded-program').getBoundingClientRect();
      return box.left >= 0 && box.top >= 0 && box.right <= innerWidth && box.bottom <= innerHeight;
    });
    assert.equal(await apply.isVisible(), true);
    assert.equal(await close.isVisible(), true);
    await close.click();
    await open();
  }
  await page.setViewportSize(viewports[0]);
  await page.waitForFunction(expected => {
    const box = document.querySelector('#expanded-program').getBoundingClientRect();
    return box.x === expected.x && box.width === expected.width;
  }, adjusted);
  assert.deepEqual(await rect(), adjusted);
  await drag(resize, -2000, -2000, 1);
  const smallest = await rect();
  assert.deepEqual(smallest, { ...adjusted, width: 240, height: 140 });
  await drag(move, -2000, -2000, 1);
  assert.deepEqual(await rect(), { ...smallest, x: 0, y: 0 });
  await resize.press('Home');
  assert.deepEqual(await rect(), initial);
  await apply.click();
  assert.equal(await page.locator('#expanded-message').textContent(), 'Program applied.');
  assert.equal(await source.inputValue(), draft);
  await close.click();
  await page.waitForFunction(() => document.activeElement.id === 'prompt');
  console.log('Viewport fitting, adjustment bounds, Home, Apply and Close pass.');

  const touch = await browser.newContext({ viewport: viewports[0], hasTouch: true });
  const touchPage = await touch.newPage();
  await touchPage.goto(url);
  await touchPage.getByRole('button', { name: 'Edit program' }).tap();
  const touchOverlay = touchPage.locator('#expanded-program');
  const touchStart = await touchOverlay.boundingBox();
  const handle = await touchPage.getByRole('group', { name: 'Resize program editor' }).boundingBox();
  const cdp = await touch.newCDPSession(touchPage);
  const x = handle.x + handle.width / 2;
  const y = handle.y + handle.height / 2;
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - 64, y: y - 48 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  assert.deepEqual(await touchOverlay.boundingBox(), { ...touchStart, width: touchStart.width - 64, height: touchStart.height - 48 });
  assert.deepEqual(errors, []);
  console.log(`Emulated touch resize passes in Chrome ${browser.version()}.`);
} finally {
  await browser?.close();
  server.close();
}
