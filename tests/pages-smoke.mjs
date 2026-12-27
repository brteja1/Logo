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
    const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png' };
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
    await page.locator('#prompt').fill('SETXY .25 -5N1');
    await page.locator('#prompt').press('Enter');
    await page.waitForFunction(() =>
      document.querySelector('#position').textContent.includes('X 0.25 · Y -0.50 · Heading 45.5°'));
    await page.locator('#prompt').fill('MAKE "D 0 REPEAT 100 [MAKE "D SUM :D 0.01 SETXY :D :D]');
    await page.locator('#prompt').press('Enter');
    await page.waitForFunction(() =>
      document.querySelector('#position').textContent.includes('X 1.00 · Y 1.00 · Heading 45.5°'));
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
  await page.keyboard.press('Escape');
  const icon = page.locator('.identity .project-icon');
  await icon.evaluate(image => image.decode());
  const imageInfo = await icon.evaluate(image => ({
    url: image.currentSrc,
    width: image.naturalWidth,
    height: image.naturalHeight
  }));
  assert.deepEqual(imageInfo, { url: new URL('turtle.png', url).href, width: 24, height: 24 });
  const tabIcon = await page.locator('link[rel="icon"]').evaluate(link => link.href);
  assert.equal(tabIcon, imageInfo.url);

  const headerSizes = [[1280, 900], [640, 480], [480, 480], [360, 480], [320, 240], [640, 320], [640, 200]];
  for (const [width, height] of headerSizes) {
    await page.setViewportSize({ width, height });
    const heading = page.getByRole('heading', { name: /^LOGO/ });
    const [titleBox, iconBox, filenameBox, identityBox, toolbarBox] = await Promise.all([
      heading, icon, page.locator('#filename'), page.locator('.identity'), page.locator('.toolbar')
    ].map(element => element.boundingBox()));
    const size = `${width}x${height}`;
    assert.ok(titleBox && iconBox && filenameBox && identityBox && toolbarBox, size);
    const titleText = await heading.evaluate(element => {
      const title = [...element.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim() === 'LOGO');
      const range = document.createRange();
      range.selectNodeContents(title);
      const box = range.getBoundingClientRect();
      return { left: box.left, centerY: (box.top + box.bottom) / 2 };
    });
    assert.ok(Math.abs(titleText.left - (iconBox.x + iconBox.width) - 6) < 1, `Title gap differs at ${size}`);
    assert.ok(Math.abs(titleText.centerY - (iconBox.y + iconBox.height / 2)) < 1, `Title and icon are misaligned at ${size}`);
    assert.ok(titleBox.x + titleBox.width <= toolbarBox.x, `Title and toolbar overlap at ${size}`);
    assert.ok(iconBox.y + iconBox.height <= filenameBox.y, `Icon and filename overlap at ${size}`);
    assert.ok(filenameBox.y + filenameBox.height <= identityBox.y + identityBox.height, `Filename clips at ${size}`);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ result: 'pass', url, platform: process.platform, browser: await browser.version(), checks: ['entry', 'assets', 'PRINT', 'fractional FORWARD and RIGHT', 'direct and computed fractional SETXY', 'prompt comments', 'quoted parentheses and numeric bounds', 'commented EDIT retains draft', 'canvas', 'import/export controls', 'subset label', 'reload', 'project and tab icon', 'header layout'], headerSizes }));
} finally {
  await browser?.close();
  if (server?.listening) await new Promise(accept => server.close(accept));
}
