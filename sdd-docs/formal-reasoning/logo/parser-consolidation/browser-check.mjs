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
  const partial = 'IF 1 = 2 IF 1 = 1 [PRIN';
  await prompt.fill(partial);
  await prompt.press('End');
  await prompt.press('Tab');
  assert.equal(await prompt.inputValue(), partial + 'T');
  assert.doesNotMatch(await page.locator('#output').textContent(), /INNER|OUTER/);

  await prompt.fill(partial + 'T "INNER] ELSE PRINT "OUTER');
  await prompt.press('Enter');
  await page.waitForFunction(() => /\nOUTER\n$/.test(document.querySelector('#output').textContent));

  await prompt.fill('(IF 1 = 1 IFFALSE PRINT (SUM 1 2 3) ELSE PRINT "SKIPPED) PRINT "AFTER');
  await prompt.press('Enter');
  await page.waitForFunction(() => /\n6\nAFTER\n$/.test(document.querySelector('#output').textContent));

  await prompt.fill('PRINT RUN [(SUM 2 3)]');
  await prompt.press('Enter');
  await page.waitForFunction(() => /\n5\n$/.test(document.querySelector('#output').textContent));
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ url, chromium: browser.version(), result: 'pass' }));
} finally {
  await browser?.close();
  if (server.listening) await new Promise(accept => server.close(accept));
}
