// Run from the project root with Bun. The specimen also runs directly from disk.
import { runInNewContext } from 'node:vm';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const sources = await Promise.all(['site/drawings.js', 'site/icons.js'].map(file => readFile(file, 'utf8')));
const { iconFamily, iconSVG } = runInNewContext(sources.join('\n') + '\n;({ iconFamily, iconSVG })');
const presets = [['light', 0.8], ['regular', 1.15], ['bold', 1.5]];
const files = [];
for (const [preset, weight] of presets) {
  await mkdir(`icons/${preset}`, { recursive: true });
  for (const icon of iconFamily) {
    const file = `icons/${preset}/${icon.id}.svg`;
    await writeFile(file, iconSVG(icon, weight) + '\n');
    files.push(file);
  }
}
await rm('yallo-icons.zip', { force: true });
execFileSync('zip', ['-q', '-X', 'yallo-icons.zip', 'LICENSE.txt', ...files]);
console.log(`Built ${files.length} SVGs from ${iconFamily.length} drawings.`);
