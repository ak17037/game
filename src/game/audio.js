// Synthesised audio: engine (combustion or electric), tyre squeal, wind,
// kerb rumble, gravel, impacts, start-light beeps and a nearby rival engine.
export class AudioEngine {
  constructor(settings) {
    this.settings = settings;
    this.ctx = null;
    this.muted = false;
  }

  start(car) {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain();
    this.master.gain.value = this.settings.volume ?? 0.8;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 4;
    this.master.connect(comp); comp.connect(ctx.destination);
    this.noise = this.makeNoise();
    this.engine = this.makeEngine(car, this.settings.engineVolume ?? 0.9);
    this.rival = this.makeEngine(car, 0);
    // tyre squeal
    this.squeal = this.noiseVoice('bandpass', 950, 9, 0);
    this.squeal2 = this.noiseVoice('bandpass', 1500, 12, 0);
    this.wind = this.noiseVoice('lowpass', 500, 0.7, 0);
    this.gravel = this.noiseVoice('lowpass', 1400, 0.8, 0);
    // kerb rumble
    const ko = ctx.createOscillator(); ko.type = 'square'; ko.frequency.value = 38;
    const kf = ctx.createBiquadFilter(); kf.type = 'lowpass'; kf.frequency.value = 160;
    this.kerbGain = ctx.createGain(); this.kerbGain.gain.value = 0;
    ko.connect(kf); kf.connect(this.kerbGain); this.kerbGain.connect(this.master); ko.start();
    this.kerbOsc = ko;
  }

  makeNoise() {
    const ctx = this.ctx, len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  noiseVoice(type, freq, Q, gain) {
    const ctx = this.ctx;
    const src = ctx.createBufferSource(); src.buffer = this.noise; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = Q;
    const g = ctx.createGain(); g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(this.master); src.start();
    return { src, f, g };
  }

  makeEngine(car, vol) {
    const ctx = this.ctx;
    const ev = car.engine.type === 'ev';
    const out = ctx.createGain(); out.gain.value = 0;
    const pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1200; lp.Q.value = 0.8;
    const shaper = ctx.createWaveShaper();
    const curve = new Float32Array(1024);
    for (let i = 0; i < 1024; i++) { const x = i / 512 - 1; curve[i] = Math.tanh(x * (ev ? 1.2 : 2.6)); }
    shaper.curve = curve;
    const oscs = [];
    const defs = ev ? [['sine', 1, 0.5], ['triangle', 2, 0.18], ['sine', 3.01, 0.08]] : [['sawtooth', 1, 0.45], ['square', 0.5, 0.35], ['sawtooth', 2.003, 0.18], ['triangle', 4.01, 0.08]];
    for (const [type, mult, g] of defs) {
      const o = ctx.createOscillator(); o.type = type;
      const og = ctx.createGain(); og.gain.value = g;
      o.connect(og); og.connect(shaper); o.start();
      oscs.push({ o, mult });
    }
    // intake/exhaust noise layer
    const ns = ctx.createBufferSource(); ns.buffer = this.noise; ns.loop = true;
    const nf = ctx.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 600; nf.Q.value = 1.2;
    const ng = ctx.createGain(); ng.gain.value = 0;
    ns.connect(nf); nf.connect(ng); ng.connect(lp); ns.start();
    shaper.connect(lp); lp.connect(out);
    if (pan) { out.connect(pan); pan.connect(this.master); } else out.connect(this.master);
    return { out, lp, oscs, ng, nf, pan, vol, ev, cyl: car.engine.cylinders || 6 };
  }

  setEngine(e, rpm, throttle, limiter, gain) {
    const t = this.ctx.currentTime;
    const f = e.ev ? Math.max(20, rpm / 60 * 3.2) : Math.max(25, (rpm / 60) * (e.cyl / 2) * 0.5);
    for (const { o, mult } of e.oscs) o.frequency.setTargetAtTime(f * mult, t, 0.012);
    e.lp.frequency.setTargetAtTime((e.ev ? 900 : 500) + throttle * (e.ev ? 2600 : 4200) + rpm * 0.12, t, 0.04);
    e.ng.gain.setTargetAtTime(e.ev ? 0.02 : 0.05 + throttle * 0.25, t, 0.05);
    e.nf.frequency.setTargetAtTime(300 + rpm * 0.18, t, 0.05);
    const cut = limiter ? (Math.random() < 0.5 ? 0.35 : 1) : 1;
    e.out.gain.setTargetAtTime(gain * (0.35 + throttle * 0.65) * cut, t, 0.03);
  }

  update(dt, player, rival, cam) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const v = player, t = this.ctx.currentTime;
    const m = this.muted ? 0 : 1;
    this.master.gain.setTargetAtTime((this.settings.volume ?? 0.8) * m, t, 0.05);
    this.setEngine(this.engine, v.rpm, v.controls.throttle, v.limiter > 0, (this.settings.engineVolume ?? 0.9) * 0.5);
    // tyres
    let slip = 0, kerb = 0, gravel = 0;
    for (const w of v.wheels) {
      const s = Math.max(0, w.slip - 0.85) * Math.min(1, w.fz / 3000);
      slip = Math.max(slip, s);
      if (w.surface === 1) kerb += 0.25;
      if (w.surface === 3 || w.surface === 2) gravel += 0.25;
    }
    const sfx = this.settings.sfxVolume ?? 0.8;
    const sq = Math.min(0.5, slip * 0.6) * (v.speed > 3 ? 1 : 0) * sfx;
    this.squeal.g.gain.setTargetAtTime(sq, t, 0.04);
    this.squeal2.g.gain.setTargetAtTime(sq * 0.35, t, 0.04);
    this.squeal.f.frequency.setTargetAtTime(800 + slip * 300, t, 0.05);
    this.wind.g.gain.setTargetAtTime(Math.min(0.35, v.speed * v.speed * 0.00004) * sfx, t, 0.1);
    this.wind.f.frequency.setTargetAtTime(300 + v.speed * 8, t, 0.1);
    this.kerbGain.gain.setTargetAtTime(kerb * Math.min(1, v.speed / 15) * 0.25 * sfx, t, 0.03);
    this.kerbOsc.frequency.setTargetAtTime(20 + v.speed * 0.9, t, 0.05);
    this.gravel.g.gain.setTargetAtTime(gravel * Math.min(1, v.speed / 10) * 0.4 * sfx, t, 0.05);
    // nearest rival
    if (rival) {
      const dx = rival.x - cam.x, dz = rival.z - cam.z;
      const d = Math.hypot(dx, dz);
      const g = Math.max(0, 1 - d / 90) ** 2 * 0.35 * (this.settings.engineVolume ?? 0.9);
      this.setEngine(this.rival, rival.rpm, rival.controls.throttle, rival.limiter > 0, g);
      if (this.rival.pan) this.rival.pan.pan.setTargetAtTime(Math.max(-1, Math.min(1, (dx * Math.cos(cam.yaw) - dz * Math.sin(cam.yaw)) / Math.max(d, 1))), t, 0.05);
    } else this.rival.out.gain.setTargetAtTime(0, t, 0.1);
  }

  oneShot(type, strength = 1) {
    if (!this.ctx || this.muted) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const sfx = this.settings.sfxVolume ?? 0.8;
    if (type === 'beep' || type === 'go') {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = type === 'go' ? 1320 : 880;
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25 * sfx, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + (type === 'go' ? 0.6 : 0.25));
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.7);
      return;
    }
    const src = ctx.createBufferSource(); src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    if (type === 'impact') { f.type = 'lowpass'; f.frequency.value = 500 + strength * 40; g.gain.setValueAtTime(Math.min(1, 0.15 + strength * 0.05) * sfx, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35); }
    else if (type === 'pop') { f.type = 'bandpass'; f.frequency.value = 180 + Math.random() * 120; f.Q.value = 2; g.gain.setValueAtTime(0.35 * sfx * strength, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.08); }
    else if (type === 'shift') { f.type = 'highpass'; f.frequency.value = 1800; g.gain.setValueAtTime(0.05 * sfx, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05); }
    src.connect(f); f.connect(g); g.connect(this.master);
    src.start(t, Math.random()); src.stop(t + 0.5);
  }

  toggleMute() { this.muted = !this.muted; return this.muted; }
  suspend() { if (this.ctx) this.ctx.suspend(); }
  resume() { if (this.ctx) this.ctx.resume(); }
}
