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
  await submit('BURY ALL');
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
  await submit('ERASE ALL FPRINT CONTENTS FPRINT BURIED');
  await page.waitForFunction(() => /\[\]\n\[[A-Z]/.test(document.querySelector('#output').textContent));
  await submit('SETASIZE 4000');
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
  await submit('FPRINT BURIED DEFAR "BIG 3500 2 PRINT ASIZE "BIG');
  await page.waitForFunction(() => document.querySelector('#output').textContent.endsWith('[]\n3500\n'));
  await submit('EDIT');
  await page.waitForFunction(() => [...document.querySelectorAll('textarea')].some(area =>
    /^TO /im.test(area.value) && area.getBoundingClientRect().width > 0));
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
