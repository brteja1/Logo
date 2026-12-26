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
  await submit('CS FD 30 MAKE "A SNAP PU SETXY 40 0 NEWSNAP DISPLAY :A MAKE "B SNAP SETXY 80 0 DISPLAY :B WIPE :A');
  await page.waitForFunction(() => document.querySelector('#position').textContent.includes('X 80.00 · Y 30.00'));
  const pixels = await page.locator('#screen').evaluate(canvas => {
    const ctx = canvas.getContext('2d');
    const scale = Math.min(canvas.width, canvas.height) / 400;
    return [0, 40, 80].map(x => {
      const px = Math.floor(canvas.width / 2 + x * scale);
      const py = Math.floor(canvas.height / 2 - 12 * scale);
      const { data } = ctx.getImageData(px - 1, py, 3, 1);
      return Math.max(data[1], data[5], data[9]);
    });
  });
  assert.ok(pixels[0] < 40 && pixels[1] < 40 && pixels[2] > 100, JSON.stringify(pixels));
  await submit('WC SETXY 120 0 DISPLAY :B');
  await page.waitForFunction(() => document.querySelector('#position').textContent.includes('X 120.00 · Y 30.00'));
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), pixels, result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
