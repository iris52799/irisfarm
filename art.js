// Original pixel art, drawn in code. No image files to license.
const Art = (() => {
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  // Draw with P(color,x,y,w,h), then wrap the silhouette in a 1px dark outline.
  function spr(w, h, fn, line = '#3a2140') {
    const c = mk(w, h), g = c.getContext('2d', { willReadFrequently: true });
    const P = (col, x, y, ww = 1, hh = 1) => { g.fillStyle = col; g.fillRect(x, y, ww, hh); };
    // blob: pixel ellipse
    const B = (col, cx, cy, rx, ry) => { g.fillStyle = col; for (let y = Math.floor(-ry); y <= ry; y++) { const s = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry + .01)))); if (s > 0) g.fillRect(Math.round(cx - s), Math.round(cy + y), s * 2, 1); } };
    fn(P, B, g);
    if (line) {
      const d = g.getImageData(0, 0, w, h), a = (x, y) => x >= 0 && y >= 0 && x < w && y < h && d.data[(y * w + x) * 4 + 3] > 200;
      g.fillStyle = line;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!a(x, y) && (a(x - 1, y) || a(x + 1, y) || a(x, y - 1) || a(x, y + 1))) g.fillRect(x, y, 1, 1);
    }
    return c;
  }
  const flip = s => { const c = mk(s.width, s.height), g = c.getContext('2d'); g.translate(s.width, 0); g.scale(-1, 1); g.drawImage(s, 0, 0); return c; };
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ── Iris ───────────────────────────────────────────────────────────────────
  const H = '#33222e', H2 = '#54384a', S = '#ffdcc4', S2 = '#f0b9a0', W = '#fff6ee', BT = '#a4553f', ST = '#f4cf73', ST2 = '#d9a548', RB = '#ee6fa4';
  // Outfits made at the wardrobe are written as my-cut-hat-pattern-color-accent, all numbers.
  const DYE = ['#9a74dc', '#ee6fa4', '#d9475f', '#f07b4a', '#f4c53d', '#6cb45c', '#3fa7a3', '#4a7fd0', '#3d3560', '#fff3e0'];
  const deep = c => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * .76).toString(16).padStart(2, '0')).join('');
  const PRINT = [() => 0, (x, y) => y % 3 === 1, (x, y) => y % 2 === 0 && (x + y) % 4 === 0, (x, y) => ((x >> 1) + (y >> 1)) % 2 === 0]; // plain, stripes, dots, checks
  // dir: down up side; leg: 0 stand, 1 / 2 stride; arm: rest up out swingA swingB; hat: straw cap
  function iris(dir, leg, arm, hat) {
    const my = hat.startsWith('my-') ? hat.split('-').slice(1).map(Number) : null, [cut, top, print, c1, c2] = my || [], M = DYE[c1], Q = DYE[c2];
    const grad = hat === 'cap', WX = { spring: ['#f5a3c0', '#d97a9e', '#fff6ee'], summer: ['#ffd84d', '#e0ae2a', '#ffdcc4'], autumn: ['#c4622f', '#8f4322', '#c4622f'] }[hat], gown = hat === 'dance', coat = hat === 'coat', D = grad ? '#2a2333' : WX ? WX[0] : gown ? '#7fd4cf' : coat ? '#d9475f' : '#9a74dc', D2 = grad ? '#171221' : WX ? WX[1] : gown ? '#4faeb0' : coat ? '#a92e48' : '#7a54bd';
    return spr(24, 34, (P, B) => {
      const o = 3, bob = leg ? 0 : 0, X = (c, x, y, w = 1, h = 1) => P(c, x + o, y + 4 + bob, w, h);
      // legs
      const L = leg === 1 ? [-1, 1] : leg === 2 ? [1, -1] : [0, 0];
      if (dir === 'side') {
        X(S, 7 + (leg === 1 ? -2 : leg === 2 ? 1 : 0), 24, 2, 2); X(BT, 7 + (leg === 1 ? -3 : leg === 2 ? 1 : 0), 26 - (leg === 1 ? 1 : 0), 3, 2);
        X(S, 9 + (leg === 1 ? 1 : leg === 2 ? -2 : 0), 24, 2, 2); X(BT, 9 + (leg === 1 ? 1 : leg === 2 ? -3 : 0), 26 - (leg === 2 ? 1 : 0), 3, 2);
      } else {
        X(S, 6, 24, 2, 2 + Math.min(0, L[0])); X(BT, 5, 26 + Math.min(0, L[0]), 3, 2);
        X(S, 10, 24, 2, 2 + Math.min(0, L[1])); X(BT, 10, 26 + Math.min(0, L[1]), 3, 2);
      }
      // hair behind
      if (dir === 'down') { X(H, 2, 6, 14, 13); X(H, 1, 10, 2, 8); X(H, 15, 10, 2, 8); X(H2, 2, 17, 1, 2); X(H2, 15, 17, 1, 2); }
      if (dir === 'side') { X(H, 2, 6, 9, 14); X(H, 1, 10, 3, 9); X(H2, 2, 18, 3, 2); }
      // dress
      const dw = dir === 'side' ? 7 : 8, dx = dir === 'side' ? 6 : 5;
      const K = (x, y, w, h) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) X(PRINT[print](i, j) ? Q : M, i, j); }, MM = my && deep(M);
      if (my && cut === 1) { K(dx + 1, 16, dw - 2, 3); X(Q, dx, 19, dw, 1); K(dx - 1, 20, dw + 2, 2); K(dx - 2, 22, dw + 4, 4); X(MM, dx - 2, 25, dw + 4, 1); X(Q, dx - 2, 24, dw + 4, 1); }
      else if (my && cut === 2) { K(dx, 16, dw, 3); X(Q, dx, 19, dw, 2); K(dx, 21, dw, 2); K(dx - 1, 23, dw + 2, 3); X(MM, dx - 1, 26, dw + 2, 1); if (dir === 'down') { X(Q, 6, 16); X(Q, 7, 17); X(Q, 8, 18); X(Q, 11, 16); X(Q, 10, 17); X(Q, 9, 18); X(MM, 8, 21, 2, 3); } }
      else if (my && cut === 3) { X(Q, dx, 16, dw, 4); K(dx + 1, 18, dw - 2, 3); K(dx, 20, dw, 3); if (dir === 'side') K(7, 23, 5, 3); else { K(5, 23, 3, 3 + Math.min(0, L[0])); K(10, 23, 3, 3 + Math.min(0, L[1])); } if (dir !== 'side') { X(M, 6, 16, 1, 2); X(M, 11, 16, 1, 2); } X(ST, dx + 1, 18); X(ST, dx + dw - 2, 18); X(MM, dx + dw - 1, 20, 1, 3); }
      else if (my) { X(W, dx, 16, dw, 3); K(dx + 1, 17, dw - 2, 3); K(dx, 19, dw, 3); K(dx - 1, 22, dw + 2, 2); X(MM, dx - 1, 23, dw + 2, 1); if (dir === 'down') { X(M, 6, 16); X(M, 11, 16); X(ST, 8, 19, 2, 1); } }
      else if (grad) { // a full gown down to the shoes, with a crimson stole
        X(D, dx, 16, dw, 4); X(D, dx - 1, 20, dw + 2, 3); X(D, dx - 2, 23, dw + 4, 4); X(D2, dx - 2, 26, dw + 4, 1); X('#40364f', dx + 1, 20, 1, 6); X('#40364f', dx + dw - 2, 20, 1, 6);
        if (dir === 'down') { X('#fff6ee', 8, 16, 2, 11); X('#d9202f', 6, 16, 2, 8); X('#d9202f', 10, 16, 2, 8); X('#a3141f', 6, 23, 2, 1); X('#a3141f', 10, 23, 2, 1); X('#ffd84d', 10, 22); } else if (dir === 'up') { X('#d9202f', 6, 16, 6, 1); X('#d9202f', 7, 17, 4, 2); X('#ffd84d', 8, 18, 2, 1); } else X('#d9202f', 9, 16, 2, 8); }
      else if (hat === 'autumn') { // knitted jumper, scarf and a checked skirt
        X(D, dx, 16, dw, 4); X('#e08a4a', dx + 1, 18, dw - 2, 1); for (let j = 20; j < 24; j++) for (let i = dx - 1; i < dx + dw + 1; i++) X(j % 2 ^ i % 2 ? '#6d4a2e' : '#d9a548', i, j); X('#4d331f', dx - 1, 24, dw + 2, 1); X('#f4c53d', dx, 16, dw, 1); if (dir !== 'up') X('#f4c53d', dx + dw - 3, 17, 2, 3); }
      else { X(W, dx, 16, dw, 3); X(D, dx + 1, 17, dw - 2, 3); X(D, dx, 19, dw, 3); X(D, dx - 1, 22, dw + 2, 2); X(D2, dx - 1, 23, dw + 2, 1); X(D2, dx + dw - 1, 19, 1, 4);
      if (dir === 'down') { X(D, 6, 16); X(D, 11, 16); X(ST, 8, 19, 2, 1); } }
      // head
      if (dir === 'down') {
        X(S, 4, 7, 10, 9); X(S, 3, 10, 12, 4); X(S2, 5, 15, 8, 1);
        X(H, 3, 5, 12, 4); X(H, 3, 8, 3, 3); X(H, 12, 8, 3, 3); X(H, 3, 10, 1, 5); X(H, 14, 10, 1, 5); X(H2, 5, 5, 6, 1);
        X(H, 5, 11, 2, 3); X(H, 11, 11, 2, 3); X('#fff', 5, 11); X('#fff', 11, 11);
        X('#ffab9f', 4, 14, 2, 1); X('#ffab9f', 12, 14, 2, 1); X('#c9536a', 8, 14, 2, 1);
      } else if (dir === 'up') {
        X(H, 3, 5, 12, 12); X(H, 2, 8, 14, 12); X(H2, 5, 7, 1, 11); X(H2, 9, 8, 1, 11); X(H2, 12, 7, 1, 11); X(H, 3, 20, 12, 1);
      } else {
        X(S, 6, 7, 8, 9); X(S, 14, 11, 1, 2); X(S2, 7, 15, 6, 1);
        X(H, 3, 5, 11, 4); X(H, 3, 8, 5, 8); X(H, 12, 8, 1, 1); X(H2, 5, 6, 5, 1); X(H2, 4, 10, 1, 6);
        X(H, 11, 11, 2, 3); X('#fff', 12, 11); X('#ffab9f', 10, 14, 2, 1); X('#c9536a', 13, 14, 1, 1);
      }
      // arms
      const A = (x, y, w, h, hx, hy) => { X(!my ? (grad ? D : WX ? WX[2] : W) : cut === 2 ? M : cut ? Q : W, x, y, w, h); if (cut === 2 && w === 2) X(M, x - 1, y + 1, 4, h - 1); if (grad && w === 2) X(D, x - 1, y + 1, 4, h - 1); X(S, hx, hy, 2, 2); };
      if (dir === 'side') {
        if (arm === 'up') A(8, 10, 2, 7, 8, 8);
        else if (arm === 'out') A(9, 17, 5, 2, 14, 17);
        else { const s = arm === 'swingA' ? 2 : arm === 'swingB' ? -2 : 0; A(8 + (s > 0 ? 1 : 0) - (s < 0 ? 1 : 0), 17, 2, 3, 8 + s, 20); }
      } else {
        const l = arm === 'up' || arm === 'left', r = arm === 'up' || arm === 'right', out = arm === 'out';
        if (l) A(1, 11, 2, 7, 1, 9); else if (out) A(1, 17, 4, 2, 0, 17); else A(3, 17, 2, 3, 3, arm === 'swingA' ? 19 : 20);
        if (r) A(15, 11, 2, 7, 15, 9); else if (out) A(13, 17, 4, 2, 16, 17); else A(13, 17, 2, 3, 13, arm === 'swingB' ? 19 : 20);
      }
      // hats
      const bow = my ? Q : RB, QQ = my && deep(Q);
      if (my && top === 1) { X(Q, 5, 1, 9, 2); X(Q, 3, 3, 13, 2); X(QQ, 3, 5, 12, 1); X(QQ, 9, 0, 1, 1); }
      if (my && top === 2) { X('#58a548', 3, 5, 12, 2); for (let i = 0; i < 4; i++) { const c = [Q, '#fff', M, '#ffd84d'][i]; X(c, 3 + i * 3, 4, 3, 2); X(i === 3 ? '#fff' : '#ffd84d', 4 + i * 3, 4); } }
      if (my && top === 3) { X(Q, 10, 2, 3, 4); X(Q, 14, 2, 3, 4); X(QQ, 13, 3, 1, 2); X(QQ, 10, 5, 3, 1); X(QQ, 14, 5, 3, 1); }
      if (hat === 'straw' || my && top === 0) { X(ST, 5, 1, 8, 5); X('#ffe39a', 6, 1, 4, 2); X(bow, 5, 4, 8, 2); X(ST, 0, 6, 18, 2); X(ST2, 1, 7, 16, 1); if (dir !== 'up') { X(bow, dir === 'side' ? 5 : 12, 3, 2, 2); } }
      if (gown) { X(H, 7, 1, 4, 4); X('#fff', 10, 2, 2, 2); X(RB, 11, 3); X('#d8f5f1', dx - 1, 21, dw + 2, 1); }
      if (coat) { X('#fff', 4, 15, 10, 2); X('#fff', dx - 1, 22, dw + 2, 1); X('#ffb9d2', 3, 4, 12, 2); X('#ff9cc4', 2, 8, 2, 4); if (dir !== 'side') X('#ff9cc4', 14, 8, 2, 4); }
      if (hat === 'spring') { X('#8fcf74', dx - 1, 22, dw + 2, 1); X('#fff', dx + 2, 20); X('#fff', dx + 5, 21); X('#58a548', 3, 5, 12, 2); for (let i = 0; i < 4; i++) { X(['#ff9cc4', '#fff', '#c9b0f5', '#fff'][i], 3 + i * 3, 4, 3, 2); X('#ffd84d', 4 + i * 3, 4); } }
      if (hat === 'summer') { for (const [x, y] of [[1, 19], [4, 18], [6, 20], [2, 21], [5, 22]]) X('#fff', dx + x, y); X('#fff8e6', 5, 1, 8, 4); X('#4a7fd0', 5, 4, 8, 2); X('#fff8e6', -1, 6, 20, 2); X('#e6d3ae', 0, 7, 18, 1); if (dir === 'up') { X('#4a7fd0', 8, 7, 2, 4); } }
      if (hat === 'autumn') { X('#8a2f3c', 4, 2, 11, 3); X('#8a2f3c', 3, 3, 13, 2); X('#b04a56', 5, 2, 4, 1); X('#5f1f2a', 4, 5, 11, 1); X('#5f1f2a', 9, 1); }
      if (hat === 'cap') { X('#2a2333', 4, 3, 10, 4); X('#40364f', 1, 1, 16, 2); X('#2a2333', 3, 3, 12, 1); X(ST, 9, 1); X(ST, 15, 2, 1, 6); X(ST2, 15, 6, 1, 3); }
    });
  }
  const cache = {};
  const hero = (dir, leg, arm, hat) => {
    const k = [dir, leg, arm, hat].join(); if (cache[k]) return cache[k];
    return cache[k] = dir === 'left' ? flip(iris('side', leg, arm, hat)) : iris(dir === 'right' ? 'side' : dir, leg, arm, hat);
  };

  // ── Neighbours ─────────────────────────────────────────────────────────────
  const owl = spr(24, 28, (P, B) => {
    B('#8a5f45', 12, 16, 9, 10); B('#a87a58', 12, 9, 9, 7); P('#8a5f45', 3, 2, 3, 4); P('#8a5f45', 18, 2, 3, 4); B('#f0d9b5', 12, 19, 6, 7);
    for (let i = 0; i < 6; i++) P('#c79f77', 8 + (i % 3) * 3, 17 + (i >> 1) * 2, 2, 1);
    B('#fff', 8, 10, 4, 4); B('#fff', 16, 10, 4, 4); P('#2c1c2e', 7, 9, 3, 3); P('#2c1c2e', 14, 9, 3, 3); P('#fff', 7, 9); P('#fff', 14, 9);
    P('#d6a43c', 4, 8, 1, 5); P('#d6a43c', 12, 9, 1, 1); P('#d6a43c', 19, 8, 1, 5); P('#f0a03c', 11, 12, 2, 3);
    P('#704a37', 3, 14, 2, 8); P('#704a37', 19, 14, 2, 8); P('#f0a03c', 8, 25, 3, 2); P('#f0a03c', 13, 25, 3, 2); P('#6d5bd0', 9, 22, 6, 1);
  });
  const tortoise = spr(30, 22, (P, B) => {
    B('#a9c46c', 24, 9, 4, 5); P('#a9c46c', 20, 11, 4, 5); P('#a9c46c', 5, 17, 5, 4); P('#a9c46c', 17, 17, 5, 4); P('#8aa651', 5, 20, 5, 1); P('#8aa651', 17, 20, 5, 1);
    B('#8f5f3e', 12, 12, 10, 8); P('rgba(0,0,0,0)', 0, 0); P('#74472f', 2, 16, 20, 2); B('#c08a55', 12, 10, 3, 3); B('#c08a55', 6, 13, 2, 2); B('#c08a55', 18, 13, 2, 2);
    P('#2c1c2e', 25, 8, 1, 2); P('#fff', 23, 7, 5, 1); P('#fff', 23, 10, 5, 1); P('#d98', 26, 12, 2, 1); P('#f7b7cf', 20, 2, 7, 3); P('#e58fb0', 21, 4, 6, 1);
  });
  const frog = spr(22, 18, (P, B) => {
    B('#5fb35a', 11, 11, 9, 6); B('#5fb35a', 6, 5, 3, 4); B('#5fb35a', 16, 5, 3, 4); B('#d9efb0', 11, 13, 6, 4);
    P('#fff', 4, 3, 3, 3); P('#fff', 15, 3, 3, 3); P('#2c1c2e', 5, 3, 2, 3); P('#2c1c2e', 15, 3, 2, 3); P('#2f7d4a', 7, 10, 8, 1); P('#ff9d9d', 4, 9, 2, 1); P('#ff9d9d', 16, 9, 2, 1);
    P('#418f48', 1, 15, 5, 2); P('#418f48', 16, 15, 5, 2);
  });
  const hen = f => spr(14, 14, (P, B) => {
    B('#fff4e4', 6, 8, 5, 4); P('#fff4e4', 8, 2, 4, 6); P('#e8d3c2', 1, 5, 2, 4); P('#e8d3c2', 4, 8, 4, 2); P('#e4475b', 9, 1, 2, 1); P('#f2a43a', 12, 4, 1, 1); P('#2c1c2e', 10, 3); P('#e4475b', 11, 6, 1, 1);
    P('#f2a43a', f ? 4 : 5, 12, 1, 1); P('#f2a43a', f ? 8 : 7, 12, 1, 1);
  });
  const hens = [hen(0), hen(1)], hensL = hens.map(flip);

  // ── Crops: stage 0 seeds, 1 sprout, 2 leafy, 3 ripe. One drawing per season and project ──
  const RIPE = {
    peas: (P, B) => { for (const [x, y] of [[5, 16], [13, 19]]) { B('#8fd65f', x, y, 3, 7); P('#c9f29a', x - 2, y - 4, 1, 8); for (const q of [-4, 0, 4]) P('#4f9a3a', x, y + q - 1, 2, 2); P('#3d7f42', x, y - 9, 1, 3); } P('#fff', 8, 10, 3, 2); P('#f3b7dc', 9, 9, 1, 1); },
    cherry: (P, B) => { P('#3d7f42', 9, 9, 1, 3); P('#3d7f42', 7, 12, 2, 3); P('#3d7f42', 5, 15, 2, 4); P('#3d7f42', 10, 12, 2, 3); P('#3d7f42', 12, 15, 1, 5); B('#74bd5e', 13, 9, 4, 2); for (const [x, y] of [[5, 21], [13, 23]]) { B('#d4213f', x, y, 4, 4); P('#ff9aa8', x - 2, y - 2, 2, 2); } },
    pear: (P, B) => { P('#7b4a3a', 5, 10, 1, 4); P('#7b4a3a', 13, 12, 1, 4); B('#74bd5e', 9, 10, 3, 2); for (const [x, y] of [[5, 22], [13, 24]]) { B('#e8c63c', x, y - 6, 2, 3); B('#e8c63c', x, y, 4, 4); P('#fff0a0', x - 2, y - 2, 1, 3); P('#e58a3a', x + 1, y + 1, 2, 2); } },
    holly: (P, B) => { const leaf = (x, y, d) => { P('#2f7d4c', x, y, 6, 3); P('#2f7d4c', x + 1, y - 1, 1, 5); P('#2f7d4c', x + 4, y - 1, 1, 5); P('#7cc08c', x + 1, y + 1, 4, 1); P('#2f7d4c', x + (d > 0 ? 6 : -1), y + 1, 1, 1); }; leaf(2, 15, -1); leaf(10, 15, 1); P('#7b4a3a', 8, 11, 2, 17); leaf(6, 10, 1); for (const [x, y] of [[6, 21], [12, 21]]) { B('#e0263f', x, y, 3, 3); P('#ffb3bd', x - 1, y - 2, 2, 1); } },
    carrot: P => 0, // the root and leaves are drawn below
    blueberry: (P, B) => { for (const [x, y] of [[4, 15], [10, 13], [13, 19], [7, 20]]) { B('#4a62c9', x + 1, y + 1, 2, 2); P('#fff', x, y, 2, 2); P('#241a3c', x + 1, y + 1); } },
    corn: (P, B) => { for (const x of [4, 11]) { B('#ffcf3f', x + 1, 14, 2, 5); P('#fff0a0', x, 10, 1, 6); P('#58a548', x - 1, 17, 1, 5); P('#58a548', x + 3, 17, 1, 5); P('#c98a5c', x, 7, 2, 2); } },
    kale: (P, B) => { B('#3f8a68', 9, 21, 8, 6); for (const [x, y] of [[2, 18], [5, 15], [9, 14], [13, 16], [15, 20], [3, 24], [13, 25]]) P('#8fd0a4', x, y + 1, 2, 2); B('#c98ad0', 9, 21, 5, 4); B('#f0cdf0', 9, 20, 2, 2); P('#a765b5', 6, 23, 6, 1); },
    daffodil: (P, B) => { for (const [x, y] of [[5, 16], [12, 11]]) { P('#3d7f42', x, y, 1, 28 - y); B('#ffe45c', x, y, 4, 3); P('#fff6b0', x - 2, y - 2, 2, 1); B('#f59a2f', x, y, 2, 1); P('#c9701c', x - 1, y); } },
    mushroom: (P, B) => { for (const [x, y, q] of [[6, 16, 5], [13, 21, 4]]) { P('#fff1de', x - 1, y, 3, 28 - y); B('#c97b4a', x, y - 1, q, 3); P('#ffe9c4', x - 2, y - 3, 2, 1); P('#ffe9c4', x + 1, y - 1, 1, 1); } },
    aconite: (P, B) => { for (const [x, y] of [[4, 21], [9, 17], [14, 22]]) { B('#ffd62e', x, y, 3, 3); P('#fff3a0', x - 1, y - 2, 2, 1); P('#3d7f42', x - 3, y + 3, 6, 1); } },
    strawberry: (P, B) => { for (const [x, y] of [[4, 22], [10, 20], [14, 24]]) { B('#e8344e', x, y, 3, 3); P('#ffd9a0', x - 1, y); P('#ffd9a0', x + 1, y + 1); P('#3d7f42', x - 1, y - 3, 3, 1); } },
    pumpkin: (P, B) => { B('#e8792c', 9, 22, 8, 6); B('#ff9d45', 9, 22, 3, 6); P('#c95f1d', 5, 18, 1, 9); P('#c95f1d', 13, 18, 1, 9); P('#3d7f42', 8, 14, 2, 4); },
    beet: (P, B) => { B('#f2dfe6', 9, 24, 5, 4); P('#cf9fb4', 6, 25, 6, 1); for (const x of [5, 8, 11]) P('#b0386a', x, 13, 1, 8); B('#4d9a4d', 5, 13, 2, 4); B('#58a548', 9, 11, 2, 5); B('#4d9a4d', 13, 13, 2, 4); },
    tulip: (P, B, o) => { const c = o ? '#7a54bd' : '#ff6f91', l = o ? '#c9b0f5' : '#ffc2d2'; for (const [x, y] of [[4, 14], [9, 10], [14, 15]]) { P('#3d7f42', x, y + 2, 1, 26 - y); B(c, x, y, 2, 3); P(c, x - 2, y - 4, 1, 2); P(c, x + 1, y - 4, 1, 2); P(l, x - 1, y - 1, 1, 2); } },
    fizz: (P, B, o) => berries(P, B, o ? '#ff5f9e' : '#4fc3e8', o ? '#ffd0e2' : '#d5f6ff'),
    cranberry: (P, B, o) => berries(P, B, o ? '#ffd23f' : '#d42a45', '#fff'),
    frostberry: (P, B, o) => berries(P, B, o ? '#ff6f91' : '#e9f6ff', o ? '#fff' : '#9fd0ff'),
  };
  const berries = (P, B, c, l) => { for (const [x, y] of [[4, 14], [10, 12], [13, 18], [6, 20]]) { B(c, x + 1, y + 1, 2, 2); P(l, x, y); } };
  const BUSH = { blueberry: 1, fizz: 1, cranberry: 1, frostberry: 1 }, LOW = { strawberry: 1, pumpkin: 1, melon: 1 };
  function crop(id, st, odd) {
    return spr(18, 30, (P, B) => {
      const g = '#58a548', g2 = '#3d7f42', ripe = st === 3;
      if (st === 0) { P('#e8c98f', 5, 26, 2, 1); P('#e8c98f', 11, 27, 2, 1); P('#e8c98f', 8, 24, 2, 1); return; }
      if (st === 1) { P(g, 8, 24, 2, 4); P(g, 5, 22, 3, 2); P(g, 10, 21, 3, 2); return; }
      if (id === 'carrot') { const h = ripe ? 0 : 4; P(g, 8, 14 + h, 2, 11 - h); P(g, 4, 15 + h, 3, 3); P(g2, 5, 18 + h, 3, 4); P(g, 11, 14 + h, 3, 4); P(g2, 10, 18 + h, 3, 4); if (ripe) { B('#f58a34', 9, 25, 4, 3); P('#ffb465', 6, 24, 3, 1); P('#d96c26', 7, 27, 5, 1); } return; }
      if (id === 'sunflower') { const y = ripe ? 0 : 9; P(g2, 8, 10 + y, 2, 18 - y); P(g, 4, 19, 4, 2); P(g, 10, 16 + y / 3, 4, 2); if (ripe) { B('#ffc93c', 9, 8, 7, 7); B('#ffe07a', 9, 6, 4, 3); B('#7c4a2d', 9, 8, 3, 3); P('#a56a3f', 8, 7, 2, 1); } else P(g, 7, 16, 4, 4); return; }
      if (LOW[id]) { P(g, 2, 21, 6, 3); P(g2, 10, 20, 6, 3); P(g, 6, 18, 4, 3); if (!ripe) P('#ffd84d', 8, 22, 2, 2); }
      else if (BUSH[id]) { P(g2, 8, 16, 2, 12); B(g, 9, 17, 6, 6); B(g2, 11, 20, 3, 3); }
      else if (id === 'corn') { P(g2, 5, ripe ? 9 : 16, 2, ripe ? 19 : 12); P(g2, 12, ripe ? 9 : 17, 2, ripe ? 19 : 11); P(g, 2, 19, 3, 2); P(g, 8, 17, 4, 2); P(g, 14, 20, 3, 2); }
      else if (id !== 'mushroom' || !ripe) { P(g2, 8, 20, 2, 8); P(g, 4, 20, 2, 8); P(g, 12, 21, 2, 7); P(g2, 6, 23, 1, 5); P(g, 10, 18, 1, 9); }
      if (id === 'melon' && ripe) { B('#7ccf6a', 9, 23, 7, 5); for (const x of [4, 8, 12]) P('#3f8f4e', x, 19, 1, 9); P('#c4f0a4', 5, 20, 2, 2); P(g2, 8, 16, 2, 2); }
      else if (ripe) RIPE[id](P, B, odd);
    });
  }
  const cropCache = {};
  const crops = (id, st, odd) => cropCache[id + st + !!odd] ||= crop(id, st, odd);

  // Snow settles on the top edge of anything: whiten the first pixels of every column.
  function snow(img, deep = 3) {
    const c = mk(img.width, img.height + 2), g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 2); const d = g.getImageData(0, 0, c.width, c.height).data;
    const top = x => { for (let y = 0; y < c.height; y++) if (d[(y * c.width + x) * 4 + 3] > 200) return y; return -1; };
    for (let x = 1; x < c.width - 1; x++) { const y = top(x); if (y < 0 || y > c.height * .72) continue; const q = deep + (x * 7 % 5 > 2 ? 1 : 0); g.fillStyle = '#fff'; g.fillRect(x, y, 1, q); g.fillStyle = '#c3d6f2'; g.fillRect(x, y + q, 1, 1); }
    return c;
  }

  // ── Trees, buildings, props ────────────────────────────────────────────────
  const LEAF = { // darkest to lightest, for spring, summer, autumn, winter
    cherry: [['#c9568c', '#ee8bb5', '#ffb9d2', '#ffe0ea'], ['#2f7350', '#4a9c55', '#74bd5e', '#a9da78'], ['#a8323c', '#d9503f', '#f07b4a', '#ffb061'], ['#8fa8cf', '#bcd0ec', '#e3eefb', '#ffffff']],
    green: [['#2f7350', '#459457', '#6cb45c', '#9fd373'], ['#1f6147', '#34824c', '#569f50', '#86c262'], ['#b5651f', '#e09a32', '#f4bf4a', '#ffe07a'], ['#245a52', '#39776a', '#5f9a86', '#dff0f4']],
    plum: [['#6e4bab', '#9270cf', '#b596e6', '#d9c6f7'], ['#28684a', '#3f8e55', '#68b05a', '#98d070'], ['#6b2f55', '#94426a', '#bd5f78', '#e08f8c'], ['#7d8fc4', '#a9b7e0', '#d3dcf5', '#ffffff']] };
  const treeCache = {}, tree = (kind, seed, season = 0) => treeCache[kind + seed + season] ||= (t => season === 3 ? snow(t, 6) : t)(spr(46, 58, (P, B) => {
    const C = LEAF[kind][season], r = rnd(seed);
    P('#7b4a3a', 19, 38, 8, 18); P('#9b6247', 20, 38, 3, 18); P('#7b4a3a', 16, 54, 14, 2);
    B(C[0], 23, 26, 20, 16); B(C[1], 22, 22, 19, 16); B(C[1], 13, 28, 11, 9); B(C[1], 33, 27, 11, 9); B(C[2], 19, 17, 13, 10); B(C[2], 32, 23, 7, 5); B(C[3], 15, 12, 6, 4);
    for (let i = 0; i < 46; i++) { const a = r() * 6.3, d = Math.sqrt(r()), x = 22 + Math.cos(a) * d * 18, y = 23 + Math.sin(a) * d * 15; P(C[Math.min(3, Math.max(0, Math.floor(3.6 - y / 12 + r())))], Math.round(x), Math.round(y), 2, 1); }
  }));
  const oaks = [['#28674c', '#3b8653', '#5aa75a', '#8ecb6c'], ['#1f5a43', '#2f7549', '#4b9550', '#7dbb60'], ['#9c4a22', '#cf7a2c', '#eda33e', '#ffd36a'], ['#24544e', '#35706a', '#5b9490', '#d6ebf2']].map((K, n) => (t => n === 3 ? snow(t, 7) : t)(spr(84, 98, (P, B) => {
    const r = rnd(77); P('#6f4437', 32, 56, 20, 40); P('#8f5b44', 35, 56, 6, 40); P('#6f4437', 26, 91, 32, 5); P('#6f4437', 50, 60, 18, 5);
    B(K[0], 42, 40, 39, 28); B(K[1], 40, 34, 37, 28); B(K[2], 34, 27, 27, 18); B(K[2], 58, 38, 14, 9); B(K[3], 27, 19, 14, 8);
    for (let i = 0; i < 130; i++) { const a = r() * 6.3, d = Math.sqrt(r()), y = 36 + Math.sin(a) * d * 26; P(K[Math.min(3, Math.max(0, Math.floor(3.7 - y / 17 + r())))], Math.round(41 + Math.cos(a) * d * 35), Math.round(y), 3, 1); }
    P('#2a2333', 36, 68, 12, 18); P('#3d3350', 37, 69, 10, 16); for (let i = 0; i < 4; i++) { P('#7ff0c8', 38, 71 + i * 4, 3, 1); P('#ff8fc0', 43, 71 + i * 4, 1, 1); }
  })));
  const shingles = (P, x, y, w, h, c1, c2, c3) => { P(c1, x, y, w, h); for (let j = 0; j < h; j += 5) { P(c2, x, y + j + 4, w, 1); for (let i = (j / 5 % 2) * 4; i < w; i += 8) P(c2, x + i, y + j, 1, 4); } P(c3, x, y, w, 2); };
  const planks = (P, x, y, w, h, c1, c2) => { P(c1, x, y, w, h); for (let j = 5; j < h; j += 6) P(c2, x, y + j, w, 1); };
  const win = (P, x, y, w = 14, h = 13) => { P('#fff6ee', x, y, w, h); P('#8fd3ea', x + 2, y + 2, w - 4, h - 4); P('#c9f0f7', x + 3, y + 3, 3, 3); P('#fff6ee', x + (w >> 1) - 1, y, 2, h); P('#fff6ee', x, y + (h >> 1), w, 1); P('#a4553f', x - 1, y + h, w + 2, 3); for (let i = 0; i < w; i += 3) P(['#ee6fa4', '#ffd84d', '#fff'][i % 9 / 3 | 0], x + i, y + h - 2, 2, 2); };
  const house = spr(116, 110, (P, B) => {
    P('#b7684f', 84, 6, 12, 26); P('#d58468', 85, 6, 4, 26); P('#7b4a3a', 82, 4, 16, 4);
    P('#8f6d75', 4, 100, 108, 8); planks(P, 6, 56, 104, 46, '#fbe3c8', '#e6bf9f'); P('#c98f6d', 6, 56, 3, 46); P('#c98f6d', 107, 56, 3, 46);
    for (let i = 0; i < 28; i++) P(i % 3 ? '#8b63cf' : '#8159c4', 30 - i, 18 + i, 56 + i * 2, 1);
    shingles(P, 2, 44, 112, 16, '#8b63cf', '#6a45a8', '#a985e6'); for (let j = 22; j < 44; j += 5) for (let i = 34 - (j - 18); i < 84 + (j - 18); i += 8) P('#6a45a8', i, j, 6, 1);
    P('#b998f0', 30, 16, 56, 3);
    B('#fbe3c8', 58, 36, 12, 10); B('#8fd3ea', 58, 36, 6, 6); P('#fff6ee', 57, 30, 2, 13); P('#fff6ee', 52, 36, 13, 1);
    P('#7b4a3a', 48, 72, 20, 30); P('#c4704f', 50, 74, 16, 28); P('#a4553f', 57, 74, 1, 28); P('#ffd84d', 62, 88, 2, 2); P('#cfc0c9', 45, 102, 26, 6); P('#e7dbe2', 45, 102, 26, 2);
    win(P, 20, 72, 18, 16); win(P, 80, 72, 18, 16); P('#ffd84d', 44, 72, 3, 5);
    B('#ee8bb5', 12, 100, 6, 5); B('#5aa75a', 104, 100, 7, 6); P('#ffe0ea', 9, 97, 2, 2); P('#ffe0ea', 13, 100, 2, 2);
  });
  const shed = spr(66, 72, (P, B) => {
    planks(P, 4, 32, 58, 36, '#c98a5c', '#a56b46'); for (let i = 0; i < 20; i++) P(i % 4 === 3 ? '#a5405c' : '#cf5c74', 18 - i, 12 + i, 30 + i * 2, 1); P('#e88a98', 18, 11, 30, 2);
    P('#7b4a3a', 20, 42, 26, 26); P('#e0b184', 22, 44, 22, 24); P('#a56b46', 32, 44, 2, 24); for (let i = 0; i < 9; i++) { P('#a56b46', 23 + i, 46 + i * 2, 2, 2); P('#a56b46', 42 - i, 46 + i * 2, 2, 2); }
    P('#dfe4ee', 8, 44, 6, 3); P('#7b4a3a', 10, 47, 2, 15); P('#dfe4ee', 52, 40, 2, 8); P('#dfe4ee', 55, 40, 2, 8); P('#dfe4ee', 52, 47, 5, 2); P('#7b4a3a', 54, 49, 2, 14);
  });
  const greenhouse = spr(84, 74, (P, B) => {
    for (let i = 0; i < 22; i++) P('#c4ecec', 24 - i, 8 + i, 36 + i * 2, 1); P('#b2e2e4', 4, 30, 76, 40); P('#def8f5', 8, 32, 8, 34); P('#def8f5', 52, 32, 6, 34);
    for (const [x, c] of [[8, '#5aa75a'], [18, '#3b8653'], [54, '#5aa75a'], [66, '#3b8653']]) { B(c, x + 4, 58, 6, 9); P('#ee6fa4', x + 2, 52, 3, 3); P('#ffd84d', x + 6, 57, 2, 2); }
    for (const x of [2, 20, 33, 49, 62, 78]) P('#fff', x, 30, 3, 40); P('#fff', 2, 28, 80, 3); P('#fff', 2, 48, 80, 2); P('#fff', 23, 7, 38, 3); P('#8f6d75', 2, 68, 80, 4); P('#fff', 41, 8, 2, 22);
    P('#7aa7b0', 35, 40, 14, 28); P('#aedde0', 37, 42, 10, 24); P('#ffd84d', 45, 54, 2, 2);
  });
  const curtain = spr(164, 78, (P, B) => {
    P('#54304f', 4, 10, 156, 64); for (let x = 4; x < 160; x += 8) P('#6b3f66', x, 14, 4, 60);
    for (const s of [0, 1]) for (let i = 0; i < 5; i++) { const x = s ? 156 - i * 7 : 2 + i * 7; P(i % 2 ? '#d64d84' : '#ee6fa4', x, 12, 7, 60 - i * 7); }
    P('#c23c74', 0, 6, 164, 12); for (let x = 0; x < 164; x += 14) { B('#ee6fa4', x + 7, 18, 7, 5); P('#ffd84d', x, 21, 14, 1); } P('#ffd84d', 0, 4, 164, 3);
    for (const [x, y] of [[60, 34], [102, 30], [82, 44], [48, 52], [116, 50]]) { P('#ffe9a8', x, y - 2, 1, 5); P('#ffe9a8', x - 2, y, 5, 1); }
    B('#ffe9a8', 82, 11, 5, 5);
  });
  const speaker = spr(18, 26, (P, B) => { P('#3b2e4a', 1, 1, 16, 24); P('#5a4870', 2, 2, 14, 2); B('#8b7aa8', 9, 9, 4, 4); B('#2a2035', 9, 9, 2, 2); B('#8b7aa8', 9, 18, 5, 5); B('#2a2035', 9, 18, 3, 3); });
  const mailbox = spr(18, 28, (P, B) => { P('#a56b46', 7, 14, 4, 13); P('#ee6fa4', 1, 5, 16, 10); P('#ff9cc4', 2, 4, 14, 3); P('#c9477f', 1, 13, 16, 2); P('#ffd84d', 14, 1, 2, 7); P('#fff6ee', 3, 8, 7, 4); P('#c9477f', 6, 9, 1, 1); });
  // the pond's name in a tiny 3 by 5 alphabet, on a wooden sign
  const ABC = { F: '74644', U: '55557', N: '65555', A: '25755', C: '34443', T: '72222', P: '65644', O: '25552', D: '65556' };
  const pondSign = spr(58, 42, P => { // a wooden fish that points at the pond
    const word = (t, x, y, c) => [...t].forEach((l, i) => ABC[l] && [...ABC[l]].forEach((r, j) => { for (let k = 0; k < 3; k++) if (r & (4 >> k)) P(c, x + i * 4 + k, y + j); }));
    for (const x of [19, 40]) { P('#7b4a3a', x, 24, 3, 17); P('#a56b46', x, 24, 1, 17); }
    for (let y = 0; y < 24; y++) { const u = (y - 11.5) / 12, w = Math.round(Math.sqrt(1 - u * u * .8) * 23), c = y % 8 === 7 ? '#c48a5c' : '#e6b682'; P(c, 33 - w, 3 + y, w * 2, 1); } // three planks
    for (let y = 0; y < 17; y++) { const w = 3 + Math.abs(y - 8) * .6 | 0; P(y % 8 === 5 ? '#a5633f' : '#c98a5c', 1 + (Math.abs(y - 8) < 3 ? 3 : 0), 7 + y, w + 6, 1); } // tail
    P('#c98a5c', 26, 1, 13, 2);
    word('FUN FACT', 15, 10, '#4a2b45'); word('POND', 15, 17, '#4a2b45'); for (let i = 0; i < 6; i++) P('#3f8fc4', 33 + i * 2, 19 + i % 2, 2, 1);
    P('#fff', 49, 10, 3, 4); P('#2d1b38', 50, 11, 2, 3); });
  const board = spr(38, 34, (P, B) => { P('#8f5b44', 4, 6, 4, 27); P('#8f5b44', 30, 6, 4, 27); P('#a5405c', 0, 2, 38, 5); P('#cf5c74', 2, 1, 34, 3); P('#d9a06c', 3, 7, 32, 18); P('#fff6ee', 6, 9, 10, 13); P('#fff6ee', 19, 10, 13, 7); P('#ffe08a', 20, 19, 8, 5); P('#9a74dc', 8, 11, 6, 5); for (const y of [12, 14]) P('#b8a0b0', 21, y, 9, 1); P('#b8a0b0', 7, 18, 8, 1); P('#e4475b', 10, 8, 2, 2); P('#e4475b', 25, 9, 2, 2); });
  const scarecrow = spr(30, 40, (P, B) => { P('#8f5b44', 13, 18, 4, 21); P('#8f5b44', 2, 18, 26, 3); P('#5b8fd0', 7, 17, 16, 13); P('#d64d5e', 9, 20, 3, 3); P('#ffd84d', 17, 24, 3, 3); P('#ffe08a', 1, 17, 4, 5); P('#ffe08a', 25, 17, 4, 5); B('#f6dcaa', 15, 12, 6, 6); P('#3a2140', 12, 11, 1, 2); P('#3a2140', 17, 11, 1, 2); P('#c9536a', 13, 14, 4, 1); P('#b8763f', 5, 6, 20, 2); P('#cf8d50', 9, 1, 12, 5); P('#5aa75a', 9, 5, 12, 1); });
  const stump = spr(22, 16, (P, B) => { P('#7b4a3a', 2, 5, 18, 10); P('#9b6247', 4, 6, 4, 9); B('#e0b184', 11, 5, 9, 4); B('#c98a5c', 11, 5, 5, 2); });
  const fence = spr(16, 18, (P) => { P('#fff6ee', 2, 2, 4, 15); P('#fff6ee', 10, 2, 4, 15); P('#f0ddd4', 0, 6, 16, 3); P('#f0ddd4', 0, 12, 16, 3); }, '#a98a98');
  const post = spr(8, 24, (P) => { P('#f0ddd4', 3, 4, 2, 19); P('#fff6ee', 2, 7, 4, 16); P('#fff', 2, 7, 2, 16); }, '#a98a98');
  // ── More neighbours ────────────────────────────────────────────────────────
  const fox = spr(26, 30, (P, B) => {
    B('#e9823a', 13, 21, 8, 8); B('#fff1de', 13, 23, 4, 6); P('#5b7f57', 6, 17, 14, 3); P('#ffd84d', 12, 18, 2, 3);
    P('#e9823a', 4, 1, 4, 7); P('#e9823a', 18, 1, 4, 7); P('#4a2b2b', 5, 1, 2, 3); P('#4a2b2b', 19, 1, 2, 3); B('#e9823a', 13, 10, 9, 6); B('#fff1de', 7, 13, 4, 3); B('#fff1de', 19, 13, 4, 3); P('#fff1de', 10, 12, 6, 4);
    P('#2c1c2e', 8, 9, 2, 3); P('#2c1c2e', 16, 9, 2, 3); P('#fff', 8, 9); P('#fff', 16, 9); P('#2c1c2e', 12, 13, 2, 2); P('#5b7f57', 6, 3, 14, 3); P('#76a06e', 7, 1, 11, 3); P('#ffd84d', 16, 2, 2, 2);
  });
  const badger = spr(26, 30, (P, B) => {
    B('#6b6478', 13, 21, 9, 8); P('#3f6fae', 5, 17, 16, 9); P('#5d8fd0', 6, 17, 14, 2); P('#ffd84d', 12, 21, 2, 2);
    P('#4a4357', 4, 3, 4, 4); P('#4a4357', 18, 3, 4, 4); B('#fbf6f0', 13, 10, 9, 7); P('#4a4357', 7, 4, 4, 11); P('#4a4357', 15, 4, 4, 11);
    P('#fff', 8, 9, 2, 3); P('#fff', 16, 9, 2, 3); P('#1f1626', 9, 10, 1, 2); P('#1f1626', 16, 10, 1, 2); P('#2c1c2e', 12, 13, 2, 2); P('#c79a4b', 7, 8, 5, 1); P('#c79a4b', 14, 8, 5, 1); P('#c79a4b', 12, 9, 2, 1);
    P('#4a4357', 3, 19, 3, 6); P('#4a4357', 20, 19, 3, 6);
  });
  const stall = spr(70, 62, (P, B) => {
    P('#8f5b44', 4, 16, 3, 44); P('#8f5b44', 63, 16, 3, 44); planks(P, 3, 40, 64, 20, '#d9a06c', '#b57c4e'); P('#f0c391', 1, 38, 68, 4);
    for (let i = 0; i < 9; i++) { const c = i % 2 ? '#fff6ee' : '#5b9e6b'; P(c, 1 + i * 7.6 | 0, 2, 8, 14); B(c, 5 + i * 7.6 | 0, 16, 4, 3); } P('#3f7a50', 1, 1, 68, 2);
    B('#e4475b', 14, 36, 3, 3); B('#e4475b', 20, 36, 3, 3); B('#f58a34', 52, 36, 3, 3); B('#ffc93c', 58, 36, 3, 3);
    P('#2a2333', 25, 45, 20, 11); P('#7ff0c8', 28, 47, 8, 1); P('#7ff0c8', 28, 50, 12, 1); P('#ffd84d', 28, 53, 5, 1); P('#ffd84d', 39, 46, 3, 3);
  });
  const mapTable = spr(52, 34, (P, B) => {
    P('#7b4a3a', 5, 16, 4, 17); P('#7b4a3a', 43, 16, 4, 17); P('#a56b46', 2, 6, 48, 13); P('#c98a5c', 2, 5, 48, 2); P('#fff3dc', 7, 2, 36, 13); P('#e6cf9f', 7, 13, 36, 2);
    P('#b8d99a', 9, 4, 12, 8); P('#8fc4e0', 21, 4, 3, 9); P('#f3d06a', 25, 4, 8, 4); P('#ee8b8b', 25, 9, 8, 4); P('#b8d99a', 34, 4, 7, 8); P('#a5405c', 15, 6, 2, 2);
    P('#2a2333', 45, 0, 3, 6); P('#7a9fd0', 44, 4, 5, 4);
  });
  // ── Inside the house ───────────────────────────────────────────────────────
  function room(W, H) {
    const c = mk(W * 16, H * 16), g = c.getContext('2d'), P = (k, x, y, w, h) => { g.fillStyle = k; g.fillRect(x, y, w, h); }, w = W * 16, h = H * 16;
    P('#2d1b38', 0, 0, w, h); P('#c98a5c', 14, 48, w - 28, h - 64);
    for (let y = 48; y < h - 16; y += 8) { P(y % 16 ? '#c18152' : '#cf925f', 14, y, w - 28, 8); P('#a56b46', 14, y + 7, w - 28, 1); for (let x = 14 + (y / 8 % 3) * 22; x < w - 16; x += 64) P('#a56b46', x, y, 1, 7); }
    P('#d9c6f7', 14, 8, w - 28, 40); for (let x = 18; x < w - 16; x += 12) { P('#cbb3f0', x, 8, 5, 40); } for (let x = 20; x < w - 20; x += 24) for (const y of [14, 32]) { P('#fff', x, y, 1, 3); P('#fff', x - 1, y + 1, 3, 1); }
    P('#fff6ee', 14, 42, w - 28, 6); P('#d8bfae', 14, 47, w - 28, 1); P('#7b4a3a', 12, 6, w - 24, 3); P('rgba(60,30,70,.25)', 14, 48, w - 28, 4);
    P('#7b4a3a', 12, 6, 2, h - 22); P('#7b4a3a', w - 14, 6, 2, h - 22); P('#7b4a3a', 12, h - 16, w - 24, 3);
    P('#c98a5c', w / 2 - 14, h - 16, 28, 16); P('#ee6fa4', w / 2 - 12, h - 14, 24, 11); P('#ffb9d2', w / 2 - 10, h - 12, 20, 2); P('#ffb9d2', w / 2 - 10, h - 7, 20, 2);
    // round rug
    for (const [k, r] of [['#7a54bd', 40], ['#b596e6', 37], ['#fff6ee', 31], ['#ee8bb5', 28], ['#ffd2e2', 17]]) { g.fillStyle = k; for (let y = -r; y <= r; y++) { const s = Math.round(Math.sqrt(r * r - y * y)); g.fillRect(w / 2 - s, 122 + Math.round(y * .62), s * 2, 1); } }
    return c;
  }
  const diploma = c => spr(26, 22, P => { P('#8a5140', 1, 1, 24, 20); P('#e6c17a', 2, 2, 22, 18); P('#fffaf0', 4, 4, 18, 14); P(c, 5, 5, 16, 2); P('#b8a0b0', 7, 9, 12, 1); P('#b8a0b0', 8, 11, 10, 1); P(c, 17, 13, 3, 3); });
  const desk = spr(50, 40, (P, B) => { P('#7b4a3a', 3, 22, 4, 17); P('#7b4a3a', 43, 22, 4, 17); P('#a56b46', 2, 18, 46, 9); P('#d9a06c', 1, 16, 48, 4); P('#c98a5c', 30, 21, 14, 5); P('#ffd84d', 36, 23, 2, 1);
    P('#4b3a5e', 9, 2, 22, 14); P('#e9f7fb', 11, 4, 18, 10); P('#9a74dc', 12, 5, 7, 2); for (let i = 0; i < 3; i++) P('#b8a0b0', 12, 8 + i * 2, 14 - i * 3, 1); P('#cfc4d8', 7, 15, 26, 2); P('#fff', 36, 14, 8, 2); P('#ee6fa4', 40, 9, 4, 5); P('#fff', 41, 7, 1, 2); });
  const bed = spr(40, 56, (P, B) => { P('#7b4a3a', 1, 1, 38, 16); P('#a56b46', 3, 3, 34, 10); P('#fff6ee', 4, 13, 32, 38); P('#fff', 8, 15, 24, 9); P('#e9d9ee', 8, 23, 24, 1); P('#9a74dc', 4, 28, 32, 23); P('#b596e6', 4, 28, 32, 4); for (const [x, y] of [[9, 36], [19, 40], [29, 36], [12, 46], [27, 46]]) { P('#ffd84d', x, y, 2, 2); P('#fff', x - 1, y - 1); } P('#7b4a3a', 2, 50, 36, 5); });
  const wardrobe = spr(34, 52, P => { P('#8f5b44', 1, 3, 32, 46); P('#c98a5c', 4, 7, 11, 37); P('#c98a5c', 18, 7, 11, 37); P('#e0b184', 5, 8, 9, 2); P('#e0b184', 19, 8, 9, 2); P('#ffd84d', 13, 26, 2, 3); P('#ffd84d', 18, 26, 2, 3); P('#a56b46', 0, 1, 34, 4); P('#6f4437', 3, 48, 5, 3); P('#6f4437', 26, 48, 5, 3); P('#f4cf73', 20, 0, 10, 2); });
  const shelf = spr(54, 42, P => { P('#8f5b44', 1, 1, 52, 38); P('#5c3a3a', 4, 4, 46, 14); P('#5c3a3a', 4, 21, 46, 14); P('#c98a5c', 1, 18, 52, 3); P('#c98a5c', 1, 35, 52, 4); P('#6f4437', 3, 38, 4, 3); P('#6f4437', 47, 38, 4, 3); });
  const gramophone = spr(30, 44, (P, B) => { P('#7b4a3a', 5, 28, 3, 15); P('#7b4a3a', 22, 28, 3, 15); P('#a56b46', 3, 26, 24, 5); P('#8a5140', 6, 19, 18, 8); P('#2a2333', 8, 18, 14, 2); P('#e6a83c', 15, 11, 3, 8); B('#ffc93c', 12, 8, 9, 7); B('#c9822c', 11, 8, 5, 4); P('#ffe9a8', 5, 3, 4, 2); });
  const plant = spr(20, 32, (P, B) => { P('#cf5c74', 5, 21, 10, 10); P('#e88a98', 4, 20, 12, 3); B('#3b8653', 10, 12, 8, 9); B('#5aa75a', 7, 9, 4, 5); B('#8ecb6c', 12, 6, 3, 3); });
  const cat = spr(24, 16, (P, B) => { B('#5a4a5e', 13, 10, 9, 5); P('#5a4a5e', 2, 3, 3, 3); P('#5a4a5e', 8, 3, 3, 3); B('#5a4a5e', 6, 8, 5, 4); P('#fff', 5, 10, 3, 2); P('#2c1c2e', 3, 8, 2, 1); P('#2c1c2e', 8, 8, 2, 1); P('#ff9cc4', 6, 9, 1, 1); P('#7a677f', 12, 6, 6, 1); P('#5a4a5e', 16, 13, 7, 2); P('#fff', 21, 13, 2, 2); });
  const gifts = {
    feather: spr(16, 16, P => { for (let i = 0; i < 10; i++) { P('#8a5f45', 3 + i, 12 - i, 3, 2); P('#c79f77', 4 + i, 12 - i, 1, 1); } P('#f0d9b5', 1, 13, 3, 1); }),
    coin: spr(16, 16, (P, B) => { B('#f2b632', 8, 8, 6, 6); B('#ffd84d', 8, 7, 5, 5); P('#c9822c', 7, 4, 2, 7); P('#c9822c', 6, 5, 4, 1); P('#fff', 4, 5, 1, 2); }),
    compass: spr(16, 16, (P, B) => { B('#c79a4b', 8, 9, 6, 6); B('#fff6ee', 8, 9, 4, 4); P('#e4475b', 8, 5, 1, 4); P('#3f6fae', 8, 9, 1, 4); P('#c79a4b', 7, 1, 3, 2); }),
    scarf: spr(16, 16, P => { P('#cf5c74', 2, 4, 12, 4); P('#cf5c74', 3, 7, 4, 7); P('#fff6ee', 4, 4, 2, 4); P('#fff6ee', 9, 4, 2, 4); P('#fff6ee', 3, 10, 4, 2); P('#ffd84d', 3, 14, 1, 1); P('#ffd84d', 5, 14, 1, 1); }),
    jar: spr(16, 16, P => { P('#c9f0f7', 3, 4, 10, 11); P('#3fcf9a', 4, 7, 8, 7); P('#a9ffd9', 5, 9, 2, 2); P('#a9ffd9', 9, 11, 2, 1); P('#c98a5c', 4, 1, 8, 3); }),
  };
  // one small treat per season, beside the notice board
  const treats = [
    spr(28, 28, (P, B) => { P('#a56b46', 5, 14, 18, 13); P('#c98a5c', 5, 14, 18, 3); P('#7b4a3a', 5, 21, 18, 2); for (const [x, y, c] of [[6, 10, '#ee6fa4'], [13, 6, '#ffd84d'], [20, 10, '#a985e6'], [10, 12, '#fff'], [17, 13, '#ff9cc4']]) { B('#4d9a4d', x, y + 2, 4, 3); B(c, x, y, 3, 3); P('#ffe08a', x, y); } }),
    spr(28, 40, (P, B) => { P('#d9c6b0', 13, 8, 2, 30); for (let i = 0; i < 7; i++) P(i % 2 ? '#fff6ee' : '#ee6fa4', 1 + i * 3.8 | 0, 4 + Math.abs(i - 3) * 1.6 | 0, 4, 9 - Math.abs(i - 3)); P('#ffd84d', 12, 1, 4, 3); P('#5cc0d8', 3, 33, 22, 5); P('#fff', 3, 35, 22, 1); B('#e8344e', 20, 31, 4, 2); P('#3f8f4e', 16, 33, 8, 1); }),
    spr(30, 26, (P, B) => { B('#e8792c', 9, 18, 8, 7); B('#ff9d45', 9, 18, 3, 7); B('#e8792c', 22, 19, 6, 6); B('#ffb061', 16, 9, 5, 5); P('#3d7f42', 8, 9, 2, 3); P('#3d7f42', 21, 12, 2, 2); P('#3d7f42', 15, 3, 2, 2); P('#4a2b2b', 5, 16, 2, 2); P('#4a2b2b', 11, 16, 2, 2); P('#4a2b2b', 6, 20, 6, 1); P('#4a2b2b', 7, 21, 4, 1); }),
    spr(26, 38, (P, B) => { B('#f4f9ff', 13, 28, 10, 8); B('#fff', 13, 14, 7, 7); P('#c3d6f2', 6, 34, 14, 1); P('#2a2333', 10, 12, 2, 2); P('#2a2333', 15, 12, 2, 2); P('#f58a34', 12, 15, 5, 2); P('#7a4fc0', 6, 20, 14, 3); P('#7a4fc0', 17, 22, 3, 7); P('#2a2333', 12, 26, 2, 2); P('#2a2333', 12, 31, 2, 2); P('#f4cf73', 4, 6, 18, 2); P('#f4cf73', 8, 1, 10, 5); P('#ee6fa4', 8, 5, 10, 1); P('#7b4a3a', 1, 22, 4, 1); P('#7b4a3a', 21, 22, 4, 1); }),
  ];
  const album = spr(34, 30, (P, B) => { P('#7b4a3a', 4, 16, 3, 13); P('#7b4a3a', 27, 16, 3, 13); P('#a56b46', 1, 12, 32, 6); P('#d9a06c', 1, 10, 32, 4); P('#7a4fc0', 5, 2, 24, 10); P('#fff6e6', 6, 1, 11, 9); P('#fff6e6', 17, 1, 11, 9); P('#d8c4a4', 16, 1, 2, 9); P('#5cc0d8', 8, 3, 6, 4); P('#ee6fa4', 20, 3, 6, 4); P('#fff', 9, 4, 2, 2); P('#ffd84d', 22, 4, 2, 2); });
  // Every fish has its own shape. The drawing is picked by the fish's id in content.js; an id not listed here gets a plain one.
  const eye = (P, x, y, big) => { P('#fff', x, y, 2 + !!big, 2 + !!big); P('#2d1b38', x + 1, y + !!big, 1 + !!big, 2); };
  const FISH = {
    pixel(P, B, a, b) { // built from blocks
      for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) if (!((x === 0 || x === 5) && (y === 0 || y === 4))) P((x + y) % 2 ? a : b, 7 + x * 3, 3 + y * 3, 3, 3);
      P(a, 1, 3, 3, 3); P(b, 4, 6, 3, 3); P(b, 4, 9, 3, 3); P(a, 1, 12, 3, 3); P('#ffd84d', 13, 0, 3, 3); P('#5fd06a', 10, 6, 3, 3); P('#fff', 19, 6, 3, 3); P('#2d1b38', 20, 7, 2, 2); },
    home(P, B, a, b) { // tall and round, with waves along the side
      B(a, 14, 10, 8, 7); P('#2b5f9e', 9, 1, 10, 3); P('#2b5f9e', 7, 3, 3, 2); P(b, 11, 16, 5, 2); P(a, 1, 4, 4, 4); P(a, 1, 12, 4, 4); P(a, 4, 7, 4, 6); for (const y of [8, 12]) for (let x = 0; x < 5; x++) P(b, 8 + x * 2, y + x % 2, 2, 1); P(b, 18, 12, 3, 3); eye(P, 18, 7); },
    food(P, B, a, b) { // long, thin, mouth open for a prawn
      B(a, 12, 10, 9, 4); P(b, 6, 11, 12, 3); P(a, 1, 5, 3, 4); P(a, 1, 11, 3, 4); P(a, 3, 8, 3, 4); P(a, 9, 4, 5, 3); P('#7b1f2e', 18, 9, 3, 4); P(a, 18, 7, 4, 2); P(a, 18, 13, 3, 1); eye(P, 16, 7); P('#ff9d6b', 23, 9, 3, 2); P('#ff9d6b', 25, 11, 1, 2); P('#fff', 24, 9); P('#fff', 5, 9, 1, 2); P('#fff', 8, 8, 1, 2); },
    shy(P, B, a, b) { // a ball of spikes, blushing
      for (const [x, y] of [[13, 0], [7, 2], [19, 2], [4, 6], [4, 13], [8, 17], [13, 18], [19, 17]]) P('#4d8f42', x, y, 2, 2); B(a, 14, 10, 8, 8); B(b, 14, 13, 6, 4.5); P(a, 1, 7, 4, 2); P(a, 1, 11, 4, 2); P(a, 4, 8, 3, 4); P('#2d1b38', 14, 9, 2, 2); P('#2d1b38', 19, 9, 2, 2); P('#ff9cae', 12, 11, 2, 1); P('#ff9cae', 20, 11, 2, 1); P('#2d1b38', 17, 12); P('#4d8f42', 9, 5, 2, 1); P('#4d8f42', 14, 4, 2, 1); },
    night(P, B, a, b) { // a long eel with stars on it, under a moon
      for (let x = 0; x < 22; x++) { const y = Math.round(11 + Math.sin(x * .42) * 4), h = x < 3 ? 2 : 4; P(a, 1 + x, y, 1, h); P(b, 1 + x, y - 1, 1, 1); } B(a, 23, 11, 3.4, 3.4); eye(P, 23, 9); for (const [x, y] of [[4, 15], [9, 11], [15, 8], [19, 11]]) P('#ffe98a', x, y); P('#ffe98a', 3, 2, 3, 1); P('#ffe98a', 2, 3, 2, 3); P('#ffe98a', 3, 6, 3, 1); },
    sweet(P, B, a, b) { // a cupcake that swims
      P('#c98a5c', 8, 11, 13, 6); for (let x = 9; x < 21; x += 3) P('#a56b46', x, 11, 1, 6); P('#c98a5c', 9, 17, 11, 1); B(a, 14.5, 8, 7.5, 3.6); B('#ffc9de', 14, 5, 5, 3); P('#e4475b', 13, 0, 3, 3); P('#fff', 13, 0); for (const [x, y, c] of [[9, 8, '#ffd84d'], [12, 6, '#8fd8ff'], [16, 4, '#fff'], [15, 9, '#9be86a']]) P(c, x, y, 2, 1); P(a, 2, 8, 3, 4); P(a, 2, 14, 3, 4); P(b, 5, 11, 3, 4); eye(P, 18, 12); },
    double(P, B, a, b) { // two of them, side by side
      const one = (x, y, c, d) => { B(c, x + 9, y + 4, 6, 3.6); P(c, x, y + 1, 3, 2); P(c, x, y + 6, 3, 2); P(c, x + 2, y + 3, 3, 3); P(d, x + 6, y + 5, 6, 2); P(d, x + 7, y, 4, 1); eye(P, x + 12, y + 2); }; one(9, 1, '#f2a65a', '#ffe0b8'); one(2, 9, a, b); },
    infj(P, B, a, b) { // a dreamy jellyfish with a heart inside
      B(a, 14, 7, 9, 6); P(a, 5, 7, 18, 4); P(b, 5, 11, 18, 1); B(b, 11, 4, 3, 1.6); for (const [x, h] of [[6, 5], [10, 7], [14, 6], [18, 7], [21, 4]]) for (let i = 0; i < h; i++) P(i % 4 > 1 ? b : a, x + (i % 4 > 1 ? 1 : 0), 12 + i, 2, 1); P('#2d1b38', 10, 8, 1, 2); P('#2d1b38', 17, 8, 1, 2); P('#2d1b38', 13, 10, 2, 1); P('#ff9cc4', 8, 10, 2, 1); P('#ff9cc4', 18, 10, 2, 1); P('#ff5f9e', 15, 3, 1, 2); P('#ff5f9e', 17, 3, 1, 2); P('#ff5f9e', 15, 4, 3, 1); P('#ff5f9e', 16, 5, 1, 1); },
    bike(P, B, a, b) { // on a very small bicycle, with a swim ring on to be safe
      const ring = (x, y) => { for (let i = 0; i < 24; i++) P('#3b3350', Math.round(x + Math.cos(i / 24 * 6.283) * 3), Math.round(y + Math.sin(i / 24 * 6.283) * 3)); P('#c9c3d8', x, y); }; ring(7, 15); ring(20, 15); for (let i = 0; i < 7; i++) P('#e4475b', 7 + i, 15 - (i / 2 | 0)); for (let i = 0; i < 7; i++) P('#e4475b', 14 + i, 12 + (i / 2 | 0)); P('#e4475b', 19, 9, 1, 5); P('#3b3350', 19, 9, 4, 1);
      B(a, 13, 6, 7, 4); P(b, 9, 8, 8, 2); P(a, 2, 2, 3, 3); P(a, 2, 7, 3, 3); P(a, 4, 4, 3, 4); P(b, 13, 1, 4, 2); for (let y = 0; y < 11; y++) P((y / 3 | 0) % 2 ? '#fff' : '#ff4d5e', y < 1 || y > 9 ? 10 : 9, 1 + y, y < 1 || y > 9 ? 2 : 4, 1); eye(P, 16, 5); },
    boba(P, B, a, b) { // full of tapioca pearls, with a straw
      P('#ff7fb0', 15, 0, 3, 6); P('#ffc0d8', 15, 0, 1, 6); B(a, 14, 11, 9, 7); B(b, 14, 7, 6.5, 2.6); P('#e8903f', 1, 4, 4, 5); P('#e8903f', 1, 13, 4, 5); P('#e8903f', 4, 8, 3, 6); for (const [x, y] of [[8, 13], [11, 15], [14, 13], [17, 15], [11, 11], [14, 16]]) { P('#4a2b2b', x, y, 2, 2); P('#8a5a4e', x, y); } eye(P, 18, 8); P('#ff9cae', 20, 12, 2, 1); },
    trip(P, B, a, b) { // wings out, suitcase packed
      for (let i = 0; i < 6; i++) { P(i % 2 ? b : '#fff', 8 + i, 6 - i, 7 - (i >> 1), 1); } B(a, 15, 9, 9, 4); P(b, 10, 10, 12, 2); P(a, 1, 3, 3, 4); P(a, 1, 11, 3, 3); P(a, 3, 7, 4, 4); P('#ffd84d', 17, 3, 6, 2); P('#e09a32', 15, 5, 10, 1); eye(P, 19, 7);
      P('#7b4a3a', 13, 12, 3, 2); P('#e4475b', 10, 14, 9, 5); P('#b52f45', 12, 14, 1, 5); P('#b52f45', 16, 14, 1, 5); P('#ffd84d', 14, 16, 1, 1); },
    coffee(P, B, a, b) { // a mug: the tail is the handle
      P(a, 8, 6, 14, 12); P('#a5684a', 8, 6, 2, 12); P('#fff6ee', 7, 5, 16, 2); P('#4d2f28', 9, 5, 12, 1); P(a, 2, 8, 6, 2); P(a, 2, 8, 2, 7); P(a, 2, 13, 6, 2); P(b, 11, 12, 5, 3); P(b, 12, 11, 3, 5); eye(P, 18, 9); P('#fff', 11, 1, 1, 2); P('#fff', 12, 0); P('#fff', 16, 2, 1, 2); P('#fff', 17, 0, 1, 2); P(a, 22, 11, 2, 3); },
  };
  const fish = ({ id, colors: [a, b] }) => spr(28, 20, (P, B) => FISH[id] ? FISH[id](P, B, a, b) : (P(a, 7, 6, 12, 8), P(a, 9, 5, 8, 10), P(b, 9, 11, 9, 3), P(b, 11, 3, 5, 2), P(b, 2, 5, 3, 3), P(a, 5, 8, 3, 4), P(b, 2, 12, 3, 3), eye(P, 17, 7)));
  const clues = spr(32, 26, P => { P('#8a5140', 0, 1, 32, 24); P('#d9a066', 2, 3, 28, 20); for (let i = 0; i < 14; i++) P('#c48a50', 3 + i * 11 % 26, 4 + i * 7 % 18, 1, 1); [[4, 5, '#fff'], [13, 4, '#fff7a8'], [22, 6, '#d5f6ff'], [6, 14, '#ffe0ea'], [21, 15, '#fff']].forEach(([x, y, c]) => { P(c, x, y, 7, 6); P('#b8a0b0', x + 1, y + 3, 5, 1); });
    for (const [x, y, X, Y] of [[7, 5, 16, 4], [16, 4, 9, 14], [9, 14, 24, 15], [24, 15, 25, 6]]) for (let i = 0; i <= 16; i++) P('#d9303f', Math.round(x + (X - x) * i / 16), Math.round(y + (Y - y) * i / 16), 1, 1); });
  const calendar = spr(20, 24, P => { P('#fffaf0', 1, 2, 18, 21); P('#d63f80', 1, 2, 18, 5); P('#fff', 5, 1, 1, 3); P('#fff', 14, 1, 1, 3); for (let i = 0; i < 16; i++) P(['#9fd373', '#ffc93c', '#f07b4a', '#9fc4ee'][i >> 2], 3 + i % 4 * 4, 9 + (i >> 2) * 3, 3, 2); });
  const lamp = spr(12, 36, (P, B) => { P('#4b3a5e', 5, 10, 2, 25); P('#4b3a5e', 3, 33, 6, 2); P('#4b3a5e', 2, 2, 8, 2); P('#ffe9a8', 3, 4, 6, 6); P('#fff', 4, 5, 2, 2); });
  const flower = c => spr(9, 14, (P) => { P('#4d9a4d', 4, 6, 1, 7); P('#4d9a4d', 2, 9, 1, 4); P(c[0], 2, 2, 5, 3); P(c[1], 1, 4, 2, 3); P(c[1], 6, 4, 2, 3); P(c[0], 4, 1, 1, 6); P('#ffd84d', 4, 4, 1, 2); }, null);
  const irises = [flower(['#a985e6', '#7a54bd']), flower(['#c9b0f5', '#9a74dc']), flower(['#ff9cc4', '#ee6fa4'])], blooms = [irises, [flower(['#ffe07a', '#ffc93c']), flower(['#c9b0f5', '#9a74dc']), flower(['#fff', '#ffd2e2'])], [flower(['#f07b4a', '#d9503f']), flower(['#ffc93c', '#e09a32']), flower(['#bd5f78', '#94426a'])]];
  const lily = spr(18, 10, (P, B) => { B('#4e9e5b', 8, 5, 7, 3); P('#76be6e', 4, 3, 5, 1); P('#ffc2da', 10, 2, 4, 3); P('#fff', 11, 2, 2, 1); }, '#2f7a6a');

  // ── Ground: painted pixel by pixel so paths and shores have soft edges ─────
  const PAL = c => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
  function ground(W, H, paths, soils, pond, season = 0) {
    const c = mk(W * 16, H * 16), g = c.getContext('2d'), im = g.createImageData(c.width, c.height), d = im.data;
    const r = rnd(9), gw = W * 2 + 2, N = Array.from({ length: gw * (H * 2 + 2) }, r);
    const n = (x, y) => { x /= 9; y /= 9; const i = x | 0, j = y | 0, u = x - i, v = y - j, a = N[(j % (H * 2)) * gw + i % gw], b = N[(j % (H * 2)) * gw + (i + 1) % gw], e = N[((j + 1) % (H * 2)) * gw + i % gw], f = N[((j + 1) % (H * 2)) * gw + (i + 1) % gw]; return a * (1 - u) * (1 - v) + b * u * (1 - v) + e * (1 - u) * v + f * u * v; };
    const G = [['#7cc35f', '#74ba5b', '#87cc66', '#69ae56'], ['#62b04f', '#58a54b', '#70bd58', '#4c9545'], ['#c4b254', '#b5a24a', '#d3c163', '#a08c3f'], ['#eef4fc', '#e0eaf7', '#f8fbff', '#cddcf0']][season].map(PAL), T = [['#ecc897', '#e2b984', '#c99a6b'], ['#efcf9b', '#e6c08a', '#cda16f'], ['#dcae7c', '#cf9f6c', '#b07e54'], ['#d9cbc4', '#cbbab4', '#ab9a9c']][season].map(PAL), Wt = (season === 3 ? ['#b9def0', '#a6d0ea', '#95c2e2', '#f4f8fd', '#d2deee'] : ['#5cc0d8', '#49a9cf', '#3b90c0', '#f1ddb0', '#d4b680']).map(PAL), So = ['#8a5a44', '#9c6950', '#6e4538', '#79503f'].map(PAL), edge = PAL(season === 3 ? '#ffffff' : '#a8e6e4'), lawn = new Uint8Array(c.width * c.height);
    const box = (x, y, b, rad) => { const cx = (b[0] + b[2] / 2) * 16, cy = (b[1] + b[3] / 2) * 16, qx = Math.abs(x - cx) - b[2] * 8 + rad, qy = Math.abs(y - cy) - b[3] * 8 + rad; return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - rad; };
    for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) {
      const v = n(x, y), k = r(); let col = v > .62 ? G[2] : v < .34 ? G[1] : G[0]; if (k > .985) col = G[3];
      let pd = 99; for (const b of paths) pd = Math.min(pd, box(x, y, b, 7)); pd += (v - .5) * 9;
      if (pd < 0) col = pd > -2 ? T[2] : k > .97 ? T[2] : v > .56 ? T[1] : T[0];
      for (const b of soils) { const s = box(x, y, b, 5); if (s < 0) col = s > -2 ? So[2] : (y % 8 < 2 ? So[3] : k > (season === 3 ? .8 : .9) ? (season === 3 ? G[0] : So[1]) : So[0]); }
      const p = (Math.hypot((x / 16 - pond[0]) / pond[2], (y / 16 - pond[1]) / pond[3]) - 1) * pond[2] * 16 + (v - .5) * 26;
      if (p < 8) col = p > 5 ? G[3] : p > 0 ? Wt[3] : p > -3 ? Wt[4] : p > -9 ? edge : p > -34 ? Wt[0] : v > .5 ? Wt[2] : Wt[1];
      lawn[y * c.width + x] = G.includes(col) ? 1 : 0; const i = (y * c.width + x) * 4; d[i] = col[0]; d[i + 1] = col[1]; d[i + 2] = col[2]; d[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    // grass tufts and tiny daisies
    for (let i = 0; i < 900; i++) { const x = r() * c.width | 0, y = r() * c.height | 0, TU = [['#5aa04f', '#9ad974'], ['#468c42', '#86cc62'], ['#94803a', '#e6d57c'], ['#b9cde8', '#ffffff']][season]; if (!lawn[y * c.width + x]) continue; if (season === 2 && i % 3 === 0) { g.fillStyle = ['#d9503f', '#f4a13c', '#bd5f78'][i % 9 / 3 | 0]; g.fillRect(x, y, 3, 2); g.fillRect(x + 1, y - 1, 1, 1); continue; } if (season === 3 && i % 3) continue; if (i % 7 === 0 && season < 2) { g.fillStyle = '#fff'; g.fillRect(x - 1, y, 3, 1); g.fillRect(x, y - 1, 1, 3); g.fillStyle = '#ffd84d'; g.fillRect(x, y, 1, 1); } else { g.fillStyle = TU[i % 2 ? 0 : 1]; g.fillRect(x, y, 1, 3); g.fillRect(x + 2, y + 1, 1, 2); g.fillRect(x - 2, y + 1, 1, 2); } }
    return c;
  }
  const icon = { can: spr(20, 18, (P, B) => { P('#7a9fd0', 5, 6, 10, 10); P('#a9c8ec', 6, 6, 3, 9); P('#7a9fd0', 15, 8, 3, 2); P('#7a9fd0', 17, 5, 2, 4); P('#56799f', 6, 3, 8, 1); P('#56799f', 5, 3, 1, 3); P('#56799f', 14, 3, 1, 3); }),
    hoe: spr(20, 18, (P) => { for (let i = 0; i < 12; i++) P('#a56b46', 3 + i, 15 - i, 2, 2); P('#dfe4ee', 12, 2, 6, 3); P('#b7bfd0', 16, 4, 2, 4); }),
    flask: spr(20, 18, (P) => { P('#e5f5fa', 8, 1, 4, 7); P('#e5f5fa', 6, 8, 8, 2); P('#e5f5fa', 4, 10, 12, 6); P('#ee6fa4', 5, 11, 10, 4); P('#ffb9d2', 7, 12, 2, 1); }) };
  return { DYE, pondSign, fish, clues, album, snow, treats, calendar, blooms, oaks, fox, badger, stall, mapTable, room, diploma, desk, bed, wardrobe, shelf, gramophone, plant, cat, gifts, mk, spr, flip, rnd, hero, crops, tree, ground, irises, icon, owl, tortoise, frog, hens, hensL, house, shed, greenhouse, curtain, speaker, mailbox, board, scarecrow, stump, fence, post, lamp, lily };
})();
