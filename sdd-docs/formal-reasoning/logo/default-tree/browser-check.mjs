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
  await page.addInitScript(() => {
    window.defaultTreeInkLines = 0;
    const lineTo = CanvasRenderingContext2D.prototype.lineTo;
    CanvasRenderingContext2D.prototype.lineTo = function (...args) {
      if (this.canvas.id !== 'screen') window.defaultTreeInkLines++;
      return lineTo.apply(this, args);
    };
  });
  const url = `http://127.0.0.1:${server.address().port}/`;
  await page.goto(url, { waitUntil: 'networkidle' });
  const specification = await readFile('sdd-docs/requirements/default-tree.md', 'utf8');
  const source = specification.match(/```text\n([\s\S]*?)\n```/)[1];
  assert.equal(await page.locator('#expanded-source').inputValue(), source);
  assert.equal(await page.locator('#message').textContent(), 'Ready. Enter a command.');
  assert.equal(await page.evaluate(() => window.defaultTreeInkLines), 0);
  await page.locator('#toolbar-toggle').click();
  await page.locator('#run').click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.', { timeout: 15000 });
  const position = await page.locator('#position').textContent();
  assert.ok(Math.abs(Number(position.match(/X (-?[\d.]+)/)[1])) < 1e-8);
  assert.match(position, /Y -100\.00.*Heading 0°.*Pen down/);
  const inkLines = await page.evaluate(() => window.defaultTreeInkLines);
  assert.ok(inkLines > 0);
  assert.equal(await page.locator('#output').textContent(), '');
  assert.deepEqual(errors, []);
  if (await page.locator('#toolbar-toggle').getAttribute('aria-expanded') === 'true') await page.locator('#toolbar-toggle').click();
  await page.screenshot({ path: 'sdd-docs/formal-reasoning/logo/default-tree/evidence/tree.png' });
  console.log(JSON.stringify({ result: 'pass', url, browser: await browser.version(), initialSourceMatches: true, initiallyIdle: true, run: 'Finished.', inkLines, position, errors }, null, 2));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
