/*
 * Synthesised engine + road audio (no samples, no network).
 * Three detuned oscillators through a soft-clip and throttle-driven low-pass give
 * the engine note; filtered noise layers give tyre roar, wind, skids and boost.
 */
export class EngineAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  start() {
    if (this.ctx) {
      this.ctx.resume();
      return;
    }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = (this.ctx = new AC());
      this.master = ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.55;
      const comp = ctx.createDynamicsCompressor();
      this.master.connect(comp).connect(ctx.destination);

      // Engine
      this.engGain = ctx.createGain();
      this.engGain.gain.value = 0;
      this.lp = ctx.createBiquadFilter();
      this.lp.type = 'lowpass';
      this.lp.frequency.value = 800;
      this.lp.Q.value = 3;
      const shaper = ctx.createWaveShaper();
      const curve = new Float32Array(1024);
      for (let i = 0; i < 1024; i++) {
        const x = (i / 1023) * 2 - 1;
        curve[i] = Math.tanh(x * 2.2);
      }
      shaper.curve = curve;
      this.oscs = [
        { type: 'sawtooth', mul: 1, gain: 0.5 },
        { type: 'square', mul: 0.5, gain: 0.32 },
        { type: 'sawtooth', mul: 2.01, gain: 0.16 },
      ].map(({ type, mul, gain }) => {
        const o = ctx.createOscillator();
        o.type = type;
        const g = ctx.createGain();
        g.gain.value = gain;
        o.connect(g).connect(shaper);
        o.start();
        return { o, mul };
      });
      shaper.connect(this.lp).connect(this.engGain).connect(this.master);

      // Noise bed
      const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let b = 0;
      for (let i = 0; i < d.length; i++) {
        b = 0.97 * b + 0.03 * (Math.random() * 2 - 1);
        d[i] = b * 6 + (Math.random() * 2 - 1) * 0.15;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      noise.start();
      const mkBand = (type, f, q) => {
        const flt = ctx.createBiquadFilter();
        flt.type = type;
        flt.frequency.value = f;
        flt.Q.value = q;
        const g = ctx.createGain();
        g.gain.value = 0;
        noise.connect(flt).connect(g).connect(this.master);
        return { flt, g };
      };
      this.road = mkBand('lowpass', 420, 0.7);
      this.wind = mkBand('bandpass', 1200, 0.5);
      this.skid = mkBand('bandpass', 1900, 6);
      this.boost = mkBand('highpass', 2400, 0.7);
      this.hit = mkBand('lowpass', 300, 1);
    } catch (_) {
      this.ctx = null;
    }
  }

  setMuted(m) {
    this.muted = m;
    if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.05);
  }

  update({ rpm, throttle, speed, skid, boost, active }) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    const f = (rpm / 60) * 2; // four-stroke firing frequency (V-ish character)
    for (const { o, mul } of this.oscs) o.frequency.setTargetAtTime(f * mul * 0.5, t, 0.03);
    this.lp.frequency.setTargetAtTime(500 + throttle * 2600 + rpm * 0.12, t, 0.05);
    this.engGain.gain.setTargetAtTime(active ? 0.08 + throttle * 0.11 : 0.03, t, 0.08);
    const sp = Math.min(speed / 90, 1);
    this.road.g.gain.setTargetAtTime(sp * 0.22, t, 0.1);
    this.wind.g.gain.setTargetAtTime(sp * sp * 0.12, t, 0.1);
    this.skid.g.gain.setTargetAtTime(skid * 0.16, t, 0.05);
    this.boost.g.gain.setTargetAtTime(boost ? 0.09 : 0, t, 0.08);
  }

  impact() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.hit.g.gain.cancelScheduledValues(t);
    this.hit.g.gain.setValueAtTime(1.4, t);
    this.hit.g.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
  }
}
