import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readdir, readFile } from 'node:fs/promises';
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
  const examples = (await readdir('examples')).filter(name => name.endsWith('.logo')).sort();
  for (const file of examples) {
    await page.goto(url);
    await page.locator('#file').setInputFiles(resolve('examples', file));
    await page.waitForFunction(name => document.querySelector('#message').textContent.includes(
      'Loaded ' + name + '. Use Run to execute it.'
    ), file);
    await page.locator('#toolbar-toggle').click();
    await page.locator('#run').click();
    await page.waitForFunction(() => document.querySelector('#message').textContent.includes('Finished.'));
    const output = await page.locator('#output').textContent();
    if (file === 'scope-and-control.logo') {
      assert.match(output, /RESULT: 15 GLOBAL: 100\s+EXACT\s+ABOVE TARGET\s+KEEP TRYING\s+DONE/);
      assert.doesNotMatch(output, /SKIPPED/);
    }
    if (file === 'turtle-paths.logo') assert.match(output, /AFTER WRAP: -175 90/);
    console.log(file + ' imported and finished');
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
