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
  await submit('MAKE "START CLOCK WAIT 15 PRINT CLOCK - :START');
  await waitForMessage('Finished.');
  assert.ok(Number((await output.textContent()).trim().split('\n').at(-1)) >= 30);
  await submit('WAIT 30 PRINT "AFTERWAIT');
  assert.equal(await prompt.getAttribute('readonly'), '');
  await page.locator('#toolbar-toggle').click();
  await page.locator('#run').click();
  await submit('FPRINT LIST DATE TIME');
  await waitForMessage('Finished.');
  assert.match(await output.textContent(), /\[\[\d+ \d+ \d{4}\] \[\d+ \d+ \d+\]\]\n$/);
  await submit('WAIT 36');
  await waitForMessage('Finished.');
  assert.doesNotMatch(await output.textContent(), /\nAFTERWAIT\n/);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
