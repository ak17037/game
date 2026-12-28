// When an exhaust bangs. Unburnt fuel meets hot pipes when the driver lifts at high revs
// and when an upshift cuts the ignition; race cars also keep their turbo spinning by
// burning fuel in the exhaust (anti-lag). One pop here drives everything that belongs to
// it: flame, flash of light, heat shimmer and sound start in the same frame.
//
// Times are in seconds, so it sounds and looks the same at any frame rate.
const between = (a, b) => a + Math.random() * (b - a);

export class Backfire {
  constructor(car) {
    this.quiet = car.engine.type === 'ev';
    this.racer = car.style !== 'super'; // road cars have no anti-lag
    this.held = 0; this.left = 0; this.spool = 0; this.wait = 0; this.peak = 0;
    // the flame that is burning now
    this.age = 1; this.life = 0.1; this.power = 0; this.seed = 0;
  }

  // 1 when it lights up, 0 when it is out
  get glow() { const t = this.age / this.life; return t < 1 ? this.power * (1 - t) ** 1.5 : 0; }
  get burning() { return this.age < this.life; }

  // upshift: the gearbox changed up since the last frame. Returns the strength of a pop
  // that starts now, else 0
  update(dt, v, upshift) {
    if (this.quiet || !(dt > 0)) return 0;
    this.age += dt; this.wait -= dt;
    const red = v.p.engine.redline, revs = v.rpm / red, throttle = v.controls.throttle;
    this.peak = Math.max(revs, this.peak - dt * 1.5); // the revs fall as soon as the gear is out
    let pop = 0;
    if (throttle > 0.6) this.held += dt;
    if (throttle > 0.3) this.left = this.spool = 0;
    else if (throttle < 0.15) {
      if (this.held > 0.5 && revs > 0.7) { // the driver lifted: a short crackle, longer from high revs and after a long pull
        const pull = Math.min(1, this.held / 2.5); this.left = 1 + Math.round(between(0.6, 1.4) * (revs - 0.55) * 7 * pull); this.spool = this.racer ? between(0.8, 1.8) * pull : 0; this.wait = 0.025;
      }
      this.held = 0;
    }
    if (upshift && this.peak > 0.85) { pop = this.racer ? 1 : 0.85; this.wait = 0.09; }
    else if (this.wait <= 0) {
      if (v.limiter > 0.05) { pop = between(0.45, 0.65); this.wait = between(0.07, 0.12); }
      else if (this.left > 0) { pop = between(0.5, 0.95); this.left--; this.wait = between(0.05, 0.15); }
      else if (this.spool > 0 && revs > 0.45) { pop = between(0.3, 0.7); this.wait = between(0.09, 0.30); }
    }
    this.spool -= dt;
    if (pop) { this.age = 0; this.power = pop; this.life = 0.07 + 0.08 * pop; this.seed = Math.random(); }
    return pop;
  }
}
