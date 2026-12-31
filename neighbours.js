// The five neighbours. Each one is its own small scene; the words are in content.js.
// game.js calls Neighbours(kit) and gets back { chat }.
const Neighbours = kit => {
  const { F, $, esc, calm, card, talk, choose, hush, wipe, shut } = kit, N = F.neighbours, wait = ms => new Promise(r => setTimeout(r, ms));
  const img = k => kit.nb[k][0].img, pick = a => a[Math.random() * a.length | 0];
  const line = (k, l) => Array.isArray(l) ? l : ['npc', l];
  let run = 0, raf = 0; // run changes whenever a scene closes, so old timers stop quietly

  // ── shared frame: a picture on top, then who is speaking, then what you can do
  function scene(k, cls, html, tick) {
    const id = ++run, t0 = performance.now(); cancelAnimationFrame(raf);
    card(`<div class="scene ${cls}">${html}</div><div class="says"><canvas width="34" height="34"></canvas><div><b></b><p aria-live="polite"></p></div></div><div class="acts"></div>`, null, () => { run++; cancelAnimationFrame(raf); clearInterval(typing); if (cls === 'pond') kit.music('farm'); });
    $('card').classList.add('act', 'is-' + cls); $('shut').setAttribute('aria-label', 'Leave');
    const loop = () => { if (id !== run) return; tick?.((performance.now() - t0) / 1000); raf = requestAnimationFrame(loop); }; loop();
    return () => id === run;
  }
  const el = q => $('card').querySelector(q);
  let typing = 0, full = ''; // full: the rest of a line still being typed
  function says(k, l) { // shows one line; resolves once it is all there
    const [who, text] = line(k, l), mine = who === 'me', g = el('.says canvas').getContext('2d'), p = el('.says p'), face = mine ? kit.hero() : who === 'npc' ? img(k) : Art.stump;
    g.imageSmoothingEnabled = false; g.clearRect(0, 0, 34, 34);
    if (mine || who === 'npc') g.drawImage(face, Math.round(17 - face.width / 2), face.height > 34 ? 1 : 33 - face.height); else door(g);
    el('.says b').textContent = mine ? 'Iris' : who === 'npc' ? N[k].name : who; el('.says').classList.toggle('mine', mine);
    clearInterval(typing); full = ''; if (calm) { p.textContent = text; return; }
    let i = 0; full = text; p.textContent = ''; p.setAttribute('aria-label', text); const voice = mine ? 5 : kit.VOICE[N[k].name] ?? 2;
    typing = setInterval(() => { if (!p.isConnected) return clearInterval(typing); p.textContent = text.slice(0, i += 1); if (i % 4 === 0) kit.fx('talk', voice); if (i >= text.length) { clearInterval(typing); full = ''; } }, 14);
  }
  const door = g => { g.fillStyle = '#6e4538'; g.fillRect(7, 3, 20, 30); g.fillStyle = '#c98a5c'; g.fillRect(9, 5, 16, 28); g.fillStyle = '#a56b46'; g.fillRect(11, 8, 12, 9); g.fillRect(11, 20, 12, 10); g.fillStyle = '#ffd84d'; g.fillRect(21, 18, 2, 3); };
  // buttons under the speech; resolves with the index that was pressed
  const acts = labels => new Promise(r => { const a = el('.acts'); a.innerHTML = labels.map(l => `<button type="button">${esc(l)}</button>`).join(''); [...a.children].forEach((b, i) => b.onclick = () => { a.innerHTML = ''; kit.fx('open'); r(i); }); a.firstChild?.focus({ preventScroll: true }); a.scrollIntoView({ block: 'nearest' }); });
  const clear = () => { el('.acts').innerHTML = ''; };
  const next = async () => { await acts(['Next']); if (full) { clearInterval(typing); el('.says p').textContent = full; full = ''; await acts(['Next']); } }; // first press shows the whole line
  async function lines(k, ls) { for (const l of ls) { says(k, l); await next(); } }
  const finish = k => { kit.done(k); shut(); kit.gift(k); };

  // ── OWL: hush, and look up ────────────────────────────
  const rnd = Art.rnd(7), STARS = Array.from({ length: 230 }, () => [rnd() * 300, rnd() * 150, rnd() * 6.3, 1 + rnd() * 4, rnd()]);
  const TRUE = [[62, 44], [163, 92], [243, 33]], TWIN = [[[30, 40], [58, 92], [92, 30], [112, 78], [74, 62]], [[176, 84], [206, 36], [224, 98], [262, 78], [250, 28]]], HUE = [['#ff9cc4', '#8fd8ff', '#b7f0a0', '#fff', '#fff'], ['#c9b0f5', '#ffb27a', '#8ff0e0', '#ff8f8f', '#fff']];
  async function owl() {
    const o = N.owl.sky; let mode = 'find', got = [], lens = 0, shoot = -9, misses = 0;
    const live = scene('owl', 'sky', '<canvas width="300" height="160" aria-hidden="true"></canvas><div class="pins"></div>', t => {
      const g = el('.scene canvas').getContext('2d'); g.fillStyle = '#1b1440'; g.fillRect(0, 0, 300, 160); g.fillStyle = '#2a1f5c'; g.fillRect(0, 96, 300, 64); g.fillStyle = '#3b2b74'; g.fillRect(0, 132, 300, 28);
      const plus = (x, y, c, r = 3) => { g.fillStyle = c; g.fillRect(x - r, y, r * 2 + 1, 1); g.fillRect(x, y - r, 1, r * 2 + 1); g.fillRect(x - 1, y - 1, 3, 3); };
      const wild = mode === 'flare' ? 1 - lens : 0;
      if (mode !== 'twin') for (const [x, y, p, s, w] of STARS) { const a = calm ? .25 + w * .4 : .5 + .5 * Math.sin(t * s + p); g.globalAlpha = Math.min(1, a * .7 + wild); g.fillStyle = w > .8 ? '#ffc9e0' : '#dfe6ff'; g.fillRect(x | 0, y | 0, w > .6 ? 2 : 1, w > .6 ? 2 : 1); if (wild > w * .9) plus(x | 0, y | 0, '#fff3a0', wild > .6 ? 3 : 2); }
      g.globalAlpha = 1;
      if (mode === 'find' || mode === 'flare') TRUE.forEach(([x, y], i) => { plus(x, y, '#ffe98a', got.includes(i) || mode === 'flare' ? 4 : 2); if (got.includes(i)) { g.strokeStyle = '#ffd84d'; g.strokeRect(x - 7.5, y - 7.5, 16, 16); } });
      if (mode === 'find' && got.length === 3) { g.strokeStyle = '#ffe98a88'; g.beginPath(); TRUE.forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + .5, y + .5)); g.stroke(); }
      if (mode === 'twin') TWIN.forEach((s, j) => { const X = 75 + j * 150; g.fillStyle = '#0f0b2b'; g.beginPath(); g.arc(X, 72, 66, 0, 7); g.fill(); g.strokeStyle = '#8a6fd0'; g.lineWidth = 3; g.stroke(); g.lineWidth = 1; [...s, [X + 28, 50]].forEach(([x, y], i) => i !== 4 && plus(x, y, i === 5 ? '#ffd84d' : HUE[j][i], i === 5 ? 4 : 3)); });
      // the owl and Iris, small, on the hill
      g.fillStyle = '#120c2c'; g.beginPath(); g.ellipse(150, 176, 190, 32, 0, 0, 7); g.fill(); g.drawImage(img('owl'), 128, 147 - img('owl').height + 4); const h = kit.hero('up'); g.drawImage(h, 150, 150 - h.height + 4);
      if (t - shoot < .7) { g.fillStyle = '#fff'; for (let i = 0; i < 9; i++) g.fillRect(40 + (t - shoot) * 260 - i * 4 | 0, 14 + (t - shoot) * 60 - i | 0, 2, 1); } else if (!calm && Math.random() < .002) shoot = t;
    });
    const pins = el('.pins'), pin = (x, y, label, f) => { const b = document.createElement('button'); b.type = 'button'; b.style.cssText = `left:${x / 3}%;top:${y / 1.6}%`; b.setAttribute('aria-label', label); b.onclick = e => { e.stopPropagation(); f(b); }; pins.append(b); return b; };
    says('owl', o.find.ask);
    pins.onclick = () => { if (mode === 'find' && got.length < 3) { says('owl', o.find.miss[misses++ % o.find.miss.length]); } };
    let talking = false;
    await new Promise(r => TRUE.forEach(([x, y], i) => pin(x, y, `Steady star ${i + 1}`, async b => { if (talking) return; talking = true; got.push(i); b.remove(); kit.fx('grow'); pins.inert = true; await lines('owl', o.find.hits[got.length - 1]); if (!live()) return; pins.inert = talking = false; if (got.length === 3) r(); else says('owl', o.find.more[got.length - 1]); }))); if (!live()) return;
    mode = 'twin'; pins.onclick = null; says('owl', o.twin.ask); misses = 0;
    await new Promise(r => TWIN.forEach((s, j) => { const city = ['Boston', 'Portugal'][j], X = 75 + j * 150; s.slice(0, 4).forEach(([x, y], i) => pin(x, y, `Star ${i + 1}, ${city}`, () => says('owl', o.twin.miss[misses++ % 3]))); pin(X + 28, 50, `Gold star, upper right, ${city}`, () => { kit.fx('grow'); r(); }); }));
    pins.innerHTML = ''; await lines('owl', o.twin.end); if (!live()) return;
    mode = 'flare'; kit.fx('harvest'); says('owl', o.flare.ask);
    el('.acts').innerHTML = `<label class="lens"><span>${esc(o.flare.label)}</span><input type="range" min="0" max="100" value="0"></label><small>${esc(o.flare.tip)}</small>`;
    await new Promise(r => el('.lens input').oninput = e => { lens = e.target.value / 100; if (lens >= .97) { lens = 1; r(); } }); clear(); kit.fx('grow');
    await lines('owl', o.flare.end); if (live()) finish('owl');
  }

  // ── FOX: everything has a price ───────────────────────
  const ICON = {
    teapot: g => { g.fillStyle = '#4faeb0'; g.fillRect(6, 7, 12, 10); g.fillRect(8, 5, 8, 2); g.fillRect(2, 9, 2, 5); g.fillRect(2, 8, 4, 2); g.fillRect(20, 9, 2, 5); g.fillRect(18, 8, 4, 2); g.fillRect(3, 14, 4, 1); g.fillRect(17, 14, 4, 1); g.fillStyle = '#fff'; g.fillRect(8, 9, 2, 5); g.fillStyle = '#d63f80'; g.fillRect(11, 3, 2, 2); },
    papers: g => { for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#fff' : '#dfe6ff'; g.fillRect(4 + i % 3, 17 - i * 2, 15, 2); g.fillStyle = '#7a4fc0'; g.fillRect(6 + i % 3, 18 - i * 2, 6 + i % 4, 1); } },
    purses: g => [[2, 3, '#d63f80'], [13, 3, '#7a4fc0'], [2, 12, '#e08a3c'], [13, 12, '#4d8a43']].forEach(([x, y, c]) => { g.fillStyle = c; g.fillRect(x, y + 2, 9, 6); g.fillRect(x + 2, y, 5, 2); g.fillStyle = '#ffd84d'; g.fillRect(x + 3, y + 2, 3, 2); }),
    daysjar: g => { g.fillStyle = '#8a5140'; g.fillRect(7, 2, 10, 3); g.fillStyle = '#c9ecf5'; g.fillRect(5, 5, 14, 14); g.fillStyle = '#ffd84d'; g.fillRect(7, 12, 4, 4); g.fillRect(13, 14, 4, 4); g.fillRect(11, 8, 4, 4); g.fillStyle = '#7a9fd0'; g.fillRect(7, 16, 3, 3); g.fillRect(14, 9, 3, 3); },
  };
  async function fox() {
    const { bill: B, shop: S, tab: TB } = N.fox, rows = B.rows.map(r => [...r]); let total = B.total, coins = 0, spoken = 0, found = new Set(), miss = 0;
    const live = scene('fox', 'stall', `<p class="tab"><span>Your coins <b id="purse">0</b></span><span>${esc(TB.talk)} <b id="meter"></b></span></p><div id="desk"></div>`);
    const count = t => (t.match(/[.!?]+/g) || []).length; N.fox.hello.forEach(t => spoken += count(t));
    const meter = () => { $('purse').textContent = coins; $('meter').textContent = spoken * 2 + ' coins'; }, fsay = l => { if (line('fox', l)[0] === 'npc') spoken += count(line('fox', l)[1]); meter(); says('fox', l); };
    const flow = async ls => { for (const l of ls) { fsay(l); await next(); } };
    const cell = (id, v) => `<button type="button" id="c-${id}" class="${found.has(id) ? 'ok' : ''}" ${found.has(id) ? 'disabled' : ''}>${v}</button>`;
    const sheet = () => { $('desk').innerHTML = `<p class="pinned">${esc(B.note)}</p><table><thead><tr><th>Item</th><th>How many</th><th>Each</th><th>Cost</th></tr></thead><tbody>${rows.map((r, i) => `<tr><th>${esc(r[0])}</th><td>${cell('q' + i, r[1])}</td><td>${cell('p' + i, r[2])}</td><td>${cell('t' + i, r[3])}</td></tr>`).join('')}<tr class="sum"><th>Total</th><td></td><td></td><td>${cell('sum', total)}</td></tr></tbody></table>`; };
    const fix = id => { if (id === 'q0') { rows[0][1] = B.fixes.q0; rows[0][3] = B.fixes.q0 * rows[0][2]; } if (id === 't1') rows[1][3] = B.fixes.t1; if (id === 'sum' || found.has('sum')) total = rows.reduce((a, r) => a + r[3], 0); };
    sheet(); fsay(B.ask);
    await new Promise(r => $('desk').onclick = e => { const id = e.target.id?.slice(2); if (!e.target.matches('button') || found.has(id)) return;
      if (B.right[id]) { found.add(id); fix(id); coins++; kit.fx('harvest'); sheet(); fsay(B.right[id]); if (found.size === 3) { $('desk').onclick = null; r(); } }
      else { e.target.classList.add('no'); setTimeout(() => e.target.classList.remove('no'), 400); fsay(id === 't0' && !found.has('q0') ? B.knock : B.wrong[miss++ % B.wrong.length]); } });
    await next(); await flow(B.end); if (!live()) return;
    const bought = new Set(), shelf = () => { $('desk').innerHTML = `<div class="goods">${S.goods.map((x, i) => `<button type="button" ${bought.has(i) ? 'disabled' : ''}><canvas width="24" height="20"></canvas><span>${esc(x.name)}</span><i>${bought.has(i) ? 'Sold' : '1 coin'}</i></button>`).join('')}</div>`; S.goods.forEach((x, i) => ICON[x.icon]($('desk').querySelectorAll('canvas')[i].getContext('2d'))); };
    while (bought.size < 4) {
      shelf(); let i;
      if (coins) { fsay(S.ask); i = await new Promise(r => $('desk').querySelectorAll('button').forEach((b, j) => b.onclick = () => r(j))); coins--; kit.fx('plant'); }
      else { fsay(S.broke); await acts([S.plead, S.glare]); fsay(S.free); await acts(['Say thank you']); i = [0, 1, 2, 3].find(j => !bought.has(j)); }
      if (!live()) return; bought.add(i); shelf(); $('desk').querySelectorAll('button').forEach(b => b.disabled = true); await flow(S.goods[i].say); if (!live()) return;
    }
    fsay(TB.line); $('desk').innerHTML = `<table class="receipt"><tbody><tr><th>${esc(TB.talk)}, ${spoken} sentences</th><td>${spoken * 2}</td></tr><tr><th>${esc(TB.off)}</th><td>−${spoken * 2}</td></tr><tr class="sum"><th>Total</th><td>0</td></tr></tbody></table>`;
    await acts(['Pay zero coins']); if (live()) finish('fox');
  }

  // ── BADGER: slow down, and knock on every door ────────
  const TINT = { B: '#a9cbd6', C: '#f0d98a', D: '#e0a092' };
  async function badger() {
    const M = N.badger.map, been = new Set();
    const paint = () => { const g = el('.scene canvas').getContext('2d'); g.fillStyle = '#efe0bd'; g.fillRect(0, 0, 300, 160);
      const zone = (c, pts, l, x, y) => { g.fillStyle = TINT[c]; g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.fill(); g.strokeStyle = '#8a5140'; g.stroke(); g.fillStyle = '#5a3a3a'; g.font = '16px VT323,monospace'; g.fillText(l, x, y); };
      zone('B', [[186, 6], [294, 6], [294, 154], [176, 154], [196, 90]], 'B', 278, 24); zone('C', [[6, 6], [186, 6], [196, 90], [176, 154], [92, 154], [84, 96], [6, 84]], 'C', 12, 24); zone('D', [[6, 84], [84, 96], [92, 154], [6, 154]], 'D', 12, 102);
      g.fillStyle = '#7fb3cf'; for (let x = 100; x < 296; x += 2) g.fillRect(x, 126 + Math.sin(x / 17) * 7 | 0, 2, 6);
      g.fillStyle = '#4a2b57'; for (let y = 6; y < 154; y += 9) g.fillRect(150, y, 2, 5); g.font = '14px VT323,monospace'; g.fillText('ZIP 1', 116, 20); g.fillText('ZIP 2', 156, 20);
      M.doors.forEach((d, i) => { const x = d.x * 3 | 0, y = d.y * 1.6 | 0; g.fillStyle = '#4a2b57'; g.fillRect(x - 10, y - 3, 20, 14); g.fillStyle = been.has(i) ? '#ffe08a' : '#fff3dc'; g.fillRect(x - 8, y - 1, 16, 10); g.fillStyle = '#7a4fc0'; for (let k = 0; k < 6; k++) g.fillRect(x - 12 + k * 2, y - 3 - k, 24 - k * 4, 1); g.fillStyle = '#8a5140'; g.fillRect(x - 2, y + 3, 4, 6); }); };
    const live = scene('badger', 'map', `<canvas width="300" height="160" aria-hidden="true"></canvas><div class="pins"></div>`); el('.scene').insertAdjacentHTML('afterend', `<div class="tally"></div><p class="sub">${esc(M.note)}</p>`); paint(); document.fonts?.ready.then(() => live() && paint());
    says('badger', M.ask); const zip = d => d.x < 50 ? M.west : M.east;
    while (been.size < 5) {
      const i = await new Promise(r => { const p = el('.pins'); p.innerHTML = ''; M.doors.forEach((d, j) => { if (been.has(j)) return; const b = document.createElement('button'); b.type = 'button'; b.className = 'house'; b.style.cssText = `left:${d.x}%;top:${d.y + 2}%`; b.setAttribute('aria-label', `Knock on house ${j + 1}`); b.onclick = () => { p.innerHTML = ''; r(j); }; p.append(b); }); });
      const d = M.doors[i]; kit.fx('knock'); await wait(calm ? 0 : 480); if (!live()) return; been.add(i); paint(); await lines('badger', d.say); if (!live()) return;
      const ok = zip(d) === d.grade; el('.tally').insertAdjacentHTML('beforeend', `<span class="${ok ? '' : 'off'}">ZIP ${zip(d)}, door ${d.grade}</span>`); says('badger', ok ? M.same : M.differ);
    }
    await next(); await lines('badger', M.end); if (!live()) return; clear();
    if (await acts([M.quiet, M.speak]) === 0 && !calm) { el('.says p').textContent = '...'; await wait(1800); if (!live()) return; }
    await lines('badger', [M.last]); if (live()) finish('badger');
  }

  // ── TORTOISE: a story with a mind of its own ──────────
  async function tortoise() {
    const Y = ['#d63f80', '#ffd84d', '#7a4fc0', '#4faeb0', '#f07b4a', '#8fbf6a']; let rows = 0, shown = 0, nap = false, last = 0;
    const live = scene('tortoise', 'knit', '<canvas width="300" height="110" aria-hidden="true"></canvas>', t => {
      const g = el('.scene canvas').getContext('2d'), dt = Math.min(.1, t - last); last = t; shown = Math.min(rows, shown + dt * 14); g.fillStyle = '#f7dcc0'; g.fillRect(0, 0, 300, 110); g.fillStyle = '#e9c3a0'; for (let x = 0; x < 300; x += 20) g.fillRect(x, 0, 2, 84); g.fillStyle = '#b8744f'; g.fillRect(0, 84, 300, 26); g.fillStyle = '#a56548'; g.fillRect(0, 84, 300, 2);
      const T = img('tortoise'); g.fillStyle = '#7a4fc0'; g.fillRect(24, 88, 52, 8); g.drawImage(T, 50 - T.width / 2 | 0, 89 - T.height + (nap || calm ? 0 : Math.sin(t * 5) > .4 ? 1 : 0));
      for (let i = 0; i < shown | 0; i++) for (let j = 0; j < 12; j++) { g.fillStyle = Y[(i / 7 | 0) % 6]; g.fillRect(80 + i * 4, 62 + j * 2 + (i + j) % 2, 3, 2); g.fillStyle = '#ffffff55'; g.fillRect(80 + i * 4, 62 + j * 2 + (i + j) % 2, 1, 1); }
      const r = Math.max(4, 21 - shown * .36), X = 276; g.fillStyle = '#a92a60'; g.beginPath(); g.arc(X, 98 - r, r, 0, 7); g.fill(); g.strokeStyle = '#ff9cc4'; for (let k = -2; k < 3; k++) { g.beginPath(); g.ellipse(X, 98 - r, r * .9, Math.abs(k) * r * .3 + 1, k * .5, 0, 7); g.stroke(); } g.fillStyle = '#a92a60'; g.fillRect(80 + shown * 4 | 0, 97, Math.max(0, X - 80 - shown * 4), 1);
      if (nap) { g.fillStyle = '#4a2b57'; g.font = '18px VT323,monospace'; for (let i = 0; i < 3; i++) g.fillText('z', 64 + i * 9, 44 - i * 9 - (calm ? 0 : t * 5 % 5)); }
    });
    for (const b of N.tortoise.story) {
      for (const l of b.say) says('tortoise', l); rows += 4; if (b.nap) { await wait(calm ? 0 : 1500); if (!live()) return; nap = true; }
      const r = await acts(b.react.map(x => x[0])); nap = nap && b.react[r][1][0][0] === 'me'; rows += 3;
      await lines('tortoise', b.react[r][1]); nap = false; if (!live()) return; if (b.then) await lines('tortoise', b.then); if (!live()) return;
    }
    finish('tortoise');
  }

  // ── FROG: finish the bar ──────────────────────────────
  async function frog() {
    const R = N.frog.rap; let who = 0, hype = 0;
    const live = scene('frog', 'pond', '<canvas width="300" height="90" aria-hidden="true"></canvas><p class="bar them"></p><p class="bar mine"></p>', t => {
      const g = el('.scene canvas').getContext('2d'), b = kit.beat(84), bop = calm ? 0 : Math.abs(Math.sin(b * Math.PI)); g.fillStyle = '#123a4a'; g.fillRect(0, 0, 300, 90); g.fillStyle = '#1d6a78'; g.fillRect(0, 52, 300, 38);
      for (let i = 0; i < 26; i++) { const h = 6 + (calm ? 8 : Math.abs(Math.sin(b * 1.57 + i * 1.7)) * (12 + hype * 3)); g.fillStyle = ['#7ff0b8', '#8fd8ff', '#ffd84d', '#ff9cc4'][i % 4]; g.globalAlpha = .55; g.fillRect(6 + i * 11.3 | 0, 52 - h | 0, 7, h | 0); } g.globalAlpha = 1;
      g.fillStyle = '#4d8a43'; for (const x of [95, 205]) { g.beginPath(); g.ellipse(x, 78, 32, 7, 0, 0, 7); g.fill(); }
      const fr = img('frog'), h = kit.hero(who ? 'down' : 'left', who && !calm ? 1 + (b | 0) % 2 : 0, who ? ['out', 'up'][(b | 0) % 2] : 'rest'); g.drawImage(fr, 95 - fr.width / 2 | 0, 78 - fr.height - (who ? 0 : bop * 5) | 0); g.drawImage(h, 205 - h.width / 2 | 0, 80 - h.height - (who ? bop * 4 : 0) | 0);
    });
    kit.music('pond'); const them = el('.them'), mine = el('.mine'), beat = 60000 / 84;
    const drop = async (p, text, step) => { p.innerHTML = text.split(' ').map(w => `<span>${esc(w)}</span>`).join(' '); for (const w of p.children) { if (!live()) return; w.className = 'on'; kit.fx('talk', p === them ? -1 : 5); await wait(calm ? 0 : step); } };
    says('frog', R.ask);
    for (const [a, b, words, bad] of R.bars) {
      who = 0; mine.textContent = ''; await drop(them, a, beat / 3); if (!live()) return; who = 1; await drop(mine, b, beat / 3); if (!live()) return;
      mine.insertAdjacentHTML('beforeend', '&nbsp;<u>?</u>'); let left = [...words].sort(() => Math.random() - .5);
      for (;;) { const w = left[await acts(left)]; if (!live()) return; if (w === words[0]) { mine.querySelector('u').outerHTML = `<span class="on hit">${esc(w)}</span>`; hype++; kit.fx('grow'); await wait(calm ? 0 : 750); break; } left = left.filter(x => x !== w); says('frog', bad[words.indexOf(w) - 1]); }
      if (!live()) return;
    }
    says('frog', `“${R.title}”, by Cyan and Iris. Track one. Only track.`);
    if (await acts([R.play, 'Next']) === 0) { for (const [a, b, w] of R.bars) { who = 0; mine.textContent = ''; await drop(them, a, beat / 4); who = 1; await drop(mine, `${b} ${w[0]}`, beat / 4); await wait(calm ? 900 : beat / 2); if (!live()) return; } }
    says('frog', R.end[0]); await acts([R.bow]); await lines('frog', R.end.slice(1)); if (live()) finish('frog');
  }

  // ── at the door: first words in the world, then the scene ─
  const SCENES = { owl, fox, badger, tortoise, frog };
  function chat(k) {
    const n = N[k], say = (l, f) => talk(img(k), n.name, n.lab, l, f), go = () => SCENES[k](), bye = ['See you later', () => { hush(); kit.check(); }];
    const start = () => say([].concat(n.hello).map(l => ['npc', l]), go);
    if (kit.met(k)) return say([['npc', n.seasons[kit.season()]]], () => choose('What now?', [[n.again, k === 'owl' ? night : start], [n.chat.q, () => say(n.chat.say)], ['Show the work card', () => { hush(); kit.work(k); }], bye]));
    k === 'owl' ? night() : start();
    function night() { // Hoot only keeps night hours, so the visitor may wait with him
      const h = kit.clock() / 60; if (h >= 19 || h < 6) return start();
      const d = n.day, ask = () => choose(d.ask, [[d.wait, () => { hush(); wipe(() => kit.dusk()); const t = setInterval(() => { if (!kit.busy()) { clearInterval(t); start(); } }, 60); }], [d.poke, () => say([d.poked[0], ['npc', d.poked[1]]], ask)], bye]);
      say([['npc', d.line]], ask);
    }
  }
  return { chat };
};
