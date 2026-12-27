import { mkdir, copyFile, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist/src', { recursive: true });
for (const path of ['index.html', 'style.css', 'turtle.png', 'src/app.js', 'src/logo.js', 'src/highlight.js', 'src/examples.js', 'src/assist.js', 'src/session.js', 'src/pane.js']) {
  await copyFile(path, `dist/${path}`);
}
console.log('Built static site in dist/.');
