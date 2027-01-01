// Iris on stage. A small jointed figure (elbows, knees, hips, lean) with a costume for each
// dance style, and a 16-step routine for each. The farm version of Iris lives in art.js.
const Dancer = (() => {
  const GW = 68, GH = 64, OX = 34, GY = 58, S = '#ffdcc4', S2 = '#f0b9a0', W = '#fff6ee', LV = 6;
  // Arms: elbow x,y then hand x,y, measured from the shoulder. Positive x points away from the body.
  const ARM = { dn: [1, 4, 1, 8], up: [4, -6, 4, -13], v: [5, -4, 9, -10], out: [5, 0, 10, 0], hip: [5, 3, 1, 6], gu: [6, 0, 6, -7], gd: [6, 0, 6, 7], low: [4, 3, 8, 6],
    x: [2, 4, -6, 1], frame: [6, -4, 3, -12], face: [5, 2, 1, -3], brim: [6, -3, 0, -9], dab: [-3, -2, -9, -6], back: [4, 2, 7, 5], push: [3, 3, 7, 1], pray: [3, 3, -3, 1], bow: [4, 2, 9, 8], roof: [6, -7, -2, -14], claw: [6, 0, 6, -6], rip: [3, 1, 9, -3] };
  // Legs: knee then foot, measured from the hip. A foot at 10 stands on the floor.
  const LEG = { st: [0, 5, 0, 10], w: [2, 5, 4, 10], lu: [5, 5, 10, 10], cr: [-2, 5, -5, 10], ps: [4, 1, 0, 6], ki: [6, -1, 12, -3], hi: [4, -6, 7, -14], bk: [4, 3, 9, 1], sq: [6, 3, 5, 10], tip: [-1, 5, 1, 10], tk: [3, 4, 6, 5] };
  const n = (d, x, up, drop, hip, lean, la, ra, ll, rl, y = 0) => ({ d, x, up, drop, hip, lean, y, la: ARM[la], ra: ARM[ra], ll: LEG[ll], rl: LEG[rl] });

  const ROUTINE = {
    // Sharp lines, all together with the crew
    choreo: { rate: 2, snap: 3, steps: [
      n('down', 0, 0, 1, 0, 0, 'x', 'x', 'st', 'st'), n('down', 0, 0, 2, 0, 0, 'out', 'out', 'w', 'w'), n('down', 0, 0, 1, 0, 0, 'gu', 'gd', 'w', 'w'), n('down', 0, 0, 1, 0, 0, 'gd', 'gu', 'w', 'w'),
      n('down', -3, 0, 3, -2, -3, 'v', 'hip', 'lu', 'st'), n('down', -3, 0, 3, -2, -3, 'out', 'hip', 'lu', 'st'), n('down', 3, 0, 3, 2, 3, 'hip', 'v', 'st', 'lu'), n('down', 3, 0, 3, 2, 3, 'hip', 'out', 'st', 'lu'),
      n('down', 0, 0, 0, 0, 0, 'frame', 'frame', 'st', 'st'), n('down', 0, 0, 5, 0, 0, 'frame', 'frame', 'sq', 'sq'), n('right', 3, 0, 1, 0, 1, 'back', 'push', 'w', 'w'), n('left', -3, 0, 1, 0, 1, 'back', 'push', 'w', 'w'),
      n('down', 0, 0, 4, 0, 0, 'x', 'x', 'sq', 'sq'), n('down', 0, 10, 0, 0, 0, 'v', 'v', 'lu', 'lu'), n('down', 0, 0, 4, 0, 0, 'low', 'low', 'sq', 'sq'), n('down', 0, 0, 0, 1, 0, 'hip', 'up', 'st', 'w')] },
    // Big kicks, a leap across the stage, hair everywhere
    jazz: { rate: 2, snap: 2.4, steps: [
      n('down', -4, 0, 1, 3, -2, 'hip', 'v', 'st', 'w'), n('down', -4, 0, 1, -3, 2, 'v', 'hip', 'w', 'st'), n('right', 2, 0, 1, 0, 0, 'back', 'gu', 'st', 'ps'), n('right', 8, 1, 0, 0, -3, 'out', 'v', 'st', 'hi'),
      n('down', 10, 0, 4, 2, 3, 'v', 'out', 'st', 'lu'), n('up', 6, 0, 0, 0, 0, 'up', 'up', 'st', 'ps'), n('down', 2, 0, 0, 0, 0, 'up', 'up', 'ps', 'st'), n('down', 0, 0, 1, 4, -3, 'hip', 'roof', 'st', 'lu'),
      n('left', -4, 0, 1, 0, 0, 'back', 'gu', 'st', 'ps'), n('left', -10, 1, 0, 0, -3, 'out', 'v', 'st', 'hi'), n('right', -16, 0, 4, 0, 2, 'back', 'low', 'w', 'w'), n('right', 0, 15, 0, 0, 1, 'out', 'v', 'ki', 'ki'),
      n('right', 14, 0, 5, 0, 3, 'back', 'low', 'w', 'lu'), n('down', 12, 0, 6, 0, 5, 'low', 'low', 'sq', 'sq'), n('down', 8, 0, 0, 0, -4, 'v', 'v', 'w', 'w'), n('down', 2, 0, 1, 3, -2, 'hip', 'up', 'st', 'lu')] },
    // Slow circles; the sleeves do the talking
    silk: { rate: 1, snap: 1.05, sleeves: 1, steps: [
      n('down', 0, 0, 0, 0, 0, 'pray', 'pray', 'st', 'st'), n('down', -3, 0, 1, -1, -2, 'out', 'v', 'w', 'st'), n('right', 0, 0, 0, 0, 1, 'low', 'v', 'st', 'tip'), n('up', 5, 0, 0, 0, 0, 'out', 'out', 'st', 'st'),
      n('left', 5, 0, 0, 0, 1, 'low', 'v', 'st', 'tip'), n('down', 0, 0, 0, 0, 0, 'up', 'up', 'st', 'st'), n('down', 0, 0, 7, 0, 3, 'bow', 'x', 'sq', 'sq'), n('down', 0, 0, 7, 0, -3, 'x', 'bow', 'sq', 'sq'),
      n('down', 2, 0, 0, 1, 2, 'v', 'out', 'st', 'w'), n('left', 0, 0, 0, 0, 1, 'low', 'v', 'st', 'tip'), n('up', -6, 0, 0, 0, 0, 'v', 'v', 'st', 'st'), n('right', -6, 0, 0, 0, 1, 'low', 'v', 'st', 'tip'),
      n('right', 0, 5, 0, 0, -2, 'out', 'up', 'bk', 'st'), n('down', 2, 0, 3, 1, -4, 'v', 'low', 'st', 'lu'), n('down', 0, 0, 0, 0, 0, 'roof', 'hip', 'st', 'cr'), n('down', 0, 0, 2, 0, 0, 'low', 'low', 'st', 'st')] },
    // Low and loose, always bouncing, sliding from side to side
    swag: { rate: 2, snap: 1.7, steps: [
      n('down', -6, 0, 5, -2, 3, 'gd', 'low', 'w', 'w'), n('down', -9, 0, 2, 0, -2, 'low', 'gd', 'w', 'w'), n('down', -6, 0, 5, 2, -3, 'low', 'gd', 'w', 'w'), n('down', -3, 0, 2, 0, 2, 'gd', 'low', 'w', 'w'),
      n('left', 3, 0, 4, 0, 2, 'back', 'push', 'w', 'ps'), n('left', 9, 0, 3, 0, 2, 'push', 'back', 'lu', 'st'), n('left', 15, 0, 4, 0, 2, 'back', 'push', 'w', 'ps'), n('left', 20, 0, 3, 0, 2, 'push', 'back', 'lu', 'st'),
      n('down', 20, 0, 5, 0, 0, 'x', 'x', 'sq', 'sq'), n('down', 20, 0, 3, 0, -4, 'x', 'x', 'w', 'lu'), n('down', 14, 0, 4, 0, 4, 'dab', 'v', 'lu', 'w'), n('down', 14, 0, 4, 0, 4, 'dab', 'v', 'lu', 'w'),
      n('right', 8, 0, 4, 0, 2, 'back', 'push', 'w', 'ps'), n('right', 2, 0, 3, 0, 2, 'push', 'back', 'lu', 'st'), n('down', 0, 0, 5, 2, -4, 'hip', 'brim', 'sq', 'lu'), n('down', -3, 0, 4, 2, -4, 'hip', 'brim', 'sq', 'lu')] },
    // A runway: strut to the front, pose, turn, low, and back
    heels: { rate: 1.5, snap: 1.6, steps: [
      n('down', 0, 0, 0, 3, -1, 'hip', 'dn', 'cr', 'st', -14), n('down', 0, 0, 0, -3, 1, 'dn', 'hip', 'st', 'cr', -7), n('down', 0, 0, 0, 3, -1, 'hip', 'dn', 'cr', 'st', 0), n('down', 0, 0, 0, -3, 1, 'dn', 'hip', 'st', 'cr', 7),
      n('down', 0, 0, 1, 5, -3, 'hip', 'hip', 'st', 'lu', 10), n('down', 0, 0, 1, 5, -3, 'hip', 'roof', 'st', 'lu', 10), n('right', 0, 0, 0, 0, -3, 'low', 'face', 'st', 'ps', 10), n('up', 0, 0, 0, -3, 0, 'hip', 'hip', 'w', 'st', 10),
      n('left', 0, 0, 8, 0, 1, 'low', 'face', 'sq', 'lu', 10), n('left', 0, 0, 8, 0, -4, 'low', 'v', 'sq', 'lu', 10), n('down', 0, 0, 0, 3, -3, 'frame', 'roof', 'st', 'w', 10), n('down', 0, 0, 0, -4, 3, 'low', 'hip', 'lu', 'st', 10),
      n('up', 0, 0, 0, 3, -1, 'dn', 'hip', 'cr', 'st', 4), n('up', 0, 0, 0, -3, 1, 'hip', 'dn', 'st', 'cr', -3), n('up', 0, 0, 0, 3, -1, 'dn', 'hip', 'cr', 'st', -9), n('down', 0, 0, 1, 4, -3, 'hip', 'v', 'st', 'lu', -14)] },
    // Knife-sharp hits, claws, a ripple through the crew, and an ending pose
    kpop: { rate: 2, snap: 4, steps: [
      n('down', 0, 0, 6, 0, 0, 'claw', 'claw', 'sq', 'sq'), n('down', 0, 0, 2, 3, -3, 'rip', 'claw', 'st', 'lu'), n('down', 0, 0, 6, 0, 0, 'claw', 'claw', 'sq', 'sq'), n('down', 0, 0, 2, -3, 3, 'claw', 'rip', 'lu', 'st'),
      n('down', 0, 0, 0, 3, 0, 'hip', 'up', 'st', 'w'), n('down', 0, 0, 1, -3, 0, 'hip', 'out', 'w', 'st'), n('down', 0, 0, 0, 3, 0, 'hip', 'up', 'st', 'w'), n('down', 0, 0, 1, -3, 0, 'x', 'face', 'w', 'st'),
      n('down', 0, 0, 0, -2, 4, 'frame', 'low', 'st', 'w'), n('down', 0, 0, 3, 3, -4, 'low', 'frame', 'w', 'st'), n('down', 0, 0, 7, 0, 0, 'low', 'low', 'sq', 'sq'), n('down', 0, 0, 0, 0, 0, 'v', 'v', 'st', 'st'),
      n('right', 5, 0, 3, 0, 3, 'back', 'claw', 'w', 'lu'), n('left', -5, 0, 3, 0, 3, 'back', 'claw', 'w', 'lu'), n('down', 0, 9, 0, 0, 0, 'v', 'v', 'tk', 'tk'), n('down', 0, 0, 1, 3, -2, 'roof', 'roof', 'st', 'lu')] },
  };

  // Costumes: t top, a upper arm, f forearm, h hand, p trousers or leg, q lower leg, s shoe, sole
  const WEAR = {
    choreo: { t: '#3f62d9', a: W, f: W, h: S, p: '#2b2740', q: '#2b2740', s: '#ffffff', sole: '#ffd84d', aw: 3, lw: 3 },
    jazz: { t: '#ff3d8b', a: S, f: S, h: '#ffc93c', p: S, q: '#ff7a1a', s: '#ff7a1a', sole: '#b8480c', aw: 2, lw: 3 },
    silk: { t: W, a: W, f: W, h: S, p: '#4faeb0', q: '#4faeb0', s: '#d9475f', sole: '#d9475f', aw: 3, lw: 2 },
    swag: { t: '#35b56c', a: '#35b56c', f: '#35b56c', h: S, p: '#c9b48e', q: '#c9b48e', s: '#ff4d4d', sole: '#ffffff', aw: 4, lw: 5 },
    kpop: { t: '#2b2740', a: '#d5dcf2', f: '#d5dcf2', h: S, p: S, q: '#2b2740', s: '#2b2740', sole: '#5fd0ff', aw: 3, lw: 3 },
    heels: { t: '#d6213f', a: S, f: '#43385c', h: '#43385c', p: '#43385c', q: '#43385c', s: '#ff2d4f', sole: '#ff2d4f', aw: 2, lw: 3 },
  };
  const HAIR = [['#33222e', '#54384a'], ['#7a4a30', '#a5694a'], ['#4a2f5e', '#75508f']];

  function draw(style, d, o, sw, who) {
    const C = WEAR[style], [H, H2] = HAIR[who], side = d === 'right', up = d === 'up';
    return Art.spr(GW, GH, P => {
      const hy = Math.round(GY - 11 + o.drop), sy = hy - 9, hx = OX + o.hip, tx = OX + o.lean, R = Math.round;
      const X = (c, x, y, w = 1, h = 1) => P(c, R(tx - 9 + x), R(sy - 16 + y), w, h); // head grid, as in art.js
      const line = (c, x0, y0, x1, y1, w) => { const k = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let i = 0; i <= k; i++) P(c, R(x0 + (x1 - x0) * i / k - w / 2), R(y0 + (y1 - y0) * i / k - w / 2), w, w); };
      const row = (c, j, w, dx = 0) => { const u = j / 8, x = tx + (hx - tx) * u; P(c, R(x - w / 2 + dx), R(sy + j), w, 1); };
      const swing = Math.max(-8, Math.min(8, sw));
      // hair behind the body
      if (style === 'jazz') for (const [x, y, r] of [[1, 9, 4], [17, 9, 4], [0, 14, 4], [18, 14, 4], [3, 18, 4], [15, 18, 4], [9, 18, 5]]) { X(H, x - r + R(swing * y / 18), y - r + 1, r * 2, r * 2 - 1); X(H2, x - r + 1 + R(swing * y / 18), y - r + 2, 2, 1); }
      if (style === 'choreo' && who < 2 || style === 'heels') { const L = style === 'heels' ? 24 : 13, bx = side ? 3 : 13; for (let i = 0; i < L; i++) X(i % 5 === 4 ? H2 : H, bx + (side ? -i * .15 : i * .12) + swing * (i / L) * 1.6, 3 + i - Math.abs(swing) * (i / L) * .7, i > L - 4 ? 2 : 4, 1); }
      if (style === 'choreo' && who === 2) X(H, 2, 6, side ? 10 : 14, 11);
      if (style === 'swag') { for (const x of side ? [4] : [2, 14]) for (let i = 0; i < 12; i++) X(i % 3 === 2 ? H2 : H, x + swing * i / 12, 11 + i, i > 10 ? 2 : 3, 1); }
      if (style === 'kpop') for (const x of side ? [2, 5] : [1, 4, 11, 14]) for (let i = 0; i < 17; i++) X(i > 11 ? '#5fd0ff' : i % 5 === 4 ? H2 : H, x + swing * i / 13, 6 + i, i > 14 ? 2 : 3, 1); // long, with blue tips
      // legs
      const leg = (s, [kx, ky, fx, fy]) => {
        const x = hx + s * (side ? 1 : 2.5), foot = fy >= 10, y1 = foot ? GY - 1 : Math.min(GY - 1, hy + fy), kn = [x + s * (kx + (foot ? o.drop * .45 : 0)), foot ? Math.min(hy + ky, GY - 5) : hy + ky], ft = [x + s * fx, y1];
        line(C.p, x, hy, kn[0], kn[1], C.lw); line(C.q, kn[0], kn[1], ft[0], ft[1] - 1, C.lw);
        const f = side ? 1 : s, X0 = R(ft[0] - 2 + (f > 0 ? 0 : -1)); P(C.s, X0, R(ft[1] - 1), 5, 2); P(C.sole, X0, R(ft[1]) + (style === 'heels' ? 0 : 1), 5, 1);
        if (style === 'heels') { P(C.s, R(ft[0] - f * 2), R(ft[1]), 1, 2); P('#fff', X0 + 2, R(ft[1] - 1)); }
        if (style === 'choreo') P('#fff', R((kn[0] + x) / 2 + s), R((hy + kn[1]) / 2), 1, 2);
      };
      if (style !== 'silk') { leg(-1, o.ll); leg(1, o.rl); }
      else { // a long skirt that spreads with the feet
        const top = hy - 2, H1 = GY - top, l = Math.min(0, -o.ll[2]) * .6 - 5, r = Math.max(0, o.rl[2]) * .6 + 5; if (o.rl[3] < 10 || o.ll[3] < 10) leg(-1, o.ll);
        P(C.s, OX - 4, GY - 1, 3, 2); P(C.s, OX + 2, GY - 1, 3, 2);
        for (let j = 0; j < H1; j++) { const u = j / H1, a = hx - 4 + (l + 2 - swing * .3) * u, b = hx + 4 + (r - 2 - swing * .3) * u; P(u > .82 ? W : u > .5 ? '#7fd4cf' : '#4faeb0', R(a), top + j, R(b) - R(a), 1); if (j % 2) { P('#3a9294', R(a + (b - a) * .35), top + j, 1, 1); P('#d8f5f1', R(a + (b - a) * .68), top + j, 1, 1); } }
      }
      // body
      const bw = side ? 6 : 8;
      for (let j = 0; j < 9; j++) {
        if (style === 'choreo') { row(j > 6 ? '#ffd84d' : C.t, j, bw + 1); if (!up && !side && j < 7) row(W, j, 3); }
        if (style === 'jazz') { if (j < 5) row(j % 2 ? '#ff74ae' : C.t, j, bw); else if (j === 5) row(S, j, bw - 2); else row(j === 6 ? '#fff0a0' : '#ffc93c', j, bw); }
        if (style === 'silk') { row(j > 5 ? '#d9475f' : W, j, bw); if (!up && !side && j < 5) { row('#7fd4cf', j, 1, -2.5 + j * .7); row('#7fd4cf', j, 1, 2.5 - j * .7); } }
        if (style === 'swag') row(j > 7 ? '#24834c' : C.t, j, bw + 3);
        if (style === 'kpop') { row(j < 5 ? C.t : j === 5 ? S : j === 6 ? '#5fd0ff' : '#3c3658', j, bw + (j > 6 ? 1 : 0)); if (j < 5 && !up && !side) { row('#d5dcf2', j, 2, -3.5); row('#d5dcf2', j, 2, 3.5); } if (j < 5 && up) row('#d5dcf2', j, bw); }
        if (style === 'heels') { if (j < 6) row(j === 0 && !up ? S : C.t, j, bw - (j > 3 ? 1 : 0)); else row(j === 6 ? '#ffd84d' : C.p, j, bw - 1); }
      }
      if (style === 'jazz') { P('#ffc93c', R(hx - bw / 2), hy, bw, 2); P('#fff', R(tx - 2), sy + 2); P('#fff', R(tx + 2), sy + 1); }
      if (style === 'heels') P(C.p, R(hx - bw / 2), hy - 1, bw, 2);
      if (style === 'swag') { if (!up) { P('#ffd84d', R(tx - 2), sy + 1, 1, 2); P('#ffd84d', R(tx + 1), sy + 1, 1, 2); P('#ffd84d', R(tx - 1), sy + 3, 2, 2); } else P('#24834c', R(tx - 3), sy, 6, 4); }
      // head
      if (up) { X(H, 3, 5, 12, 11); X(H2, 5, 7, 1, 8); X(H2, 11, 7, 1, 8); if (style === 'heels' || style === 'choreo' && who < 2) for (let i = 0; i < (style === 'heels' ? 19 : 12); i++) X(i % 4 === 3 ? H2 : H, 7 + swing * i / 14, 4 + i, 4, 1); }
      else if (side) { X(S, 6, 7, 8, 9); X(S, 14, 11, 1, 2); X(S2, 7, 15, 6, 1); X(H, 3, 5, 11, 4); X(H, 3, 8, 5, 6); X(H, 12, 8); X(H2, 5, 6, 5, 1); X(H, 11, 11, 2, 3); X('#fff', 12, 11); X('#ffab9f', 10, 14, 2, 1); X('#c9536a', 13, 14); }
      else { X(S, 4, 7, 10, 9); X(S, 3, 10, 12, 4); X(S2, 5, 15, 8, 1); X(H, 3, 5, 12, 4); X(H, 3, 8, style === 'heels' ? 1 : 3, 3); X(H, style === 'heels' ? 14 : 12, 8, style === 'heels' ? 1 : 3, 3); X(H2, 5, 5, 6, 1);
        X(H, 5, 11, 2, 3); X(H, 11, 11, 2, 3); X('#fff', 5, 11); X('#fff', 11, 11); X('#ffab9f', 4, 14, 2, 1); X('#ffab9f', 12, 14, 2, 1); X(style === 'heels' ? '#d6213f' : '#c9536a', 8, 14, 2, 1); }
      // headwear
      if (style === 'choreo') { if (who < 2) X('#ffd84d', side ? 3 : up ? 7 : 12, 3, side || up ? 4 : 3, 2); else X('#ffd84d', 3, 6, 12, 1); }
      if (style === 'jazz') { X(H, 4, 3, 10, 3); X('#ffc93c', 3, 6, 12, 2); X('#fff', 7, 6, 1, 2); }
      if (style === 'silk') { X(H, 6, 0, 6, 5); X('#ffd84d', 4, 2, 10, 1); X('#ee6fa4', 11, 2, 3, 3); X('#fff', 12, 3); X('#ffd84d', 4, 3, 1, 3); if (!up) X('#d9475f', side ? 13 : 9, 9); }
      if (style === 'swag') { X('#3b2a6b', 4, 3, 10, 1); X('#3b2a6b', 3, 4, 12, 3); X('#5b45a0', 5, 4, 5, 1); if (side) X('#3b2a6b', 0, 5, 4, 2); else if (up) X('#5b45a0', 4, 6, 10, 2); else { X(H, 6, 6, 6, 1); X('#ffd84d', 8, 5, 2, 1); } }
      if (style === 'kpop') { for (const x of side ? [5] : [2, 12]) { X(H, x, 1, 4, 5); X(H2, x + 1, 2, 2, 1); X('#5fd0ff', x, 5, 4, 1); } if (!up) X('#5fd0ff', side ? 11 : 4, 8, 1, 3); }
      if (style === 'heels' && !up) { X('#ffd84d', side ? 8 : 3, 14, 1, 2); if (!side) X('#ffd84d', 14, 14, 1, 2); }
      // arms, in front of everything
      const hands = {};
      for (const [k, s, [ex, ey, ax, ay]] of [['l', -1, o.la], ['r', 1, o.ra]]) {
        const x = tx + s * (side ? 1 : 4.5), y = sy + 2, w = C.aw, e = [x + s * ex, y + ey], q = [x + s * ax, y + ay]; line(C.a, x, y, e[0], e[1], w); line(C.f, e[0], e[1], q[0], q[1], w);
        if (style === 'choreo') P('#3f62d9', R(e[0] - 1), R(e[1] - 1), 2, 1); P(C.h, R(q[0] - 1), R(q[1] - 1), 2, 2); hands[k] = [q[0] - OX, q[1] - GY];
      }
    });
  }
  const mix = (a, b, u) => a + (b - a) * u, mixA = (a, b, u) => a.map((v, i) => mix(v, b[i], u)), cache = {};
  // Where the routine is at this beat: a drawing, an offset from her mark, and where her hands are
  function at(style, beat, { who = 0, slow = false } = {}) {
    const A = ROUTINE[style], N = A.steps.length, f = beat * (slow ? .5 : A.rate), i = Math.floor(f), b = A.steps[(i % N + N) % N], a = A.steps[((i - 1) % N + N) % N];
    const p = Math.min(1, (f - i) * A.snap), e = p * p * (3 - 2 * p), lv = Math.round(e * LV) / LV, key = [style, (i % N + N) % N, lv, who].join();
    const o = { up: mix(a.up, b.up, e), x: slow ? 0 : mix(a.x, b.x, e), y: slow ? 0 : mix(a.y, b.y, e) }, m = b.d === 'left' ? -1 : 1, sh = r => r.d === 'left' ? -1 : 1;
    const q = { drop: mix(a.drop, b.drop, lv), hip: mix(a.hip * (sh(a) * m), b.hip, lv), lean: mix(a.lean * (sh(a) * m), b.lean, lv), la: mixA(a.la, b.la, lv), ra: mixA(a.ra, b.ra, lv), ll: legs(a.ll, b.ll, lv), rl: legs(a.rl, b.rl, lv) };
    if (!cache[key]) { const sw = ((a.x - b.x) * .5 + (a.lean * sh(a) - b.lean * m) * .9 + (a.d !== b.d ? 4 : 0)) * (1 - Math.abs(lv * 2 - 1) * .8) * m, im = draw(style, m < 0 ? 'right' : b.d, q, sw, who); cache[key] = m < 0 ? Art.flip(im) : im; }
    const hand = (s, r) => { const x = q.lean + s * ((b.d === 'left' || b.d === 'right' ? 1 : 4.5) + r[2]); return [x * m, -18 + q.drop + r[3]]; };
    return { img: cache[key], ...o, dir: b.d, hands: [hand(-1, q.la), hand(1, q.ra)], sleeves: A.sleeves };
  }
  const legs = (a, b, u) => { const r = mixA(a, b, u); if (a[3] >= 10 && b[3] >= 10) r[3] = 10; else if (r[3] >= 10) r[3] = 9.9; return r; };
  return { at, ox: OX, gy: GY + 1, steps: s => ROUTINE[s].steps.length, rate: s => ROUTINE[s].rate };
})();
