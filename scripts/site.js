// Run from the project root with Bun. Assembles the public site in dist/:
// the specimen in site/, the files in site/static/ with the settings from site/site.json filled in,
// the licence, the icons and the zip of them. Run scripts/build.js first so both are current.
import { runInNewContext } from 'node:vm';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';

const site = JSON.parse(await readFile('site/site.json', 'utf8'));
const sources = await Promise.all(['site/drawings.js', 'site/icons.js'].map(file => readFile(file, 'utf8')));
const { iconFamily } = runInNewContext(sources.join('\n') + '\n;({ iconFamily })');
const groups = Map.groupBy(iconFamily, icon => icon.category);
const count = iconFamily.length;
const now = new Date();
const strokes = icon => icon.path.split(/(?=M)/).map(d => `<path pathLength="1" d="${d.trim()}"/>`).join('');
const fill = {
  url: site.url.replace(/\/$/, ''),
  contact: site.contact,
  count,
  svgs: count * 3,
  date: now.toISOString().slice(0, 10),
  expires: new Date(Date.UTC(now.getUTCFullYear() + 1, now.getUTCMonth(), now.getUTCDate())).toISOString(),
  icons: [...groups].map(([name, icons]) => `- ${name} (${icons.length}): ${icons.map(icon => icon.name).join(', ')}`).join('\n'),
  lost: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${strokes(iconFamily.find(icon => icon.name === 'Compass'))}</svg>`
};
const stamp = (text, file) => text.replace(/\{\{(\w+)\}\}/g, (token, key) => {
  if (!(key in fill)) throw new Error(`${file}: nothing to fill ${token} with`);
  return fill[key];
});

await rm('dist', { recursive: true, force: true });
await mkdir('dist');
for (const file of ['style.css', 'specimen.js', 'drawings.js', 'icons.js']) await cp('site/' + file, 'dist/' + file);
for (const file of ['LICENSE.txt', 'yallo-icons.zip']) await cp(file, 'dist/' + file);
for (const [from, to] of [['site/assets', 'dist/assets'], ['icons', 'dist/icons']]) await cp(from, to, { recursive: true });

const list = [...groups].map(([name, icons]) => `<h3>${name}</h3><p>${icons.map(icon => icon.name).join(', ')}</p>`).join('');
const page = stamp(await readFile('site/index.html', 'utf8'), 'index.html')
  .replace(/(data-count(?:="(\d+)")?>)[^<]*/g, (_, open, times) => open + count * (times || 1))
  .replace('<!--icons-->', list);
await writeFile('dist/index.html', page);

const text = /\.(txt|xml|html|webmanifest|json|svg)$/;
for (const entry of await readdir('site/static', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || entry.name === '.DS_Store') continue;
  const from = `${entry.parentPath}/${entry.name}`, to = 'dist' + from.slice('site/static'.length);
  await mkdir(to.slice(0, to.lastIndexOf('/')), { recursive: true });
  if (text.test(entry.name)) await writeFile(to, stamp(await readFile(from, 'utf8'), from));
  else await cp(from, to);
}
console.log(`Built dist/ for ${fill.url} with ${count} icons.`);
