import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const roots = {
  initial: resolve(process.argv[2]),
  current: resolve('dist'),
};
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const server = createServer(async (request, response) => {
  try {
    const [, build, ...segments] = new URL(request.url, 'http://localhost').pathname.split('/');
    const root = roots[build];
    const file = resolve(root, segments.join('/') || 'index.html');
    assert.ok(file.startsWith(root + sep));
    const contents = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] });
    response.end(contents);
  } catch {
    response.writeHead(404).end();
  }
});

async function checkBuild(browser, url) {
  const page = await browser.newPage();
  const errors = [];
  const checks = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(url);
  const prompt = page.locator('#prompt');
  const editor = page.locator('#expanded-source');
  const overlay = page.locator('#expanded-program');
  const list = page.locator('#completion-list');
  const options = list.getByRole('option');
  const hint = page.locator('#syntax-hint');

  await prompt.pressSequentially('FO');
  await prompt.press('Control+Space');
  assert.equal(await prompt.inputValue(), 'FO');
  assert.equal(await page.locator('#prompt-completions, #prompt-hint').count(), 0);
  assert.equal(await prompt.getAttribute('aria-autocomplete'), null);
  assert.equal(await list.locator('button').count(), 0);
  await prompt.press('Tab');
  assert.equal(await prompt.evaluate(input => input === document.activeElement), false);
  checks.push('Prompt prefix, Ctrl+Space and native Tab');

  await prompt.fill('PRINT 17');
  await prompt.press('Enter');
  await page.waitForFunction(() => document.querySelector('#output').textContent.includes('17'));
  assert.equal(await prompt.inputValue(), '');
  await prompt.press('ArrowUp');
  assert.equal(await prompt.inputValue(), 'PRINT 17');
  await prompt.press('End');
  await prompt.press('ArrowDown');
  assert.equal(await prompt.inputValue(), '');
  checks.push('Prompt execution and two-way history');

  await prompt.fill('PRINT 18');
  await prompt.dispatchEvent('keydown', { key: 'Enter', isComposing: true });
  assert.equal(await prompt.inputValue(), 'PRINT 18');
  await prompt.press('Shift+Enter');
  assert.equal(await prompt.inputValue(), 'PRINT 18\n');
  checks.push('Prompt composition guard and native newline');

  await prompt.fill('EDIT');
  await prompt.press('Enter');
  await overlay.waitFor({ state: 'visible' });

  await editor.fill('TO WANDER :STEP\nFD :STEP\nEND\n');
  await editor.pressSequentially('wa');
  assert.deepEqual(await options.allTextContents(), ['WANDER :STEP']);
  assert.match(await hint.textContent(), /^WANDER :STEP/);
  await editor.press('Tab');
  assert.match(await editor.inputValue(), /\nWANDER$/);
  assert.equal(await options.count(), 0);
  checks.push('Draft procedure completion, hint and Tab acceptance');

  await editor.fill('TO WANDER :STEP\n');
  await editor.pressSequentially(':st');
  assert.deepEqual(await options.allTextContents(), [':STEP']);
  await editor.press('Escape');
  assert.equal(await options.count(), 0);
  assert.equal(await overlay.isVisible(), true);
  checks.push('Draft input completion and Escape dismissal');

  await editor.fill('');
  await editor.press('Control+Space');
  assert.ok(await options.count() > 10);
  const first = await editor.getAttribute('aria-activedescendant');
  await editor.press('ArrowDown');
  assert.notEqual(await editor.getAttribute('aria-activedescendant'), first);
  await editor.press('ArrowUp');
  assert.equal(await editor.getAttribute('aria-activedescendant'), first);
  checks.push('Explicit completion and keyboard selection');

  await editor.fill('');
  await editor.pressSequentially('TO');
  await editor.press('Tab');
  assert.equal(await editor.inputValue(), 'TO NAME :SIZE\n  FD :SIZE\nEND');
  assert.equal(await editor.evaluate(input => input.value.slice(input.selectionStart, input.selectionEnd)), 'NAME');
  checks.push('TO template and selected placeholder');

  await editor.fill('TO WANDER');
  await editor.press('Enter');
  assert.equal(await editor.inputValue(), 'TO WANDER\n  ');
  await editor.dispatchEvent('compositionstart');
  await editor.press('Control+Space');
  assert.equal(await options.count(), 0);
  await editor.dispatchEvent('compositionend');
  checks.push('Editor indentation and composition guard');

  assert.deepEqual(errors, []);
  await page.close({ runBeforeUnload: false });
  return checks;
}

let browser;
try {
  await new Promise((accept, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', accept);
  });
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/google-chrome',
  });
  const results = {};
  for (const build of Object.keys(roots)) {
    results[build] = await checkBuild(browser, `http://127.0.0.1:${server.address().port}/${build}/`);
  }
  assert.deepEqual(results.initial, results.current);
  console.log(JSON.stringify({ browser: browser.version(), results }, null, 2));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
