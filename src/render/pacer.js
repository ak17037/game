// Steady frames on fast screens.
//
// A 120 Hz screen asks for a frame every 8.3 ms. A graphics card that needs 12 ms then
// delivers after 8, 17 or 25 ms by turns: the counter says 60 or 70, but the picture
// stutters. While the machine cannot keep up with the screen, only every second (or
// third, fourth) refresh gets a frame, which gives an even 60. As soon as measured
// load shows that it can, every refresh is used again. A screen of 60 or 75 Hz is
// never touched.
const AIM = 1000 / 60, FREE = 12.5; // ms: frames shorter than FREE (80 fps) look better unlocked

export class Pacer {
  constructor({ enabled = true, slow = false } = {}) {
    this.enabled = enabled; this.locked = slow; this.period = AIM; this.seen = new Float32Array(48); this.sorted = new Float32Array(48); this.k = 0;
    this.last = 0; this.drawn = 0; this.ema = 0; this.bad = 0; this.good = 0; this.since = 0; this.wait = 8; // s before trying full speed again
  }

  // refreshes per frame, and the time a frame may take
  get every() { return this.enabled && this.locked ? Math.max(1, Math.round(AIM / this.period)) : 1; }
  get budget() { return Math.max(AIM, this.period * this.every); }

  // called on every refresh of the screen: is a frame due?
  due(now) {
    const d = now - this.last; this.last = now;
    if (d > 2 && d < 60) {
      this.seen[this.k++] = d;
      // late refreshes only ever look longer, so the short ones tell the screen's rate
      if (this.k === this.seen.length) { this.k = 0; this.sorted.set(this.seen); this.sorted.sort(); const p = this.sorted[9]; this.period = Math.abs(p - this.period) > this.period * 0.06 ? p : this.period + (p - this.period) * 0.2; }
    }
    if (now - this.drawn < this.period * (this.every - 0.5)) return false;
    this.drawn = now; return true;
  }

  // after every frame: how long it took to come, and what CPU and GPU spent on it
  note(ms, load) {
    if (!this.enabled || !(ms > 0) || ms > 250) return; const s = ms / 1000; this.since += s;
    if (this.period > 13.8) return;
    this.ema += (ms - this.ema) * 0.04;
    if (!this.locked) {
      this.bad = this.ema > FREE ? this.bad + s : 0;
      if (this.bad > 1.2) { this.locked = true; this.bad = this.good = 0; if (this.since < 30) this.wait = Math.min(240, this.wait * 2); this.since = 0; }
    } else {
      this.good = load < FREE * 0.72 ? this.good + s : 0;
      if (this.good > 3 && this.since > this.wait) { this.locked = false; this.good = this.bad = 0; this.ema = this.period; this.since = 0; }
    }
  }
}
