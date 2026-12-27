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
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:' + server.address().port);
  const prompt = page.locator('#prompt');
  async function press(key, value) {
    await page.keyboard.press(key);
    assert.equal(await prompt.inputValue(), value, key);
    assert.equal(await prompt.evaluate(input => document.activeElement === input), true, key);
  }
  async function command(value) {
    await prompt.fill(value);
    await page.keyboard.press('Enter');
  }
  await prompt.fill('draft');
  await press('Tab', 'draft');
  await press('Shift+Tab', 'draft');
  await command('print 11');
  await command('print 22');
  await prompt.fill('pri');
  await press('Tab', 'PRINT');
  assert.doesNotMatch(await page.locator('#output').textContent(), /\? PRINT/);
  await prompt.fill('saved draft');
  await prompt.evaluate(input => input.setSelectionRange(2, 7, 'backward'));
  await press('Shift+Tab', 'print 22');
  await press('Tab', 'print 11');
  await press('Tab', 'print 11');
  await press('Shift+Tab', 'saved draft');
  assert.deepEqual(await prompt.evaluate(input => [
    input.selectionStart, input.selectionEnd, input.selectionDirection
  ]), [2, 7, 'backward']);
  await press('Tab', 'print 22');
  await press('Shift+Tab', 'saved draft');
  await prompt.evaluate(input => input.setSelectionRange(0, 0));
  await press('ArrowUp', 'print 22');
  await press('End', 'print 22');
  await press('ArrowDown', 'saved draft');
  await press('Shift+Enter', 'saved draft\n');

  await page.keyboard.press('Escape');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'edit');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'run');
  await page.locator('#toolbar-toggle').click();
  await prompt.focus();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'toolbar-toggle');
  assert.equal(await page.locator('#toolbar-toggle').getAttribute('aria-expanded'), 'false');

  async function dispatchKeys(properties) {
    return prompt.evaluate((input, options) => ['Tab', 'Shift+Tab'].map(key =>
      input.dispatchEvent(new KeyboardEvent('keydown', {
        key: 'Tab', shiftKey: key === 'Shift+Tab', cancelable: true, bubbles: true, ...options
      }))), properties);
  }
  await prompt.fill('pri');
  for (const options of [{ isComposing: true }, { keyCode: 229 }, { ctrlKey: true }]) {
    assert.deepEqual(await dispatchKeys(options), [true, true]);
    assert.equal(await prompt.inputValue(), 'pri');
  }
  await command('print request');
  await page.getByRole('textbox', { name: 'Logo input' }).waitFor();
  await prompt.fill('answer');
  assert.deepEqual(await dispatchKeys({}), [true, true]);
  await page.keyboard.press('Tab');
  assert.equal(await prompt.evaluate(input => document.activeElement === input), false);
  assert.equal(await prompt.inputValue(), 'answer');
  await prompt.focus();
  await page.keyboard.press('Enter');
  await page.getByRole('textbox', { name: 'Logo command' }).waitFor();
  await press('Shift+Tab', 'print request');
  await press('Shift+Tab', '');

  await command('wait 600');
  await page.waitForFunction(() => document.querySelector('#prompt').readOnly);
  assert.deepEqual(await dispatchKeys({}), [true, true]);
  await page.locator('#toolbar-toggle').click();
  await page.getByRole('button', { name: 'Reset session' }).click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Session reset.');
  await press('Shift+Tab', '');
  await press('Tab', '');
  assert.deepEqual(errors, []);
  console.log('PASS prompt history, completion priority, draft selection, focus, input guards and Reset');
} finally {
  await browser?.close();
  await new Promise((done, fail) => server.close(error => error ? fail(error) : done()));
}
