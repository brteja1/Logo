import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const file = resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
    assert.ok(file.startsWith(root + sep));
    const bytes = await readFile(file);
    response.writeHead(200, { 'Content-Type': { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' }[extname(file)] || 'application/octet-stream' });
    response.end(bytes);
  } catch { response.writeHead(404); response.end(); }
});
let browser;
try {
  await new Promise((accept, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', accept); });
  browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || '/usr/bin/google-chrome' });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  const url = `http://127.0.0.1:${server.address().port}/`;
  await page.goto(url, { waitUntil: 'networkidle' });
  const prompt = page.locator('#prompt');
  async function submit(source) {
    await prompt.fill(source);
    await prompt.press('Enter');
  }
  const output = page.locator('#output');
  const waitForMessage = text => page.waitForFunction(text =>
    document.querySelector('#message').textContent === text, text);
  await submit('FPRINT LIST REQUEST TYPEIN');
  await waitForMessage('Waiting for REQUEST.');
  assert.equal(await page.locator('label[for=prompt]').textContent(), '>');
  await submit('FD 80 [hello world]');
  await waitForMessage('Waiting for TYPEIN.');
  await submit('dog cat');
  await waitForMessage('Finished.');
  assert.match(await output.textContent(), /\[\[FD 80 \[HELLO WORLD\]\] DOG\]/);
  assert.equal(await page.locator('#position').textContent(), 'X 0.00 · Y 0.00 · Heading 0° · Pen down');
  await submit('FPRINT REQUEST');
  await waitForMessage('Waiting for REQUEST.');
  await prompt.press('Enter');
  await waitForMessage('Finished.');
  assert.ok((await output.textContent()).endsWith('[]\n'));
  await submit('FPRINT REQUEST');
  await waitForMessage('Waiting for REQUEST.');
  await prompt.fill('discard this');
  await page.locator('#toolbar-toggle').click();
  await page.locator('#run').click();
  assert.equal(await prompt.inputValue(), '');
  assert.equal(await page.locator('label[for=prompt]').textContent(), '?');
  await submit('PRINT 789');
  await waitForMessage('Finished.');
  assert.ok((await output.textContent()).endsWith('789\n'));
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
