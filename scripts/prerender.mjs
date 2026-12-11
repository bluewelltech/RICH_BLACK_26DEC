import { readFile, writeFile, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { build } from 'vite';

const root = fileURLToPath(new URL('../', import.meta.url));
const scratch = path.join(root, '.prerender');
const output = path.join(root, 'dist/index.html');

try {
  const html = await readFile(output, 'utf8');
  if (!html.includes('<div id="root"></div>')) {
    throw new Error('Run vite build before prerendering; dist/index.html must contain an empty root.');
  }
  await build({
    root,
    configFile: path.join(root, 'vite.config.ts'),
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.tsx', outDir: scratch, emptyOutDir: true, copyPublicDir: false },
  });
  const { render } = await import(pathToFileURL(path.join(scratch, 'entry-server.js')).href);
  const markup = render();
  await writeFile(output, html.replace('<div id="root"></div>', `<div id="root">${markup}</div>`));
  console.log(`Prerendered the landing page (${Buffer.byteLength(markup).toLocaleString('en-US')} bytes of HTML).`);
} finally {
  await rm(scratch, { recursive: true, force: true });
}
