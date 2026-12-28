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
    const helpBox = await page.getByRole('link', { name: 'Logo help' }).boundingBox();
    assert.ok(helpBox?.width >= 32 && helpBox.height >= 32, `Help target at ${size}`);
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
  await page.setViewportSize({ width: 1000, height: 600 });
  await page.reload({ waitUntil: 'networkidle' });
  const canvas = page.locator('#screen');
  const position = page.locator('#position');
  const menu = page.getByRole('button', { name: 'More actions' });
  const infinite = page.getByRole('checkbox', { name: 'Infinite canvas' });
  const draw = async (source, expected) => {
    const prompt = page.locator('#prompt');
    await prompt.fill(source);
    await prompt.press('Enter');
    await page.waitForFunction(text => document.querySelector('#position').textContent.includes(text), expected);
  };
  const inkAt = (x, y) => canvas.evaluate((element, [x, y]) => {
    const rect = element.getBoundingClientRect();
    const px = Math.round(x * element.width / rect.width);
    const py = Math.round(y * element.height / rect.height);
    const pixels = element.getContext('2d').getImageData(px - 2, py - 2, 5, 5).data;
    return pixels.some((value, index) => index % 4 === 1 && value > 80);
  }, [x, y]);
  const waitForInk = async (x, y, expected = true) => {
    for (let attempt = 0; attempt < 25; attempt++) {
      if (await inkAt(x, y) === expected) return;
      await page.evaluate(() => new Promise(requestAnimationFrame));
    }
    assert.equal(await inkAt(x, y), expected, `Canvas ink at (${x}, ${y})`);
  };
  await menu.click();
  assert.equal(await infinite.isChecked(), false);
  assert.equal(await page.getByRole('button', { name: 'Zoom in' }).isEnabled(), false);
  await page.keyboard.press('Escape');
  await draw('HT SETXY 300 0', 'X 300.00 · Y 0.00');
  await waitForInk(700, 300);
  await waitForInk(890, 300, false);

  await menu.click();
  await infinite.check();
  assert.equal(await page.getByRole('checkbox', { name: 'Wrap', exact: true }).isEnabled(), false);
  await page.keyboard.press('Escape');
  await waitForInk(890, 300);
  const originalPosition = await position.textContent();
  await canvas.evaluate(element => {
    element.addEventListener('pointerdown', event => {
      element.dataset.panDefaultPrevented = String(event.defaultPrevented);
    }, { once: true });
  });
  await page.mouse.move(730, 300);
  await page.mouse.down();
  await page.mouse.move(60, 25, { steps: 8 });
  await page.mouse.move(60, 560, { steps: 8 });
  await page.mouse.move(640, 330);
  await page.mouse.up();
  assert.equal(await canvas.getAttribute('data-pan-default-prevented'), 'true',
    'A canvas pan must suppress the browser pointer default.');
  assert.equal(await page.evaluate(() => window.getSelection().isCollapsed), true,
    'A canvas drag must not select page text.');
  await waitForInk(795, 330);
  await waitForInk(890, 300, false);
  await page.mouse.move(750, 330);
  await page.mouse.wheel(0, -100);
  await waitForInk(750, 330);
  assert.equal(await page.evaluate(() => window.getSelection().isCollapsed), true,
    'Canvas wheel zoom must not select page text.');
  assert.equal(await position.textContent(), originalPosition);

  await canvas.press('0');
  await waitForInk(890, 300);
  await canvas.press('ArrowUp');
  await waitForInk(890, 348);
  await canvas.press('-');
  await waitForInk(840, 338);
  await canvas.press('+');
  await waitForInk(890, 348);
  await page.setViewportSize({ width: 1200, height: 750 });
  await waitForInk(1080, 435);
  await menu.click();
  await page.getByRole('button', { name: 'Reset view' }).click();
  await waitForInk(1080, 375);

  const touch = await page.context().newCDPSession(page);
  await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 700, y: 375 }] });
  await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 760, y: 405 }] });
  await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await waitForInk(1080, 405);
  await touch.detach();

  await menu.click();
  await page.getByRole('button', { name: 'Zoom out' }).click();
  await waitForInk(1050, 399);
  await menu.click();
  await page.getByRole('button', { name: 'Zoom in' }).click();
  await waitForInk(1080, 405);

  await draw('WRAP NOWRAP MAKE "S SNAP SETXY 500 0 DISPLAY :S WIPE :S', 'X 500.00 · Y 0.00');
  await waitForInk(1175, 405);
  await menu.click();
  await infinite.uncheck();
  assert.equal(await page.getByRole('checkbox', { name: 'Wrap', exact: true }).isEnabled(), true);
  await page.keyboard.press('Escape');
  await waitForInk(1080, 375, false);
  await draw('WRAP', 'X 100.00 · Y 0.00');
  await draw('SETXY 210 0', 'X -190.00 · Y 0.00');
  await draw('NOWRAP', 'Wrap off (NOWRAP)');
  await page.locator('#prompt').fill('SETXY 210 0');
  await page.locator('#prompt').press('Enter');
  await page.waitForFunction(() => document.querySelector('#message').textContent.includes('movement exceeds the display boundary'));
  await draw('DISPLAY :S WIPE :S PRINT "INERT', 'X -190.00 · Y 0.00');
  await page.waitForFunction(() => document.querySelector('#output').textContent.includes('\nINERT\n'));

  await menu.click();
  await infinite.check();
  await page.keyboard.press('Escape');
  await page.getByRole('button', { name: 'Edit program' }).click();
  const sourceEditor = page.getByRole('textbox', { name: 'Full program' });
  await sourceEditor.press('Home');
  await sourceEditor.press('Shift+End');
  assert.equal(await sourceEditor.evaluate(element => element.selectionEnd > element.selectionStart), true);
  await page.getByRole('button', { name: 'Close program editor' }).click();
  await canvas.press('ArrowLeft');
  await menu.click();
  await page.getByRole('button', { name: 'Reset session' }).click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Session reset.');
  await waitForInk(600, 368);
  await menu.click();
  assert.equal(await infinite.isChecked(), true);
  await page.reload({ waitUntil: 'networkidle' });
  await menu.click();
  assert.equal(await infinite.isChecked(), false);
  const helpLink = page.getByRole('link', { name: 'Logo help' });
  await page.keyboard.press('Escape');
  await draw('FD 20', 'Y 20.00');
  const poseBeforeHelp = await position.textContent();
  const sourceBeforeHelp = await page.locator('#expanded-source').inputValue();
  const openHelp = async activate => {
    const opened = page.context().waitForEvent('page');
    await activate();
    const guide = await opened;
    await guide.getByRole('heading', { name: 'Logo help', exact: true }).waitFor();
    assert.equal(guide.url(), new URL('help.html', url).href);
    assert.equal(await guide.getByRole('link', { name: 'Open Logo' }).evaluate(link => link.href),
      new URL('index.html', url).href);
    assert.equal(await position.textContent(), poseBeforeHelp);
    assert.equal(await page.locator('#expanded-source').inputValue(), sourceBeforeHelp);
    return guide;
  };
  const guide = await openHelp(() => helpLink.press('Enter'));
  assert.deepEqual(await guide.locator('#examples h3').allTextContents(),
    ['Square', 'Rectangle', 'Circle', 'Star', 'Ellipse', 'Expanding spiral', 'Numbered ring', 'Rotating squares']);
  const recursionLink = guide.getByRole('link', { name: 'Recursive drawings' });
  await recursionLink.click();
  assert.equal(new URL(guide.url()).hash, '#recursive-examples');
  assert.deepEqual(await guide.locator('#recursive-examples h3').allTextContents(),
    ['Koch snowflake', 'Hilbert curve', 'Sierpiński triangle']);
  const samples = await guide.locator('[data-example]').evaluateAll(elements => elements.map(element => ({
    mode: element.dataset.example,
    source: element.textContent,
  })));
  assert.equal(samples.length, 11);
  await guide.close();

  const helpPrompt = page.locator('#prompt');
  await helpPrompt.fill('  hElP ! open guide');
  const promptGuide = await openHelp(() => helpPrompt.press('Enter'));
  await promptGuide.close();
  await helpPrompt.fill('PRINT TYPEIN');
  await helpPrompt.press('Enter');
  await page.waitForFunction(() => document.querySelector('#message').textContent.includes('Waiting for'));
  await helpPrompt.fill('HELP');
  await helpPrompt.press('Enter');
  await page.waitForFunction(() => document.querySelector('#output').textContent.endsWith('HELP\nHELP\n'));
  assert.equal(page.context().pages().length, 1);

  for (const { mode, source } of samples) {
    await page.reload({ waitUntil: 'networkidle' });
    await helpPrompt.fill('HT');
    await helpPrompt.press('Enter');
    await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
    const blank = await canvas.evaluate(element => element.toDataURL());
    if (mode === 'program') {
      await page.getByRole('button', { name: 'Edit program' }).click();
      await sourceEditor.fill(source);
      await page.getByRole('button', { name: 'Close program editor' }).click();
      await page.getByRole('button', { name: 'Run program' }).click();
    } else {
      await helpPrompt.fill(source);
      await helpPrompt.press('Enter');
    }
    await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.');
    assert.notEqual(await canvas.evaluate(element => element.toDataURL()), blank, `Drawing sample: ${source}`);
  }
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ result: 'pass', url, platform: process.platform, browser: await browser.version(), checks: ['help toolbar and prompt', 'help examples', 'entry', 'assets', 'PRINT', 'fractional FORWARD and RIGHT', 'direct and computed fractional SETXY', 'prompt comments', 'quoted parentheses and numeric bounds', 'commented EDIT retains draft', 'canvas', 'import/export controls', 'subset label', 'reload', 'project and tab icon', 'header layout', 'finite and infinite canvas', 'mouse and touch pan', 'canvas selection suppression and editor selection', 'wheel, keyboard and menu zoom', 'resize and reset', 'canvas movement and snapshot modes'], headerSizes }));
} finally {
  await browser?.close();
  if (server?.listening) await new Promise(accept => server.close(accept));
}
