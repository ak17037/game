// Rulebook: the sporting regulations race control enforces, and a guide to
// the vehicle physics and aerodynamics with live charts from the model.
import { POINTS, COMPOUNDS, AIR_DENSITY } from '../core/data.js';
import { magic, groundEffect } from '../core/vehicle.js';
import { mountNav, $, hiDPI } from '../ui/ui.js';

mountNav('rules');
const app = $('#app');
const flag = (style, name, text) => `<div class="flag-row"><div class="flagi" style="${style}"></div><div><b>${name}</b><span>${text}</span></div></div>`;

app.innerHTML = `
  <div class="page-head"><div><p class="eyebrow">Sporting &amp; technical regulations</p><h1>Rulebook</h1><p class="lead">What race control enforces in every session, and how the car is simulated. Rules can be switched on or off per event on the Race page.</p></div></div>
  <div class="split-3" style="grid-template-columns: 220px minmax(0,1fr) 340px">
    <nav class="toc">
      <a href="#start">1 · Start procedure</a><a href="#limits">2 · Track limits</a><a href="#flags">3 · Flags</a><a href="#pen">4 · Penalties</a>
      <a href="#drs">5 · DRS &amp; slipstream</a><a href="#pit">6 · Pit lane</a><a href="#points">7 · Points</a>
      <a href="#tyres">8 · Tyre model</a><a href="#aero">9 · Aerodynamics</a><a href="#chassis">10 · Chassis &amp; drivetrain</a>
    </nav>
    <div class="grid prose">
      <section class="card" id="start"><h2>1 · Start procedure</h2>
        <p>Cars line up in a staggered two-by-two grid behind the start line. After the grid is set, five red lights illuminate one by one, one second apart. After a random hold of 0.3–2.5 s all lights go out: that is the start.</p>
        <ul><li>Hold the brake while building revs — the clutch slips to give a clean launch.</li><li>Moving more than 0.8 m before lights out is a <b>jump start: +5 s</b>.</li><li>Sprint races reverse the grid order.</li></ul></section>
      <section class="card" id="limits"><h2>2 · Track limits</h2>
        <p>The white lines define the track. A car is off the track when <b>all four wheels</b> are beyond the outer edge of the line — kerbs are outside the line. Each excursion:</p>
        <ul><li>deletes the current lap time for records, sector bests and personal-best delta;</li><li>counts as a strike: strikes 1–2 are warnings, strike 3 shows the <b>black-and-white flag</b>, every further strike is <b>+5 s</b>.</li></ul>
        <p>Time trial: every excursion deletes the lap; there are no time penalties.</p></section>
      <section class="card" id="flags"><h2>3 · Flags</h2>
        ${flag('background:#38e07b', 'Green', 'Track clear. Shown at each marshal post just after the start and after a yellow is withdrawn.')}
        ${flag('background:#ffd23f', 'Yellow', 'A car is stopped or off the track in this sector. Slow down; no overtaking until the sector is clear — a pass under yellow is +5 s.')}
        ${flag('background:#3aa0ff', 'Blue', 'A car a lap ahead is closing in. Let it through within ten seconds or take +5 s.')}
        ${flag('background:linear-gradient(135deg,#111 50%,#fff 50%)', 'Black and white', 'Final warning for track limits. The next strike is penalised.')}
        ${flag('background:repeating-conic-gradient(#fff 0 25%,#111 0 50%) 0 0/16px 16px', 'Chequered', 'End of the race. The leader takes it after the final lap; every other car finishes when it next crosses the line.')}
      </section>
      <section class="card" id="pen"><h2>4 · Penalties</h2>
        <table class="data"><thead><tr><th>Offence</th><th class="num">Penalty</th></tr></thead><tbody>
        <tr><td>Jump start</td><td class="num">+5 s</td></tr>
        <tr><td>Track limits, 4th strike onwards</td><td class="num">+5 s each</td></tr>
        <tr><td>Causing a collision (your nose into another car's tail, impact &gt; 6 m/s)</td><td class="num">+5 s</td></tr>
        <tr><td>Overtaking under yellow</td><td class="num">+5 s</td></tr>
        <tr><td>Ignoring blue flags for 10 s</td><td class="num">+5 s</td></tr>
        <tr><td>Endurance: mandatory pit stop not served</td><td class="num">+30 s</td></tr>
        </tbody></table>
        <p>Time penalties are added to the race time in the final classification. A car that is stuck can be recovered to the track (<kbd>R</kbd>); its lap is deleted and it is a ghost for three seconds.</p></section>
      <section class="card" id="drs"><h2>5 · DRS &amp; slipstream</h2>
        <p><b>DRS</b> (drag reduction system) opens the rear-wing flap, removing about 80% of the wing's downforce and most of its drag. It is enabled once the leader has completed two laps, and only in the dry with no yellow in that sector. Each DRS zone (on the longest straights) has a <b>detection point</b> 130 m before it: be within <b>1.0 s</b> of the car ahead there, and DRS is armed for that zone. The flap closes the moment you brake.</p>
        <p><b>Slipstream</b>: a car running within 55 m and less than 2.4 m laterally behind another sits in its wake. Drag falls by up to 30% — but the disturbed air also costs up to 28% of front downforce, so following closely through fast corners makes the car understeer.</p></section>
      <section class="card" id="pit"><h2>6 · Pit lane</h2>
        <p>Request a stop with <kbd>P</kbd> (or "Box this lap" in the pause menu); the car turns in at pit entry and the limiter holds it to <b>80 km/h</b>. The crew changes all four tyres (2.4 s), refuels at 5 L/s and repairs wing damage (+6 s). Choose the next compound in the pause menu. Endurance races require at least one stop.</p></section>
      <section class="card" id="points"><h2>7 · Championship points</h2>
        <p>${POINTS.map((p, k) => `P${k + 1}: <b>${p}</b>`).join(' · ')} · plus one point for the fastest lap when finishing in the top ten. Three rounds: Suncoast Ring, Ironwood Park, Neon Harbour.</p></section>
      <section class="card" id="tyres"><h2>8 · Tyre model</h2>
        <p>Each tyre is simulated separately at 240 Hz. Force comes from a <b>combined-slip magic formula</b>: longitudinal slip ratio κ and slip angle α are normalised by their peak values and combined, so a tyre that is braking hard has less grip left for cornering (the friction circle).</p>
        <canvas id="tyreChart" class="chart"></canvas>
        <div class="legend"><span><i style="background:#ff3b2f"></i>Normalised force vs combined slip</span><span><i style="background:#2ee6c5"></i>Peak (κ ≈ 0.11, α ≈ 6–7°)</span></div>
        <ul><li><b>Load sensitivity</b>: grip per newton falls as load rises, so weight transfer to one tyre loses total grip.</li>
        <li><b>Temperature</b>: heat from sliding work and rolling, cooled by airflow; each compound has an operating window. Brakes conduct heat into the rims.</li>
        <li><b>Wear</b> grows with slip energy and lowers grip; <b>pressure</b> and <b>camber</b> change the contact patch.</li></ul>
        <table class="data"><thead><tr><th>Compound</th><th class="num">Peak μ</th><th class="num">Window</th><th class="num">Wear rate</th></tr></thead><tbody>
        ${Object.values(COMPOUNDS).map((c) => `<tr><td><span class="swatch" style="background:${c.color}"></span>${c.name}</td><td class="num">${c.mu.toFixed(2)}</td><td class="num">${c.tOpt - c.window}–${c.tOpt + c.window} °C</td><td class="num">×${c.wear}</td></tr>`).join('')}
        </tbody></table></section>
      <section class="card" id="aero"><h2>9 · Aerodynamics</h2>
        <p>Every physics step computes dynamic pressure <code>q = ½ρv²</code> (ρ = ${AIR_DENSITY} kg/m³). Drag is <code>q·CdA</code>; downforce is <code>q·ClA</code>, split between the axles by wing settings and the floor. Downforce scales with the square of speed, so at 250 km/h a high-downforce car carries more aerodynamic load than its own weight.</p>
        <ul><li><b>Ground effect</b>: the floor works best at its optimum ride height. Aero load compresses the springs, so the car runs lower as speed rises; too low and the floor stalls suddenly.</li>
        <li><b>Rake</b> (rear higher than front) moves floor load forward.</li>
        <li><b>Yaw</b>: a sliding car presents more frontal area and drags more.</li>
        <li><b>Damage</b> to the front wing or floor costs downforce and adds drag.</li></ul>
        <canvas id="geChart" class="chart"></canvas>
        <div class="legend"><span><i style="background:#b14dff"></i>Floor efficiency vs ride height (optimum 55 mm)</span></div></section>
      <section class="card" id="chassis"><h2>10 · Chassis &amp; drivetrain</h2>
        <ul><li>Planar rigid body with yaw inertia; longitudinal and lateral <b>load transfer</b> from the car's accelerations, split front/rear by anti-roll-bar and spring stiffness.</li>
        <li>Engine torque curves, clutch launch, rev limiter, engine braking and the rotating inertia of the engine reflected through each gear. Sequential gearboxes refuse downshifts that would over-rev.</li>
        <li><b>Limited-slip differentials</b> with separate power and coast locking; all-wheel-drive cars split torque front/rear.</li>
        <li><b>Brakes</b> heat up and fade above ~780 °C; ABS works on the combined slip, so trail-braking is possible. Traction control trims torque on wheelspin.</li>
        <li>Fuel burns with throttle and rpm and the car gets lighter as it does.</li>
        <li>Barrier and car-to-car contacts use impulse physics with friction; hard impacts cause damage.</li></ul></section>
    </div>
    <aside class="grid" style="position:sticky;top:84px">
      <section class="card accent"><h3>At a glance</h3>
        <div class="kv"><span>Jump start</span><b>+5 s</b></div><div class="kv"><span>Track limits</span><b>3 strikes, then +5 s</b></div>
        <div class="kv"><span>Collision</span><b>+5 s</b></div><div class="kv"><span>Yellow-flag pass</span><b>+5 s</b></div><div class="kv"><span>Blue flags</span><b>10 s, then +5 s</b></div>
        <div class="kv"><span>DRS gap</span><b>&lt; 1.0 s</b></div><div class="kv"><span>Pit limit</span><b>80 km/h</b></div><div class="kv"><span>Physics rate</span><b>240 Hz</b></div></section>
    </aside>
  </div>`;

// tyre force curve
{
  const W = 640, H = 200, pad = { l: 36, r: 10, t: 10, b: 24 };
  const g = hiDPI($('#tyreChart'), W, H);
  const X = (s) => pad.l + (s / 4) * (W - pad.l - pad.r), Y = (v) => H - pad.b - v * (H - pad.t - pad.b);
  g.font = '10px Consolas, monospace'; g.fillStyle = '#8b96a3'; g.strokeStyle = 'rgba(255,255,255,0.07)';
  for (const v of [0, 0.5, 1]) { g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(W - pad.r, Y(v)); g.stroke(); g.fillText(v.toFixed(1), 6, Y(v) + 3); }
  for (let s = 0; s <= 4; s++) g.fillText(`${s}×`, X(s) - 6, H - 6);
  g.strokeStyle = '#2ee6c5'; g.setLineDash([4, 4]); g.beginPath(); g.moveTo(X(1), pad.t); g.lineTo(X(1), H - pad.b); g.stroke(); g.setLineDash([]);
  g.strokeStyle = '#ff3b2f'; g.lineWidth = 2.5; g.beginPath();
  for (let k = 0; k <= 200; k++) { const s = (k / 200) * 4; k ? g.lineTo(X(s), Y(magic(s))) : g.moveTo(X(s), Y(magic(s))); }
  g.stroke();
  g.fillStyle = '#8b96a3'; g.fillText('slip / peak slip', W - 110, H - 30);
}
// ground effect curve
{
  const W = 640, H = 180, pad = { l: 36, r: 10, t: 10, b: 24 };
  const g = hiDPI($('#geChart'), W, H);
  const hMax = 0.14;
  const X = (h) => pad.l + (h / hMax) * (W - pad.l - pad.r), Y = (v) => H - pad.b - v * (H - pad.t - pad.b);
  g.font = '10px Consolas, monospace'; g.fillStyle = '#8b96a3'; g.strokeStyle = 'rgba(255,255,255,0.07)';
  for (const v of [0, 0.5, 1]) { g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(W - pad.r, Y(v)); g.stroke(); g.fillText(`${v * 100}%`, 2, Y(v) + 3); }
  for (let h = 0; h <= 0.14; h += 0.02) g.fillText(`${Math.round(h * 1000)} mm`, X(h) - 14, H - 6);
  g.strokeStyle = '#b14dff'; g.lineWidth = 2.5; g.beginPath();
  for (let k = 0; k <= 200; k++) { const h = (k / 200) * hMax; k ? g.lineTo(X(h), Y(groundEffect(h, 0.055))) : g.moveTo(X(h), Y(groundEffect(h, 0.055))); }
  g.stroke();
}

