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
  async function run(source) {
    await prompt.fill(source);
    await prompt.press('Enter');
    await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
  }
  async function ink() {
    return page.locator('#screen').evaluate(canvas => {
      const { width, height } = canvas;
      const { data } = canvas.getContext('2d').getImageData(0, 0, width, height);
      const pixels = [];
      for (let i = 0; i < data.length; i += 4) {
        if (data[i + 1] > 100) pixels.push([(i / 4) % width, Math.floor(i / 4 / width)]);
      }
      return pixels;
    });
  }
  function bounds(pixels) {
    assert.ok(pixels.length > 0);
    return {
      x1: Math.min(...pixels.map(([x]) => x)),
      x2: Math.max(...pixels.map(([x]) => x)),
      y1: Math.min(...pixels.map(([, y]) => y)),
      y2: Math.max(...pixels.map(([, y]) => y))
    };
  }

  await run('CS HT PU SETHEADING 90 SETLABELHEIGHT 16 LABEL "Mg');
  const small = bounds(await ink());
  await run('WC SETLABELHEIGHT 32 LABEL "Mg');
  const large = bounds(await ink());
  assert.ok(large.y2 - large.y1 > 1.7 * (small.y2 - small.y1));
  assert.ok(large.x2 - large.x1 > large.y2 - large.y1);
  assert.match(await page.locator('#position').textContent(), /X 0.00 · Y 0.00 · Heading 90° · Pen up/);

  await run('CS PU SETXY 190 -25 NEWSNAP LABEL "MMMM MAKE "S SNAP');
  await run('WC SETXY 0 0 DISPLAY :S');
  const stamp = bounds(await ink());
  const canvas = await page.locator('#screen').evaluate(({ width, height }) => ({ width, height }));
  assert.ok(stamp.x1 >= canvas.width / 2);
  assert.ok(stamp.x2 <= canvas.width / 2 + Math.min(canvas.width, canvas.height) / 40 + 1);
  await run('WIPE :S');
  assert.deepEqual(await ink(), []);

  await page.locator('#toolbar-toggle').click();
  await page.locator('#reset').click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Session reset.');
  await run('HT PU LABEL "Mg');
  const reset = bounds(await ink());
  assert.ok(reset.y2 - reset.y1 < 1.2 * (small.y2 - small.y1));

  const importFile = page.locator('#file');
  for (const example of ['numbered-ring', 'label-spiral']) {
    await importFile.setInputFiles(resolve('examples', example + '.logo'));
    await page.waitForFunction(name => document.querySelector('#filename').textContent === name + '.logo', example);
    await page.locator('#run').click();
    await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
    assert.ok((await ink()).length > 150);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
