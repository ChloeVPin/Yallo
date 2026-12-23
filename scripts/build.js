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
// The strip in README.md, once for each GitHub theme: four icons in each weight.
const strip = ['Cup', 'Envelope', 'Crescent', 'Layers', 'Ember', 'Camera', 'Leaf', 'Key', 'Ribbon', 'Compass', 'Tide', 'Search'];
const strokes = strip.map((name, i) => `<path transform="translate(${i * 28})" stroke-width="${presets[Math.floor(i / 4)][1]}" d="${iconFamily.find(icon => icon.name === name).path}"/>`).join('');
await mkdir('docs', { recursive: true });
for (const [theme, ink] of [['light', '#201e21'], ['dark', '#f0eee9']])
  await writeFile(`docs/icons-${theme}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 324 16" width="648" height="32" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${strokes}</svg>\n`);
await rm('yallo-icons.zip', { force: true });
execFileSync('zip', ['-q', '-X', 'yallo-icons.zip', 'LICENSE.txt', ...files]);
console.log(`Built ${files.length} SVGs from ${iconFamily.length} drawings.`);
