// Music made of arithmetic. A seed picks tempo, key, scale and chord progression;
// melodies come from ratios of small whole numbers, rhythms from spreading k beats
// evenly over n steps. Nothing is sampled or quoted: every sound is an oscillator or
// noise shaped by envelopes, and the same seed always plays the same piece.
//
// All voices exist from the start and are only re-triggered, so no audio node is
// created while racing. Notes are written ahead on the audio clock, which keeps time
// steady however busy the frame is.
import { stream } from '../core/seed.js';

// pure intervals above the root
const SCALES = {
  aeolian: [1, 9 / 8, 6 / 5, 4 / 3, 3 / 2, 8 / 5, 9 / 5], dorian: [1, 9 / 8, 6 / 5, 4 / 3, 3 / 2, 5 / 3, 9 / 5], phrygian: [1, 16 / 15, 6 / 5, 4 / 3, 3 / 2, 8 / 5, 9 / 5], mixolydian: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 9 / 5],
};
const PROGRESSIONS = [[0, 5, 2, 6], [0, 3, 5, 4], [0, 6, 5, 6], [0, 2, 3, 5], [0, 5, 3, 6], [0, 3, 0, 4]];
// Bjorklund's idea in one line: beat k of n falls where the running sum wraps
const euclid = (k, n, turn = 0) => Array.from({ length: n }, (_, i) => ((i + turn) * k) % n < k);
const FORM = ['intro', 'a', 'a', 'b', 'break', 'a', 'b', 'b', 'outro']; // eight bars each

export class Music {
  constructor(ctx, out, seed, verb = null) {
    this.ctx = ctx; this.step = 0; this.energy = 0.4; this.playing = false; this.notes = 0;
    const R = this.R = stream(seed, 'music'); this.bpm = 108 + R.int(9) * 3; this.beat = 60 / this.bpm / 4; this.scaleName = R.pick(Object.keys(SCALES)); this.scale = SCALES[this.scaleName];
    this.root = 55 * 2 ** (R.int(7) / 12); this.prog = R.pick(PROGRESSIONS); this.swing = R.range(0, 0.12);
    this.build(ctx, out, verb); this.compose();
  }

  // ------------------------------------------------------------ the piece
  freq(degree, octave = 0) { const n = this.scale.length, d = ((degree % n) + n) % n; return this.root * this.scale[d] * 2 ** (octave + Math.floor(degree / n)); }
  compose() {
    const R = this.R, pick = (l) => R.pick(l), k = pick([3, 5, 7]);
    this.kick = pick([euclid(4, 16), euclid(5, 16), euclid(4, 16)]); this.hat = euclid(pick([7, 9, 11, 13]), 16, R.int(4)); this.ride = euclid(pick([3, 5]), 16, 2); this.snare = Array.from({ length: 16 }, (_, i) => i === 4 || i === 12);
    this.bassline = Array.from({ length: 32 }, (_, i) => (euclid(k + 2, 16)[i % 16] ? pick([0, 0, 0, 4, 2, 7]) : null)); this.bassline[0] = 0;
    // arpeggio: chord tones visited in the order of multiples of a number coprime to their count
    const m = pick([2, 3, 5]); this.arp = Array.from({ length: 16 }, (_, i) => [0, 2, 4, 7, 9][(i * m) % 5] + (i % 8 === 7 ? 7 : 0));
    // melody: a slow walk over the scale that prefers small steps and rests; the answer
    // phrase repeats the question and ends on the root
    const phrase = []; let d = pick([4, 7, 9]); for (let i = 0; i < 16; i++) { if (R.chance(0.42)) { phrase.push(null); continue; } d += pick([-2, -1, -1, 1, 1, 2]); d = Math.max(2, Math.min(13, d)); phrase.push(d); }
    this.lead = [...phrase, ...phrase.slice(0, 11), 8, null, 7, null, 7];
  }

  // ------------------------------------------------------------ instruments
  build(ctx, out, verb) {
    const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); return g; }, osc = (type, to, f = 110) => { const o = ctx.createOscillator(); o.type = type; o.frequency.value = f; o.connect(to); o.start(); return o; };
    this.bus = G(0, out); const duck = this.duck = G(1, this.bus);
    // echo a dotted eighth apart, darker with every repeat
    const echo = ctx.createDelay(1); echo.delayTime.value = this.beat * 3; const fb = G(0.38, echo), tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 2600; echo.connect(tone); tone.connect(fb); tone.connect(G(0.5, duck)); this.echo = G(0.5, echo); if (verb) tone.connect(G(0.25, verb));
    const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = this.R.next() * 2 - 1;
    const hiss = (type, f, q, to) => { const s = ctx.createBufferSource(), b = ctx.createBiquadFilter(); s.buffer = noise; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; s.connect(b); b.connect(to); s.start(); return b; };
    // drums
    const kg = G(0, this.bus); this.k = { o: osc('sine', kg, 50), g: kg };
    const sg = G(0, this.bus), sb = G(0, this.bus); hiss('bandpass', 1900, 0.7, sg); this.s = { g: sg, b: sb, o: osc('triangle', sb, 185) }; if (verb) sg.connect(G(0.3, verb));
    this.h = [0.25, -0.3, 0.1].map((p) => { const pan = ctx.createStereoPanner(); pan.pan.value = p; pan.connect(this.bus); const g = G(0, pan); hiss('highpass', 7600, 0.6, g); return g; }); this.hi = 0;
    // bass: two detuned saws through a filter that opens with every note
    const bf = ctx.createBiquadFilter(); bf.type = 'lowpass'; bf.Q.value = 7; bf.frequency.value = 200; const bg = G(0, duck); bf.connect(bg); const b1 = osc('sawtooth', bf), b2 = osc('square', bf); b2.detune.value = 7; const bs = G(0.5, bg); this.b = { f: bf, g: bg, o: [b1, b2, osc('sine', bs)] };
    // plucked arpeggio: frequency modulation, ratio 2 : 1, brightness fading with the note
    this.p = [-0.5, 0.5, -0.2, 0.2].map((pn) => { const pan = ctx.createStereoPanner(); pan.pan.value = pn; pan.connect(duck); pan.connect(this.echo); const g = G(0, pan), c = osc('sine', g), depth = G(0, c.frequency), m = osc('sine', depth); return { g, c, m, depth }; }); this.pi = 0;
    // lead: additive, the first five partials falling off as 1 / n^1.6, with vibrato
    const re = new Float32Array(6), im = new Float32Array(6); for (let n = 1; n < 6; n++) im[n] = 1 / n ** 1.6; const wave = ctx.createPeriodicWave(re, im), lf = ctx.createBiquadFilter(); lf.type = 'lowpass'; lf.frequency.value = 3200; const lg = G(0, lf); lf.connect(duck); lf.connect(this.echo); const lo = ctx.createOscillator(); lo.setPeriodicWave(wave); lo.connect(lg); lo.start(); const vib = G(0, lo.detune); osc('sine', vib, 5.3); this.l = { o: lo, g: lg, vib };
    // pad: four chord tones, two slowly beating oscillators each, under a sweeping filter
    const pf = ctx.createBiquadFilter(); pf.type = 'lowpass'; pf.Q.value = 1.4; pf.frequency.value = 700; const pg = this.pad = { f: pf, g: G(0, duck), v: [] }; pf.connect(pg.g); if (verb) pg.g.connect(G(0.4, verb)); const sweep = G(380, pf.frequency); osc('sine', sweep, 0.07);
    for (let i = 0; i < 4; i++) { const pan = ctx.createStereoPanner(); pan.pan.value = [-0.6, 0.2, 0.6, -0.2][i]; pan.connect(pf); const g = G(0.11, pan), a = osc('sawtooth', g), b = osc('triangle', g); a.detune.value = -6 - i; b.detune.value = 6 + i; pg.v.push([a, b]); }
  }

  env(p, t, peak, a, d, floor = 0.0001) { p.cancelScheduledValues(t); p.setValueAtTime(floor, t); p.linearRampToValueAtTime(peak, t + a); p.exponentialRampToValueAtTime(Math.max(floor, 0.0001), t + a + d); }

  // ------------------------------------------------------------ one sixteenth
  play(i, t) {
    const s = i % 16, bar = Math.floor(i / 16), part = FORM[Math.floor(bar / 8) % FORM.length], chord = this.prog[Math.floor(bar / 2) % 4], E = this.energy, drums = part !== 'intro' && part !== 'break', full = part === 'b', last = bar % 8 === 7; this.notes++;
    if (drums && this.kick[s] && !(last && s > 10)) { const k = this.k; k.o.frequency.setValueAtTime(150, t); k.o.frequency.exponentialRampToValueAtTime(46, t + 0.09); this.env(k.g.gain, t, 0.85, 0.002, 0.24); this.duck.gain.cancelScheduledValues(t); this.duck.gain.setValueAtTime(0.45, t); this.duck.gain.linearRampToValueAtTime(1, t + this.beat * 3); }
    if (drums && (this.snare[s] || (last && s >= 12))) { this.env(this.s.g.gain, t, 0.34 * (last && s >= 12 ? 0.5 + (s - 12) * 0.14 : 1), 0.001, 0.15); this.env(this.s.b.gain, t, 0.22, 0.001, 0.08); }
    if (part !== 'break' && this.hat[s] && (drums || bar % 8 > 3)) this.env(this.h[this.hi++ % 3].gain, t, (s % 4 === 2 ? 0.13 : 0.07) * (0.5 + E * 0.7), 0.001, s % 4 === 2 ? 0.11 : 0.035);
    if (full && this.ride[s] && E > 0.45) this.env(this.h[this.hi++ % 3].gain, t, 0.05, 0.001, 0.22);
    const bn = this.bassline[i % 32]; if (bn !== null && part !== 'break' && (part !== 'intro' || bar % 8 > 3)) { const f = this.freq(chord + bn, 0); for (const [n, o] of this.b.o.entries()) o.frequency.setValueAtTime(n === 2 ? f / 2 : f, t); this.env(this.b.g.gain, t, 0.30, 0.006, this.beat * 2.4); this.b.f.frequency.cancelScheduledValues(t); this.b.f.frequency.setValueAtTime(260 + 1500 * E, t); this.b.f.frequency.exponentialRampToValueAtTime(150, t + this.beat * 2.2); }
    if ((part === 'a' || full || part === 'break') && (s % 2 === 0 || E > 0.55)) { const v = this.p[this.pi++ % 4], f = this.freq(chord + this.arp[s], full ? 3 : 2); v.c.frequency.setValueAtTime(f, t); v.m.frequency.setValueAtTime(f * 2, t); v.depth.gain.cancelScheduledValues(t); v.depth.gain.setValueAtTime(f * (0.8 + E * 1.8), t); v.depth.gain.exponentialRampToValueAtTime(f * 0.05, t + 0.16); this.env(v.g.gain, t, part === 'break' ? 0.07 : 0.055 + 0.03 * E, 0.003, 0.24); }
    if (s % 2 === 0 && (full || (part === 'break' && bar % 8 > 3))) { const n = this.lead[(i >> 1) % 32]; if (n !== null) { const l = this.l, f = this.freq(n, 2); l.o.frequency.setTargetAtTime(f, t, 0.012); l.vib.gain.setValueAtTime(0, t); l.vib.gain.linearRampToValueAtTime(14, t + this.beat * 3); this.env(l.g.gain, t, 0.10, 0.02, this.beat * 3.4); } }
    if (i % 32 === 0) { const g = this.pad.g.gain; [0, 2, 4, 7].forEach((n, k) => { for (const o of this.pad.v[k]) o.frequency.setTargetAtTime(this.freq(chord + n, 1), t, 0.05); }); g.setTargetAtTime(part === 'break' || part === 'intro' ? 0.62 : 0.40, t, 0.4); }
  }

  start() { if (this.playing) return; this.playing = true; this.next = this.ctx.currentTime + 0.12; }
  stop() { this.playing = false; this.bus.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2); }

  // energy: how exciting the race is right now, 0..1
  update(volume, energy) {
    const now = this.ctx.currentTime; this.energy += (energy - this.energy) * 0.02; this.bus.gain.setTargetAtTime(volume * (0.62 + 0.38 * this.energy), now, 0.15); if (!this.playing || volume <= 0) { this.next = Math.max(this.next || 0, now + 0.1); return; }
    if (this.next < now - 0.2) { const miss = Math.ceil((now - this.next) / this.beat); this.step += miss; this.next += miss * this.beat; } // after a pause: carry on in time
    while (this.next < now + 0.24) { this.play(this.step, Math.max(now, this.next + (this.step % 2 ? this.swing * this.beat : 0))); this.step++; this.next += this.beat; }
  }
  get title() { return `${this.bpm} bpm, ${this.scaleName}`; }
}
