import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
test('production assets resolve at a project directory', async () => {
  await import('../scripts/build.mjs');
  for (const file of ['index.html', 'help.html', 'src/app.js']) {
    const source = await readFile(`dist/${file}`, 'utf8');
    const refs = file.endsWith('.html') ? [...source.matchAll(/(?:src|href)="(\.\/[^\"]+)"/g)].map(x => x[1]) : [...source.matchAll(/from '(\.\/[^']+)'/g)].map(x => x[1]);
    assert.ok(refs.length > 0);
    const base = pathToFileURL(resolve('dist', file));
    for (const reference of refs) await access(new URL(reference, base));
  }
});
