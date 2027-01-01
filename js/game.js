{
const $ = id => document.getElementById(id), F = FARM, T = 16; let W = 48, H = 36;
const low = s => s[0].toLowerCase() + s.slice(1), touch = matchMedia('(pointer:coarse)').matches;
const SEASON = ['Spring', 'Summer', 'Autumn', 'Winter'], seasonOf = month => [3, 3, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3][month]; // month 0 = January
let season = seasonOf(new Date().getMonth());
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const ttl = s => esc(s).replace(/ (\S{1,3})$/, '\u00a0$1').replace(/[\w]+-[\w-]+/g, '<span class="nb">$&</span>'); // titles that wrap well
const view = $('view'), cx = view.getContext('2d');

// ═══ The map. Units are 16px tiles: [x, y, width, height] ═══════════════════
const PATHS = [[2, 11, 42, 2], [8, 9, 1.4, 3], [15.3, 9, 1.4, 3], [21.5, 11, 2, 20], [10, 29, 21, 2], [22, 23, 7, 1.6], [35.5, 9, 2.4, 3], [14, 12, 1, 4.6], [12, 16, 5, 5], [14, 20.5, 1, 4], [16.6, 18, 5.4, 1], [25, 12, 4.4, 4.4], [40, 12, 1.6, 5.6], [38.4, 16.4, 5, 1.4]];
const SOILS = [[13, 17, 3, 3], [8, 14, 3, 3], [18, 14, 3, 3], [8, 20, 3, 3], [18, 20, 3, 3]];
const POND = [36, 24, 7.5, 5.2], STAGE = [32, 6, 10, 3];
const grid = fn => Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => fn(x, y)));
let solid = Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) =>
  x < 2 || y < 2 || x > W - 3 || y > H - 3 || Math.hypot((x + .5 - POND[0]) / (POND[2] + .3), (y + .5 - POND[1]) / (POND[3] + .3)) < 1));
const block = (x, y, w = 1, h = 1) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) if (solid[j]?.[i] !== undefined) solid[j][i] = true; };
let props = [];                       // things drawn in depth order: img, x centre, y base (pixels)
const put = (img, tx, ty, o = {}) => { const p = { img, x: tx * T, y: ty * T, ...o }; props.push(p); return p; };
let spots = [];                       // things you can use
const spot = (id, name, verb, rect, use, o = {}) => { const s = { id, name, verb, rect, use, ...o }; spots.push(s); return s; };

for (let y = 24; y < 26; y++) for (let x = 28; x < 31; x++) solid[y][x] = false; // dock
block(5, 6, 7, 3); put(Art.house, 8.5, 9.1); block(14, 7, 4, 2); put(Art.shed, 16, 9.05);
block(4, 26, 5, 3); put(Art.greenhouse, 6.5, 29.1); block(32, 3, 10, 3); put(Art.curtain, 37, 6.2);
block(31, 6); block(42, 6); put(Art.speaker, 31.4, 7.1, { beat: 1 }); put(Art.speaker, 42.6, 7.1, { beat: 1 });
block(12, 9); put(Art.mailbox, 12.6, 10); block(19, 9, 2, 1); put(Art.board, 20, 10); block(25, 8, 2, 1); put(Art.oaks[0], 26, 9, { oak: 1 }); block(22, 9); const treat = put(Art.treats[0], 22.6, 10, { still: 1 });
block(28, 9); put(Art.stump, 28.5, 10); block(14, 22); put(Art.scarecrow, 14.5, 23);
for (let y = 13; y < 24; y++) { block(7, y); put(Art.post, 7.5, y + 1); } for (let x = 8; x < 21; x++) if (x < 13 || x > 15) { block(x, 23); put(Art.fence, x + .5, 24); }
for (const [x, y] of [[4, 12], [21, 13], [30, 12], [21, 22], [20, 28], [31, 28]]) { block(x, y); put(Art.lamp, x + .5, y + 1, { light: 1 }); }
const owl = put(Art.owl, 28.5, 9.55, { z: 8, hop: 1 }), tort = put(Art.tortoise, 11, 28, { hop: 1 }), frog = put(Art.frog, 28.5, 24.2, { hop: 1, z: 20 });
block(10, 27, 2, 1); block(28, 23);
const fox = put(Art.fox, 27, 14.3, { hop: 1 }); block(25, 13, 4, 2); put(Art.stall, 27, 15);
const badger = put(Art.badger, 42.6, 16.3, { hop: 1 }); block(39, 15, 4, 1); put(Art.mapTable, 40.6, 16.1);
SOILS.forEach(b => block(...b));

{ // trees and wildflowers
  const r = Art.rnd(42), kinds = ['cherry', 'green', 'green', 'plum', 'cherry'], leafy = i => n => Art.tree(kinds[i], 11 + i * 7, n);
  const tree = (x, y, i) => put(leafy(i % 5)(0), x + .5, y + 1, { tree: leafy(i % 5) });
  for (let x = 0; x < W; x += 2) { tree(x, 1 + (x % 4 ? .5 : 0), r() * 5 | 0); tree(x + .6, 34.4 + (x % 4 ? .4 : 0), r() * 5 | 0); }
  for (let y = 3; y < H - 1; y += 2) { const o = y % 4 === 1 ? .9 : 0; tree(o - .3, y, r() * 5 | 0); tree(W - .7 - o, y + .5, r() * 5 | 0); }
  for (let y = 0; y < 10; y++) for (let x = 0; x < W + 1; x += 2) tree(x + (y % 2 ? .6 : -.4), 36 + y * 1.6, (x * 3 + y * 7) % 5); // woods past the edge, seen under a phone browser's bar
  for (const [x, y, k] of [[3, 5, 0], [22, 5, 0], [29, 5, 3], [45, 7, 1], [45, 15, 0], [36, 15, 4], [32, 15, 1], [31, 21, 0], [3, 16, 2], [4, 21, 0], [19, 26, 1], [14, 26, 4], [26, 33, 0], [33, 32, 3], [40, 32, 1], [45, 27, 4], [45, 20, 2], [17, 33, 1], [4, 32, 3], [11, 33, 0]]) { tree(x, y, k); block(x, y); }
  for (let i = 0; i < 90; i++) { // iris drifts
    const c = [[29, 18], [25, 26], [34, 14], [5, 24], [24, 18]][i % 5], x = c[0] + (r() - .5) * 4.6, y = c[1] + (r() - .5) * 2;
    if (!solid[y | 0]?.[x | 0]) { const k = r() * 3 | 0; put(Art.irises[k], x, y, { sway: r() * 6, bloom: k }); };
  }
}
const lands = [], land = n => { // the ground for each season, painted once
  if (lands[n]) return lands[n];
  const ground = lands[n] = Art.ground(48, 36, PATHS, SOILS, POND, n);
  // stage floor and dock are flat, so they belong to the ground
  const g = ground.getContext('2d'), deck = (x, y, w, h, a, b, e) => { g.fillStyle = e; g.fillRect(x - 1, y - 1, w + 2, h + 9); g.fillStyle = a; g.fillRect(x, y, w, h); g.fillStyle = b; for (let i = 0; i < w; i += 12) g.fillRect(x + i, y, 1, h); for (let i = 0; i < w; i += 12) for (let j = (i / 12 % 2) * 12 + 6; j < h; j += 24) g.fillRect(x + i, y + j, 12, 1); };
  deck(STAGE[0] * T, STAGE[1] * T, STAGE[2] * T, STAGE[3] * T, '#e0a878', '#c2835a', '#6f3f4e'); g.fillStyle = '#ffd84d'; for (let x = 0; x < 160; x += 10) g.fillRect(STAGE[0] * T + x + 3, 9 * T + 3, 3, 3);
  g.fillStyle = '#e0a878'; g.fillRect(35.6 * T, 9 * T, 36, 9); g.fillStyle = '#c2835a'; g.fillRect(35.6 * T, 9 * T + 4, 36, 1);
  deck(27.6 * T, 23.9 * T, 56, 30, '#c98a5c', '#a56b46', '#6e4538');
  if (n === 3) { g.fillStyle = '#fff'; for (const [x, y, w] of [[442, 382, 20], [470, 410, 14], [452, 405, 8]]) g.fillRect(x, y, w, 2); }
  return ground;
};
let ground = land(season);

// ═══ State ══════════════════════════════════════════════════════════════════
const me = { x: 8.6 * T, y: 11.6 * T, dir: 'down', step: 0, path: null, goal: null, pose: 0, lift: null, hat: 'coat' };
let plots = F.crops.map((c, i) => ({ stage: i ? 0 : 3, dry: true, grow: 0, sown: i === 0 }));
const grow = i => F.crops[i].grows[season]; // what this project is planted as right now
let asked = {}, gifts = new Set(), home = false, doorway = null; // asked: topics covered with each neighbour
let seen = new Set(), caught = new Set(), design = '', clock = 9 * 60, busy = null, dancing = false, party = false, playing = false, now = 0, near = null;
const bits = [];                        // particles
const hens = [[17.5, 27.5], [18.6, 28.4], [21.6, 27.6]].map(([x, y], i) => ({ x: x * T, y: y * T, vx: 0, vy: 0, t: i, left: i % 2 }));
const save = () => ({ x: home ? 8.5 * T : me.x, y: home ? 9.7 * T : me.y, hat: me.hat, design, clock, season, playing, asked, gifts: [...gifts], seen: [...seen], caught: [...caught], plots: plots.map(p => ({ ...p })) });
const store = () => { try { localStorage.setItem('iris-farm', JSON.stringify(save())); } catch {} };
function load(s) {
  if (!s || !Array.isArray(s.plots)) return;
  plots = plots.map((p, i) => s.plots[i] || p); seen = new Set(s.seen); clock = s.clock || clock; if (s.season >= 0) season = s.season | 0; me.hat = okOutfit(s.hat) ? s.hat : WEATHER[season][0]; design = okOutfit(s.design) ? s.design : ''; asked = s.asked || {}; gifts = new Set(s.gifts || []); caught = new Set((s.caught || []).filter(id => F.fishing.fish.some(q => q.id === id)));
  if (free(s.x, s.y)) { me.x = s.x; me.y = s.y; }
}

// ═══ Things to do ═══════════════════════════════════════════════════════════
const GOALS = [['board', 'Read the Notice Board'], ...F.crops.map(c => [c.id, `Harvest: ${c.title}`]), ...Object.entries(F.neighbours).map(([k, n]) => [k, `Talk with ${n.name}`]), ['house', 'Find the Diplomas at Home'], ['photos', 'Open the Photo Album'], ['clues', 'Follow a String on the Skill Board'], ['timeline', 'Turn the Pages of the Calendar'], ['shed', 'Open the Tool Shed'], ['fish', 'Catch a Fish at the Fun Fact Pond'], ['dance', 'Dance on the Stage'], ['mail', 'Check the Mailbox']];
function mark(id) { if (seen.has(id)) return; seen.add(id); count(); store(); }
const count = () => $('count').textContent = `${GOALS.filter(g => seen.has(g[0])).length}/${GOALS.length}`;
const ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

spot('board', 'Notice Board', 'Read', [19, 9, 2, 1], () => card(`<h2>${esc(F.board.title)}</h2><p class="lead">${esc(F.board.lead)}</p>${ul([F.board.points[0], F.hire, ...F.board.points.slice(1)])}`, 'board'));
spot('door', 'House', 'Go into', [8, 8, 1, 1], () => travel(true));
spot('shed', 'Tool Shed', 'Open', [15, 8, 2, 1], () => { card(`<h2>${esc(F.shed.title)}</h2><div class="rows">${F.shed.tools.map(t => `<div class="row"><canvas data-icon="${esc(t.icon)}" width="20" height="18"></canvas><div><h3>${esc(t.name)}</h3>${esc(t.items)}</div></div>`).join('')}</div>`, 'shed'); });
spot('mail', 'Mailbox', 'Open', [12, 9, 1, 1], () => card(`<h2>${esc(F.mail.title)}</h2><p class="lead">${esc(F.mail.lead)}</p><p>${esc(F.hire)}</p><div class="rows">${F.mail.links.map(l => `<a class="btn" style="justify-content:space-between;overflow-wrap:anywhere;text-align:right" href="${esc(l[2])}" ${l[2][0] === '#' ? '' : 'target="_blank" rel="noopener"'}><b>${esc(l[0])}</b><span>${esc(l[1])}</span></a>`).join('')}<button id="bPost" type="button" style="justify-content:space-between"><b>Postcard</b><span>Make one to keep</span></button><button id="bLetter" type="button" style="justify-content:space-between"><b>Welcome Letter</b><span>Read it again</span></button></div>`, 'mail') || ($('bLetter').onclick = () => { shut(); letter(); }, $('bPost').onclick = () => { shut(); postcard(); }));
spot('scarecrow', 'Scarecrow', 'Ask', [14, 22, 1, 1], () => talk(Art.scarecrow, 'Scarecrow', 'Head of crop security', ['Sow, water, wait a moment, water again, then pick. Every crop here is one of Iris\'s projects.', 'I have never caught a crow. The crows say I am very approachable.']));
F.crops.forEach((c, i) => spot(c.id, c.grows[season].name, '', SOILS[i], () => farm(i), { plot: i }));
spot('treat', 'Treat', 'Look at', [22, 9, 1, 1], () => toast(['Spring flowers, in a barrel. The bees have already found it.', 'Watermelon in the shade. One slice is missing. The frog looks innocent.', 'Pumpkins! The big one is smiling at you.', 'A snowman in your hat and scarf. It has better posture than you.'][season]));
const treatSpot = spots.at(-1);
const nb = { owl: [owl, [28, 9, 1, 1]], fox: [fox, [25, 13, 4, 2]], badger: [badger, [39, 15, 4, 1]], tortoise: [tort, [10, 27, 2, 1]], frog: [frog, [28, 23, 1, 1]] };
for (const k in nb) spot(k, F.neighbours[k].name, 'Talk to', nb[k][1], () => chat(k), { prop: nb[k][0] });
spot('fish', F.fishing.title, 'Fish in', [31, 24, 1, 2], fish);
block(25, 22, 3, 1); put(Art.pondSign, 26, 23.3); spot('sign', 'Sign', 'Read the', [25, 22, 3, 1], () => toast(F.fishing.sign));
spot('dance', 'Stage', 'Dance', STAGE, dance, { zone: 1 });

// ── Inside the house: a second small map, swapped in when Iris walks through the door
const outside = { W, H, solid, props, spots, ground };
W = 22; H = 12; const MID = W / 2; solid = grid((x, y) => x < 1 || x > W - 2 || y < 3 || y > 10); props = []; spots = []; ground = Art.room(W, H);
solid[11][MID - 1] = solid[11][MID] = false;
F.house.schools.forEach((c, i) => put(Art.diploma(c.color), 5.2 + i * 1.8, 2.25)); block(1, 3, 3, 1); put(Art.desk, 2.6, 4.1);
block(10, 3, 4, 1); put(Art.shelf, 12, 3.95); block(W - 3, 3, 2, 1); put(Art.wardrobe, W - 2, 4); put(Art.calendar, 8.9, 2.3); block(1, 7, 3, 3); put(Art.bed, 2.6, 9.9);
block(W - 3, 7, 2, 1); put(Art.gramophone, W - 2, 8); block(W - 2, 10); put(Art.plant, W - 1.7, 10.9); block(MID + 3, 8);
block(6, 6, 2, 1); put(Art.album, 7, 7.1);
const cat = put(Art.cat, MID + 3.5, 8.9);
const pane = Art.mk(30, 28); put(pane, 15.35, 2.45, { live: 1 }); put(Art.clues, 17.4, 2.35);
// the window shows the real season and hour outside
function outlook() {
  const g = pane.getContext('2d'), h = clock / 60, dark = h < 5.5 || h >= 20, dim = !dark && (h < 7.5 || h >= 17.5), P = (c, x, y, w, k) => { g.fillStyle = c; g.fillRect(x, y, w, k); };
  g.imageSmoothingEnabled = false; P('#8a5140', 0, 0, 30, 28); P('#c98a5c', 1, 1, 28, 24); g.save(); g.beginPath(); g.rect(3, 3, 24, 20); g.clip();
  P(dark ? '#2a1f5c' : dim ? '#f7a888' : season === 3 ? '#cfe0ee' : '#9fdcf0', 3, 3, 24, 20); if (dark) for (let i = 0; i < 9; i++) P('#fff', 4 + i * 37 % 22, 4 + i * 23 % 9, 1, 1); P(dark ? '#f4efcf' : '#ffe27a', 21, 5, 4, 4);
  P(['#8fcf74', '#6cb45c', '#c9a64f', '#f4f8ff'][season], 3, 18, 24, 5); const t = Art.oaks[season], w = 17, k = w / t.width * t.height; g.drawImage(t, 5, 21 - k, w, k);
  if (dark) { g.globalAlpha = .4; P('#1b1440', 3, 10, 24, 13); g.globalAlpha = 1; }
  if (season !== 1 && !calm) for (let i = 0; i < 9; i++) P(['#ffb9d2', '', '#f07b4a', '#fff'][season], 3 + (i * 29 + now * (season === 3 ? 2 : 5)) % 24 | 0, 3 + (i * 17 + now * 7) % 20 | 0, 1, 1);
  g.restore(); P('#c98a5c', 14, 3, 2, 20); P('#c98a5c', 3, 12, 24, 1); P('#6e4538', 0, 25, 30, 3); P('#e8b98a', 0, 25, 30, 1);
}
spot('cv', 'Desk', 'Read the résumé on the', [1, 3, 3, 1], () => location.hash = 'resume');
spot('house', 'Diplomas', 'Look at', [4.4, 2, 2.6, 1], () => card(`<h2>${esc(F.house.title)}</h2><div class="rows">${F.house.schools.map(s => `<div class="dip"><i style="background:${esc(s.color)}"></i><h3>${esc(s.name)}</h3><p style="margin:6px 0 0">${esc(s.degree)}</p><span class="sub">${esc(s.dates)}</span></div>`).join('')}</div>`, 'house'));
spot('shelf', 'Collection', 'Look at', [10, 3, 4, 1], () => collection());
// Work cards: what each job or project was about, earned by finishing it
const fishOf = id => F.fishing.fish.find(q => q.id === id), hasCard = id => fishOf(id) ? caught.has(id) : nb[id] ? gifts.has(F.neighbours[id].gift.id) : seen.has(id), cardIds = [...Object.keys(F.work.cards), ...F.crops.map(c => c.id)], allIds = [...cardIds, ...F.fishing.fish.map(q => q.id)];
const keepOf = id => F.neighbours[id].gift;
const keepRow = id => { const k = keepOf(id); return `<div class="keep"><canvas data-gift="${esc(k.id)}" width="16" height="16"></canvas><p><b>${esc(k.name)}</b>${esc(k.about)}</p></div>`; };
const backTo = () => { const b = $('toAll'); if (b) b.onclick = () => { shut(); collection(); }; };
function workCard(k, fresh) {
  const W = F.work, w = W.cards[k], n = F.neighbours[k];
  card(`${fresh ? `<p class="new">${esc(W.earned)}</p>` : ''}<div class="wcard"><div class="top"><canvas class="face" width="34" height="34"></canvas><div><h2>${ttl(w.org)}</h2><span class="sub">${esc(w.role)}<br>${esc(w.when)}</span></div><div class="stamp${fresh ? ' fresh' : ''}"><canvas data-gift="${esc(n.gift.id)}" width="16" height="16"></canvas><b>${esc(W.stamp)}</b></div></div><p class="lead">${esc(w.about)}</p>${w.facts ? `<div class="facts" style="grid-template-columns:repeat(${w.facts.length},1fr)">${w.facts.map(f => `<div><strong>${esc(f[0])}</strong>${esc(f[1])}</div>`).join('')}</div>` : ''}<h3>${esc(W.did)}</h3>${ul(w.did)}<h3>${esc(W.used)}</h3><div class="tags">${w.used.map(s => `<span>${esc(s)}</span>`).join('')}</div></div>${keepRow(k)}<div class="flip"><button id="toAll" type="button">See the Collection (${allIds.filter(hasCard).length} of ${allIds.length})</button></div>`);
  const im = nb[k][0].img, c = $('card').querySelector('.face').getContext('2d'); c.drawImage(im, 17 - im.width / 2 | 0, 34 - Math.min(34, im.height)); backTo(); if (fresh) setTimeout(() => Sound.fx('plant'), calm ? 0 : 420);
}
function cropCard(i, all) {
  const c = F.crops[i], g = grow(i);
  card(`<div class="crop"><canvas data-crop="${esc(g.art)}" width="18" height="30"></canvas><div><h2>${ttl(c.title)}</h2><span class="sub">${esc(g.why)}</span></div></div><p class="lead">${esc(c.plain)}</p><p>${esc(c.lead)}</p>${c.parts ? `<div class="parts">${c.parts.map(q => `<section><h3>${esc(q.name)}</h3><div class="facts"><div><strong>${esc(q.num)}</strong>${esc(q.label)}</div></div><p>${esc(q.text)}</p></section>`).join('')}</div>` : `<div class="facts">${c.facts.map(f => `<div><strong>${esc(f[0])}</strong>${esc(f[1])}</div>`).join('')}</div>`}${c.link ? `<div class="flip"><a class="btn main" href="${esc(c.link[1])}" target="_blank" rel="noopener">${esc(c.link[0])}</a></div>` : ''}${ul(c.points)}<div class="flip"><button id="toAll" type="button">See the Collection (${allIds.filter(k => hasCard(k) || k === c.id).length} of ${allIds.length})</button></div>`, c.id); backTo();
}
const fishPic = () => $('card').querySelectorAll('[data-fish]').forEach(c => c.getContext('2d').drawImage(Art.fish(fishOf(c.dataset.fish)), 0, 0));
const toAll = () => `<div class="flip"><button id="toAll" type="button">See the Collection (${allIds.filter(hasCard).length} of ${allIds.length})</button></div>`;
function fishCard(f, fresh) {
  const all = F.fishing.fish, pic = q => `<canvas data-fish="${esc(q.id)}" width="28" height="20"></canvas>`;
  card(`<p class="new">${esc(F.fishing.title)}</p><h2>${esc(f.name)}</h2><div class="catch">${pic(f)}<p class="lead">${esc(f.fact)}</p></div>${fresh ? `<h3>Your Catch: ${caught.size} of ${all.length}</h3><div class="tank">${all.map(q => caught.has(q.id) ? `<div>${pic(q)}${esc(q.name)}</div>` : `<div class="none">${q.night ? '? At night' : '?'}</div>`).join('')}</div>` : ''}${toAll()}`); fishPic(); backTo();
}
function collection() {
  const W = F.work, got = cardIds.filter(hasCard), num = ids => `<small>${ids.filter(hasCard).length} of ${ids.length}</small>`, jobs = Object.keys(W.cards), crops = F.crops.map(c => c.id), fishes = F.fishing.fish, slot = id => { const job = W.cards[id], i = F.crops.findIndex(c => c.id === id), have = hasCard(id), art = job ? `<canvas data-gift="${esc(keepOf(id).id)}" width="16" height="16"></canvas>` : `<canvas data-crop="${esc(grow(i).art)}" width="18" height="30"></canvas>`, where = job ? `Visit ${F.neighbours[id].name}` : `Grow the ${grow(i).name}`;
    return `<button type="button" class="slot${have ? '' : ' none'}" data-id="${esc(id)}">${art}<b>${have ? ttl(job ? job.org.split(',')[0] : F.ideas.cards.crops.find(c => c.id === id).name) : '?'}</b><small>${esc(!have ? where : job ? keepOf(id).name : F.crops[i].plain)}</small></button>`; };
  card(`<h2>${esc(W.title)}: ${allIds.filter(hasCard).length} of ${allIds.length}</h2><p>${esc(W.lead)}</p>${got.length === cardIds.length ? `<p class="lead sum">${esc(W.sum)}</p>` : ''}<div class="cabinet"><h3>${esc(W.jobs)} ${num(jobs)}</h3><div class="slots">${jobs.map(slot).join('')}</div></div><h3>${esc(W.crops)} ${num(crops)}</h3><div class="cards">${crops.map(slot).join('')}</div><h3>${esc(W.fish)} ${num(fishes.map(q => q.id))}</h3><div class="tank pick">${fishes.map(q => caught.has(q.id) ? `<button type="button" data-id="${esc(q.id)}"><canvas data-fish="${esc(q.id)}" width="28" height="20"></canvas>${esc(q.name)}</button>` : `<button type="button" class="none" data-id="${esc(q.id)}" aria-label="Not caught yet. Go to the pond">${q.night ? '? At night' : '?'}</button>`).join('')}</div>`); fishPic();
  $('card').classList.add('wide'); $('card').querySelectorAll('.slot,.pick button').forEach(b => b.onclick = () => { const id = b.dataset.id, f = fishOf(id); shut(); if (!hasCard(id)) return visit(f ? 'fish' : id); if (f) return fishCard(f); W.cards[id] ? workCard(id) : cropCard(F.crops.findIndex(c => c.id === id)); });
}
spot('photos', 'Photo Album', 'Open', [6, 6, 2, 1], () => album());
spot('window', 'Window', 'Look out of', [14.4, 2, 1.9, 1], () => { const h = clock / 60; toast(F.window[h >= 19 || h < 6 ? 'night' : 'day'][season]); });
spot('clues', 'Skill Board', 'Look at', [16.5, 2, 1.9, 1], () => ideas());
function ideas() { // skills in the middle, jobs on the left, projects on the right, red string between them
  const I = F.ideas, cards = [...I.cards.jobs, ...I.cards.crops], node = c => `<div class="node" data-id="${esc(c.id)}"><button type="button" aria-pressed="false"><canvas width="30" height="34"></canvas><span><b>${ttl(c.name)}</b><small>${esc(c.about)}</small></span></button><button type="button" class="go" hidden>${nb[c.id] ? `Visit ${esc(F.neighbours[c.id].name)}` : 'Walk to this Crop'}</button></div>`;
  card(`<h2>${esc(I.title)}</h2><p>${esc(I.lead)}</p><div class="web"><section class="mid"><h3>${esc(I.skills)}</h3>${I.threads.map((t, i) => `<button type="button" class="skill" data-n="${i}" aria-pressed="false"><b>${ttl(t.skill)}</b><small>${esc(t.tools)}</small></button>`).join('')}</section><section class="lft"><h3>${esc(I.jobs)}</h3>${I.cards.jobs.map(node).join('')}</section><section class="rgt"><h3>${esc(I.crops)}</h3>${I.cards.crops.map(node).join('')}</section><svg aria-hidden="true"></svg></div>`, 'clues', () => removeEventListener('resize', draw));
  $('card').classList.add('board'); const web = $('card').querySelector('.web'), svg = web.querySelector('svg'), skills = [...web.querySelectorAll('.skill')], nodes = [...web.querySelectorAll('.node')]; let pairs = [];
  nodes.forEach((d, i) => { const im = picture(cards[i].id); d.querySelector('canvas').getContext('2d').drawImage(im, 15 - im.width / 2 | 0, 34 - im.height); });
  const draw = () => { const o = web.getBoundingClientRect(); svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
    svg.innerHTML = pairs.map(([s, d]) => { const a = s.getBoundingClientRect(), b = d.getBoundingClientRect(), left = b.left < a.left, x1 = (left ? a.left : a.right) - o.left, x2 = (left ? b.right : b.left) - o.left, y1 = a.top + a.height / 2 - o.top, y2 = b.top + b.height / 2 - o.top, m = (x1 + x2) / 2; return `<path pathLength="1" d="M${x1} ${y1}C${m} ${y1 + 10} ${m} ${y2 + 10} ${x2} ${y2}"/><circle cx="${x1}" cy="${y1}" r="5"/><circle cx="${x2}" cy="${y2}" r="5"/>`; }).join(''); };
  const set = (el, on, text) => { el.classList.toggle('on', on); el.querySelector('small').textContent = text; };
  const reset = () => { skills.forEach((b, i) => { b.setAttribute('aria-pressed', false); set(b, false, I.threads[i].tools); }); nodes.forEach((d, i) => { d.firstChild.setAttribute('aria-pressed', false); d.lastChild.hidden = true; set(d, false, cards[i].about); }); Sound.fx('open'); };
  const bySkill = n => { reset(); web.dataset.by = 'skill'; const w = I.threads[n].where; skills[n].setAttribute('aria-pressed', true); skills[n].classList.add('on'); pairs = []; nodes.forEach((d, i) => { const t = w[cards[i].id]; if (t) { set(d, true, t); pairs.push([skills[n], d]); } }); web.querySelectorAll('.lft,.rgt').forEach(s => s.classList.toggle('none', !s.querySelector('.on'))); draw(); };
  const byCard = k => { reset(); web.dataset.by = 'card'; nodes[k].firstChild.setAttribute('aria-pressed', true); nodes[k].classList.add('on'); nodes[k].lastChild.hidden = false; pairs = []; skills.forEach((b, i) => { const t = I.threads[i].where[cards[k].id]; if (t) { set(b, true, t); pairs.push([b, nodes[k]]); } }); draw(); if (innerWidth <= 760) web.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); };
  skills.forEach((b, i) => b.onclick = () => bySkill(i)); nodes.forEach((d, i) => { d.firstChild.onclick = () => byCard(i); d.lastChild.onclick = () => { shut(); visit(cards[i].id); }; });
  addEventListener('resize', draw); bySkill(0); document.fonts.ready.then(() => web.isConnected && draw());
}
function album() { // two pages side by side, one on a phone
  const n = F.photos.length, blank = n % 2 ? '<figure class="blank"><p>Room for the next one.</p></figure>' : '';
  card(`<h2>Photo Album</h2><div id="reel" tabindex="0" aria-label="Photo album, ${n} photos">${F.photos.map((p, i) => `<figure><div><img src="${esc(p.src)}" alt="${esc(p.alt)}" loading="lazy"></div><figcaption>${esc(p.alt)}</figcaption><small>${i + 1}</small></figure>`).join('')}${blank}</div><div class="flip"><button id="prev" type="button">Back</button><button id="fwd" type="button">Turn the Page</button></div>`, 'photos');
  $('card').classList.add('book');
  const reel = $('reel'), move = d => reel.scrollBy({ left: d * reel.clientWidth, behavior: calm ? 'auto' : 'smooth' }), ends = () => { $('prev').disabled = reel.scrollLeft < 4; $('fwd').disabled = reel.scrollLeft > reel.scrollWidth - reel.clientWidth - 4; };
  $('prev').onclick = () => move(-1); $('fwd').onclick = () => move(1); reel.onscroll = ends; ends();
  reel.onkeydown = e => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); move(d); } };
}
spot('timeline', 'Calendar', 'Open', [8.2, 2, 1.4, 1], () => timeline());
const LOOKS = [['straw', 'Farm Attire'], ['cap', 'Graduation Gown'], ['dance', 'Stage Dress']];
const WEATHER = [['spring', 'Spring Blossoms'], ['summer', 'Summer Sundress'], ['autumn', 'Autumn Knitwear'], ['coat', 'Winter Coat']]; // put on by itself when the season turns
const DS = F.design, okOutfit = h => [...LOOKS, ...WEATHER].some(l => l[0] === h) || /^my-[0-3]-[0-4]-[0-3]-\d-\d$/.test(h);
function wear(h) { me.hat = h; act('up', .6); Sound.fx('grow'); burst([me.x, me.y - 14], 14, ['#fff', '#ffd84d', '#d9c6f7'], 40, -20); store(); }
spot('wardrobe', 'Wardrobe', 'Open', [W - 3, 3, 2, 1], () => {
  const looks = [WEATHER[season], ...LOOKS, ...(design ? [[design, DS.mine]] : [])];
  card(`<h2>What to Wear?</h2><div class="looks">${looks.map(([k, n]) => `<button type="button" data-look="${esc(k)}" aria-pressed="${me.hat === k}"><canvas data-hero="${esc(k)}" width="24" height="34"></canvas>${esc(n)}</button>`).join('')}</div><div class="studio"><p>${esc(DS.invite)}</p><button id="sew" class="main" type="button">${esc(design ? DS.edit : DS.open)}</button></div>`);
  $('card').querySelectorAll('[data-look]').forEach(b => b.onclick = () => { shut(); wear(b.dataset.look); }); $('sew').onclick = () => { shut(); atelier(); };
});
function atelier() { // every choice is an index: cut, hat, pattern, color, accent
  let v = design ? design.split('-').slice(1).map(Number) : [2, 2, 2, 1, 9], turn = 0; const dyes = Art.DYE.map((c, i) => [DS.colors[i], c]), sets = [['Style', DS.cuts], ['On Your Head', DS.hats], ['Pattern', DS.patterns], ['Color', dyes], ['Second Color', dyes]];
  card(`<h2>${esc(DS.title)}</h2><div class="sew"><div class="fit"><canvas width="34" height="42" role="img"></canvas><p id="label" aria-live="polite"></p><button id="dice" type="button">Surprise Me</button></div><div>${sets.map(([t, o], k) => `<fieldset class="${k > 2 ? 'dyes' : ''}"><legend>${t}</legend>${o.map((x, i) => k > 2 ? `<button type="button" data-k="${k}" data-i="${i}" aria-label="${esc(x[0])}" title="${esc(x[0])}" style="background:${x[1]}"></button>` : `<button type="button" data-k="${k}" data-i="${i}">${esc(x)}</button>`).join('')}</fieldset>`).join('')}</div></div><div class="flip"><button id="wear" class="main" type="button">Wear It</button></div>`, null, () => clearInterval(spin));
  $('card').classList.add('wide'); const cv = $('card').querySelector('.fit canvas'), all = [...$('card').querySelectorAll('[data-k]')], code = () => 'my-' + v.join('-');
  const paint = () => { const g = cv.getContext('2d'), im = Art.hero(['down', 'right', 'up', 'left'][(turn >> 2) % 4], calm ? 0 : [0, 1, 0, 2][turn % 4], calm ? 'rest' : ['rest', 'swingA', 'rest', 'swingB'][turn % 4], code()); g.fillStyle = '#f7dce8'; g.fillRect(0, 0, 34, 42); g.fillStyle = '#e8b9cf'; g.fillRect(0, 34, 34, 8); g.fillStyle = '#ffffffaa'; g.fillRect(4, 34, 26, 4); g.drawImage(im, 5, 3); };
  const show = () => { all.forEach(b => b.setAttribute('aria-pressed', v[b.dataset.k] === +b.dataset.i)); $('label').textContent = `${DS.colors[v[3]]} ${v[2] ? DS.patterns[v[2]] + ' ' : ''}${DS.cuts[v[0]]}`; cv.setAttribute('aria-label', $('label').textContent); paint(); };
  all.forEach(b => b.onclick = () => { v[b.dataset.k] = +b.dataset.i; turn = 0; Sound.fx('open'); show(); });
  $('dice').onclick = () => { const R = k => Math.random() * k | 0; v = [R(4), R(5), R(4), R(10), 0]; do v[4] = R(10); while (v[4] === v[3]); Sound.fx('open'); show(); };
  $('wear').onclick = () => { design = code(); shut(); wear(design); toast(DS.praise[v[0]]); };
  const spin = setInterval(() => { if (!cv.isConnected) return clearInterval(spin); if (!calm) { turn++; paint(); } }, 220); show();
}
spot('bed', 'Bed', 'Sleep in', [1, 7, 3, 3], () => wipe(() => { const h = clock / 60, night = h >= 19 || h < 6; clock = (night ? 7 : 20) * 60; if (night) setSeason((season + 1) % 4); toast(night ? `Good morning. You slept so well that it is ${SEASON[season].toLowerCase()}.` : 'You napped until evening. The fireflies are out.'); store(); }));
spot('music', 'Gramophone', 'Switch', [W - 3, 7, 2, 1], () => { sound(!Sound.on); toast(Sound.on ? 'Music on.' : 'Music off.'); });
spot('cat', 'Cat', 'Pet', [MID + 3, 8, 1, 1], () => { if (cat.love > now) return; cat.love = now + 1.6; Sound.fx('meow'); toast('The cat allows it.'); });
const inside = { W, H, solid, props, spots, ground };
function setSeason(n, quiet) {
  if (n !== season && me.hat !== design) me.hat = WEATHER[n][0]; // a visitor's own design stays on
  season = n; Sound.season(n); outside.ground = land(n); if (!home) ground = outside.ground;
  for (const p of outside.props) {
    if (p.tree) p.img = p.tree(n); else if (p.oak) p.img = Art.oaks[n]; else if (p === treat) p.img = Art.treats[n];
    else if (p.bloom !== undefined) { p.img = n === 3 ? Art.irises[0] : Art.blooms[n][p.bloom]; p.off = n === 3; }
    else if (!p.hop) { p.bare ||= p.img; p.img = n === 3 ? (p.white ||= Art.snow(p.bare)) : p.bare; }
  }
  treatSpot.name = ['Flower Barrel', 'Picnic', 'Pumpkins', 'Snowman'][n]; plots.forEach((_, i) => outside.spots.find(s => s.plot === i).name = grow(i).name);
  if (!quiet) store();
}
const enter = s => ({ W, H, solid, props, spots, ground } = s); enter(outside);
function travel(inn) {
  wipe(() => {
    home = inn; enter(inn ? inside : outside); me.path = me.goal = null; bits.length = 0; keys.clear();
    const x = (inn ? MID : 8.5) * T, y = (inn ? 10.6 : 9.8) * T, d = inn ? -1 : 1; me.x = x; me.y = y - (shutter ? d * 9 : 0); me.dir = inn ? 'up' : 'down'; if (shutter) shutter.x = x; store();
  }, inn ? -1 : 1, (inn ? 8.5 : MID) * T);
}
// a short fade; walk is -1 or 1 when Iris steps up or down through a doorway
let shutter = null; function wipe(mid, walk = 0, x = 0) { if (calm) return mid(); busy = 'wipe'; near = null; me.path = null; shutter = { t: 0, mid, walk, x }; }

const VERB = p => !p.sown ? 'Sow the' : p.grow > 0 ? 'Watch the' : p.stage < 3 ? 'Water the' : 'Harvest the';
function farm(i) {
  const p = plots[i], c = F.crops[i], b = SOILS[i], mid = [(b[0] + 1.5) * T, (b[1] + 1.5) * T];
  face(...mid);
  if (!p.sown) { p.sown = true; p.stage = 0; Sound.fx('plant'); act('out', .45); burst(mid, 14, ['#8a5a44', '#e8c98f'], 30); }
  else if (p.grow > 0) { toast('Growing. Give it a second.'); }
  else if (p.stage < 3) { Sound.fx('water'); act('out', .8); p.dry = false; p.grow = 1.7; burst(mid, 34, ['#8fd8ff', '#d5f6ff', '#5cc0d8'], 34, -20); }
  else {
    Sound.fx('harvest'); me.dir = 'down'; const g = grow(i); me.lift = Art.crops(g.art, 3); act('up', 1.5); burst(mid, 26, ['#ffd84d', '#fff', '#ff9cc4'], 50, -40);
    busy = 'lift';
    setTimeout(() => { busy = null; me.lift = null; plots[i] = { stage: 0, dry: true, grow: 0, sown: false };
      cropCard(i);
    }, calm ? 300 : 1300);
  }
  store();
}
// Lights and sparkles for each dance style; the steps and costumes are in dancer.js
const STYLES = {
  choreo: { lights: ['120,170,255', '255,220,110', '120,230,255'], bits: ['#ffd84d', '#8fb4ff', '#fff'], crew: 1 },
  jazz: { lights: ['255,150,40', '255,60,150', '255,240,90'], bits: ['#f07b4a', '#ffd84d', '#ff5f9e'] },
  silk: { lights: ['143,240,224', '255,220,150', '255,190,215'], bits: ['#ffb9d2', '#ffe0ea', '#8ff0e0'] },
  swag: { lights: ['110,255,150', '80,150,255', '200,255,80'], bits: ['#9be86a', '#8ff0e0', '#ffd84d'] },
  kpop: { lights: ['90,200,255', '255,255,255', '200,90,255'], bits: ['#5fd0ff', '#d9c6f7', '#fff'], crew: 2 },
  heels: { lights: ['255,40,90', '170,70,255', '255,90,160'], bits: ['#ff5f7e', '#c9b0f5', '#fff'] },
};
function drawDance(beat) {
  const D = Dancer.at(dancing, beat, { slow: calm }), put = (d, x, y) => { shadow(x | 0, y | 0, d.up > 3 ? 6 : 9); cx.drawImage(d.img, Math.round(x - Dancer.ox), Math.round(y - d.up - Dancer.gy)); };
  me.sx = D.x; me.sy = D.y;
  if (STYLES[dancing].crew === 2) { // four on stage, like the real video; the fourth crosses behind, and one phrase ripples outwards
    const k = calm ? 0 : beat % 16, rip = k % 8 >= 4 && k % 8 < 6 ? .25 : .03, far = Math.max(-1, Math.min(1, Math.sin(k / 16 * 6.283) * 4)) * 46;
    for (const [x, y, w, n] of [[far, -11, 0, 2], [-23, -5, 1, 1], [23, -5, 2, 1]]) put(Dancer.at(dancing, beat - (calm ? 0 : rip * n), { slow: calm, who: w }), me.x + D.x + x, me.y + y);
  } else if (STYLES[dancing].crew) { const k = calm ? 0 : beat % 16, gap = 25 + 9 * Math.min(1, Math.max(0, Math.sin((k - 4) / 16 * 6.283) * 2)); for (const s of [-1, 1]) put(Dancer.at(dancing, beat - (calm ? 0 : .04), { slow: calm, who: s < 0 ? 1 : 2 }), me.x + D.x + s * gap, me.y + D.y - 5); }
  if (D.sleeves) sleeves(me.x + D.x, me.y + D.y - D.up, D.hands);
  put(D, me.x + D.x, me.y + D.y);
}
function sleeves(x, y, hands) { // long silk that trails from both hands
  hands.forEach(([hx, hy], n) => { const s = n ? 1 : -1, high = hy < -18, k = calm ? 0 : now * 2.6, out = Math.abs(hx) < 5 ? .5 : 1; let px = x + hx, py = y + hy;
    for (let i = 0; i < 17; i++) { const q = i / 16, X = px + s * i * 2.1 * out, Y = py + Math.sin(k + i * .5 + s) * q * 7 + q * q * (high ? 26 : 9) - (high ? Math.sin(q * 3.1) * 9 : Math.sin(q * 3.1) * 3); cx.fillStyle = i > 13 ? '#ff9cc4' : i % 4 ? '#ffffff' : '#d8f5f1'; cx.fillRect(X - 1 | 0, Y - 1 | 0, 3, i > 13 ? 3 : 4); } });
}
let danceTalkT = 0;
function dance() { // on the stage: pick a style, or watch the real thing
  if (dancing) return stopDance();
  who = [Art.hero('down', 0, 'up', me.hat), F.dance.name, F.dance.lab]; Sound.fx('open');
  choose(F.dance.ask, [...Object.entries(F.dance.styles).map(([id, name]) => [name, () => { hush(); perform(id); }]), [F.dance.watch, () => { hush(); watch(); }], ['See you later', () => { hush(); check(); }]]);
}
function perform(id) {
  dancing = id; me.path = null; me.dir = 'down'; me.x = 37 * T; me.y = 8 * T; Sound.play(id); toast(F.dance.styles[id]); puff(id); if (!seen.has('dance')) danceTalkT = now + 5;
}
function watch(first) { // links to the real videos; a style that was just danced comes first
  const vs = F.videos.map((v, i) => ({ ...v, i })).sort((a, b) => (b.style === first) - (a.style === first) || a.i - b.i);
  card(`<h2>${esc(F.dance.watchTitle)}</h2><p>${esc(F.dance.watchLead)}</p><div class="reels">${vs.map(v => `<a class="btn" href="${esc(v.url)}" target="_blank" rel="noopener"><canvas width="44" height="40"></canvas><span>${esc(v.title || (v.style ? F.dance.styles[v.style] : `Dance ${v.i + 1}`))}${v.year ? `<small>${esc([v.title && F.dance.styles[v.style], v.year].filter(Boolean).join(', '))}</small>` : ''}</span><i aria-hidden="true">▶</i></a>`).join('')}</div><p class="sub" style="margin:12px 0 0">Videos open on YouTube.</p>`);
  $('card').querySelectorAll('.reels canvas').forEach((c, i) => { const v = vs[i], id = v.style || Object.keys(STYLES)[v.i % 6], S = STYLES[id], d = Dancer.at(id, ({ choreo: 13.9, jazz: 3.9, silk: 1.9, swag: 10.9, heels: 5.9, kpop: 0.9 })[id] / Dancer.rate(id)), q = c.getContext('2d'); q.fillStyle = '#2d1b48'; q.fillRect(0, 0, 44, 40); q.fillStyle = `rgba(${S.lights[v.i % 3]},.35)`; q.beginPath(); q.moveTo(20, 0); q.lineTo(24, 0); q.lineTo(38, 40); q.lineTo(6, 40); q.fill(); q.fillStyle = '#c2835a'; q.fillRect(0, 35, 44, 5); q.drawImage(d.img, 22 - Dancer.ox, 37 - Dancer.gy); });
}
function puff(id) { if (!calm) for (let i = 0; i < 22; i++) { const a = i / 22 * 6.283; bits.push({ x: me.x, y: me.y - 16, vx: Math.cos(a) * (24 + i % 3 * 9), vy: Math.sin(a) * (24 + i % 3 * 9), t: .7, glow: 1, c: STYLES[id].bits[i % 3] }); } }
function stopDance() { puff(dancing); dancing = false; danceTalkT = 0; Sound.play('farm'); if (party && !seen.has('postcard')) { seen.add('postcard'); store(); postcard(); } }

// Fishing: cast, wait for the float to go under, then pull
let cast = null;
function fish() { busy = 'fish'; near = null; me.path = null; me.dir = 'right'; me.x = 30.4 * T; me.y = 25.7 * T; keys.clear(); cast = { bite: now + 1.5 + Math.random() * 2.3, x: 33.6 * T, y: 25.4 * T }; Sound.fx('plant'); }
function pull() {
  if (!cast) return; const on = now >= cast.bite; cast = null; busy = null; if (!on) return toast(F.fishing.early);
  const h = clock / 60, rest = F.fishing.fish.filter(f => !caught.has(f.id)), left = rest.filter(f => !f.night || h >= 19 || h < 6); burst([33 * T, 25.2 * T], 16, ['#8fd8ff', '#fff'], 40, -40); mark('fish');
  if (!left.length) { Sound.fx('grow'); toast(rest.length ? F.fishing.dark : F.fishing.extra[Math.random() * F.fishing.extra.length | 0]); return check(); }
  const f = left[Math.random() * left.length | 0]; caught.add(f.id); store(); Sound.fx('harvest'); me.dir = 'down'; me.lift = Art.fish(f); act('up', 1.3); busy = 'lift';
  setTimeout(() => { busy = null; me.lift = null; fishCard(f, true); }, calm ? 300 : 1200);
}

// The postcard: a small scene made from what this visitor did, with room for a name
async function postcard() {
  const C = F.postcard, met = Object.keys(nb).filter(k => asked[k] === 'done'), picked = F.crops.filter(c => seen.has(c.id)), sc = Art.mk(336, 150), g = sc.getContext('2d'), h = clock / 60, dark = h < 5.5 || h >= 20, P = (c, x, y, w, k) => { g.fillStyle = c; g.fillRect(x, y, w, k); };
  P(dark ? '#2a1f5c' : ['#ffd9e6', '#9fdcf0', '#ffd9a8', '#cfe0ee'][season], 0, 0, 336, 150); if (dark) for (let i = 0; i < 40; i++) P('#fff', i * 97 % 336, i * 41 % 70, i % 3 ? 1 : 2, 1);
  for (const [a, b] of [[5, 0], [3, 1], [1, 3], [0, 5]]) P(dark ? '#f4efcf' : '#ffe27a', 214 + a, 44 + b, 18 - a * 2, 18 - b * 2); const land1 = ['#8fcf74', '#6cb45c', '#c9a64f', '#eef4ff'][season], land2 = ['#74ba5b', '#58a04c', '#b08c3e', '#dbe6f8'][season];
  g.fillStyle = land2; g.beginPath(); g.ellipse(90, 128, 190, 38, 0, 0, 7); g.ellipse(290, 132, 150, 42, 0, 0, 7); g.fill(); P(land1, 0, 112, 336, 38);
  const stand = (im, x, y) => { g.fillStyle = 'rgba(40,24,60,.2)'; g.fillRect(x - im.width / 2.6 | 0, y - 1, im.width / 1.3 | 0, 3); g.drawImage(im, x - im.width / 2 | 0, y - im.height + 1); };
  stand(season === 3 ? Art.snow(Art.house) : Art.house, 62, 118); stand(Art.oaks[season], 290, 120); met.forEach((k, i) => stand(nb[k][0].img, [136, 162, 214, 239, 264][i], 118)); stand(Art.hero('down', 0, 'up', me.hat), 190, 122);
  picked.forEach((c, i) => { for (let j = 0; j < 3; j++) g.drawImage(Art.crops(grow(F.crops.indexOf(c)).art, 3), 118 + i * 42 + j * 12, 120); }); [...caught].slice(-4).forEach((id, i) => { const f = F.fishing.fish.find(q => q.id === id); if (f) g.drawImage(Art.fish(f), 2 + i * 28, 129); });
  if (season !== 1) for (let i = 0; i < 46; i++) P(['#ffb9d2', '', '#f07b4a', '#fff'][season], i * 73 % 336, i * 37 % 146, 2, 2);
  const did = [met.length && (met.length > 4 ? C.all : met.length > 2 ? C.many : met.length > 1 ? C.two.replace('{a}', F.neighbours[met[0]].name).replace('{b}', F.neighbours[met[1]].name) : C.one[met[0]]), picked.length && C.crops, caught.size && C.fish].filter(Boolean), list = did.length > 2 ? `${did[0]}, ${did[1]}, and ${did[2]}` : did.join(', and ');
  const said = `${C.hello} ${list ? list[0].toUpperCase() + list.slice(1) + '.' : C.none}`;
  const out = Art.mk(1080, 720), o = out.getContext('2d'); try { await Promise.all([document.fonts.load('40px VT323'), document.fonts.load('700 60px "Pixelify Sans"')]); } catch {}
  const paint = who => { window.__pc = 0;
    o.imageSmoothingEnabled = false; o.fillStyle = '#fff8ea'; o.fillRect(0, 0, 1080, 720); // airmail stripes around the edge
    for (let i = -28; i < 40; i++) { o.fillStyle = ['#ee6fa4', '#fff8ea', '#8b63cf', '#fff8ea'][(i + 28) % 4]; o.beginPath(); o.moveTo(i * 30, 0); o.lineTo(i * 30 + 30, 0); o.lineTo(i * 30 + 750, 720); o.lineTo(i * 30 + 720, 720); o.fill(); }
    o.fillStyle = '#fff8ea'; o.fillRect(18, 18, 1044, 684); o.drawImage(sc, 36, 36, 1008, 450);
    o.font = '700 62px "Pixelify Sans",monospace'; o.lineJoin = 'round'; o.lineWidth = 14; o.strokeStyle = '#4a2b57'; o.fillStyle = '#fff'; o.textAlign = 'center'; o.strokeText(C.greeting, 540, 104); o.fillText(C.greeting, 540, 104); o.textAlign = 'left';
    o.fillStyle = '#4a2b57'; o.font = '46px VT323,monospace'; o.fillText(who ? `Dear ${who},` : 'Dear visitor,', 46, 534); o.font = '37px VT323,monospace'; const rows = []; for (const line of [said, C.bye[season]]) { rows.push(''); for (const w of line.split(' ')) { const t = `${rows.at(-1)} ${w}`.trim(); if (o.measureText(t).width > 628) rows.push(w); else rows[rows.length - 1] = t; } } window.__pc = rows; rows.forEach((t, i) => o.fillText(t, 46, 568 + i * 30)); o.fillStyle = '#a92a60'; o.fillText(C.sign, 46, 691);
    o.fillStyle = '#e6cfae'; o.fillRect(690, 514, 3, 172); // right side: stamp, postmark and where to write back
    const sx = 936, sy = 504; o.fillStyle = '#e6cfae'; o.fillRect(sx + 4, sy + 4, 96, 108); o.fillStyle = '#fff'; o.fillRect(sx, sy, 96, 108); o.fillStyle = '#fff8ea'; for (let k = 0; k < 8; k++) { o.fillRect(sx + 4 + k * 12, sy, 6, 4); o.fillRect(sx + 4 + k * 12, sy + 104, 6, 4); } for (let k = 0; k < 9; k++) { o.fillRect(sx, sy + 4 + k * 12, 4, 6); o.fillRect(sx + 92, sy + 4 + k * 12, 4, 6); }
    o.fillStyle = ['#ffd9e6', '#bfe8f2', '#ffdca8', '#cfc0f0'][season]; o.fillRect(sx + 10, sy + 10, 76, 88); const t = Art.treats[season], k = Math.max(1, Math.floor(Math.min(72 / t.width, 84 / t.height) * 2) / 2); o.drawImage(t, sx + 48 - t.width * k / 2, sy + 54 - t.height * k / 2, t.width * k, t.height * k);
    o.save(); o.globalAlpha = .6; o.strokeStyle = o.fillStyle = '#7a4fc0'; o.lineWidth = 4; o.beginPath(); o.arc(872, 556, 46, 0, 7); o.stroke(); o.lineWidth = 2; o.beginPath(); o.arc(872, 556, 39, 0, 7); o.stroke(); o.lineWidth = 3; for (let q = 0; q < 4; q++) { o.beginPath(); for (let x = 0; x <= 106; x += 4) o.lineTo(826 - x, 534 + q * 14 + Math.sin(x / 9) * 4); o.stroke(); }
    o.textAlign = 'center'; o.font = '27px VT323,monospace'; o.fillText(SEASON[season].toUpperCase(), 872, 554); o.fillText(today.getFullYear(), 872, 579); o.restore();
    o.font = '30px VT323,monospace'; [F.cv.email, F.cv.linkedinText.replace('linkedin.com/', '')].forEach((s, q) => { o.fillStyle = '#4a2b57'; o.fillText(s, 716, 645 + q * 38); o.fillStyle = '#e6cfae'; o.fillRect(716, 652 + q * 38, 316, 2); });
    $('pc').src = out.toDataURL('image/png');
  };
  card(`<h2>${esc(C.title)}</h2><p>${esc(C.lead)}</p><img id="pc" alt="Postcard. ${esc(C.greeting)}. ${esc(said)}" width="1080" height="720"><div class="post"><label for="who">To</label><input id="who" type="text" maxlength="18" autocomplete="off" placeholder="your name"><button id="keep" class="main" type="button">Save Postcard</button></div><p class="sub" id="how" role="status"></p>`);
  $('card').classList.add('mail'); paint(''); $('who').oninput = e => paint(e.target.value.trim());
  $('keep').onclick = async () => { const blob = await new Promise(r => out.toBlob(r)), a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'iris-farm-postcard.png'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); $('how').textContent = 'Saved. See you soon!'; };
}
function finale() {
  if (party) return; party = true; toast('You found everything! The neighbors are heading to the stage. Go and dance.');
  const at = [[34.4, 11], [39.6, 11], [36.9, 12.2], [33, 12], [41, 12.2]]; [owl, tort, frog, fox, badger].forEach((p, i) => { p.x = at[i][0] * T; p.y = at[i][1] * T; p.z = 0; });
  outside.spots.filter(s => s.prop).forEach(s => s.rect = [s.prop.x / T - .5, s.prop.y / T - 1, 1, 1]);
}
function act(pose, t) { me.act = pose; me.actT = now + t; me.path = null; }
function face(x, y) { const dx = x - me.x, dy = y - me.y; me.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
function burst([x, y], n, cols, v, up = -10) { if (calm) n = Math.min(n, 6); for (let i = 0; i < n; i++) bits.push({ x: x + (Math.random() - .5) * 44, y: y + (Math.random() - .5) * 36, vx: (Math.random() - .5) * v, vy: up - Math.random() * v, g: 110, t: .5 + Math.random() * .5, c: cols[i % cols.length] }); }

// ═══ Panels ═════════════════════════════════════════════════════════════════
let after = null, lines = [], li = 0, chars = 0, onEnd = null, back = null;
let leave = null;
function card(html, id, onShut = null) {
  leave = onShut;
  back = document.activeElement; busy = 'card'; $('toast').hidden = true; near = null; me.path = null; keys.clear(); Sound.fx('open');
  $('card').innerHTML = `<button id="shut" type="button" aria-label="Close">×</button>${html}`; $('veil').hidden = false; $('card').className = 'wood'; $('card').scrollTop = 0;
  $('card').querySelectorAll('[data-crop],[data-icon],[data-gift],[data-hero]').forEach(c => c.getContext('2d').drawImage(c.dataset.crop ? Art.crops(c.dataset.crop, 3) : c.dataset.gift ? Art.gifts[c.dataset.gift] : c.dataset.hero ? Art.hero('down', 0, 'rest', c.dataset.hero) : Art.icon[c.dataset.icon], 0, 0));
  $('shut').onclick = shut; $('shut').focus(); after = id;
}
function shut() { clearInterval(playT); playT = 0; $('veil').hidden = true; busy = null; const bye = leave; leave = null; bye?.(); if (after) mark(after); after = null; view.focus?.(); check(); store(); }
function check() { if (GOALS.every(g => seen.has(g[0]))) finale(); }
const box = $('talk'), para = box.querySelector('p');
let who = null, menu = null, pick = 0; // menu: the choices on show
function portrait(img, name, sub) {
  const g = box.querySelector('canvas').getContext('2d'); g.imageSmoothingEnabled = false; g.clearRect(0, 0, 34, 34);
  g.drawImage(img, Math.round(17 - img.width / 2), img.height > 34 ? 1 : 33 - img.height); box.querySelector('b').textContent = name; box.querySelector('small').textContent = sub;
}
const iris = () => portrait(Art.hero('down', 0, 'rest', me.hat), 'Iris', '');
// lines are plain strings, or ['me' | 'npc', text]
function talk(img, name, sub, text, end) { who = [img, name, sub]; menu = null; busy = 'talk'; near = null; me.path = null; keys.clear(); lines = text; li = 0; onEnd = end; box.hidden = false; $('toast').hidden = true; $('hint').hidden = true; $('hint').dataset.t = ''; say(); }
function say() {
  const l = lines[li], mine = l[0] === 'me' && Array.isArray(l); mine ? iris() : portrait(...who); full = Array.isArray(l) ? l[1] : l;
  chars = calm ? 999 : 0; para.textContent = calm ? full : ''; $('opts').hidden = true; $('next').hidden = false; $('next').textContent = 'Next'; $('next').focus({ preventScroll: true }); voice = mine ? 5 : VOICE[who[1]] ?? 2;
}
let full = '', voice = 2; const VOICE = { 'Professor Hoot': 0, 'Penny Fox': 4, Atlas: 1, 'Granny Telomere': 3, Cyan: -1 };
function next() {
  if (menu) return; if (chars < full.length) { chars = 999; para.textContent = full; return; }
  if (++li < lines.length) return say();
  const f = onEnd; onEnd = null; hush(); f?.(); if (!busy) check();
}
function hush() { box.hidden = true; busy = null; menu = null; }
function choose(prompt, opts) { // opts: [label, action, done]
  busy = 'talk'; box.hidden = false; portrait(...who); full = para.textContent = prompt; chars = 999; menu = opts; pick = 0; $('next').hidden = true; $('opts').hidden = false;
  $('opts').innerHTML = opts.map((o, i) => `<button type="button" id="opt${i}" class="${o[2] ? 'done' : ''}"><i>${i + 1}</i><span>${esc(o[0])}</span></button>`).join('');
  opts.forEach((o, i) => $('opt' + i).onclick = e => { e.stopPropagation(); take(i); }); $('opt0').focus({ preventScroll: true });
}
function take(i) { const o = menu?.[i]; if (!o) return; menu = null; Sound.fx('open'); o[1](); }
const { chat } = Neighbours({ F, $, esc, calm, card, talk, choose, hush, wipe, shut, check, nb, VOICE,
  hero: (d = 'down', leg = 0, arm = 'rest') => Art.hero(d, leg, arm, me.hat), fx: Sound.fx, beat: Sound.beat, music: m => Sound.play(m),
  met: k => asked[k] === 'done', done: k => { asked[k] = 'done'; mark(k); store(); }, season: () => season, clock: () => clock, dusk: () => { clock = 21 * 60; }, busy: () => busy,
  gift(k) { const n = F.neighbours[k], id = n.gift.id; if (gifts.has(id)) return; talk(nb[k][0].img, n.name, n.lab, [['npc', n.gift.line]], () => { gifts.add(id); store(); me.dir = 'down'; me.lift = Art.gifts[id]; Sound.fx('harvest'); act('up', 1.4); busy = 'lift'; toast(`${n.gift.name}!`); setTimeout(() => { busy = null; me.lift = null; workCard(k, true); }, 1400); }); }, work: k => workCard(k) });
box.onclick = next; $('veil').onclick = e => { if (e.target === $('veil') && !leave) shut(); };
let toastT; function toast(s) { $('toast').textContent = s; $('toast').hidden = false; clearTimeout(toastT); toastT = setTimeout(() => $('toast').hidden = true, 4200); }
$('bJournal').onclick = () => busy === 'talk' || busy === 'wipe' ? 0 : card(`<h2>Farm Journal</h2><p>${GOALS.every(g => seen.has(g[0])) ? 'All done. Meet everyone at the stage.' : 'Finish the list and something happens at the stage.'}</p><div class="goals">${GOALS.map(g => `<div class="${seen.has(g[0]) ? 'ok' : ''}"><s></s>${esc(g[1])}${seen.has(g[0]) ? ', done' : ''}</div>`).join('')}</div><p style="margin:14px 0 0">Fish: ${caught.size} of ${F.fishing.fish.length}.</p><div class="flip" style="justify-content:flex-start"><button id="jWork" class="main" type="button">My Collection (${allIds.filter(hasCard).length} of ${allIds.length})</button><button id="jPost" type="button">Make a Postcard</button></div><p class="sub" style="margin:10px 0 0">Move with arrow keys or WASD, or tap where you want to go. Press E or Space to use things.</p>`) || ($('jWork').onclick = () => { shut(); collection(); }, $('jPost').onclick = () => { shut(); postcard(); });
function sound(v) { Sound.init(); Sound.on = v; speaker(); }
function speaker() { const b = $('bSound'); b.setAttribute('aria-pressed', !Sound.on); b.setAttribute('aria-label', Sound.on ? 'Mute' : 'Unmute'); b.title = Sound.on ? 'Mute' : 'Unmute'; }
$('bSound').onclick = e => { sound(!Sound.on); if (e.detail) e.currentTarget.blur(); }; speaker();

// ═══ Timeline: pick a month and the farm turns to that season ═══════════════
const TL = F.timeline, num = m => { const [y, k] = m.split('-').map(Number); return y * 12 + k - 1; }, M0 = num(TL.from), M1 = num(TL.to), today = new Date(), NOW = Math.max(M0, Math.min(M1, today.getFullYear() * 12 + today.getMonth()));
const MON = 'January February March April May June July August September October November December'.split(' '), short = m => `${MON[m % 12].slice(0, 3)} ${m / 12 | 0}`, pc = m => (m - M0) / (M1 - M0 + 1) * 100;
const jobs = TL.groups.flatMap(g => g.items); let playT = 0;
const picture = w => nb[w] ? nb[w][0].img : w === 'house' ? Art.diploma(F.house.schools[0].color) : Art.crops(F.crops.find(c => c.id === w).grows[season].art, 3);
function timeline() {
  const start = (n => n === null ? NOW : n)(timeline.at ?? null), years = []; for (let y = Math.ceil(M0 / 12); y * 12 <= M1; y++) years.push(y);
  let k = 0;
  card(`<div class="when"><h2 id="mon"></h2><p id="did" aria-live="polite"></p><div class="slide"><button id="play" type="button">Play</button><input id="month" type="range" min="${M0}" max="${M1}" value="${start}" aria-label="Month"></div></div>
  <div class="years" aria-hidden="true">${years.map(y => `<span style="left:${pc(y * 12)}%">${y}</span>`).join('')}</div>
  ${TL.groups.map(g => `<h3>${esc(g.name)}</h3>${g.items.map(t => { const a = num(t.from), b = t.to ? num(t.to) : NOW, i = k++, done = t.planned ? Math.min(b, NOW) : b;
    return `<div class="span" id="span${i}"><button type="button" aria-expanded="false"><canvas width="30" height="34"></canvas><b>${esc(t.title)}</b><small>${short(a)} – ${t.to ? short(b) + (t.planned ? ', planned' : '') : 'now'}</small></button><div class="track"><i style="left:${pc(a)}%;width:${pc(done + 1) - pc(a)}%"></i>${done < b ? `<i class="plan" style="left:${pc(done + 1)}%;width:${pc(b + 1) - pc(done + 1)}%"></i>` : ''}<u></u></div><div class="more" hidden><p>${esc(t.note)}</p><button type="button">${t.who === 'house' ? 'See the Diplomas' : `Visit ${esc(F.neighbours[t.who].name)}`}</button></div></div>`; }).join('')}`).join('')}<h3>Projects Along the Way</h3><div class="chips">${F.crops.map(c => `<button type="button" data-go="${esc(c.id)}"><canvas width="30" height="34"></canvas><span>${ttl(c.title)}</span></button>`).join('')}</div>`, 'timeline');
  $('mon').parentNode.append($('shut')); $('card').querySelectorAll('[data-go]').forEach(b => b.onclick = () => { shut(); visit(b.dataset.go); });
  $('card').classList.add('wide');
  const icon = (el, w) => { const g = el.querySelector('canvas').getContext('2d'), im = picture(w); g.clearRect(0, 0, 30, 34); g.drawImage(im, 15 - im.width / 2 | 0, 34 - im.height); };
  const show = m => {
    timeline.at = m; $('month').value = m; const n = seasonOf(m % 12); if (n !== season) setSeason(n, true);
    $('mon').textContent = `${short(m)}, ${SEASON[n]}`; $('month').setAttribute('aria-valuetext', $('mon').textContent); $('card').style.setProperty('--at', pc(m + .5) + '%');
    let live = 0; jobs.forEach((t, i) => { const on = m >= num(t.from) && m <= (t.to ? num(t.to) : NOW); live += on; const el = $('span' + i); el.classList.toggle('on', on); icon(el, t.who); });
    $('card').querySelectorAll('[data-go]').forEach(b => icon(b, b.dataset.go));
    $('did').textContent = m > NOW ? 'Still ahead.' : live ? `${live} thing${live > 1 ? 's' : ''} going on, marked below.` : 'A break between chapters.';
  };
  const halt = () => { clearInterval(playT); playT = 0; if ($('play')) $('play').textContent = 'Play'; };
  $('month').oninput = e => { halt(); show(+e.target.value); };
  $('play').onclick = () => { if (playT) return halt(); let m = M0; $('play').textContent = 'Pause'; playT = setInterval(() => { if (!$('month') || busy !== 'card') return halt(); show(m); if (m++ >= NOW) halt(); }, calm ? 600 : 170); };
  jobs.forEach((t, i) => { const el = $('span' + i), [head, go2] = el.querySelectorAll('button'), more = el.querySelector('.more');
    head.onclick = () => { halt(); more.hidden = !more.hidden; head.setAttribute('aria-expanded', !more.hidden); if (!more.hidden) { const a = num(t.from), b = t.to ? num(t.to) : NOW, m = +$('month').value; if (m < a || m > b) show(a); } };
    go2.onclick = () => { shut(); visit(t.who); }; });
  show(start);
}
function visit(id) { // walk there, through the door if need be
  const inn = id === 'house', walk = () => { const s = spots.find(q => q.id === id); if (s) go(s.rect[0] | 0, s.rect[1] | 0, s); };
  if (inn === home) return walk(); travel(inn); const wait = setInterval(() => { if (home === inn && !busy) { clearInterval(wait); walk(); } }, 60);
}
$('bTime').onclick = () => { if (busy !== 'talk' && busy !== 'wipe') timeline(); }; $('clock').onclick = $('bTime').onclick;

// ═══ Input ══════════════════════════════════════════════════════════════════
const keys = new Set(), DIR = { arrowup: 'up', w: 'up', arrowdown: 'down', s: 'down', arrowleft: 'left', a: 'left', arrowright: 'right', d: 'right' };
addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key.toLowerCase();
  if (!playing || !$('cv').hidden) return;
  if (busy === 'card') { if (k === 'escape') shut(); else if (k === 'tab') { const f = [...$('card').querySelectorAll('button,a,input')]; if (e.shiftKey ? document.activeElement === f[0] : document.activeElement === f.at(-1)) { e.preventDefault(); f.at(e.shiftKey ? -1 : 0).focus(); } } return; }
  if (busy === 'talk' && menu) { const n = menu.length, d = { arrowdown: 1, s: 1, arrowup: -1, w: -1 }[k]; if (d) { e.preventDefault(); pick = (pick + d + n) % n; $('opt' + pick).focus(); } else if (+k >= 1 && +k <= n) take(k - 1); else if ((k === 'e' || k === ' ' || k === 'enter') && !e.repeat) { e.preventDefault(); take(Math.max(0, menu.findIndex((_, i) => $('opt' + i) === document.activeElement))); } else if (k === 'escape' && menu.at(-1)[0] === 'See you later') take(n - 1); return; }
  if (busy === 'talk') { if (['e', ' ', 'enter', 'escape'].includes(k)) { e.preventDefault(); if (!e.repeat) next(); } return; }
  if (busy === 'fish') { if (['e', ' ', 'enter'].includes(k)) { e.preventDefault(); if (!e.repeat) pull(); } else if (k === 'escape' || DIR[k]) { cast = null; busy = null; } return; }
  if (DIR[k]) { e.preventDefault(); keys.add(DIR[k]); me.path = null; me.goal = null; }
  if (k === 'e' || (k === ' ' || k === 'enter') && !e.target.closest('#hud')) { e.preventDefault(); if (!e.repeat) use(); }
});
addEventListener('keyup', e => keys.delete(DIR[e.key.toLowerCase()])); addEventListener('blur', () => keys.clear());
function use(s = near) { if (busy || !s || me.actT > now) return; Sound.init(); if (dancing && s.id !== 'dance') return; s.use(); }
$('hint').onclick = () => cast ? pull() : use();
view.addEventListener('pointerdown', e => {
  if (playing && busy === 'fish') { e.preventDefault(); return pull(); } if (!playing || busy) return; e.preventDefault(); if (dancing) { stopDance(); if (busy) return; }
  const x = e.clientX / zoom + cam.x, y = e.clientY / zoom + cam.y, tx = x / T, ty = y / T;
  const hit = spots.filter(s => !s.zone).find(s => { const [a, b, w, h] = s.rect, tall = s.plot >= 0 ? .3 : s.id === 'door' || s.id === 'shed' ? 2 : 1; return tx >= a - .3 && tx <= a + w + .3 && ty >= b - tall && ty <= b + h + .2; });
  if (hit && hit === near) { me.path = null; return use(hit); }
  go(tx | 0, ty | 0, hit);
  const hen = !home && hens.find(h => Math.hypot(h.x - x, h.y - 6 - y) < 11); if (hen) { Sound.fx('pet'); hen.love = now + 1.2; hen.t = now + 2; hen.vx = hen.vy = 0; }
});
const beside = (x, y, [a, b, w, h]) => x >= a - 1 && x <= a + w && y >= b - 1 && y <= b + h && !((x < a || x >= a + w) && (y < b || y >= b + h));
function go(tx, ty, hit) { // breadth-first walk to the tile, or to the closest one that can be reached
  const sx = me.x / T | 0, sy = (me.y - 2) / T | 0, prev = new Map([[sy * W + sx, -1]]), q = [[sx, sy]]; let best = null, bd = 1e9;
  for (let i = 0; i < q.length; i++) {
    const [x, y] = q[i], d = hit ? (beside(x, y, hit.rect.map(Math.round)) ? -1 : Math.hypot(x - hit.rect[0], y - hit.rect[1])) : Math.hypot(x - tx, y - ty);
    if (d < bd) { bd = d; best = [x, y]; if (d <= 0) break; }
    for (const [dx, dy] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const X = x + dx, Y = y + dy, k = Y * W + X; if (!solid[Y]?.[X] && solid[Y] && !prev.has(k)) { prev.set(k, y * W + x); q.push([X, Y]); } }
  }
  const path = []; for (let k = best[1] * W + best[0]; k !== -1; k = prev.get(k)) path.unshift([(k % W + .5) * T, ((k / W | 0) + .7) * T]);
  if (path.length > 1) path.shift(); me.path = path; me.goal = bd < 0 ? hit : null;
}

// ═══ Update ═════════════════════════════════════════════════════════════════
const free = (x, y) => [[-4, -4], [4, -4], [-4, 0], [4, 0]].every(([a, b]) => solid[(y + b) / T | 0]?.[(x + a) / T | 0] === false);
function update(dt) {
  if (shutter) { // walk through the door while the screen dims, and out of it as it clears
    if (shutter.walk) { me.y += shutter.walk * 26 * dt; me.x += (shutter.x - me.x) * Math.min(1, dt * 14); me.step += dt * 7; me.dir = shutter.walk < 0 ? 'up' : 'down'; }
    shutter.t += dt / (shutter.slow || .36); if (shutter.t >= 1 && shutter.mid) { const f = shutter.mid; shutter.mid = null; f(); } if (shutter.t >= 2) { const f = shutter.then; shutter = null; busy = null; f?.(); } }
  if (dawn) { clock += dt * 62; if (clock >= 540) dawn = 0; }
  clock = (clock + dt * 2.4) % 1440; // a full day takes ten minutes
  let vx = 0, vy = 0;
  if (!busy && playing && !(me.actT > now)) {
    if (keys.has('left')) vx--; if (keys.has('right')) vx++; if (keys.has('up')) vy--; if (keys.has('down')) vy++;
    if (me.path && !vx && !vy) {
      const p = me.path[0], dx = p[0] - me.x, dy = p[1] - me.y, d = Math.hypot(dx, dy);
      if (d < 2) { me.x = p[0]; me.y = p[1]; me.path.shift(); if (!me.path.length) { me.path = null; const s = me.goal; me.goal = null; if (s) { face((s.rect[0] + s.rect[2] / 2) * T, (s.rect[1] + s.rect[3] / 2) * T); use(s); } } }
      else { vx = dx / d; vy = dy / d; }
    }
  }
  me.moving = !!(vx || vy); if (home && !busy && me.y > 11.2 * T) return travel(false);
  if (me.moving) {
    if (dancing) { stopDance(); if (busy) return; }
    const l = Math.hypot(vx, vy), v = 82 * dt / l;
    if (me.path) { me.x += vx * v; me.y += vy * v; }
    else { if (free(me.x + vx * v, me.y)) me.x += vx * v; if (free(me.x, me.y + vy * v)) me.y += vy * v; }
    me.dir = Math.abs(vx) > Math.abs(vy) ? (vx > 0 ? 'right' : 'left') : (vy > 0 ? 'down' : 'up'); me.step += dt * 7;
  } else if (!shutter?.walk) me.step = 0;
  plots.forEach((p, i) => { if (p.grow > 0 && (p.grow -= dt) <= 0) { p.grow = 0; p.stage++; p.dry = true; Sound.fx('grow'); burst([(SOILS[i][0] + 1.5) * T, (SOILS[i][1] + 1.2) * T], 12, ['#9fd373', '#fff'], 30, -30); if (p.stage < 3 && p.stage === 1) p.stage = 2; store(); } });
  if (!home) for (const h of hens) {
    if (now > h.t) { h.t = now + 1 + Math.random() * 3; const a = Math.random() * 6.3, m = Math.random() < .5; h.vx = m ? Math.cos(a) * 16 : 0; h.vy = m ? Math.sin(a) * 12 : 0; if (h.vx) h.left = h.vx < 0; }
    const x = h.x + h.vx * dt, y = h.y + h.vy * dt; const stuck = !free(h.x, h.y);
    if (stuck) { h.x += (18.5 * T - h.x) * dt; h.y += (28.4 * T - h.y) * dt; } // never leave a hen wedged against something
    else if (free(x, y) && Math.hypot(x / T - 19, y / T - 27.5) < 5) { h.x = x; h.y = y; } else h.t = 0;
  }
  for (const b of bits) { b.t -= dt; b.x += b.vx * dt; b.y += b.vy * dt; b.vy += (b.g || 0) * dt; } for (let i = bits.length; i--;) if (bits[i].t <= 0) bits.splice(i, 1);
  if (!home && !calm) { // petals, dandelion fluff, leaves, snow
    const [rate, cols, vy, vx, w] = [[3, ['#ffb9d2', '#ffe0ea'], 15, -14, 3], [1.4, ['#ffffff', '#fff7c9'], 5, 9, 2], [4, ['#f07b4a', '#ffc93c', '#d9503f'], 19, -16, 3], [26, ['#ffffff', '#ffffff', '#dfeaff'], 24, -7, 2]][season];
    for (let q = rate * dt * Math.max(1, vw / 320); q > Math.random(); q--) bits.push({ x: cam.x + Math.random() * (vw + 60) - (vx > 0 ? 40 : 0), y: season === 1 ? cam.y + Math.random() * vh : cam.y - 4, vx: vx * (.6 + Math.random() * .8), vy: vy * (.7 + Math.random() * .6), t: season === 1 ? 7 : 16, c: cols[Math.random() * cols.length | 0], petal: w });
  }
  if (dancing && !calm && Math.random() < dt * 5) bits.push({ x: me.x + (Math.random() - .5) * 50, y: me.y - (dancing === 'silk' ? 44 : 38), vx: (Math.random() - .5) * 14, vy: dancing === 'silk' ? 16 : -26, t: 1.3, note: dancing !== 'silk' && dancing !== 'heels', glow: 1, c: STYLES[dancing].bits[Math.random() * 3 | 0] });
  if (dancing && party && !calm && Math.random() < dt * 1.6) { const x = (33 + Math.random() * 8) * T, y = (1.5 + Math.random() * 3) * T, c = ['#ffd84d', '#ff9cc4', '#8ff0e0', '#c9b0f5'][Math.random() * 4 | 0]; for (let i = 0; i < 30; i++) { const a = i / 30 * 6.3; bits.push({ x, y, vx: Math.cos(a) * 48, vy: Math.sin(a) * 48, g: 26, t: 1.1, c, glow: 1 }); } }
  if (danceTalkT && now > danceTalkT) { danceTalkT = 0; talk(Art.hero('down', 0, 'up', me.hat), F.dance.name, F.dance.lab, F.dance.lines, () => { mark('dance'); watch(dancing); }); }
  // which thing is in reach?
  near = null;
  if (!busy && playing) { let bd = 15; const fx = me.x + ({ left: -7, right: 7 }[me.dir] || 0), fy = me.y - 3 + ({ up: -7, down: 7 }[me.dir] || 0);
    for (const s of spots) { const [a, b, w, h] = s.rect, dx = Math.max(a * T - fx, 0, fx - (a + w) * T), dy = Math.max(b * T - fy, 0, fy - (b + h) * T); let d = Math.hypot(dx, dy); if (s.zone) d = d === 0 ? 12 : 99; if (d < bd) { bd = d; near = s; } } }
  if (cast) { if (!cast.on && now >= cast.bite) { cast.on = true; Sound.fx('pet'); burst([cast.x, cast.y], 8, ['#fff', '#8fd8ff'], 26, -24); } if (now > cast.bite + (calm ? 3.5 : 1.7)) { cast = null; busy = null; toast(F.fishing.late); } }
  const hint = $('hint'), txt = cast ? (cast.on ? 'Pull!' : 'Wait for it...') : near && !me.path && !(me.actT > now) ? (near.id === 'dance' && dancing ? 'Stop Dancing' : near.id === 'dance' ? 'Dance' : near.id === 'cv' ? 'Read the Résumé' : near.id === 'fish' ? 'Fish for a Fun Fact' : `${near.plot >= 0 ? VERB(plots[near.plot]) : near.verb} ${near.plot >= 0 ? near.name : near.prop || near.id === 'scarecrow' ? near.name : 'the ' + near.name}`) : '';
  if (hint.dataset.t !== txt) { hint.dataset.t = txt; hint.hidden = !txt; hint.innerHTML = `${touch ? '' : '<kbd>E</kbd>'}<span>${esc(txt.replace('the the', 'the').replace('Ask Scarecrow', 'Ask the Scarecrow')).replace(/\w+-\w+/g, '<span class="nb">$&</span>')}</span>`; }
  if (busy === 'talk' && !menu && chars < full.length) { const a = chars | 0; chars += dt * 42; if ((chars | 0) !== a) { para.textContent = full.slice(0, chars | 0); if ((chars | 0) % 3 === 0) Sound.fx('talk', voice); } }
}

// ═══ Draw ═══════════════════════════════════════════════════════════════════
let zoom = 3, vw = 0, vh = 0, vv = 0, page = ''; /* vv: the part of vh above the browser's own bar */ const cam = { x: 0, y: 0 }, dark = Art.mk(1, 1), dk = dark.getContext('2d');
// Safari on iPhone floats its bar over the page, so on phones the picture runs to the bottom of the screen.
function size() { const w = innerWidth, h = innerHeight, full = navigator.maxTouchPoints ? Math.max(h, w > h ? Math.min(screen.width, screen.height) : Math.max(screen.width, screen.height)) : h; zoom = Math.max(2, Math.min(6, Math.round(Math.sqrt(w * h) / 290))); vw = Math.ceil(w / zoom); vh = Math.ceil(full / zoom); vv = Math.ceil(h / zoom); view.width = dark.width = vw; view.height = dark.height = vh; view.style.width = vw * zoom + 'px'; view.style.height = vh * zoom + 'px'; cx.imageSmoothingEnabled = false; }
addEventListener('resize', size); addEventListener('pageshow', size); addEventListener('scroll', () => scrollTo(0, 0)); size();
const SKY = [[0, 28, 20, 74, .62], [5, 34, 26, 84, .58], [6.5, 255, 150, 130, .22], [8, 255, 240, 210, 0], [16, 255, 230, 180, 0], [18, 255, 140, 80, .22], [19.5, 120, 60, 130, .4], [21, 28, 20, 74, .6], [24, 28, 20, 74, .62]];
function sky(h) { const i = SKY.findIndex(s => s[0] > h), a = SKY[i - 1], b = SKY[i], k = (h - a[0]) / (b[0] - a[0]); return a.map((v, j) => v + (b[j] - v) * k).slice(1); }
const shadow = (x, y, r) => { cx.fillStyle = 'rgba(40,24,60,.24)'; cx.fillRect(x - r, y - 1, r * 2, 2); cx.fillRect(x - r + 2, y - 2, r * 2 - 4, 4); };
function draw() {
  if (home) outlook();
  const mx = W * T - vw, my = H * T - vv, tx = me.x, ty = me.y - (playing ? (busy === 'talk' ? -vv * .2 : 14) : vv * .2); // the title screen leaves room above Iris
  cam.x = Math.round(mx < 0 ? mx / 2 : Math.max(0, Math.min(mx, tx - vw / 2))); cam.y = Math.round(my < 0 ? my / 2 : Math.max(0, Math.min(my, ty - vv / 2)));
  const back = home ? '#2d1b38' : ['#74ba5b', '#58a54b', '#b5a24a', '#e0eaf7'][season]; if (back !== page) document.documentElement.style.background = document.body.style.background = page = back; cx.fillStyle = back; cx.fillRect(0, 0, vw, vh); cx.save(); cx.translate(-cam.x, -cam.y); cx.drawImage(ground, 0, 0);
  const on = (x, y, r) => x > cam.x - r && x < cam.x + vw + r && y > cam.y - 10 && y < cam.y + vh + r;
  // pond: moving glints, glowing algae, lily pads
  if (!home) for (let i = 0; i < 34; i++) { const a = i * 2.4, d = Math.sqrt((i + .5) / 34) * .78, x = POND[0] * T + Math.cos(a) * d * POND[2] * T + Math.sin(now * .7 + i) * 3, y = POND[1] * T + Math.sin(a) * d * POND[3] * T; if (x < 31.6 * T && y > 23 * T && y < 27 * T) continue; cx.fillStyle = season === 3 ? '#fff' : i % 3 ? '#a8e6f2' : '#7ff0b8'; cx.globalAlpha = .4 + .4 * Math.sin(now * 1.6 + i * 1.7); cx.fillRect(x | 0, y | 0, i % 3 ? 7 : 3, i % 3 ? 1 : 2); } cx.globalAlpha = 1;
  if (!home) if (season !== 3) for (const [x, y] of [[34, 27], [38.5, 21.5], [40.5, 25.5], [35.2, 21.2]]) cx.drawImage(Art.lily, x * T | 0, (y * T + Math.sin(now + x) * 1.2) | 0);
  if (!home) plots.forEach((p, i) => { if (!p.dry || p.grow > 0) { const b = SOILS[i]; cx.fillStyle = 'rgba(50,24,60,.32)'; cx.fillRect(b[0] * T + 2, b[1] * T + 2, 44, 44); } });
  const beat = Sound.beat(dancing ? F.music.bpm[dancing] : 88), bop = calm ? 0 : Math.abs(Math.sin(beat * Math.PI));
  // everything with height, back to front
  const L = [];
  for (const p of props) if (!p.off && on(p.x, p.y, 110)) L.push([p.y, () => {
    const x = Math.round(p.x - p.img.width / 2 + (p.sway !== undefined && !calm ? Math.sin(now * 1.3 + p.sway) * .8 : 0)); let y = p.y - p.img.height + 1;
    if (p.hop) { y -= dancing ? bop * 4 : Math.sin(now * 2 + p.x) > .6 ? 1 : 0; if (party || p !== frog) shadow(p.x | 0, p.y | 0, 8); } if (p.beat && dancing) y -= bop * 2;
    if (p.tree) { shadow(p.x | 0, p.y | 0, 13); cx.globalAlpha = playing && me.y < p.y - 6 && me.y > p.y - 58 && Math.abs(me.x - p.x) < 20 ? .5 : 1; }
    cx.drawImage(p.img, x, Math.round(y)); cx.globalAlpha = 1; }]);
  if (!home) plots.forEach((p, i) => { if (!p.sown) return; const b = SOILS[i]; for (let j = 0; j < 9; j++) { const X = (b[0] + j % 3 + .5) * T, Y = (b[1] + (j / 3 | 0) + .95) * T, st = p.grow > 0 && p.stage === 0 && p.grow < .9 ? 1 : p.stage, im = Art.crops(grow(i).art, st, j === 4); L.push([Y, () => cx.drawImage(im, Math.round(X - 9 + (st > 1 && !calm ? Math.sin(now * 1.6 + j) * .6 : 0)), Math.round(Y - 29))]); } });
  if (home) { Object.keys(F.work.cards).forEach((id, i) => { if (hasCard(id)) L.push([4 * T, () => cx.drawImage(Art.gifts[keepOf(id).id], 10.65 * T + (i % 3) * 14 + (i > 2 ? 7 : 0) | 0, i < 3 ? 24 : 41)]); }); if (cat.love > now) L.push([999, () => heart(cat.x - 4, cat.y - 22 - (1.4 - cat.love + now) * 5)]); }
  if (!home) for (const h of hens) L.push([h.y, () => { const f = h.vx || h.vy ? (now * 8 | 0) % 2 : 0; shadow(h.x | 0, h.y | 0, 5); cx.drawImage((h.left ? Art.hensL : Art.hens)[f], Math.round(h.x - 7), Math.round(h.y - 13 - (dancing ? bop * 3 : 0))); if (h.love > now) heart(h.x, h.y - 20 - (1.2 - h.love + now) * 5); }]);
  if (!home && shutter?.walk) L.push([9.11 * T, () => { cx.fillStyle = '#3a2140'; cx.fillRect(128, 110, 16, 29); cx.fillStyle = '#ffcf7a'; cx.fillRect(130, 112, 12, 27); }]); // open door, light on inside
  if (cast) L.push([me.y + 1, () => { const d = cast.on ? 3 + (calm ? 0 : Math.sin(now * 30)) : calm ? 0 : Math.sin(now * 3), X = me.x + 26, Y = me.y - 34; cx.strokeStyle = '#6e4538'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(me.x + 6, me.y - 12); cx.lineTo(X, Y); cx.stroke(); cx.strokeStyle = '#fff'; cx.lineWidth = 1; cx.beginPath(); cx.moveTo(X, Y); cx.quadraticCurveTo(X + 12, Y + 24, cast.x + 2, cast.y + d); cx.stroke();
    if (season === 3) { cx.fillStyle = '#2f7f9c'; cx.beginPath(); cx.ellipse(cast.x + 2, cast.y + 4, 10, 5, 0, 0, 7); cx.fill(); } cx.fillStyle = '#d63f80'; cx.fillRect(cast.x | 0, cast.y + d | 0, 4, 3); cx.fillStyle = '#fff'; cx.fillRect(cast.x | 0, cast.y + d + 3 | 0, 4, 2);
    if (cast.on) { cx.fillStyle = '#4a2b57'; cx.fillRect(me.x - 4 | 0, me.y - 54 | 0, 8, 17); cx.fillStyle = '#ffd84d'; cx.fillRect(me.x - 2 | 0, me.y - 52 | 0, 4, 8); cx.fillRect(me.x - 2 | 0, me.y - 42 | 0, 4, 3); } }]);
  L.push([me.y + (shutter?.walk ? 24 : 0), () => {
    let dir = me.dir, leg = 0, arm = 'rest', y = me.y;
    if (me.moving || shutter?.walk) { const s = (me.step | 0) % 4; leg = s === 1 ? 1 : s === 3 ? 2 : 0; arm = s === 1 ? 'swingA' : s === 3 ? 'swingB' : 'rest'; if (leg) y -= 1; }
    if (me.actT > now) arm = me.act; if (cast) arm = 'out';
    if (dancing) return drawDance(beat);
    shadow(me.x | 0, me.y | 0, 7); const im = Art.hero(dir, leg, arm, me.hat); cx.drawImage(im, Math.round(me.x - 12), Math.round(y - 32));
    if (me.lift && busy === 'lift') cx.drawImage(me.lift, Math.round(me.x - me.lift.width / 2), Math.round(y - 30 - me.lift.height));
  }]);
  L.sort((a, b) => a[0] - b[0]).forEach(l => l[1]());
  // chimney smoke
  if (!calm && !home) for (let i = 0; i < 4; i++) { const k = (now * .22 + i / 4) % 1; cx.globalAlpha = (1 - k) * .55; cx.fillStyle = '#fff'; const s = 3 + k * 6 | 0; cx.fillRect(10.4 * T + Math.sin(k * 5 + i) * 4 | 0, 2.6 * T - k * 30 | 0, s, s); } cx.globalAlpha = 1;
  // an arrow over whatever you can use
  if (near && !dancing) { const [a, b, w] = near.rect, p = near.prop, x = p ? p.x : (a + w / 2) * T, y = (p ? p.y - p.img.height : near.plot >= 0 ? b * T - 12 : near.zone ? 5 * T : home ? Math.max(12, (b - (near.id === 'cv' ? 1.2 : near.id === 'cat' ? .4 : 1.7)) * T) : near.id === 'door' ? 6 * T : (b - 1.4) * T) - 6 + (calm ? 0 : Math.sin(now * 5) * 1.5) | 0; cx.fillStyle = '#4a2b57'; cx.fillRect(x - 5 | 0, y - 1, 10, 4); cx.fillRect(x - 3 | 0, y + 3, 6, 2); cx.fillRect(x - 1 | 0, y + 5, 2, 2); cx.fillStyle = '#ffd84d'; cx.fillRect(x - 4 | 0, y, 8, 2); cx.fillRect(x - 2 | 0, y + 2, 4, 2); }
  for (const b of bits) if (!b.glow && !b.note) { cx.fillStyle = b.c; cx.fillRect(b.x + (b.petal ? Math.sin(b.t * 2) * 5 : 0) | 0, b.y | 0, b.petal || 2, 2); }
  cx.restore();
  // night, with holes cut for lamps and windows
  const h = clock / 60, [r, g, b, aa] = sky(h), a0 = home ? aa * .7 : aa, a = dancing ? Math.max(a0, .55) : a0, rgb = dancing && a0 < .55 ? '40,20,80' : [r, g, b].map(Math.round).join();
  if (a > .01) {
    dk.globalCompositeOperation = 'source-over'; dk.clearRect(0, 0, vw, vh); dk.fillStyle = `rgba(${rgb},${a})`; dk.fillRect(0, 0, vw, vh); dk.globalCompositeOperation = 'destination-out';
    const glow = (x, y, R, k = 1) => { x -= cam.x; y -= cam.y; if (x < -R || y < -R || x > vw + R || y > vh + R) return; for (const [q, o] of [[1, .28], [.72, .4], [.42, .6]]) { dk.fillStyle = `rgba(0,0,0,${o * k})`; dk.beginPath(); dk.arc(x | 0, y | 0, R * q, 0, 7); dk.fill(); } };
    const lit = a > .3;
    if (home) { glow((W - 2) * T, 7 * T, 40); glow(2.6 * T, 3 * T, 44); glow(MID * T, 8 * T, 70, .7); glow(me.x, me.y - 12, 30, .6); } else
    if (lit) { for (const p of props) if (p.light) glow(p.x, p.y - 28, 44); glow(6 * T, 6.5 * T, 26); glow(11 * T, 6.5 * T, 26); glow(6.5 * T, 27 * T, 46, .8); glow(26 * T, 7 * T, 24, .8); glow(POND[0] * T, POND[1] * T, 60, .4); glow(me.x, me.y - 12, gifts.has('jar') ? 58 : 26, gifts.has('jar') ? .9 : .6); }
    if (dancing) { glow(me.x + (me.sx || 0), me.y + (me.sy || 0) - 14, (STYLES[dancing].crew ? 64 : 40) + bop * 4); glow(37 * T, 11 * T, 70, .5); }
    cx.drawImage(dark, 0, 0);
    if (lit && !calm && !home && season < 2) for (let i = 0; i < 26; i++) { const x = ((i * 97 + Math.sin(now * .5 + i) * 30 - cam.x) % vw + vw) % vw, y = ((i * 61 + Math.cos(now * .4 + i * 2) * 24 - cam.y) % vh + vh) % vh; cx.globalAlpha = Math.max(0, Math.sin(now * 2 + i * 1.9)) * .9; cx.fillStyle = '#eaff9a'; cx.fillRect(x | 0, y | 0, 2, 2); } cx.globalAlpha = 1;
  }
  if (dancing) { const c = STYLES[dancing].lights[Math.floor(beat / (dancing === 'silk' ? 4 : 1)) % 3]; for (const s of [-1, 1]) { cx.fillStyle = `rgba(${c},.1)`; cx.beginPath(); const X = me.x + (me.sx || 0) - cam.x, Y = me.y + (me.sy || 0) - cam.y; cx.moveTo(X + s * 70 - 3, Y - 100); cx.lineTo(X + s * 70 + 3, Y - 100); cx.lineTo(X + 20, Y + 2); cx.lineTo(X - 20, Y + 2); cx.fill(); } }
  for (const b of bits) if (b.glow || b.note) { const x = b.x - cam.x | 0, y = b.y - cam.y | 0; cx.fillStyle = b.c; if (b.note) { cx.fillRect(x, y, 3, 3); cx.fillRect(x + 2, y - 6, 1, 7); cx.fillRect(x + 2, y - 6, 4, 2); } else cx.fillRect(x, y, 2, 2); }
  if (shutter) { const k = 1 - Math.min(1, Math.abs(shutter.t - 1)); cx.fillStyle = `rgba(45,27,56,${Math.min(1, k * k * (3 - 2 * k) * 1.05)})`; cx.fillRect(0, 0, vw, vh); }
  const hr = h | 0; $('time').textContent = `${hr}:${String((clock % 60) / 10 | 0)}0`; $('part').textContent = SEASON[season]; $('sun').className = hr < 6 || hr >= 19 ? 'moon' : '';
}
function heart(x, y) { x = x | 0; y = y | 0; cx.fillStyle = '#ee3f7f'; cx.fillRect(x - 3, y, 3, 3); cx.fillRect(x + 1, y, 3, 3); cx.fillRect(x - 2, y + 2, 5, 2); cx.fillRect(x - 1, y + 4, 3, 1); cx.fillRect(x, y + 5, 1, 1); }

// ═══ Résumé page, at #resume ════════════════════════════════════════════════
{ const v = F.cv, job = j => `<article><header><h3>${esc(j.org)}</h3><time>${esc(j.dates)}</time></header><p class="role">${esc(j.role)}${j.note ? `. ${esc(j.note)}` : ''}</p><ul>${j.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul></article>`;
  $('paper').innerHTML = `<h1>${esc(v.name)}</h1><p class="who">${esc(v.place)}<br><a href="mailto:${esc(v.email)}">${esc(v.email)}</a><br><a href="${esc(v.linkedin)}" target="_blank" rel="noopener">${esc(v.linkedinText)}</a><br><a href="${esc(v.github)}" target="_blank" rel="noopener">${esc(v.githubText)}</a></p><p class="hire">${esc(F.hire)}</p><p class="sum">${esc(v.summary)}</p><h2>Education</h2>${v.schools.map(job).join('')}<h2>Skills</h2><dl>${v.skills.map(s => `<dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd>`).join('')}</dl><h2>Professional Experience</h2>${v.jobs.map(job).join('')}`; }
function route() { const on = location.hash === '#resume'; $('cv').hidden = !on; keys.clear(); me.path = null; if (on) { if (!$('veil').hidden) shut(); $('cv').scrollTop = 0; $('leave').focus(); $('leave').textContent = playing ? 'Back to the Farm' : 'Play the Farm Game'; } }
addEventListener('hashchange', route);
$('leave').onclick = () => { location.hash = 'farm'; };
$('copy').onclick = async e => { try { await navigator.clipboard.writeText(F.cv.email); e.target.textContent = 'Copied'; } catch { e.target.textContent = F.cv.email; } setTimeout(() => e.target.textContent = 'Copy Email', 2500); };

// ═══ Start ══════════════════════════════════════════════════════════════════
let last = 0;
function frame(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if ($('cv').hidden) { now += dt; update(dt); draw(); } requestAnimationFrame(frame); }
function begin() { playing = true; $('title').hidden = true; $('hud').hidden = false; }
const firstHint = () => { const bed = grow(0).name + (season > 1 ? ' looks' : ' look'); toast(touch ? 'Tap where you want to go. The ' + bed + ' ready.' : 'Walk with arrow keys or WASD. The ' + bed + ' ready.'); };
$('start').onclick = () => { Sound.init(); Sound.play('farm'); Sound.fx('open'); const fresh = !seen.size; begin(); document.activeElement.blur(); if (fresh) letter(true); };

// The opening: a sealed letter, then Iris steps out of the house as the sun comes up
let dawn = 0;
function envelope(g, open, rise) { // open: 0 sealed, 1 flap up; rise: how far the page has come out
  const P = (c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); }; g.clearRect(0, 0, 140, 120);
  if (open) { for (let i = 0; i < 36; i++) P(i > 33 ? '#3a2140' : '#ecd3ad', 6 + i * 1.8 | 0, 48 - i, 128 - i * 3.6 | 0, 1); P('#fffdf6', 18, 50 - rise, 104, 60); P('#d9c6f7', 18, 50 - rise, 104, 2); for (let i = 0; i < 6; i++) P('#cbb8cf', 28, 60 - rise + i * 7, i === 0 ? 34 : 84 - i % 3 * 12, 2); }
  P('#3a2140', 4, 47, 132, 72); for (let i = 0; i < 32; i++) { const c = ['#ee6fa4', '#fff8ea', '#8b63cf', '#fff8ea'][i % 4]; P(c, 6 + i * 4, 49, 4, 3); P(c, 6 + i * 4, 114, 4, 3); if (i < 17) { P(c, 6, 49 + i * 4, 3, 4); P(c, 131, 49 + i * 4, 3, 4); } } P('#fff3dc', 9, 52, 122, 62);
  for (let i = 0; i < 40; i++) { P('#e6cfae', 9 + i * 1.5 | 0, 113 - i, 2, 1); P('#e6cfae', 129 - i * 1.5 | 0, 113 - i, 2, 1); }
  if (!open) { for (let i = 0; i < 38; i++) { const x = 9 + i * 1.6 | 0; P('#f7e2bf', x, 52 + i, 140 - x * 2, 1); P('#c9a77c', x, 52 + i, 2, 1); P('#c9a77c', 138 - x, 52 + i, 2, 1); }
    for (const [a, b] of [[4, 0], [2, 1], [1, 2], [0, 4]]) P('#a92a60', 59 + a, 78 + b, 22 - a * 2, 22 - b * 2); for (const [a, b] of [[3, 0], [1, 1], [0, 3]]) P('#d63f80', 61 + a, 80 + b, 18 - a * 2, 18 - b * 2); g.drawImage(Art.irises[0], 70 - Art.irises[0].width / 2 | 0, 89 - Art.irises[0].height / 2 | 0); }
}
function letter(first) {
  const L = F.letter, G = L.guide, k = touch ? 1 : 0; let going = first && !calm, t = 0;
  const paper = () => { if (!$('card').querySelector('.seal')) return; clearInterval(t); const c = $('card'); c.className = 'wood letter'; c.querySelector('.in').innerHTML = `<div class="page"><h2>${esc(L.hello)}</h2>${L.text.map(x => `<p>${esc(x)}</p>`).join('')}<p class="by">${esc(L.bye)}<b>Iris</b></p><p class="ps">${esc(L.ps)}</p></div><ul class="how"><li><canvas width="24" height="30"></canvas>${esc(G.walk[k])}</li><li><kbd>${touch ? '!' : 'E'}</kbd>${esc(G.use[k])}</li><li><kbd>✓</kbd>${esc(G.list)}</li><li><kbd>CV</kbd>${esc(G.cv)}</li></ul><div class="flip"><button id="go" class="main" type="button">${esc(first ? L.go : 'Back to the Farm')}</button><button id="hurry" type="button">${esc(L.cv)}</button></div>`;
    c.querySelector('.how canvas').getContext('2d').drawImage(Art.hero('right', 1, 'swingA', me.hat), 0, -3); $('go').onclick = shut; $('hurry').onclick = () => { going = false; shut(); location.hash = 'resume'; }; $('go').focus({ preventScroll: true }); c.scrollTop = 0; };
  card(`<div class="in"><button class="seal" type="button"><b>${esc(L.sealed)}</b><canvas width="140" height="120"></canvas><span>${esc(L.open)}</span></button></div>`, 'letter', () => { clearInterval(t); if (going) morning(); else if (first && location.hash !== '#resume') firstHint(); });
  $('card').classList.add('sealed'); const cv = $('card').querySelector('.seal canvas').getContext('2d'); envelope(cv, 0, 0); $('card').querySelector('.seal').focus();
  $('card').querySelector('.seal').onclick = () => { if (t) return; Sound.fx('open'); if (calm) return paper(); let i = 0; t = setInterval(() => { i++; envelope(cv, 1, Math.min(44, Math.max(0, (i - 5) * 4))); if (i > 19) paper(); }, 40); };
  if (!first) paper();
}
function morning() { // the screen clears, the door opens, Iris walks out, stretches, and the light comes up
  home = false; enter(outside); clock = 5.4 * 60; dawn = 1; me.x = 8.5 * T; me.y = 9.8 * T - 9; me.dir = 'down'; busy = 'wipe'; near = null; me.path = null; keys.clear();
  shutter = { t: 1, mid: null, walk: 1, x: me.x, slow: 1.05, then: () => { act('up', 1.5); Sound.fx('grow'); burst([me.x, me.y - 26], 16, ['#fff', '#ffd84d', '#ffb9d2'], 34, -20); toast(F.letter.morning); setTimeout(() => { if (!busy && !seen.has('board') && $('toast').textContent === F.letter.morning) firstHint(); }, 3200); } };
}
function boot(s) { let old = s; if (!old?.plots) try { old = JSON.parse(localStorage.getItem('iris-farm')); } catch {} if (!old?.plots) me.hat = WEATHER[season][0]; load(old); count(); enter(outside); setSeason(season, true); if (s?.playing) begin(); check(); route(); requestAnimationFrame(frame); }
const idle = () => !dancing && Sound.playing !== 'pond'; // a dance or the frog's rap keeps its own music
addEventListener('pointerdown', () => { if (playing) { Sound.init(); if (idle()) Sound.play('farm'); } }, true);
addEventListener('keydown', () => { if (playing) { Sound.init(); if (idle()) Sound.play('farm'); } }, true);
boot();
window.__farm = { skip() { if (!$('veil').hidden) shut(); if (shutter) { shutter.then = null; shutter.t = 2; } dawn = 0; clock = 540; }, postcard, get cast() { return cast && !!cast.on; }, get caught() { return [...caught]; }, me, hens, free, get spots() { return spots; }, outside, inside, travel, get home() { return home; }, get season() { return season; }, setSeason, land, get gifts() { return [...gifts]; }, get menu() { return menu?.map(o => o[0]); }, get plots() { return plots; }, seen: () => [...seen], go, use, set clock(v) { clock = v; }, get busy() { return busy; }, get near() { return near; }, get dancing() { return dancing; }, get party() { return party; } };
}
