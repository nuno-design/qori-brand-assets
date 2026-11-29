import { cp, mkdir, rm } from 'node:fs/promises';

const output = new URL('./dist/', import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const name of ['index.html', 'styles.css', 'app.js', 'assets', 'fonts']) {
  await cp(new URL(name, import.meta.url), new URL(name, output), { recursive: true });
}

console.log('Built Qori brand assets in dist/');
