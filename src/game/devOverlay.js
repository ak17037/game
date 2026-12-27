// F3: what a frame costs, for development. CPU is the game's own time per frame, GPU
// comes from the timer in env.js. Nothing is measured or drawn while it is hidden.
const kilo = (n) => (n >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : String(n));

export class DevOverlay {
  constructor(env, pacer) {
    this.env = env; this.pacer = pacer; this.on = false; this.times = new Float32Array(600); this.sorted = new Float32Array(600); this.n = 0; this.cpu = 0; this.next = 0;
    const el = this.el = document.createElement('pre'); el.id = 'devOverlay'; el.hidden = true; document.body.append(el);
    window.addEventListener('keydown', (e) => { if (e.code !== 'F3') return; e.preventDefault(); if (!e.repeat) this.toggle(); });
  }
  toggle() { this.on = !this.on; this.el.hidden = !this.on; this.n = 0; this.next = 0; }

  // ms since the last frame, and spent by the game on this one
  frame(ms, cpu, now) {
    if (!this.on) return;
    this.times[this.n++ % 600] = ms; this.cpu += (cpu - this.cpu) * 0.08;
    if (now < this.next) return; this.next = now + 250;
    const n = Math.min(this.n, 600), a = this.sorted.subarray(0, n), E = this.env, I = E.frameInfo, R = E.renderer.info, d = E.dyn, P = this.pacer; a.set(this.times.subarray(0, n)); a.sort();
    let sum = 0; for (let i = 0; i < n; i++) sum += a[i]; const w = Math.max(1, Math.round(n / 100)); let worst = 0; for (let i = n - w; i < n; i++) worst += a[i];
    this.el.textContent = [
      `FPS      ${(1000 * n / sum).toFixed(0).padStart(4)}   1% low ${(1000 * w / worst).toFixed(0)}   median ${a[n >> 1].toFixed(1)} ms`,
      `CPU      ${this.cpu.toFixed(1).padStart(4)} ms   (submit ${I.cpuMs.toFixed(1)}, shadows ${E.shadows.cost.ms.toFixed(1)}, reflections ${I.reflectMs.toFixed(1)})`,
      `GPU      ${d.gpu ? `${d.gpu.toFixed(1).padStart(4)} ms` : E.timer ? '   …' : 'no timer in this browser'}`,
      `Calls    ${String(I.calls).padStart(4)}   (shadows ${E.shadows.cost.calls}, reflections ${I.reflectCalls})`,
      `Tris     ${kilo(I.triangles).padStart(4)}`,
      `Programs ${String(R.programs.length).padStart(4)}   textures ${R.memory.textures}   geometries ${R.memory.geometries}`,
      `Picture  ${E.pipeline.pw}×${E.pipeline.ph} → ${E.pipeline.ow}×${E.pipeline.oh}   ${E.qualityName}`,
      `Pacing   every ${P.every === 1 ? '' : `${P.every}. `}refresh of ${(1000 / P.period).toFixed(0)} Hz`,
      `Reduced  ${d.shed.join(', ') || 'nothing'}`,
    ].join('\n');
  }
}
