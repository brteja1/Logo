import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const url = 'https://brteja1.github.io/Logo/';
const specification = await readFile('sdd-docs/requirements/default-tree.md', 'utf8');
const source = specification.match(/```text\n([\s\S]*?)\n```/)[1];
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('requestfailed', request => errors.push(request.url()));
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  const response = await page.goto(url, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  assert.equal(await page.locator('#expanded-source').inputValue(), source);
  assert.equal(await page.locator('#message').textContent(), 'Ready. Enter a command.');
  await page.locator('#toolbar-toggle').click();
  await page.locator('#run').click();
  await page.waitForFunction(() => document.querySelector('#message').textContent === 'Finished.', null, { timeout: 15000 });
  const position = await page.locator('#position').textContent();
  assert.match(position, /Y -100\.00.*Heading 0°.*Pen down/);
  assert.equal(await page.locator('#output').textContent(), '');
  assert.deepEqual(errors, []);
  console.log(JSON.stringify({ result: 'pass', url, browser: await browser.version(), initialSourceMatches: true, initiallyIdle: true, run: 'Finished.', position, errors }, null, 2));
} finally { await browser.close(); }
