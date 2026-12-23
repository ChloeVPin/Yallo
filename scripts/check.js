// Run from the project root with Bun. Checks site/drawings.js against what the site and the pack rely on.
// Categories come from iconCategories in site/icons.js.
import { runInNewContext } from 'node:vm';
import { readFile } from 'node:fs/promises';

const sources = await Promise.all(['site/drawings.js', 'site/icons.js'].map(file => readFile(file, 'utf8')));
const { drawings, iconCategories: categories } = runInNewContext(sources.join('\n') + '\n;({ drawings, iconCategories })');
const takes = { M: 2, L: 2, H: 1, V: 1, C: 6, Q: 4, A: 7, Z: 0 };
const low = 1.5, high = 14.5;
const faults = [];

function arc(from, [rx, ry, turn, large, sweep, x, y]) {
  const phi = turn * Math.PI / 180, cos = Math.cos(phi), sin = Math.sin(phi);
  const dx = (from.x - x) / 2, dy = (from.y - y) / 2, px = cos * dx + sin * dy, py = cos * dy - sin * dx;
  const grow = Math.max(1, Math.sqrt(px * px / (rx * rx) + py * py / (ry * ry)));
  rx *= grow; ry *= grow;
  const room = Math.max(0, rx * rx * ry * ry - rx * rx * py * py - ry * ry * px * px) / (rx * rx * py * py + ry * ry * px * px);
  const k = (large === sweep ? -1 : 1) * Math.sqrt(room), mx = k * rx * py / ry, my = -k * ry * px / rx;
  const cx = cos * mx - sin * my + (from.x + x) / 2, cy = sin * mx + cos * my + (from.y + y) / 2;
  const a = Math.atan2((py - my) / ry, (px - mx) / rx);
  let span = Math.atan2((-py - my) / ry, (-px - mx) / rx) - a;
  if (sweep && span < 0) span += Math.PI * 2;
  if (!sweep && span > 0) span -= Math.PI * 2;
  return Array.from({ length: 32 }, (_, n) => {
    const t = a + span * (n + 1) / 32;
    return { x: cx + rx * Math.cos(t) * cos - ry * Math.sin(t) * sin, y: cy + rx * Math.cos(t) * sin + ry * Math.sin(t) * cos };
  });
}
function curve(points) {
  return Array.from({ length: 24 }, (_, n) => {
    let line = points;
    while (line.length > 1) line = line.slice(1).map((p, i) => ({ x: line[i].x + (p.x - line[i].x) * (n + 1) / 24, y: line[i].y + (p.y - line[i].y) * (n + 1) / 24 }));
    return line[0];
  });
}
// Each subpath as the points the pen passes through.
function trace(name, path) {
  const fault = text => faults.push(`${name}: ${text}`);
  if (/[^MLHVCQAZ\d. -]/.test(path)) fault('only M L H V C Q A Z in capitals, digits, points and spaces are allowed');
  if (!path.startsWith('M')) fault('the path must start with M');
  const strokes = [];
  let at = { x: 0, y: 0 }, start = at;
  for (const [, letter, rest] of path.matchAll(/([MLHVCQAZ])([^MLHVCQAZ]*)/g)) {
    const numbers = rest.match(/-?\d*\.?\d+/g) ?? [], n = numbers.map(Number);
    if (numbers.some(text => Math.abs(text * 20 - Math.round(text * 20)) > 1e-6)) fault(`${letter}${rest.trim()} has a number off the 0.05 grid`);
    if (n.length !== takes[letter]) { fault(`${letter} takes ${takes[letter]} numbers, found ${n.length}; write one command per segment`); continue; }
    if (letter === 'M') { strokes.push([at = start = { x: n[0], y: n[1] }]); continue; }
    const stroke = strokes.at(-1);
    if (!stroke) continue;
    const pair = i => ({ x: n[i], y: n[i + 1] });
    const next = letter === 'L' ? [pair(0)] : letter === 'H' ? [{ x: n[0], y: at.y }] : letter === 'V' ? [{ x: at.x, y: n[0] }]
      : letter === 'C' ? curve([at, pair(0), pair(2), pair(4)]) : letter === 'Q' ? curve([at, pair(0), pair(2)])
      : letter === 'A' ? arc(at, n) : [start];
    stroke.push(...next);
    at = next.at(-1);
  }
  return strokes;
}

const seen = new Set();
const tally = Object.fromEntries(categories.map(name => [name, 0]));
let reached = 0;
for (const entry of drawings) {
  const [name, category, path, keywords] = entry;
  const fault = text => faults.push(`${name}: ${text}`);
  if (entry.length !== 4 || entry.some(part => typeof part !== 'string')) { fault('an entry is ["Name", "Category", "path", "keywords"]'); continue; }
  if (!/^[A-Z][a-z]+( [a-z]+)?$/.test(name) || name.length > 13) fault('a name is one or two plain words, 13 characters at most, capital on the first only');
  if (seen.has(name.toLowerCase())) fault('this name is used twice');
  seen.add(name.toLowerCase());
  if (!(category in tally)) fault(`unknown category ${category}; the list is iconCategories in site/icons.js`);
  else {
    tally[category]++;
    if (categories.indexOf(category) < reached) fault(`${category} entries must sit together, in the order of iconCategories`);
    reached = categories.indexOf(category);
  }
  const words = keywords.split(' ');
  if (!/^[a-z0-9]+( [a-z0-9]+){1,5}$/.test(keywords)) fault('keywords are 2 to 6 lowercase words separated by single spaces');
  if (new Set(words).size !== words.length) fault('a keyword is repeated');
  if (words.some(word => name.toLowerCase().split(' ').includes(word))) fault('a keyword repeats a word of the name; search already matches the name');
  const strokes = trace(name, path);
  if (strokes.length < 1 || strokes.length > 6) fault(`${strokes.length} pen strokes; keep it to between 1 and 6`);
  const all = strokes.flat(), xs = all.map(p => p.x), ys = all.map(p => p.y);
  const box = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  if (box[0] < low - .01 || box[1] < low - .01 || box[2] > high + .01 || box[3] > high + .01)
    fault(`the line reaches ${box.map(v => v.toFixed(2)).join(' ')}; keep it inside ${low} to ${high} so Bold stays on the artboard`);
  if (Math.max(box[2] - box[0], box[3] - box[1]) < 10) fault('the drawing is under 10 units across; the family fills 11 to 13');
  strokes.forEach((stroke, index) => {
    const length = stroke.slice(1).reduce((sum, p, i) => sum + Math.hypot(p.x - stroke[i].x, p.y - stroke[i].y), 0);
    if (length < .15) fault(`pen stroke ${index + 1} has no length; draw a dot as a 0.2 unit line`);
  });
}
console.log(`${drawings.length} drawings: ${categories.map(name => `${name} ${tally[name]}`).join(', ')}`);
if (faults.length) {
  console.error(faults.join('\n'));
  process.exit(1);
}
console.log('All drawings pass.');
