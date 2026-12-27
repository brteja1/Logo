// DEP-004: exercise the built or published site through a real browser.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { chromium } from 'playwright';

let server;
let browser;
let url = process.env.PAGES_URL;
try {
  if (!url) {
    const root = resolve('dist');
    const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
    server = createServer(async (request, response) => {
      try {
        const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
        assert.ok(pathname.startsWith('/Logo/'));
        const file = resolve(root, pathname.slice('/Logo/'.length) || 'index.html');
        assert.ok(file.startsWith(root + sep));
        const bytes = await readFile(file);
        response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' });
        response.end(bytes);
      } catch {
        response.writeHead(404);
        response.end();
      }
    });
    await new Promise((accept, reject) => {
      server.once('error', reject);
      server.listen(0, '127.0.0.1', accept);
    });
    url = `http://127.0.0.1:${server.address().port}/Logo/`;
  }
  assert.ok(['http:', 'https:'].includes(new URL(url).protocol));
  browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  });
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
  page.on('response', response => {
    if (response.status() >= 400) errors.push(`${response.status()}: ${response.url()}`);
  });
  for (let attempt = 0; attempt < 2; attempt++) {
    const response = attempt === 0
      ? await page.goto(url, { waitUntil: 'networkidle' })
      : await page.reload({ waitUntil: 'networkidle' });
    assert.equal(response.status(), 200);
    await page.locator('#prompt').fill('PRINT [PAGES OK]');
    await page.locator('#prompt').press('Enter');
    await page.waitForFunction(() => document.querySelector('#output').textContent.includes('PAGES OK'));
    await page.locator('#prompt').fill('FORWARD 20.5 RIGHT 45.5');
    await page.locator('#prompt').press('Enter');
    await page.waitForFunction(() =>
      document.querySelector('#position').textContent.includes('Y 20.50 · Heading 45.5°'));
    await page.locator('#prompt').fill('PRINT ! ignored [ ! "COMMENT ! ignored ]');
    await page.locator('#prompt').press('Enter');
    await page.waitForFunction(() => document.querySelector('#output').textContent.includes('COMMENT'));
    await page.locator('#prompt').fill('(PRINT "GRAMMAR(A) NUMBERP -2E38 RUN [QUOTIENT 1N38 2])');
    await page.locator('#prompt').press('Enter');
    await page.waitForFunction(() => document.querySelector('#output').textContent.includes('GRAMMAR(A) FALSE 5N39'));
    const draft = await page.locator('#expanded-source').inputValue();
    await page.locator('#prompt').fill('EDIT TREE ! ignored');
    await page.locator('#prompt').press('Enter');
    await page.locator('#expanded-program[open]').waitFor();
    assert.equal(await page.locator('#expanded-source').inputValue(), draft);
    await page.locator('#minimize').click();
    assert.ok(await page.locator('#screen').isVisible());
    await page.locator('#toolbar-toggle').click();
    assert.ok(await page.locator('#load').isVisible());
    assert.ok(await page.locator('#save').isVisible());
    assert.match(await page.locator('h1').textContent(), /AIM-313 subset/);
    assert.deepEqual(errors, []);
  }
  console.log(JSON.stringify({ result: 'pass', url, platform: process.platform, browser: await browser.version(), checks: ['entry', 'assets', 'PRINT', 'fractional FORWARD and RIGHT', 'prompt comments', 'quoted parentheses and numeric bounds', 'commented EDIT retains draft', 'canvas', 'import/export controls', 'subset label', 'reload'] }));
} finally {
  await browser?.close();
  if (server?.listening) await new Promise(accept => server.close(accept));
}
