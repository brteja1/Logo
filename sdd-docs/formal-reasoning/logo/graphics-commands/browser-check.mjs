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
  await submit('EDIT');
  await page.locator('#expanded-source').fill('TO DISTANCE\nOUTPUT 210\nEND');
  await page.locator('#apply').click();
  await page.locator('#minimize').click();
  await submit('WRAP FD DISTANCE');
  await page.waitForFunction(() => document.querySelector('#position').textContent.includes('Y -190.00'));
  assert.equal(await page.locator('#wrap').isChecked(), true);
  await submit('CS NOWRAP FD 210');
  await page.waitForFunction(() => document.body.textContent.includes('NOWRAP: movement exceeds the display boundary.'));
  assert.match(await page.locator('#position').textContent(), /Y 0.00/);
  assert.equal(await page.locator('#wrap').isChecked(), false);
  await submit('SETT [10.5 20 90] TOPLEVEL FD 10');
  await page.waitForFunction(() => document.querySelector('#position').textContent.includes('X 10.50'));
  assert.match(await page.locator('#position').textContent(), /Y 20.00.*Heading 90/);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({result:'pass', url, browser:await browser.version(), errors}));

} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
