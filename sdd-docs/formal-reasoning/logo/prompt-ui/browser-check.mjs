import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const root = resolve('dist');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
const server = createServer(async (request, response) => {
  try {
    const url = new URL(request.url, 'http://localhost');
    const file = resolve(root, '.' + (url.pathname === '/' ? '/index.html' : url.pathname));
    assert.ok(file.startsWith(root + sep));
    const contents = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] });
    response.end(contents);
  } catch {
    response.writeHead(404).end();
  }
});

await new Promise((ready, fail) => server.once('error', fail).listen(0, '127.0.0.1', ready));
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.LOGO_CHROME || '/usr/bin/google-chrome' });
  const page = await browser.newPage({ viewport: { width: 640, height: 480 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:' + server.address().port);
  const prompt = page.locator('#prompt');
  const editor = page.locator('#expanded-source');
  const overlay = page.locator('#expanded-program');
  const status = page.locator('#position');
  const wrap = page.locator('#wrap');
  const toolbar = page.locator('#toolbar-toggle');

  async function enter(source) {
    await prompt.fill(source);
    await prompt.press('Enter');
  }

  async function tab(source, expected, focus = true) {
    await prompt.fill(source);
    await prompt.press('Tab');
    assert.equal(await prompt.inputValue(), expected);
    assert.equal(await prompt.evaluate(input => input === document.activeElement), focus);
  }

  async function wrapStatus(expected) {
    await page.waitForFunction(text => document.querySelector('#position').textContent.endsWith(text), expected);
    assert.equal(await wrap.isChecked(), expected === 'Wrap on');
  }

  await wrapStatus('Wrap off');
  await enter('WRAP');
  await wrapStatus('Wrap on');
  await enter('NOWRAP');
  await wrapStatus('Wrap off (NOWRAP)');
  await toolbar.click();
  await wrap.check();
  await wrapStatus('Wrap on');
  await wrap.uncheck();
  await wrapStatus('Wrap off');
  await toolbar.click();
  assert.match(await status.textContent(), /Heading.*Pen.*Wrap off$/);
  console.log('PASS Wrap status follows commands and checkbox');

  await enter('MAKE "MEASURE 7');
  await tab('PRINT :mea', 'PRINT :MEASURE');
  await prompt.press('Enter');
  await page.waitForFunction(() => /^7$/m.test(document.querySelector('#output').textContent));
  await prompt.press('ArrowUp');
  assert.equal(await prompt.inputValue(), 'PRINT :MEASURE');
  await prompt.press('End');
  await prompt.press('ArrowDown');
  assert.equal(await prompt.inputValue(), '');
  await tab('rep', 'REPEAT');
  await tab('PRINT COU', 'PRINT COUNT');
  await tab('tr', 'tr', false);
  await tab('PRINT "sq', 'PRINT "sq', false);
  await tab('EDIT tr', 'EDIT TREE');
  await prompt.press('Enter');
  await overlay.waitFor({ state: 'visible' });
  console.log('PASS Tab uses syntax, active procedures, and global variables without disturbing history');

  const source = ['TO UNAPPLIED', 'FD 2', 'END', ...Array(100).fill('PRINT "' + 'W'.repeat(200)), ''].join('\n');
  await editor.fill(source);
  const numbers = page.locator('#line-numbers');
  const expected = Array.from({ length: 104 }, (_, index) => String(index + 1));
  assert.deepEqual((await numbers.textContent()).split('\n'), expected);
  assert.equal(await numbers.evaluate(node => node.parentElement.getAttribute('aria-hidden')), 'true');
  await editor.evaluate(input => {
    input.setSelectionRange(0, 2);
    input.scrollTop = input.scrollHeight;
    input.scrollLeft = input.scrollWidth;
  });
  await page.waitForFunction(() => {
    const input = document.querySelector('#expanded-source');
    const highlight = document.querySelector('#expanded-highlight');
    const numbers = document.querySelector('#line-numbers');
    return input.scrollTop > 0 && input.scrollLeft > 0 &&
      input.scrollTop === highlight.scrollTop && input.scrollLeft === highlight.scrollLeft &&
      highlight.clientWidth === input.clientWidth && highlight.clientHeight === input.clientHeight &&
      new DOMMatrix(getComputedStyle(numbers).transform).m42 === -input.scrollTop;
  });
  assert.deepEqual(await editor.evaluate(input => [input.selectionStart, input.selectionEnd]), [0, 2]);
  await page.emulateMedia({ forcedColors: 'active' });
  assert.equal(await numbers.evaluate(node => getComputedStyle(node).visibility), 'visible');
  await page.emulateMedia({ forcedColors: 'none' });
  await page.evaluate(() => new Promise(resolve => {
    document.querySelector('#expanded-program').addEventListener('close', resolve, { once: true });
    document.querySelector('#minimize').click();
  }));
  await tab('unap', 'unap', false);
  console.log('PASS Logical line numbers align on both scroll axes and preserve the selection');

  await prompt.fill('rep');
  await prompt.evaluate(input => input.setSelectionRange(0, 2));
  await prompt.press('Tab');
  assert.equal(await prompt.inputValue(), 'rep');
  await prompt.focus();
  await prompt.press('End');
  await prompt.dispatchEvent('keydown', { key: 'Tab', isComposing: true, cancelable: true });
  assert.equal(await prompt.inputValue(), 'rep');
  await prompt.press('Shift+Tab');
  assert.equal(await prompt.inputValue(), 'rep');
  assert.equal(await prompt.evaluate(input => input === document.activeElement), false);
  await enter('PRINT REQUEST');
  await page.getByRole('textbox', { name: 'Logo input', exact: true }).waitFor();
  await tab('rep', 'rep', false);
  await prompt.press('Enter');
  await page.getByRole('textbox', { name: 'Logo command', exact: true }).waitFor();
  console.log('PASS Tab preserves selected text, composition, reverse focus, and REQUEST responses');

  await enter('WRAP');
  await wrapStatus('Wrap on');
  await toolbar.click();
  await page.locator('#reset').click();
  await page.locator('#unsaved button[value="discard"]').click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Session reset.');
  await wrapStatus('Wrap on');
  await tab('EDIT tr', 'EDIT tr', false);
  await tab('PRINT :mea', 'PRINT :mea', false);
  await enter('NOWRAP');
  await wrapStatus('Wrap off (NOWRAP)');
  if (await toolbar.getAttribute('aria-expanded') === 'false') await toolbar.click();
  await page.locator('#reset').click();
  await wrapStatus('Wrap off');
  assert.deepEqual(errors, []);
  console.log('PASS Reset clears names and bounded NOWRAP and preserves the Wrap checkbox state');
  console.log(process.platform, 'Node', process.version, 'Chrome', browser.version());
} finally {
  await browser?.close();
  await new Promise(ready => server.close(ready));
}
