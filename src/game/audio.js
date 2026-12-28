// Everything you hear is computed: engines from harmonics and frequency modulation,
// tyres, wind and road from filtered noise, impacts from ringing metal, the
// surroundings from slow random processes, and the music (music.js).
//
// The whole graph is built once, after the first click (browsers allow no sound
// before that). While driving, only parameters move; short sounds come from a fixed
// set of voices that take turns.
import { Music } from './music.js';

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

export class AudioEngine {
  // place: { theme, night, wet, seed }
  constructor(settings, place = {}) { this.settings = settings; this.place = place; this.ctx = null; this.muted = false; this.space = 0; this.nodes = 0; }

  start(car) {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.init(new AC(), car);
  }

  init(ctx, car) {
    this.ctx = ctx; const G = (v, to) => { const g = ctx.createGain(); g.gain.value = v; if (to) g.connect(to); this.nodes++; return g; }; this.G = G;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(ctx.destination);
    this.master = G(this.settings.volume ?? 0.8, comp);
    // a hall for tunnels: early echoes off the walls, then a decaying wash of noise
    const verb = ctx.createConvolver(); verb.buffer = this.hall(1.9); this.wet = G(0, this.master); verb.connect(this.wet);
    this.dry = G(1, this.master); this.send = G(1, verb); this.fx = G(1, this.dry); this.fx.connect(this.send); // engines and effects go through here
    this.noise = this.makeNoise();
    this.engine = this.makeEngine(car); this.rival = this.makeEngine(car);
    // tyres: a scrub of noise and two howling resonances that waver with the slip
    this.scrub = this.noiseVoice('bandpass', 420, 0.9); this.squeal = this.noiseVoice('bandpass', 950, 9);
    this.howl = [1, 1.52].map((m) => { const o = ctx.createOscillator(), g = G(0, this.fx), lfo = ctx.createOscillator(), d = G(18 * m, o.frequency); o.type = 'triangle'; o.frequency.value = 820 * m; lfo.frequency.value = 17 * m; lfo.connect(d); o.connect(g); o.start(); lfo.start(); return { o, g, m }; });
    this.wind = this.noiseVoice('lowpass', 500, 0.7); this.buffet = this.noiseVoice('bandpass', 90, 1.1); this.road = this.noiseVoice('lowpass', 240, 0.5); this.gravel = this.noiseVoice('lowpass', 1400, 0.8); this.hiss = this.noiseVoice('highpass', 3800, 0.4); this.scrape = this.noiseVoice('bandpass', 2600, 2.2);
    // kerb rumble
    const ko = ctx.createOscillator(), kf = ctx.createBiquadFilter(); ko.type = 'square'; ko.frequency.value = 38; kf.type = 'lowpass'; kf.frequency.value = 160; this.kerbGain = G(0, this.fx); ko.connect(kf); kf.connect(this.kerbGain); ko.start(); this.kerbOsc = ko;
    this.shots = Array.from({ length: 10 }, () => this.shotVoice()); this.shot = 0;
    this.bangs = Array.from({ length: 6 }, () => this.shotVoice()); this.bang = 0; // the exhaust has its own, so a crackle never cuts off an impact
    this.ambience();
    this.music = new Music(ctx, this.master, this.place.seed ?? 1, verb); this.music.start();
  }

  // ------------------------------------------------------------ building blocks
  makeNoise() {
    const ctx = this.ctx, len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }
  hall(seconds) {
    const ctx = this.ctx, n = Math.floor(ctx.sampleRate * seconds), b = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let low = 0; for (let i = 0; i < n; i++) { const t = i / n; low += ((Math.random() * 2 - 1) - low) * (0.7 - 0.55 * t); d[i] = low * (1 - t) ** 2.6 * 0.5; } for (let k = 1; k < 9; k++) { const at = Math.floor(ctx.sampleRate * (0.013 * k + 0.004 * c * (k % 3))); if (at < n) d[at] += 0.7 / k; } }
    return b;
  }
  noiseVoice(type, freq, Q, to = this.fx) {
    const ctx = this.ctx, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = this.G(0, to); src.buffer = this.noise; src.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = Q; src.connect(f); f.connect(g); src.start(0, Math.random() * 2);
    return { src, f, g };
  }

  // An engine is a sum of harmonics of its firing frequency. The strength of each one
  // follows from how the cylinders share the exhaust; opening the throttle blends to
  // a second, brighter mixture. Slight frequency modulation at half the crank speed
  // gives it an uneven, mechanical edge.
  makeEngine(car) {
    const ctx = this.ctx, ev = car.engine.type === 'ev', cyl = car.engine.cylinders || 6, H = 24, G = this.G;
    const wave = (bright) => { const re = new Float32Array(H + 1), im = new Float32Array(H + 1); for (let n = 1; n <= H; n++) { const order = n / 2, main = order % (cyl / 4) === 0 ? 1 : 0.34, w = ev ? (n === 2 || n === 6 || n === 13 ? 1 : 0.06) : main; im[n] = w / n ** (bright ? 0.72 : 1.35) * Math.cos(n * 1.7); re[n] = w / n ** (bright ? 0.8 : 1.5) * Math.sin(n * 2.3) * 0.6; } return ctx.createPeriodicWave(re, im); };
    const out = G(0), pan = ctx.createStereoPanner(), lp = ctx.createBiquadFilter(), shaper = ctx.createWaveShaper(), curve = new Float32Array(1024); lp.type = 'lowpass'; lp.frequency.value = 1200; lp.Q.value = 0.8;
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * (ev ? 1.2 : 2.4)); } shaper.curve = curve;
    const fm = ctx.createOscillator(), depth = G(0); fm.type = 'triangle'; fm.connect(depth); fm.start();
    const osc = (w, g) => { const o = ctx.createOscillator(); if (typeof w === 'string') o.type = w; else o.setPeriodicWave(w); depth.connect(o.frequency); const v = G(g, shaper); o.connect(v); o.start(); return { o, g: v }; };
    const soft = osc(wave(false), 0.6), hard = osc(wave(true), 0), sub = osc('triangle', ev ? 0 : 0.3), whine = osc('sine', 0);
    const ns = ctx.createBufferSource(), nf = ctx.createBiquadFilter(), ng = G(0, lp); ns.buffer = this.noise; ns.loop = true; nf.type = 'bandpass'; nf.frequency.value = 600; nf.Q.value = 1.2; ns.connect(nf); nf.connect(ng); ns.start();
    shaper.connect(lp); lp.connect(out); out.connect(pan); pan.connect(this.fx);
    return { out, pan, lp, soft, hard, sub, whine, fm, depth, ng, nf, ev, cyl, red: car.engine.redline || 8000 };
  }

  setEngine(e, rpm, throttle, limiter, gain, speed = 0) {
    const t = this.ctx.currentTime, crank = Math.max(10, rpm / 60), f = e.ev ? Math.max(20, crank * 1.6) : Math.max(12, crank * (e.cyl / 8)), load = clamp(throttle, 0, 1), rev = clamp(rpm / e.red, 0, 1.1), S = (p, v, k = 0.03) => p.setTargetAtTime(v, t, k);
    S(e.soft.o.frequency, f, 0.012); S(e.hard.o.frequency, f, 0.012); S(e.sub.o.frequency, f / 2, 0.012); S(e.fm.frequency, crank / 2, 0.02); S(e.depth.gain, e.ev ? f * 0.004 : f * (0.012 + 0.02 * (1 - rev)), 0.05);
    S(e.hard.g.gain, load * (0.25 + 0.4 * rev)); S(e.soft.g.gain, 0.62 - 0.25 * load); S(e.whine.o.frequency, e.ev ? 180 + rpm * 0.42 : 300 + speed * 26, 0.03); S(e.whine.g.gain, e.ev ? 0.10 + 0.12 * load : 0.02 + 0.03 * rev);
    S(e.lp.frequency, (e.ev ? 900 : 520) + load * (e.ev ? 2600 : 4300) + rpm * 0.14, 0.04); S(e.ng.gain, e.ev ? 0.02 : 0.05 + load * 0.24, 0.05); S(e.nf.frequency, 300 + rpm * 0.18, 0.05);
    const cut = limiter ? (Math.random() < 0.5 ? 0.35 : 1) : 1; S(e.out.gain, gain * (0.34 + load * 0.6) * cut);
  }

  // one reusable voice for short sounds: noise through a filter plus two partials
  shotVoice() {
    const ctx = this.ctx, pan = ctx.createStereoPanner(), n = this.noiseVoice('lowpass', 800, 1, pan); pan.connect(this.fx);
    const parts = [1, 2.76].map((m) => { const o = ctx.createOscillator(), g = this.G(0, pan); o.type = 'sine'; o.frequency.value = 400 * m; o.connect(g); o.start(); return { o, g, m }; }); return { pan, n, parts };
  }
  fire({ type = 'lowpass', f = 800, q = 1, noise = 0, len = 0.2, tone = 0, hz = 400, ring = 0.3, spread = 1, slide = 1, pan = 0, attack = 0.002, bang = false }) {
    const v = bang ? this.bangs[this.bang++ % this.bangs.length] : this.shots[this.shot++ % this.shots.length], t = this.ctx.currentTime, env = (p, a, d) => { p.cancelScheduledValues(t); p.setValueAtTime(0.0001, t); if (a <= 0.0002) return; p.linearRampToValueAtTime(a, t + attack); p.exponentialRampToValueAtTime(0.0001, t + attack + d); };
    v.pan.pan.setValueAtTime(clamp(pan, -1, 1), t); v.n.f.type = type; v.n.f.frequency.setValueAtTime(f, t); v.n.f.Q.setValueAtTime(q, t); env(v.n.g.gain, noise, len);
    v.parts.forEach((p, k) => { const h = hz * (k ? p.m * spread : 1); p.o.frequency.cancelScheduledValues(t); p.o.frequency.setValueAtTime(h, t); if (slide !== 1 && h > 0) p.o.frequency.exponentialRampToValueAtTime(h * slide, t + ring); env(p.g.gain, k && spread === 0 ? 0 : tone * (k ? 0.5 : 1), ring * (k ? 0.6 : 1)); });
  }

  oneShot(type, strength = 1, pan = 0) {
    if (!this.ctx || this.muted) return; const s = this.settings.sfxVolume ?? 0.8, r = Math.random;
    if (type === 'beep') this.fire({ tone: 0.25 * s, hz: 880, ring: 0.24, spread: 0, attack: 0.008 }); else if (type === 'go') this.fire({ tone: 0.25 * s, hz: 1320, ring: 0.6, spread: 0, attack: 0.008 });
    else if (type === 'impact') { const k = Math.min(1, 0.15 + strength * 0.05) * s; this.fire({ f: 420 + strength * 45, noise: k, len: 0.34, pan }); this.fire({ type: 'bandpass', f: 1800 + r() * 900, q: 3, noise: k * 0.5, len: 0.12, tone: k * 0.22, hz: 190 + r() * 160, ring: 0.45, spread: 0.8 + r() * 0.5, pan }); } // thud, then the panel rings
    else if (type === 'pop') { const k = s * strength; this.fire({ f: 620 + r() * 500, q: 1.4, noise: 0.55 * k, len: 0.07 + 0.05 * strength, tone: 0.34 * k, hz: 105 + r() * 45, ring: 0.09, spread: 0, slide: 0.45, pan, bang: true }); this.fire({ type: 'bandpass', f: 1700 + r() * 1500, q: 0.9, noise: 0.30 * k * strength, len: 0.028, pan, attack: 0.0008, bang: true }); } // a thump out of the pipe with a crack on top
    else if (type === 'horn') { const k = s * strength; for (const hz of [415, 523]) this.fire({ tone: 0.13 * k, hz: hz * (this.hornPitch ?? 1), ring: 0.55, spread: 1, attack: 0.02, pan }); }
    else if (type === 'shift') this.fire({ type: 'highpass', f: 1800, noise: 0.05 * s, len: 0.05, tone: 0.05 * s, hz: 140, ring: 0.07, spread: 0, slide: 0.6 });
    else if (type === 'spark') this.fire({ type: 'highpass', f: 5200 + r() * 2600, noise: 0.10 * s * strength, len: 0.05 + r() * 0.05, pan }); else if (type === 'splash') this.fire({ type: 'bandpass', f: 1500, q: 0.6, noise: 0.16 * s * strength, len: 0.32, pan, attack: 0.02 });
  }

  // ------------------------------------------------------------ surroundings
  ambience() {
    const { theme, night, wet } = this.place, A = this.amb = { bus: this.G(1, this.dry), next: 0 }; const swell = (v, rate, depth) => { const l = this.ctx.createOscillator(), g = this.G(depth, v.g.gain); l.frequency.value = rate; l.connect(g); l.start(); };
    if (theme === 'coast') { const w = this.noiseVoice('lowpass', 520, 0.4, A.bus); w.g.gain.value = 0.035; swell(w, 0.11, 0.022); }
    if (theme === 'city') { const h = this.noiseVoice('lowpass', 170, 0.6, A.bus); h.g.gain.value = 0.07; swell(h, 0.05, 0.02); }
    if (theme === 'forest') { const l = this.noiseVoice('bandpass', 1500, 0.4, A.bus); l.g.gain.value = 0.02; swell(l, 0.09, 0.012); }
    if (wet) { const r = this.noiseVoice('highpass', 2400, 0.3, A.bus); r.g.gain.value = 0.05; }
    A.kind = wet ? null : night ? 'cricket' : theme === 'city' ? 'horn' : 'bird';
  }
  creature(now) {
    const A = this.amb, s = (this.settings.sfxVolume ?? 0.8) * (1 - this.space); if (!A.kind || now < A.next || s < 0.05) return; const r = Math.random, pan = r() * 2 - 1;
    if (A.kind === 'bird') { this.fire({ tone: 0.018 * s, hz: 2300 + r() * 2200, ring: 0.10 + r() * 0.1, spread: 0.4, slide: 0.6 + r() * 0.9, pan, attack: 0.015 }); A.next = now + (r() < 0.6 ? 0.14 + r() * 0.1 : 1.5 + r() * 4); }
    else if (A.kind === 'cricket') { this.fire({ tone: 0.010 * s, hz: 4300 + r() * 200, ring: 0.05, spread: 0, pan: 0.5 * pan, attack: 0.01 }); A.next = now + (r() < 0.75 ? 0.075 : 0.8 + r() * 1.6); }
    else { this.fire({ tone: 0.012 * s, hz: 330 + r() * 130, ring: 0.35, spread: 0.46, pan, attack: 0.03 }); A.next = now + 7 + r() * 16; }
  }

  // 0 in the open, 1 deep inside a tunnel
  setSpace(v) { this.space = clamp(v, 0, 1); }

  // ------------------------------------------------------------ every frame
  update(dt, player, rival, cam, energy = 0.4) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const v = player, t = this.ctx.currentTime, S = (p, x, k = 0.05) => p.setTargetAtTime(x, t, k), ev = this.settings.engineVolume ?? 0.9, sfx = this.settings.sfxVolume ?? 0.8;
    S(this.master.gain, this.muted ? 0 : this.settings.volume ?? 0.8); S(this.wet.gain, this.space * 1.15, 0.12); S(this.dry.gain, 1 - this.space * 0.1, 0.12);
    this.setEngine(this.engine, v.rpm, v.controls.throttle, v.limiter > 0, ev * 0.5, v.speed);
    let slip = 0, kerb = 0, loose = 0, grip = 0; for (const w of v.wheels) { const s = Math.max(0, w.slip - 0.85) * Math.min(1, w.fz / 3000), hard = w.surface < 2 || w.surface > 3; if (hard) slip = Math.max(slip, s); grip += w.slipV || 0; if (w.surface === 1) kerb += 0.25; if (!hard) loose += 0.25; }
    const on = v.speed > 3 ? 1 : 0, wet = this.place.wet && this.space < 0.5 ? 1 : 0, sq = Math.min(0.5, slip * 0.6) * on * sfx * (wet ? 0.25 : 1), sp = v.speed;
    S(this.squeal.g.gain, sq * 0.7, 0.04); S(this.squeal.f.frequency, 800 + slip * 300); S(this.scrub.g.gain, Math.min(0.22, grip * 0.012) * on * sfx, 0.05); for (const h of this.howl) { S(h.g.gain, sq * 0.10 / h.m, 0.05); S(h.o.frequency, (760 + slip * 220 - sp * 1.2) * h.m, 0.04); }
    S(this.wind.g.gain, Math.min(0.35, sp * sp * 0.00004) * sfx * (1 + this.space * 0.4), 0.1); S(this.wind.f.frequency, 300 + sp * 8, 0.1); S(this.buffet.g.gain, Math.min(0.3, sp * 0.0032) * sfx, 0.1); S(this.road.g.gain, Math.min(0.2, sp * 0.0036) * (1 - loose) * sfx, 0.08); S(this.road.f.frequency, 140 + sp * 5, 0.1); S(this.hiss.g.gain, wet * Math.min(0.12, sp * 0.002) * sfx, 0.1);
    S(this.kerbGain.gain, kerb * Math.min(1, sp / 15) * 0.25 * sfx, 0.03); S(this.kerbOsc.frequency, 20 + sp * 0.9); S(this.gravel.g.gain, loose * Math.min(1, sp / 10) * 0.4 * sfx); S(this.scrape.g.gain, this.grind > 0 ? Math.min(0.3, this.grind * 0.012) * sfx : 0, 0.03); this.grind = Math.max(0, (this.grind || 0) - dt * 60);
    if (rival) {
      const dx = rival.x - cam.x, dz = rival.z - cam.z, d = Math.hypot(dx, dz), g = Math.max(0, 1 - d / 90) ** 2 * 0.35 * ev;
      this.setEngine(this.rival, rival.rpm, rival.controls.throttle, rival.limiter > 0, g, rival.speed); S(this.rival.pan.pan, clamp((dx * Math.cos(cam.yaw) - dz * Math.sin(cam.yaw)) / Math.max(d, 1), -1, 1));
    } else S(this.rival.out.gain, 0, 0.1);
    this.creature(t); this.music.update((this.settings.musicVolume ?? 0.45) * 1.9, energy);
  }
  // bodywork dragging along a wall
  drag(speed) { this.grind = Math.max(this.grind || 0, speed); }

  toggleMute() { this.muted = !this.muted; return this.muted; }
  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx) this.ctx.resume(); }
}
