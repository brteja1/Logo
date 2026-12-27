import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const file = resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
    assert.ok(file.startsWith(root + sep));
    const contents = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] });
    response.end(contents);
  } catch {
    response.writeHead(404).end();
  }
});

await new Promise((ready, fail) => server.once('error', fail).listen(0, '127.0.0.1', ready));
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.LOGO_CHROME || '/usr/bin/google-chrome' });
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const url = 'http://127.0.0.1:' + server.address().port;
  const menu = page.locator('#toolbar-actions');
  const more = page.getByRole('button', { name: 'More actions' });
  const edit = page.getByRole('button', { name: 'Edit program' });
  const run = page.locator('#run');
  const wrap = page.getByRole('checkbox', { name: 'Wrap' });
  const prompt = page.locator('#prompt');
  const editor = page.locator('#expanded-source');
  const viewports = [[1280, 900], [640, 480], [480, 480], [360, 480], [320, 240], [640, 320], [640, 200]];

  async function assertMenuClosed() {
    assert.equal(await more.getAttribute('aria-expanded'), 'false');
    assert.equal(await menu.isVisible(), false);
  }

  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    await page.goto(url);
    await assertMenuClosed();
    const title = await page.locator('h1').boundingBox();
    const buttons = await Promise.all([edit, run, more].map(button => button.boundingBox()));
    assert.ok(title.width > 0 && title.height > 0 && title.x + title.width <= buttons[0].x);
    for (const button of buttons) {
      assert.ok(button.width >= 32 && button.height >= 32);
      assert.ok(button.x >= 0 && button.x + button.width <= width);
    }
    await more.press('Enter');
    assert.equal(await more.getAttribute('aria-expanded'), 'true');
    const bounds = await menu.boundingBox();
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= width && bounds.y + bounds.height <= height);
    const reset = await menu.getByRole('button', { name: 'Reset session' }).boundingBox();
    assert.ok(reset.y + reset.height < bounds.y + bounds.height);
    await more.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'load');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'save');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'wrap');
    await page.keyboard.press('Escape');
    await assertMenuClosed();
    assert.equal(await page.evaluate(() => document.activeElement.id), 'toolbar-toggle');
    await more.click();
    await page.locator('h1').click();
    await assertMenuClosed();
    await more.click();
    await more.click();
    await assertMenuClosed();
  }

  await page.setViewportSize({ width: 640, height: 480 });
  await edit.press('Space');
  await editor.waitFor({ state: 'visible' });
  assert.equal(await page.evaluate(() => document.activeElement.id), 'expanded-source');
  await editor.fill('PRINT 123\nFPRINT REQUEST');
  await page.locator('#minimize').click();
  await page.waitForFunction(() => document.activeElement.id === 'prompt');
  await run.click();
  assert.equal(await run.getAttribute('aria-label'), 'Stop execution');
  assert.equal(await run.locator('rect').count(), 1);
  assert.match(await page.locator('#output').textContent(), /123/);
  await more.click();
  assert.equal(await wrap.isDisabled(), true);
  assert.equal(await menu.getByRole('button', { name: 'Import' }).isDisabled(), true);
  await run.click();
  await assertMenuClosed();
  assert.equal(await run.getAttribute('aria-label'), 'Run program');
  assert.match(await page.locator('#message').textContent(), /^Stopped/);

  await more.click();
  await wrap.press('Space');
  assert.equal(await wrap.isChecked(), true);
  assert.match(await page.locator('#position').textContent(), /Wrap on$/);
  assert.equal(await menu.isVisible(), true);
  const chooser = page.waitForEvent('filechooser');
  await menu.getByRole('button', { name: 'Import' }).click();
  await assertMenuClosed();
  await (await chooser).setFiles({ name: 'toolbar.logo', mimeType: 'text/plain', buffer: Buffer.from('PRINT 456\n') });
  await page.locator('#unsaved button[value=cancel]').click();
  await page.waitForFunction(() => !document.querySelector('#run').disabled);
  assert.equal(await editor.inputValue(), 'PRINT 123\nFPRINT REQUEST');

  await more.click();
  await page.evaluate(() => { window.showSaveFilePicker = undefined; });
  await menu.getByRole('button', { name: 'Export' }).click();
  await assertMenuClosed();
  await page.locator('#save-as button[value=cancel]').click();
  await page.waitForFunction(() => !document.querySelector('#run').disabled);

  await more.click();
  await menu.getByRole('button', { name: 'Export' }).click();
  const downloading = page.waitForEvent('download');
  await page.locator('#save-as button[value=save]').click();
  const download = await downloading;
  assert.equal(await readFile(await download.path(), 'utf8'), 'PRINT 123\nFPRINT REQUEST');
  await page.waitForFunction(() => !document.querySelector('#run').disabled);

  await more.click();
  await menu.getByRole('button', { name: 'Reset session' }).click();
  await assertMenuClosed();
  await page.locator('#unsaved button[value=discard]').click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Session reset.');
  assert.equal(await editor.inputValue(), '');
  assert.match(await page.locator('#position').textContent(), /Wrap on$/);
  assert.equal(await prompt.isEnabled(), true);

  await more.click();
  const importing = page.waitForEvent('filechooser');
  await menu.getByRole('button', { name: 'Import' }).click();
  await (await importing).setFiles({ name: 'toolbar.logo', mimeType: 'text/plain', buffer: Buffer.from('PRINT 456\n') });
  await page.waitForFunction(() => document.querySelector('#message').textContent.startsWith('Loaded toolbar.logo.'));
  await run.click();
  assert.match(await page.locator('#output').textContent(), /456/);
  assert.equal(await run.getAttribute('aria-label'), 'Run program');
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ result: 'pass', platform: process.platform, chrome: browser.version(), node: process.version, viewports }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(resolve => server.close(resolve));
}
