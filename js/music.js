// Sound. Original tunes, one per season and one for each dance style, played by the
// browser itself. If content.js names an MP3 or WAV for one of them, that plays instead.
const Sound = (() => {
  let ctx, master, musicBus, sfxBus, el = null, timer = null, mode = null, step = 0, nextT = 0;
  let on = true, vol = .7, t0 = 0, season = 0, later = null;
  try { on = localStorage.getItem('iris-farm-sound') !== 'off'; } catch {}
  const NAMES = ['spring', 'summer', 'autumn', 'winter'], tune = m => m === 'farm' ? NAMES[season] : m;
  const hz = n => 440 * 2 ** ((n - 69) / 12);
  // 0 = rest, numbers are MIDI notes, one entry per eighth note; one chord per bar.
  const TUNES = {
    spring: { bpm: 88, bar: 8, wave: 'triangle',
      lead: [76,0,79,81, 0,79,76,0, 74,0,76,72, 0,0,0,0, 69,0,72,74, 0,76,74,0, 72,0,69,67, 0,0,0,0,
             76,0,79,81, 0,84,81,0, 79,0,76,74, 0,0,76,0, 72,0,74,76, 0,74,72,0, 69,0,71,72, 0,0,0,0],
      chords: [[48,64,67,71],[45,60,64,67],[41,60,65,69],[43,59,62,67],[48,64,67,71],[45,60,64,67],[41,57,60,64],[43,59,65,67]] },
    summer: { bpm: 108, bar: 8, wave: 'square', shaker: true, // bright and bouncy, chords on the off-beat
      lead: [77,0,81,84, 0,81,77,0, 74,0,77,81, 0,77,74,0, 74,77,0,82, 0,81,77,0, 79,0,76,0, 72,0,0,0,
             77,0,81,84, 0,86,84,0, 81,0,77,0, 74,77,0,0, 79,0,82,0, 81,79,0,76, 79,0,76,0, 0,0,72,0],
      chords: [[41,65,69,72],[38,62,65,69],[46,62,65,70],[36,64,67,72],[41,65,69,72],[38,62,65,69],[43,62,67,70],[36,64,67,70]] },
    autumn: { bpm: 92, bar: 6, wave: 'triangle', // a small waltz in a minor key
      lead: [76,0,0,72,0,74, 71,0,0,67,0,0, 69,0,72,77,0,76, 71,0,0,68,0,71, 72,0,76,81,0,79, 77,0,0,74,0,77, 76,0,74,71,0,68, 69,0,0,0,0,0],
      chords: [[45,60,64,69],[43,59,62,67],[41,57,60,65],[40,56,59,64],[45,60,64,69],[38,57,62,65],[40,56,59,64],[45,60,64,69]] },
    winter: { gain: 1.7, bpm: 68, bar: 8, wave: 'sine', bells: true, // slow music box
      lead: [83,0,0,79, 0,0,76,0, 79,0,0,0, 84,0,83,0, 83,0,0,0, 0,0,74,0, 78,0,0,81, 0,0,0,0,
             83,0,0,88, 0,0,86,0, 84,0,83,0, 79,0,0,0, 81,0,0,84, 0,0,83,0, 81,0,0,78, 0,0,0,0],
      chords: [[40,59,64,67],[36,60,64,67],[43,59,62,67],[38,57,62,66],[40,59,64,67],[36,60,64,67],[45,60,64,69],[38,57,62,66]] },
    pond: { bpm: 84, bar: 8, wave: 'sine', boom: true, // Cyan's beat: slow drums, round bass, no tune to rap over
      lead: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,79,76],
      chords: [[33,57,60,64],[33,57,60,64],[29,57,60,65],[31,55,59,62]] },
    silk: { bpm: FARM.music.bpm.silk, bar: 8, wave: 'triangle', // five-note scale, slow and flowing
      lead: [79,0,0,76, 74,0,76,0, 72,0,0,0, 69,0,72,0, 74,0,76,79, 81,0,79,0, 76,0,0,0, 0,0,74,76, 81,0,0,84, 81,0,79,0, 76,0,79,0, 74,0,0,0, 72,0,74,76, 74,0,72,69, 72,0,0,0, 0,0,0,0],
      chords: [[48,60,67,72],[45,60,64,69],[43,62,67,69],[48,60,64,67],[45,60,64,69],[43,62,67,69],[41,60,65,69],[48,60,67,72]] },
    // The other dance styles are played by the bands below, each with its own instruments.
    choreo: { bpm: FARM.music.bpm.choreo, bar: 8, band: 'pop', wave: 'square', // big pop chorus in a major key
      lead: [79,0,79,81, 0,83,0,86, 0,0,83,81, 0,79,0,0, 76,0,76,79, 0,81,0,83, 0,0,81,79, 0,74,0,0],
      chords: [[36,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69]] },
    jazz: { bpm: FARM.music.bpm.jazz, bar: 8, band: 'funk', // slap bass and brass, no lead
      lead: [0], chords: [[40,62,68,71],[40,62,68,71],[45,61,67,71],[47,63,69,73]] },
    swag: { bpm: FARM.music.bpm.swag, bar: 8, band: 'trap', wave: 'sine', // dark bells over a deep gliding bass
      lead: [86,0,0,85, 0,0,81,0, 0,0,77,0, 0,0,0,0, 86,0,0,85, 0,0,89,0, 0,88,0,0, 81,0,0,0],
      chords: [[38,62,65,69],[38,62,65,69],[34,62,65,70],[33,61,64,69]] },
    kpop: { bpm: FARM.music.bpm.kpop, bar: 8, band: 'idol', // dark growling bass, siren and chants
      lead: [0], chords: [[28,64,67,71],[28,64,67,71],[31,62,67,70],[27,63,66,70]] },
    heels: { bpm: FARM.music.bpm.heels, bar: 8, band: 'latin', wave: 'triangle', // low, slow-burning Latin beat
      lead: [0,0,0,64, 65,0,68,0, 69,0,68,65, 64,0,0,0, 0,0,0,64, 65,0,68,0, 71,0,72,71, 68,0,0,0],
      chords: [[33,57,60,64],[33,57,60,64],[38,57,62,65],[40,56,59,64]] },
  };
  function init() {
    if (ctx) { wake(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = .5;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
    const dl = ctx.createDelay(); dl.delayTime.value = .27; const fb = ctx.createGain(); fb.gain.value = .22;
    musicBus.connect(lp); lp.connect(master); lp.connect(dl); dl.connect(fb); fb.connect(dl); fb.connect(master);
    sfxBus = ctx.createGain(); sfxBus.gain.value = .55; sfxBus.connect(master); apply();
  }
  // Phones can cut the sound off (a call, a video in another tab) and leave it dead even after resume().
  // Watch the audio clock: if it stands still while the page is open, the next touch builds a new player.
  let seenT = -1, movedAt = 0, stuck = false;
  const wake = () => { if (ctx.state !== 'running') ctx.resume()?.catch(() => {}); };
  setInterval(() => {
    const n = performance.now(); if (!ctx || document.hidden) { movedAt = n; return; }
    if (ctx.currentTime !== seenT) { seenT = ctx.currentTime; movedAt = n; stuck = false; } else if (n - movedAt > 900) { stuck = true; wake(); }
  }, 300);
  function touch() {
    if (!ctx) return; if (!stuck) return wake();
    const m = mode, old = ctx; stop(); ctx = null; stuck = false; seenT = -1; movedAt = performance.now(); try { old.close()?.catch(() => {}); } catch {}
    init(); if (m) play(m);
  }
  for (const e of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(e, touch, true); // Safari only allows sound from these
  for (const e of ['pageshow', 'focus']) addEventListener(e, () => { if (ctx && !document.hidden) wake(); });
  function apply() { if (master) master.gain.value = on ? vol : 0; if (el) { el.volume = vol; el.muted = !on; } }
  function note(f, t, d, type, g, bus) {
    const o = ctx.createOscillator(), a = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
    a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + .012); a.gain.exponentialRampToValueAtTime(.0008, t + d);
    o.connect(a); a.connect(bus); o.start(t); o.stop(t + d + .03); return o;
  }
  function noise(t, d, g, freq, bus) {
    const b = ctx.createBuffer(1, ctx.sampleRate * d, ctx.sampleRate), c = b.getChannelData(0);
    for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length);
    const s = ctx.createBufferSource(); s.buffer = b; const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq;
    const a = ctx.createGain(); a.gain.value = g; s.connect(f); f.connect(a); a.connect(bus); s.start(t);
  }
  const kick = (t, g = .7) => note(130, t, .2, 'sine', g, musicBus).frequency.exponentialRampToValueAtTime(40, t + .13);
  const snare = (t, g = .5) => { noise(t, .15, g, 1800, musicBus); note(190, t, .08, 'triangle', g * .5, musicBus); };
  const clap = (t, g = .5) => { for (const d of [0, .012, .026]) noise(t + d, .09, g * .6, 1300, musicBus); };
  const hat = (t, g = .15, d = .03) => noise(t, d, g, 9000, musicBus);
  // t is the time of this eighth note, e its length, k its place in the bar, b the bar, C the chord
  const BAND = {
    pop(t, e, k, b, C) { // four on the floor, wide saw chords that duck under the kick
      if (k % 2 === 0) kick(t, .55); else { hat(t, .3, .07); for (const c of C.slice(1)) for (const d of [.995, 1.005]) note(hz(c + 12) * d, t, e * 1.1, 'sawtooth', .065, musicBus); }
      if (k === 2 || k === 6) clap(t, .7); note(hz(C[0] + (k % 2 ? 12 : 0)), t, e * .8, 'sawtooth', .13, musicBus);
      if (b % 4 === 3 && k > 5) for (const d of [0, .5]) snare(t + e * d, .3);
    },
    funk(t, e, k, b, C) { // sixteenths with swing: slap bass, broken drums, brass answers
      const s = e * .58, B = [[1, 0], [0, 12], [0, 1], [10, 12], [0, 0], [1, 7], [0, 10], [12, 0]][k];
      B.forEach((n, i) => { if (n) { const T = t + i * s, f = hz(C[0] + (n === 1 ? 0 : n)); note(f, T, .16, 'sawtooth', .2, musicBus); note(f * 4, T, .07, 'square', .09, musicBus); noise(T, .015, .2, 3200, musicBus); } });
      if (k === 0 || k === 5) kick(t, .75); if (k === 3) kick(t + s, .6); if (k === 2 || k === 6) snare(t, .7); if (k === 3 || k === 7) snare(t + s, .16);
      hat(t, .2); hat(t + s, .1);
      const hits = b % 2 ? [3, 4, 6] : [1, 4]; if (hits.includes(k)) for (const c of C.slice(1)) { const o = note(hz(c + 12) * .97, t + (k === 3 ? s : 0), k === 6 ? .34 : .13, 'sawtooth', .13, musicBus); o.frequency.linearRampToValueAtTime(hz(c + 12), t + (k === 3 ? s : 0) + .04); }
      if (b % 4 === 3 && k === 7) for (let i = 0; i < 4; i++) note(hz(76 + [0, 2, 4, 7][i]), t + i * e / 4, .1, 'sawtooth', .07, musicBus);
    },
    trap(t, e, k, b, C) { // half-time: one heavy snare a bar, rattling hats, long bass that slides
      if (k === 0 || k === 3 || (b % 2 && k === 6)) { const f = hz(C[0]), o = note(f * 1.02, t, k ? e * 2 : e * 3, 'sawtooth', .24, musicBus); o.frequency.setValueAtTime(f, t + .03); if (k === 6) o.frequency.exponentialRampToValueAtTime(f * 1.5, t + e * 1.6); kick(t, .8); }
      if (k === 4) { snare(t, .85); clap(t, .6); }
      const roll = k === 7 ? 6 : k === 3 && b % 2 ? 4 : 2; for (let i = 0; i < roll; i++) hat(t + i * e / roll, i % 2 ? .1 : .2, .025);
    },
    idol(t, e, k, b, C) { // galloping bass, big snare on two and four, a siren, and a stop before every fourth bar ends
      const stop = b % 4 === 3 && k > 3, f = hz(C[0] + 12);
      if (stop) { if (k > 5) for (const d of [0, .5]) snare(t + e * d, .5); if (k === 4) clap(t, .8); return; }
      if (k === 0 || k === 3 || k === 5) kick(t, .8); if (k === 2 || k === 6) { snare(t, .7); clap(t, .5); }
      const p = [1, 1, 0, 1, 1, 1.5, 0, 1.2][k]; if (p) for (const [d, g] of k % 4 === 0 ? [[0, .2], [.5, .13]] : [[0, .17]]) { const o = note(f * p * 1.03, t + e * d, e * .55, 'sawtooth', g, musicBus); o.frequency.exponentialRampToValueAtTime(f * p, t + e * d + .05); note(f * p * 2.01, t + e * d, e * .4, 'square', g * .4, musicBus); }
      hat(t + e / 2, .16, .04);
      if (k === 0 && b % 2 === 0) { const o = note(hz(83), t, e * 5, 'square', .05, musicBus); o.frequency.linearRampToValueAtTime(hz(90), t + e * 2); o.frequency.linearRampToValueAtTime(hz(83), t + e * 5); } // siren
      if (b % 2 && (k === 0 || k === 1 || k === 4)) for (const c of C.slice(1)) note(hz(c), t, e * .5, 'sawtooth', .11, musicBus); // crowd chant
    },
    latin(t, e, k, b, C) { // boom, ch-boom, chick
      if (k % 4 === 0) kick(t, .7); if (k === 1 || k === 5) clap(t + e / 2, .4); if (k === 3 || k === 7) snare(t, .42);
      if (k === 0 || k === 3 || k === 6) note(hz(C[0]), t, e * 1.6, 'sine', .42, musicBus);
      if (k === 2 || k === 5) for (const c of C.slice(1)) note(hz(c), t, e * .6, 'triangle', .19, musicBus); // muted guitar
      noise(t, .03, .07, 6000, musicBus); noise(t + e / 2, .03, .04, 6000, musicBus);
    },
  };
  function tick() {
    const T = TUNES[tune(mode)]; if (!T || !ctx) return;
    if (nextT < ctx.currentTime) nextT = ctx.currentTime + .05; // tab was asleep
    while (nextT < ctx.currentTime + .25) {
      const e = 30 / T.bpm, L = T.lead[step % T.lead.length], C = T.chords[Math.floor(step / T.bar) % T.chords.length], k = step % T.bar;
      if (L) note(hz(L), nextT, e * (T.bells ? 4 : 2.2), T.wave, (T.wave === 'square' ? .06 : .19) * (T.band ? 1.7 : 1), musicBus);
      if (T.band) BAND[T.band](nextT, e, k, Math.floor(step / T.bar), C);
      else if (T.bells) { if (L) note(hz(L + 12), nextT, e * 2, 'sine', .06, musicBus); if (k === 0) note(hz(C[0] + 12), nextT, e * 7, 'triangle', .12, musicBus); if (k % 2) note(hz(C[1 + (k >> 1) % 3] + 12), nextT, e * 3, 'sine', .05, musicBus); }
      else if (T.boom) {
        if (k === 0 || k === 5) { const o = note(110, nextT, .22, 'sine', .7, musicBus); o.frequency.exponentialRampToValueAtTime(40, nextT + .16); }
        if (k === 2 || k === 6) noise(nextT, .16, .5, 1700, musicBus); noise(nextT, .04, k % 2 ? .1 : .18, 7500, musicBus);
        if (k === 0 || k === 3 || k === 5) note(hz(C[0] + (k === 3 ? 12 : 0)), nextT, e * 1.8, 'triangle', .34, musicBus);
        if (k === 1 || k === 4) for (const c of C.slice(1)) note(hz(c), nextT, e * .9, 'triangle', .06, musicBus);
      } else if (T.shaker) {
        if (k === 0 || k === 3 || k === 6) note(hz(C[0]), nextT, e * 1.4, 'triangle', .22, musicBus);
        if (k % 4 === 2) for (const c of C.slice(1)) note(hz(c), nextT, e * .8, 'triangle', .07, musicBus);
        noise(nextT, .03, k % 2 ? .1 : .05, 8000, musicBus);
      } else if (T.bar === 6) {
        if (k === 0) note(hz(C[0]), nextT, e * 4, 'triangle', .22, musicBus);
        if (k === 2 || k === 4) for (const c of C.slice(1)) note(hz(c), nextT, e * 1.6, 'sine', .07, musicBus);
      } else {
        if (k === 0 || k === 5) note(hz(C[0]), nextT, e * 3, 'triangle', .2, musicBus);
        if (k % 2 === 0) note(hz(C[1 + (k / 2) % 3]), nextT, e * 2.5, 'sine', .11, musicBus);
      }
      step++; nextT += e;
    }
  }
  function play(m) {
    if (!ctx || m === mode) return; stop(); mode = m; t0 = ctx.currentTime;
    const file = m === 'farm' ? FARM.music[NAMES[season]] : FARM.music[m] || '';
    if (file) {
      el = new Audio(file); el.loop = true; apply();
      const mine = el, fallback = () => { if (el === mine) { el = null; synth(); } };
      el.onerror = fallback; el.play().catch(fallback);
    } else synth();
  }
  function synth() { musicBus.gain.value = .5 * (TUNES[tune(mode)]?.gain || 1); step = 0; nextT = ctx.currentTime + .08; t0 = nextT; clearInterval(timer); timer = setInterval(tick, 60); tick(); }
  function stop() { clearInterval(timer); timer = null; if (el) { el.pause(); el = null; } mode = null; }
  document.addEventListener('visibilitychange', () => { if (!ctx) return; document.hidden ? (ctx.suspend(), el?.pause()) : (wake(), el?.play().catch(() => {})); });
  const sfx = {
    meow: () => { // one short "mi-aow": a gliding voice through a mouth that opens and closes
      const t = ctx.currentTime + .02, o = ctx.createOscillator(), f = ctx.createBiquadFilter(), a = ctx.createGain(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(560, t); o.frequency.linearRampToValueAtTime(760, t + .12); o.frequency.exponentialRampToValueAtTime(430, t + .5);
      f.type = 'bandpass'; f.Q.value = 2.2; f.frequency.setValueAtTime(900, t); f.frequency.linearRampToValueAtTime(1900, t + .16); f.frequency.exponentialRampToValueAtTime(750, t + .5);
      a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(.3, t + .07); a.gain.setValueAtTime(.3, t + .22); a.gain.linearRampToValueAtTime(0, t + .52);
      o.connect(f); f.connect(a); a.connect(sfxBus); o.start(t); o.stop(t + .55);
    },
    talk: p => note(260 + p * 60 + Math.random() * 70, ctx.currentTime, .05, 'square', .05, sfxBus),
    knock: () => [0, .16, .32].forEach(d => { noise(ctx.currentTime + d, .06, .9, 420, sfxBus); note(150, ctx.currentTime + d, .07, 'sine', .4, sfxBus); }),
    open: () => [72, 79].forEach((n, i) => note(hz(n), ctx.currentTime + i * .06, .16, 'triangle', .2, sfxBus)),
    plant: () => { noise(ctx.currentTime, .1, .5, 500, sfxBus); noise(ctx.currentTime + .12, .1, .4, 700, sfxBus); },
    water: () => { for (let i = 0; i < 9; i++) noise(ctx.currentTime + i * .055, .09, .22, 2200 + Math.random() * 2400, sfxBus); },
    grow: () => [67, 71, 74, 79].forEach((n, i) => note(hz(n), ctx.currentTime + i * .07, .2, 'sine', .2, sfxBus)),
    harvest: () => [72, 76, 79, 84, 88].forEach((n, i) => note(hz(n), ctx.currentTime + i * .085, .35, 'triangle', .24, sfxBus)),
    pet: () => { const o = note(700, ctx.currentTime, .16, 'triangle', .2, sfxBus); o.frequency.linearRampToValueAtTime(1150, ctx.currentTime + .12); },
  };
  return {
    init, play, stop,
    fx: (n, ...a) => { if (ctx && on) sfx[n](...a); },
    // beats since the current track began; drives the dance
    beat: bpm => ctx ? Math.max(0, (ctx.currentTime - t0) * bpm / 60) : performance.now() / 1000 * bpm / 60,
    // changes a moment later, so flicking through the timeline does not stutter
    season(n) { clearTimeout(later); if (!ctx || mode !== 'farm') { season = n; return; } later = setTimeout(() => { if (n === season) return; season = n; if (mode === 'farm') { stop(); play('farm'); } }, 600); },
    get playing() { return mode && tune(mode); },
    get on() { return on; }, set on(v) { on = v; apply(); try { localStorage.setItem('iris-farm-sound', v ? 'on' : 'off'); } catch {} },
  };
})();
