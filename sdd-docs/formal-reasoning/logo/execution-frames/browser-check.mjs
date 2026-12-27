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
  await page.locator('#file').setInputFiles({
    name: 'frames.logo',
    mimeType: 'text/plain',
    buffer: Buffer.from(`TO PROBE :VALUE
10 TEST 1 = 1
20 IFTRUE REPEAT 2 [IF 1 = 1 [RUN [PRINT :VALUE]]]
30 PAUSE
40 PRINT RUN [:VALUE]
END
PROBE 7`)
  });
  const message = page.locator('#message');
  await page.waitForFunction(() => document.querySelector('#message').textContent.startsWith('Loaded frames.logo.'));
  await page.locator('#toolbar-toggle').click();
  await page.locator('#run').click();
  const waitForPause = () => page.waitForFunction(
    () => document.querySelector('#message').textContent === 'Waiting for PAUSE.');
  const output = page.locator('#output');
  await waitForPause();
  assert.match(await output.textContent(), /7\n7\n$/);

  const prompt = page.locator('#prompt');
  async function send(source) {
    await prompt.fill(source);
    await prompt.press('Enter');
  }
  await send('RUN [PRINT :MISSING]');
  await waitForPause();
  assert.match(await output.textContent(), /No value for :MISSING/);
  await send('RUN [MAKE "VALUE 9]');
  await waitForPause();
  await send('CO');
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
  assert.equal(await message.textContent(), 'Finished.');
  assert.match(await output.textContent(), /> CO\n9\n$/);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
