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
  await page.locator('#prompt').fill('FD 20 FD 190');
  await page.locator('#prompt').press('Enter');
  await page.waitForFunction(() => document.querySelector('#position').textContent.includes('Y 210.00'));
  await page.locator('#toolbar-toggle').click();
  await page.locator('#wrap').check();
  assert.match(await page.locator('#position').textContent(), /Y -190.00/);
  await page.locator('#toolbar-toggle').click();
  await page.locator('#prompt').fill('CS FD 210'); await page.locator('#prompt').press('Enter');
  await page.waitForFunction(() => document.querySelector('#position').textContent.includes('Y -190.00'));
  await page.setViewportSize({width:640,height:480});
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ result:'pass', url, browser:await browser.version(), offscreenMotion:true, wrapNormalization:true, errors }));

} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
