const $ = id => document.getElementById(id);
const byName = new Map(iconFamily.map(icon => [icon.name, icon]));
const size = () => Number(document.querySelector('[name=size]:checked').value);
const categories = ['All', ...iconCategories];
let category = 'All';
let specimen = 0;
let workIcon = byName.get('Ribbon');

// The words are set as a poster. Each word indexes a real drawing in the pack.
const posters = [
  {inks: ['#e63f1e','#4a3fd0'], d: {h: 45, quiet: {r: 0, y: 1}}, m: {h: 172, quiet: {x: 52, y: 139}},
    lead: {word: 'Drift', icon: 'Tide', on: 9.85, d: {x: 0, y: 19.5, fs: 25, is: 1.107, gap: -.06}, m: {x: 0, y: 33, fs: 42, is: 2.35, stack: 'start', gap: -.503, dx: -.16}},
    answer: {word: 'Fold', icon: 'Fold', d: {r: -1.6, y: 42, fs: 12.5, is: .8, gap: .09}, m: {x: 0, y: 132, fs: 25, is: .8, gap: .09}},
    mids: [{word: 'Sip', icon: 'Cup', d: {x: 0, y: 35, fs: 5.2}, m: {x: 0, y: 150, fs: 10}}, {word: 'Send', icon: 'Envelope', d: {x: 0, y: 42, fs: 5.2}, m: {x: 0, y: 163, fs: 10}}],
    quiet: [['Reply','Reply'],['Rest','Crescent'],['Stack','Layers'],['Glow','Ember']]},
  {inks: ['#d9247f','#12795d'], d: {h: 45, quiet: {r: 0, y: 1}}, m: {h: 172, quiet: {x: 52, y: 139}},
    lead: {word: 'Bloom', icon: 'Bloom', d: {r: 0, y: 42, fs: 19.5, is: .95, gap: .07, before: true}, m: {x: 0, y: 76, fs: 33, is: 1.6, stack: 'end', before: true, gap: -.1}},
    answer: {word: 'Drift', icon: 'Tide', on: 9.85, d: {x: 0, y: 12.5, fs: 12.5, is: 1.107, gap: -.02}, m: {x: 0, y: 22, fs: 25, is: 1.107, gap: -.02}},
    mids: [{word: 'Peek', icon: 'Search', d: {x: 0, y: 35, fs: 5.2}, m: {x: 0, y: 150, fs: 10}}, {word: 'Keep', icon: 'Bookmark', d: {x: 0, y: 42, fs: 5.2}, m: {x: 0, y: 163, fs: 10}}],
    quiet: [['Gather','Bag'],['Grow','Leaf'],['Glow','Lamp'],['Orbit','Globe']]},
  {inks: ['#e86a00','#2860d2'], d: {h: 45, quiet: {x: 0, y: 1}}, m: {h: 172, quiet: {x: 52, y: 139}},
    lead: {word: 'Loop', icon: 'Ribbon', on: 12.35, d: {r: -2.5, y: 24, fs: 21, is: 1.1, gap: -.02}, m: {x: 0, y: 33, fs: 40, is: 2, stack: 'start', gap: -.3, dx: -.2}},
    answer: {word: 'Rest', icon: 'Crescent', d: {x: 0, y: 42, fs: 12.5, is: .8, gap: .09}, m: {x: 0, y: 132, fs: 25, is: .8, gap: .09}},
    mids: [{word: 'Spin', icon: 'Spool', d: {r: 0, y: 35, fs: 5.2}, m: {x: 0, y: 150, fs: 10}}, {word: 'Dip', icon: 'Pen nib', d: {r: 0, y: 42, fs: 5.2}, m: {x: 0, y: 163, fs: 10}}],
    quiet: [['Ripple','Tide'],['Crop','Crop'],['Bind','Book'],['Frame','Camera']]}
];
const roles = {lead: {wt: 850, round: 80, sw: .8}, answer: {wt: 200, round: 30, sw: 1.5}, mid: {wt: 560, round: 55, sw: 1.15}};
const mobile = matchMedia('(max-width:600px)');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const poster = $('poster');
const flight = {};

function posterWord(entry, role, place, color, order) {
  const {wt, round, sw} = roles[role];
  const icon = byName.get(entry.icon);
  const is = place.is ?? .86;
  const sit = entry.on == null || place.stack ? 0 : .365 - (entry.on - 8 + sw / 2) / 16 * is;
  const button = document.createElement('button');
  button.className = `word ${role}${place.stack ? ' stack ' + place.stack : ''}${place.r == null ? '' : ' fromRight'}`;
  const vars = {x: place.x ?? place.r, y: place.y, fs: place.fs, is, gap: place.gap ?? .08, dx: place.dx ?? 0, dy: (place.dy ?? 0) + sit, wt, round, color, i: order};
  for (const [key, value] of Object.entries(vars)) button.style.setProperty('--' + key, value);
  const label = document.createElement('span');
  label.textContent = entry.word;
  button.innerHTML = iconSVG(icon, sw);
  button.firstChild.setAttribute('aria-hidden', 'true');
  if (place.before) button.append(label);
  else button.prepend(label);
  button.setAttribute('aria-label', 'Inspect ' + icon.name);
  button.addEventListener('click', () => openPoster(icon, button.querySelector('svg')));
  return button;
}
function quietList(pairs, place) {
  const list = document.createElement('div');
  list.className = 'quiet' + (place.r == null ? '' : ' fromRight');
  list.style.setProperty('--x', place.x ?? place.r);
  list.style.setProperty('--y', place.y);
  pairs.forEach(([word, name], index) => {
    const icon = byName.get(name);
    const button = document.createElement('button');
    button.className = 'small';
    button.innerHTML = iconSVG(icon, 1.15, 16);
    button.firstChild.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = word;
    button.append(label);
    button.style.setProperty('--i', index + 4);
    button.setAttribute('aria-label', 'Inspect ' + name);
    button.addEventListener('click', () => openPoster(icon, button.firstChild));
    list.append(button);
  });
  return list;
}

function threadState(mark) {
  const frame = poster.getBoundingClientRect(), box = mark.getBoundingClientRect();
  return {x: box.left - frame.left + box.width / 2, y: box.top - frame.top + box.height / 2, k: Math.log(box.width), w: Number(mark.getAttribute('stroke-width'))};
}
function findHome() {
  const {mark} = flight;
  const held = mark.style.transform;
  mark.style.transform = '';
  flight.home = {...threadState(mark), w: Number(mark.dataset.weight)};
  mark.style.transform = held;
}
function land() {
  const {mark} = flight;
  cancelAnimationFrame(flight.frame);
  if (mark) {
    mark.style.transform = '';
    mark.setAttribute('stroke-width', mark.dataset.weight);
    mark.classList.remove('flying');
  }
  flight.mark = flight.at = flight.speed = null;
}
function fly(time) {
  const {at, speed, home, mark} = flight;
  let rest = true;
  for (flight.due += Math.max(0, Math.min(time - flight.time, 48)); flight.due >= 4; flight.due -= 4) {
    for (const key in at) {
      speed[key] += ((home[key] - at[key]) * 120 - speed[key] * 17) * .004;
      at[key] += speed[key] * .004;
    }
  }
  flight.time = time;
  for (const key in at) {
    const near = key === 'x' || key === 'y' ? .25 : .002;
    if (Math.abs(home[key] - at[key]) > near || Math.abs(speed[key]) > near * 8) rest = false;
  }
  if (rest) return land();
  mark.style.transform = `translate(${at.x - home.x}px,${at.y - home.y}px) scale(${Math.exp(at.k - home.k)})`;
  mark.setAttribute('stroke-width', at.w.toFixed(3));
  flight.frame = requestAnimationFrame(fly);
}

function composePoster(travel, arrive = true) {
  const {inks, lead, answer, mids, quiet} = posters[specimen];
  const view = mobile.matches ? 'm' : 'd';
  const old = poster.querySelector('.comp:not(.leaving)');
  const oldMark = old?.querySelector('.thread');
  const from = travel && oldMark && !still.matches ? flight.at ?? threadState(oldMark) : null;
  const speed = from && flight.speed || {x: 0, y: 0, k: 0, w: 0};
  const oldColor = oldMark && getComputedStyle(oldMark).color;
  land();
  for (const gone of poster.querySelectorAll('.leaving')) gone.remove();
  if (old && travel && !still.matches) {
    old.classList.add('leaving');
    old.inert = true;
    old.addEventListener('animationend', event => { if (event.target === old) old.remove(); });
  } else old?.remove();

  const comp = document.createElement('div');
  comp.className = (arrive ? 'comp arrive' : 'comp') + (from ? ' carried' : '');
  comp.append(posterWord(lead, 'lead', lead[view], inks[0], 0), posterWord(answer, 'answer', answer[view], inks[1], 1),
    ...mids.map((mid, index) => posterWord(mid, 'mid', mid[view], 'inherit', index + 2)), quietList(quiet, posters[specimen][view].quiet));
  poster.style.setProperty('--h', posters[specimen][view].h);
  poster.append(comp);
  const mark = Array.from(comp.querySelectorAll('svg')).find(svg => svg.querySelector('title').textContent === 'Tide');
  mark.classList.add('thread');
  mark.dataset.weight = mark.getAttribute('stroke-width');
  if (!from) return;
  Object.assign(flight, {mark, at: {...from}, speed, time: performance.now(), due: 0});
  mark.classList.add('flying');
  findHome();
  mark.animate({color: [oldColor, getComputedStyle(mark).color]}, {duration: 420, easing: 'ease-out'});
  fly(flight.time);
}
$('shuffleIcon').innerHTML = iconSVG(byName.get('Loop'));
$('shuffle').addEventListener('click', () => {
  specimen = (specimen + 1) % posters.length;
  composePoster(true);
});
mobile.addEventListener('change', () => composePoster(false, false));
new ResizeObserver(() => { if (flight.mark) findHome(); }).observe(poster);

// Motion. Lines draw, weight breathes, and one spring carries whatever travels.
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const ramp = (value, from, to) => clamp((value - from) / (to - from));
const ease = value => value * value * (3 - 2 * value);
const lerp = (from, to, k) => from + (to - from) * k;
const rgb = color => color.match(/[\d.]+/g).slice(0, 3).map(Number);
const tint = (from, to, k) => `rgb(${from.map((channel, index) => Math.round(lerp(channel, to[index], k)))})`;
const put = (node, text) => { if (node.textContent !== text) node.textContent = text; };

const live = new Set();
let beat = 0, beatTime = 0;
function pulse(time) {
  const passed = clamp(time - beatTime, 0, 48);
  beatTime = time;
  for (const one of [...live]) one.step(passed);
  beat = live.size ? requestAnimationFrame(pulse) : 0;
}
// The same spring the wave flies on. `set` chases a value, `jump` lands on it.
function spring(at, paint, near = .001) {
  const one = {at, to: at, speed: 0, due: 0,
    set(to) {
      if (still.matches) return one.jump(to);
      one.to = to;
      live.add(one);
      if (!beat) { beatTime = performance.now(); beat = requestAnimationFrame(pulse); }
    },
    jump(to) {
      one.at = one.to = to;
      one.speed = 0;
      live.delete(one);
      paint(to);
    },
    step(passed) {
      for (one.due += passed; one.due >= 4; one.due -= 4) {
        one.speed += ((one.to - one.at) * 120 - one.speed * 17) * .004;
        one.at += one.speed * .004;
      }
      if (Math.abs(one.to - one.at) < near && Math.abs(one.speed) < near * 8) return one.jump(one.to);
      paint(one.at);
    }};
  return one;
}
const sprung = (() => {
  const points = [];
  let at = 0, speed = 0, time = 0;
  for (; Math.abs(1 - at) > .001 || Math.abs(speed) > .008; time += 4) {
    if (time % 20 === 0) points.push(+at.toFixed(4));
    speed += ((1 - at) * 120 - speed * 17) * .004;
    at += speed * .004;
  }
  return CSS.supports('transition-timing-function', 'linear(0,1)')
    ? {time, ease: `linear(${[...points, 1]})`} : {time: 520, ease: 'cubic-bezier(.3,1.35,.5,1)'};
})();
document.documentElement.style.setProperty('--spring', sprung.ease);
document.documentElement.style.setProperty('--spring-t', sprung.time + 'ms');

// Each subpath is a pen stroke; its share of the icon's length is its share of the drawing time.
const ruler = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
ruler.setAttribute('width', 0);
ruler.setAttribute('height', 0);
ruler.style.position = 'absolute';
ruler.innerHTML = '<path/>';
document.body.append(ruler);
for (const icon of iconFamily) {
  const strokes = icon.path.split(/(?=M)/).map(d => {
    ruler.firstChild.setAttribute('d', d.trim());
    return {d: d.trim(), len: ruler.firstChild.getTotalLength()};
  });
  icon.length = strokes.reduce((sum, stroke) => sum + stroke.len, 0);
  let a = 0;
  icon.strokes = strokes.map(stroke => {
    const b = stroke.len / icon.length;
    a += b;
    return {...stroke, a: a - b, b};
  });
}
ruler.remove();
const strokePaths = icon => icon.strokes.map(stroke => `<path pathLength="1" d="${stroke.d}"/>`).join('');
const ink = (icon, px = 16) => `<svg class="ink" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="${px}" height="${px}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${strokePaths(icon)}</svg>`;

function draw(svg, icon, delay = 0) {
  if (still.matches) return;
  const time = 340 + icon.length * 7;
  svg.querySelectorAll('path').forEach((path, index) => {
    const {a, b} = icon.strokes[index];
    path.animate([{strokeDasharray: '1 1', strokeDashoffset: 1, opacity: 0}, {strokeDasharray: '1 1', strokeDashoffset: 1, opacity: 1, offset: .01}, {strokeDasharray: '1 1', strokeDashoffset: 0, opacity: 1}],
      {delay: delay + a * time, duration: Math.max(b * time, 140), easing: 'cubic-bezier(.45,0,.2,1)', fill: 'backwards'});
  });
}
function trace(paths, icon, p, tip) {
  let head;
  paths.forEach((path, index) => {
    const {a, b, len} = icon.strokes[index % icon.strokes.length], q = clamp((p - a) / b);
    path.style.strokeDasharray = p < 1 ? '1 1' : '';
    path.style.strokeDashoffset = p < 1 ? 1 - q : '';
    path.style.opacity = q > 0 ? '' : 0;
    if (tip && index < icon.strokes.length && q > 0 && q < 1) head = path.getPointAtLength(q * len);
  });
  if (!tip) return;
  tip.style.opacity = head ? 1 : 0;
  if (head) {
    tip.setAttribute('cx', head.x);
    tip.setAttribute('cy', head.y);
  }
}

// Weight. One value for the whole site; the type takes its weight from the stroke.
const presets = [.8, 1.15, 1.5];
const lineWords = $('lineWeights'), posterWords = $('posterWeights'), indexWords = $('indexWeights');
const wordWeight = value => Math.round(lerp(300, 900, ramp(value, .8, 1.5)));
let touched = false;
const W = spring(1.15, paintWeight, .0004);
function setWeight(value) {
  if (!touched) {
    touched = true;
    W.at = W.to = stageWeight();
  }
  W.set(clamp(Math.round(value * 20) / 20, .8, 1.5));
}
function measureWords() {
  for (const set of [lineWords, posterWords, indexWords]) set.spots = Array.from(set.querySelectorAll('button'), button => ({x: button.offsetLeft, w: button.offsetWidth}));
}
function paintWords(set, value) {
  const k = value < 1.15 ? ramp(value, .8, 1.15) : 1 + ramp(value, 1.15, 1.5), index = Math.min(1, Math.floor(k));
  const from = set.spots[index], to = set.spots[index + 1], under = set.lastElementChild;
  under.style.transform = `translateX(${lerp(from.x, to.x, k - index).toFixed(2)}px)`;
  under.style.width = lerp(from.w, to.w, k - index).toFixed(2) + 'px';
  under.style.height = lerp(2, 7, k / 2).toFixed(2) + 'px';
  set.querySelectorAll('button').forEach((button, n) => button.setAttribute('aria-pressed', String(Math.abs(value - presets[n]) < .06)));
}
function paintWeight(value) {
  document.documentElement.style.setProperty('--sw', value.toFixed(3));
  $('detailName').style.fontWeight = wordWeight(value);
  paintWords(posterWords, value);
  paintWords(indexWords, value);
  paintLine();
}
for (const button of document.querySelectorAll('[data-weight]')) button.addEventListener('click', () => setWeight(Number(button.dataset.weight)));

// The line. One pinned stage: the drawing is drawn, weighed, then shrunk into its menu row.
const line = $('workbench'), stage = line.querySelector('.stage'), plot = $('plot'), menu = line.querySelector('.miniMenu');
const studies = [['Ribbon', 'Gift wrap'], ['Folder', 'Open folder'], ['Fold', 'New note'], ['Shell', 'Open shell'], ['Chat', 'Start a chat']];
const dusk = [49, 39, 74], white = [255, 255, 255];
const night = line.querySelector('.night'), smallAct = line.querySelector('.smallAct');
let pinned = false, pin = 2.35, cut = 1, span = .8, dest = {x: 0, y: 0, k: 1}, iris = {x: 0, y: 0, ax: 0, ay: 0, reach: 0}, traced = [];
const follow = spring(0, paintLine, .0004);

function stageWeight(t = follow.at) {
  if (touched || !pinned) return W.at;
  return t < cut * .55 ? lerp(.8, 1.5, ease(ramp(t, .05, cut * .55))) : lerp(1.5, 1.15, ease(ramp(t, cut * .6, cut * .88)));
}
function paintLine(t = follow.at) {
  const glyph = $('glyphBox').firstChild, value = stageWeight(t), tip = glyph.lastChild;
  glyph.style.setProperty('--sw', value.toFixed(3));
  put($('plotWeight'), value.toFixed(2));
  $('benchTitle').style.fontWeight = wordWeight(value);
  paintWords(lineWords, value);
  plot.setAttribute('aria-valuenow', value.toFixed(2));
  tip.setAttribute('r', (value / 2 + .2).toFixed(3));
  if (!pinned) {
    glyph.style.transform = glyph.style.color = night.style.clipPath = smallAct.style.clipPath = '';
    return trace(traced, workIcon, 1, tip);
  }
  // The drawing shrinks into its row first; the dark then spreads from it, so the line never sits on its own colour.
  const s = ramp(t, cut, cut + span), k = ease(ramp(s, .03, .52)), spread = ramp(s, .5, .86);
  trace(traced, workIcon, ramp(t, -.55, -.02), tip);
  glyph.style.transform = k ? `translate(${(dest.x * k).toFixed(2)}px,${(dest.y * k).toFixed(2)}px) scale(${Math.exp(Math.log(dest.k) * k).toFixed(5)})` : '';
  glyph.style.color = tint(dusk, white, ramp(spread, 0, .05));
  const reach = spread ? (13 + (iris.reach - 13) * spread * spread).toFixed(1) : 0;
  night.style.clipPath = spread < 1 ? `circle(${reach}px at ${iris.x}px ${iris.y}px)` : '';
  smallAct.style.clipPath = spread < 1 ? `circle(${reach}px at ${iris.ax}px ${iris.ay}px)` : '';
  for (const [name, amount] of [['s', s], ['a', 1 - ramp(s, 0, .25)], ['m', ease(ramp(s, .62, 1))]])
    stage.style.setProperty('--' + name, amount.toFixed(4));
  stage.classList.toggle('shrunk', s > .2);
  stage.classList.toggle('landed', s >= 1);
}
function measureDest() {
  const slot = $('menuRows').querySelector('[aria-pressed=true] .slot');
  if (!pinned || !slot) return;
  stage.classList.add('measuring');
  menu.style.translate = '';
  const frame = night.getBoundingClientRect(), loose = menu.getBoundingClientRect();
  menu.style.translate = `${Math.round(loose.left - frame.left) - (loose.left - frame.left)}px ${Math.round(loose.top - frame.top) - (loose.top - frame.top)}px`;
  const from = plot.getBoundingClientRect(), to = slot.getBoundingClientRect(), box = menu.getBoundingClientRect();
  dest = {x: to.left - from.left, y: to.top - from.top, k: to.width / from.width};
  const eye = {x: to.left + to.width / 2, y: to.top + to.height / 2}, words = smallAct.getBoundingClientRect();
  iris = {x: eye.x - frame.left, y: eye.y - frame.top, ax: eye.x - words.left, ay: eye.y - words.top};
  iris.reach = Math.hypot(Math.max(iris.x, frame.width - iris.x), Math.max(iris.y, frame.height - iris.y));
  menu.style.transformOrigin = `${to.left + to.width / 2 - box.left}px ${to.top + to.height / 2 - box.top}px`;
  stage.classList.remove('measuring');
}
function setWork(icon) {
  workIcon = icon;
  $('glyphBox').innerHTML = `<svg class="glyph" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="strokes">${strokePaths(icon)}</g><g class="spine">${strokePaths(icon)}</g><circle class="tip"/></svg>`;
  traced = [...$('glyphBox').querySelectorAll('path')];
  put($('workName'), icon.name);
  for (const row of $('menuRows').children) row.setAttribute('aria-pressed', String(row.dataset.name === icon.name));
  measureDest();
  paintLine();
}
const seek = t => scrollTo({top: scrollY + line.getBoundingClientRect().top + t * stage.offsetHeight});
for (const [name, label] of studies) {
  const icon = byName.get(name), row = document.createElement('button');
  row.className = 'row';
  row.dataset.name = name;
  row.innerHTML = `<span class="slot">${ink(icon)}</span>${label}`;
  row.setAttribute('aria-label', `Study ${name}: ${label}`);
  row.addEventListener('click', event => {
    setWork(icon);
    if (!pinned) return;
    seek(cut - .1);
    if (!event.detail) plot.focus({preventScroll: true});
  });
  $('menuRows').append(row);
}
line.addEventListener('focusin', event => {
  if (!pinned || !event.target.matches(':focus-visible')) return;
  const small = menu.contains(event.target), t = follow.to;
  if (small ? t < cut + span || t > pin : t < 0 || t > cut) seek(small ? (cut + span + pin) / 2 : cut - .1);
});
$('gridToggle').addEventListener('click', () => {
  const visible = plot.classList.toggle('gridded');
  $('gridToggle').textContent = visible ? 'Guides on' : 'Guides off';
  $('gridToggle').setAttribute('aria-pressed', String(visible));
});
let pull;
plot.addEventListener('pointerdown', event => {
  if (event.button) return;
  pull = {x: event.clientX, from: stageWeight()};
  plot.setPointerCapture(event.pointerId);
});
plot.addEventListener('pointermove', event => {
  if (pull && Math.abs(event.clientX - pull.x) > 2) setWeight(pull.from + (event.clientX - pull.x) / plot.clientWidth * 1.4);
});
for (const type of ['pointerup', 'pointercancel']) plot.addEventListener(type, () => { pull = null; });
plot.addEventListener('keydown', event => {
  const move = {ArrowLeft: -.05, ArrowDown: -.05, ArrowRight: .05, ArrowUp: .05, Home: -1, End: 1}[event.key];
  if (!move) return;
  event.preventDefault();
  setWeight((touched ? W.to : stageWeight()) + move);
});

// The index. Tiles are drawn as they come into view, redrawn on hover, and reflow on the spring.
const grid = $('grid');
let pointer = '';
addEventListener('pointermove', event => { pointer = event.clientX + ',' + event.clientY; }, {passive: true});
const tiles = iconFamily.map(icon => {
  const tile = document.createElement('button');
  tile.className = still.matches ? 'tile' : 'tile wait';
  tile.innerHTML = `${ink(icon)}<span>${icon.name}</span>`;
  tile.icon = icon;
  tile.terms = [...icon.keywords.split(' '), icon.category.toLowerCase()];
  tile.addEventListener('click', () => openPoster(icon, tile.firstChild));
  // Scrolling a tile under a resting pointer is not a hover; only a pointer that moved redraws it.
  tile.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && pointer !== event.clientX + ',' + event.clientY && !tile.classList.contains('wait') && !tile.firstChild.getAnimations({subtree: true}).length) draw(tile.firstChild, icon);
  });
  return tile;
}).sort((a, b) => iconCategories.indexOf(a.icon.category) - iconCategories.indexOf(b.icon.category));
// Each category is a chapter: a heading with its count, then its tiles.
const chapters = iconCategories.map(name => {
  const head = document.createElement('h3');
  head.className = 'chapter';
  head.innerHTML = `${name}<span></span>`;
  head.group = name;
  return head;
});
const cells = chapters.flatMap(head => [head, ...tiles.filter(tile => tile.icon.category === head.group)]);
grid.append(...cells);
function reveal(tile, delay) {
  tile.classList.remove('wait');
  if (still.matches) return;
  draw(tile.firstChild, tile.icon, delay);
  tile.lastChild.animate([{opacity: 0, transform: 'translateY(6px)'}, {opacity: 1, transform: 'none'}], {delay: delay + 140, duration: 360, easing: 'cubic-bezier(.16,.8,.24,1)', fill: 'backwards'});
}
const arrivals = new IntersectionObserver(entries => {
  const coming = entries.filter(entry => entry.isIntersecting);
  if (!coming.length) return;
  const top = Math.min(...coming.map(entry => entry.boundingClientRect.top)), box = grid.getBoundingClientRect();
  for (const {target, boundingClientRect: at} of coming) {
    arrivals.unobserve(target);
    reveal(target, (at.top - top) / at.height * 80 + (at.left - box.left) / box.width * 340);
  }
}, {threshold: .35});
for (const tile of tiles) arrivals.observe(tile);
function settle(tile) {
  tile.fade.cancel();
  tile.fade = null;
  tile.hidden = true;
  tile.style.cssText = '';
}
function filterGrid(event) {
  const words = $('query').value.toLowerCase().split(/\s+/).filter(Boolean), found = new Map(), first = new Map();
  // Past the top of the grid a new list starts over under the bar; otherwise the tiles travel to their new places.
  const under = $('tools').getBoundingClientRect().bottom, away = grid.getBoundingClientRect().top < under - 1;
  const restart = Boolean(event) && away, moving = Boolean(event) && !away && !still.matches;
  for (const cell of cells) {
    if (cell.fade) settle(cell);
    if (moving && !cell.hidden) first.set(cell, cell.getBoundingClientRect());
  }
  const box = grid.getBoundingClientRect(), tall = box.height;
  grid.resize?.cancel();
  for (const tile of tiles) {
    tile.keep = (category === 'All' || category === tile.icon.category) && words.every(word => tile.icon.name.toLowerCase().includes(word) || tile.terms.some(term => term.startsWith(word)));
    found.set(tile.icon.category, (found.get(tile.icon.category) ?? 0) + tile.keep);
  }
  let count = 0, fresh = 0, lead = true;
  for (const cell of cells) {
    const keep = cell.icon ? cell.keep : found.get(cell.group) > 0;
    if (cell.icon) count += keep;
    else if (keep) {
      cell.lastChild.textContent = found.get(cell.group);
      cell.classList.toggle('lead', lead);
      lead = false;
    }
    cell.move?.cancel();
    if (keep === !cell.hidden) continue;
    const was = first.get(cell);
    first.delete(cell);
    if (keep) {
      cell.hidden = false;
      if (!moving || cell.classList.contains('wait')) continue;
      if (cell.icon) reveal(cell, 60 + 26 * Math.min(fresh++, 12));
      else cell.animate([{opacity: 0}, {opacity: 1}], {duration: 360, easing: 'ease-out'});
    } else if (was) {
      Object.assign(cell.style, {position: 'absolute', left: was.left - box.left - grid.clientLeft + 'px', top: was.top - box.top - grid.clientTop + 'px', width: was.width + 'px', height: was.height + 'px'});
      cell.fade = cell.animate([{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'scale(.8)'}], {duration: 170, easing: 'ease-out', fill: 'forwards'});
      cell.fade.onfinish = () => settle(cell);
    } else cell.hidden = true;
  }
  for (const [cell, was] of first) {
    const now = cell.getBoundingClientRect();
    if (Math.abs(was.left - now.left) > .5 || Math.abs(was.top - now.top) > .5)
      cell.move = cell.animate([{transform: `translate(${was.left - now.left}px,${was.top - now.top}px)`}, {transform: 'none'}], {duration: sprung.time, easing: sprung.ease});
  }
  if (moving && Math.abs(grid.offsetHeight - tall) > 1)
    grid.resize = grid.animate([{height: tall + 'px'}, {height: grid.offsetHeight + 'px'}], {duration: sprung.time, easing: sprung.ease});
  if (restart) {
    scrollTo({top: Math.ceil(scrollY + grid.getBoundingClientRect().top - under + 1), behavior: 'instant'});
    if (!still.matches) for (const tile of tiles) {
      if (tile.hidden) continue;
      const at = tile.getBoundingClientRect();
      if (at.top > innerHeight) break;
      arrivals.unobserve(tile);
      reveal(tile, (at.top - under) / at.height * 80 + (at.left - box.left) / box.width * 340);
    }
  }
  $('empty').hidden = count !== 0;
  $('resultCount').textContent = count + ' icons';
}
for (const name of categories) {
  const button = document.createElement('button');
  button.textContent = name === 'All' ? 'All icons' : name;
  button.setAttribute('aria-pressed', String(name === category));
  button.addEventListener('click', event => {
    category = name;
    for (const item of $('filters').children) item.setAttribute('aria-pressed', String(item === button));
    button.scrollIntoView({block: 'nearest', inline: 'nearest'});
    filterGrid(event);
  });
  $('filters').append(button);
}
$('searchIcon').setAttribute('aria-hidden', 'true');
$('searchIcon').innerHTML = ink(byName.get('Search'));
$('query').addEventListener('input', filterGrid);
$('size').addEventListener('change', () => grid.style.setProperty('--size', size() + 'px'));
const entering = spring(0, k => {
  $('libTitle').style.fontWeight = Math.round(lerp(250, 715, ease(k)));
  put($('tally'), String(Math.round(clamp(k) * iconFamily.length)));
}, .0004);

// The closing poster. The wave from the opening is drawn once more.
const wave = byName.get('Tide');
$('closingWave').innerHTML = ink(wave);
const waveMark = $('closingWave').firstChild, wavePaths = [...waveMark.children];
const closing = spring(0, k => {
  $('callout').style.fontWeight = Math.round(lerp(250, 850, ease(ramp(k, 0, .75))));
  waveMark.style.setProperty('--sw', lerp(.5, 1.25, ease(ramp(k, .2, .95))).toFixed(3));
  trace(wavePaths, wave, ramp(k, .25, .95));
}, .0004);

// The icon poster. The icon you pick leaves its place, grows into a poster, and goes home when it closes.
const detail = $('detail'), lead = $('posterLead'), art = $('detailArt');
const tones = ['#e63f1e', '#4a3fd0', '#d9247f', '#12795d', '#e86a00', '#2860d2'].map(hex => [1, 3, 5].map(n => parseInt(hex.slice(n, n + 2), 16)));
const show = {};
const opening = spring(0, paintPoster);
$('prev').innerHTML = '<svg class="ink" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.9 3.1Q8.3 6.3 5.3 8Q8.3 9.7 9.9 12.9"/></svg>';
$('next').innerHTML = $('prev').innerHTML.replace('M9.9 3.1Q8.3 6.3 5.3 8Q8.3 9.7 9.9 12.9', 'M6.1 3.1Q7.7 6.3 10.7 8Q7.7 9.7 6.1 12.9');
$('close').innerHTML = ink(byName.get('New'));

function lift(source) {
  show.source?.classList.remove('lifted');
  show.source = show.from = null;
  if (!source?.isConnected) return;
  source.classList.add('lifted');
  const box = source.getBoundingClientRect(), style = getComputedStyle(source);
  if (!box.width || box.bottom < 0 || box.top > innerHeight) return source.classList.remove('lifted');
  show.source = source;
  show.from = {x: box.left + box.width / 2, y: box.top + box.height / 2, w: box.width, color: rgb(style.color), weight: parseFloat(style.strokeWidth)};
}
function fitPoster() {
  const name = $('detailName'), glyph = art.firstChild, room = lead.parentElement.clientWidth;
  name.style.fontWeight = 900;
  lead.style.setProperty('--fs', '100px');
  const size = Math.min(room / lead.getBoundingClientRect().width * 100, mobile.matches ? room * .3 : Math.min(room * .25, innerHeight * .4));
  lead.style.setProperty('--fs', size.toFixed(1) + 'px');
  name.style.fontWeight = wordWeight(W.at);
  const held = glyph.style.transform;
  glyph.style.transform = '';
  const box = glyph.getBoundingClientRect();
  glyph.style.transform = held;
  show.to = {x: box.left + box.width / 2, y: box.top + box.height / 2, w: box.width};
  measureWords();
  paintWords(posterWords, W.at);
}
function paintPoster(o = opening.at) {
  const glyph = art.firstChild, {from, to} = show, k = 1 - o;
  detail.style.setProperty('--o', o.toFixed(4));
  if (from) {
    glyph.style.transform = k ? `translate(${((from.x - to.x) * k).toFixed(2)}px,${((from.y - to.y) * k).toFixed(2)}px) scale(${Math.exp(Math.log(from.w / to.w) * k).toFixed(5)})` : '';
    glyph.style.color = k ? tint(from.color, show.tone, clamp(o * 1.5)) : '';
    glyph.style.opacity = '';
    if (k) glyph.style.setProperty('--sw', lerp(from.weight, W.at, clamp(o)).toFixed(3));
    else glyph.style.removeProperty('--sw');
  } else {
    glyph.style.transform = k ? `scale(${lerp(.8, 1, o).toFixed(4)})` : '';
    glyph.style.opacity = k ? clamp(o * 1.6) : '';
    glyph.style.color = '';
    glyph.style.removeProperty('--sw');
  }
  const eye = from ?? to, reach = Math.hypot(Math.max(eye.x, innerWidth - eye.x), Math.max(eye.y, innerHeight - eye.y));
  $('posterBg').style.clipPath = o >= 1 ? '' : `circle(${(reach * clamp(o * 1.2)).toFixed(1)}px at ${eye.x.toFixed(1)}px ${eye.y.toFixed(1)}px)`;
  if (show.closing && o === 0) detail.close();
}
function setPoster(icon, swap) {
  show.icon = icon;
  show.tone = tones[iconFamily.indexOf(icon) % tones.length];
  detail.style.setProperty('--tone', tint(show.tone, show.tone, 0));
  $('detailName').textContent = icon.name;
  const place = show.list.indexOf(icon) + 1;
  $('detailCategory').textContent = `${icon.category} · No. ${place} of ${show.list.length}`;
  $('fileName').textContent = icon.id + '.svg';
  $('posterSays').textContent = swap ? `${icon.name}, ${place} of ${show.list.length}` : '';
  labelCopy();
  art.innerHTML = ink(icon);
  $('sizes').innerHTML = [16, 24, 32, 48].map(px => `<span>${ink(icon, px)}<b>${px}</b></span>`).join('');
  if (!swap) return;
  lift();
  fitPoster();
  paintPoster();
  draw(art.firstChild, icon);
  if (!still.matches) $('detailName').animate([{opacity: 0, transform: 'translateY(.08em)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.16,.8,.24,1)'});
}
function openPoster(icon, source) {
  if (detail.open) return;
  // The arrows walk the icons the index is showing, in its order.
  const shown = tiles.filter(tile => !tile.hidden && !tile.fade).map(tile => tile.icon);
  show.list = shown.includes(icon) ? shown : tiles.map(tile => tile.icon);
  setPoster(icon);
  detail.showModal();
  document.documentElement.classList.add('locked');
  show.closing = false;
  show.origin = {icon, source};
  fitPoster();
  lift(source);
  opening.jump(0);
  opening.set(1);
}
function closePoster() {
  if (!detail.open || show.closing) return;
  show.closing = true;
  const tile = tiles.find(tile => tile.icon === show.icon && !tile.hidden);
  lift(show.origin.icon === show.icon && show.origin.source.isConnected ? show.origin.source : tile?.firstChild);
  opening.set(0);
}
const step = by => show.closing || setPoster(show.list[(show.list.indexOf(show.icon) + by + show.list.length) % show.list.length], true);
$('prev').addEventListener('click', () => step(-1));
$('next').addEventListener('click', () => step(1));
$('close').addEventListener('click', () => closePoster());
// Taking an icon: the drawing on the poster, in the weight it is shown in.
const file = () => iconSVG(show.icon, W.to) + '\n';
let copied;
function labelCopy(text = 'Copy SVG') {
  clearTimeout(copied);
  $('copy').textContent = text;
  if (text !== 'Copy SVG') copied = setTimeout(labelCopy, 1600);
}
$('copy').addEventListener('click', async () => {
  const {name} = show.icon;
  const done = await navigator.clipboard.writeText(file()).then(() => true, () => false);
  labelCopy(done ? 'Copied' : 'Not copied');
  $('posterSays').textContent = done ? `${name} copied` : `${name} could not be copied. Download it instead.`;
});
$('save').addEventListener('click', () => {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([file()], {type: 'image/svg+xml'}));
  link.download = show.icon.id + '.svg';
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
});
detail.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') step(event.key === 'ArrowLeft' ? -1 : 1);
});
detail.addEventListener('cancel', event => {
  event.preventDefault();
  closePoster();
});
detail.addEventListener('close', () => {
  show.closing = false;
  lift();
  document.documentElement.classList.remove('locked');
  opening.jump(0);
});

// Scroll is the playhead. Each scene follows it on the spring, so a jump plays out as motion.
function scrolled(event) {
  const move = event === true ? 'jump' : 'set', view = innerHeight;
  if (pinned) follow[move](clamp(-line.getBoundingClientRect().top / stage.offsetHeight, -1.2, pin + 1.2));
  entering[move](still.matches ? 1 : ramp(view - $('libTitle').getBoundingClientRect().top, 0, view * .5));
  closing[move](still.matches ? 1 : ramp(view - $('pack').getBoundingClientRect().top, 0, Math.min($('pack').offsetHeight, view) * .92));
}
function layout() {
  const wide = !mobile.matches, wrap = plot.parentElement;
  pinned = !still.matches && innerHeight >= 600;
  [pin, cut, span] = wide ? [2.35, 1, .8] : [1.85, .8, .7];
  line.classList.toggle('pinned', pinned);
  line.style.setProperty('--T', pin);
  const room = pinned ? Math.min(wrap.clientWidth, wrap.clientHeight - parseFloat(getComputedStyle(wrap).paddingTop) * 2 - wrap.lastElementChild.offsetHeight - 14, stage.offsetHeight * .72) : Math.min(wrap.clientWidth, 560);
  const cell = Math.max(8, Math.floor(room / 16));
  line.style.setProperty('--cell', cell + 'px');
  line.style.setProperty('--spine', (1.3 / cell).toFixed(4));
  plot.style.translate = '';
  const at = plot.getBoundingClientRect(), frame = stage.getBoundingClientRect(), x = at.left - frame.left, y = at.top - frame.top;
  plot.style.translate = `${Math.round(x) - x}px ${Math.round(y) - y}px`;
  measureWords();
  measureDest();
  if (detail.open) {
    fitPoster();
    paintPoster();
  }
  paintWords(posterWords, W.at);
  paintWords(indexWords, W.at);
  if (!pinned) paintLine();
  scrolled(true);
}
addEventListener('scroll', scrolled, {passive: true});
addEventListener('resize', layout);
still.addEventListener('change', layout);
document.fonts.ready.then(layout);
for (const node of document.querySelectorAll('[data-count]')) node.textContent = iconFamily.length * (node.dataset.count || 1);
composePoster(false);
filterGrid();
measureWords();
setWork(workIcon);
layout();
