import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const server = createServer(async (request, response) => {
  try {
    const { pathname } = new URL(request.url, 'http://127.0.0.1');
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    assert.ok(file.startsWith(root + sep));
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
  await page.goto(url);
  const prompt = page.locator('#prompt');
  // Seed history so an unexpected fallback changes the observed text.
  await prompt.fill('PRINT 17');
  await prompt.press('Enter');
  await page.waitForFunction(() => /\n17\n$/.test(document.querySelector('#output').textContent));
  for (const [partial, expected] of [
    ['(DEFI', '(DEFINEARRAY'],
    ['IF 1 = 1 [NEW', 'IF 1 = 1 [NEWSNAP'],
    ['PRINT (GE', 'PRINT (GET'],
    ['PO TITL', 'PO TITLE'],
    ['ERASE TRACE AL', 'ERASE TRACE ALL'],
  ]) {
    await prompt.fill(partial);
    await prompt.press('End');
    await prompt.press('Tab');
    assert.equal(await prompt.inputValue(), expected);
    assert.ok(await prompt.evaluate(el => el === document.activeElement));
  }
  await prompt.fill('PRINT [GE');
  await prompt.press('End');
  await prompt.press('Tab');
  assert.equal(await prompt.inputValue(), 'PRINT 17');
  await prompt.press('Shift+Tab');
  assert.equal(await prompt.inputValue(), 'PRINT [GE');
  assert.match(await page.locator('#output').textContent(), /\n17\n$/);

  await page.locator('#edit').click();
  const editor = page.locator('#expanded-source');
  for (const [prefix, completed, hint] of [
    ['DEFA', 'DEFAR', /dimensions/],
    ['ERS', 'ERSET', /handler/],
    ['PO TITL', 'PO TITLE', /header/],
  ]) {
    await editor.fill(prefix);
    await editor.press('End');
    await editor.press('Tab');
    assert.equal(await editor.inputValue(), completed);
    assert.match(await page.locator('#syntax-hint').textContent(), hint);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
