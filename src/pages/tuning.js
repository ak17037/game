// Setup sheet with a live engineering readout: aero map, balance, top speed
// and an estimated lap time from the same model the AI uses.
import { load, save, currentCar, defaultSetup, formatTime } from '../core/store.js';
import { COMPOUNDS, AIR_DENSITY, G, trackById } from '../core/data.js';
import { buildParams, groundEffect, Vehicle } from '../core/vehicle.js';
import { estimateLap } from '../core/ai.js';
import { mountNav, $, h, esc, slider, segmented, field, kv, hiDPI, toast } from '../ui/ui.js';
import { getTrack } from '../ui/trackmap.js';

mountNav('tuning');
const d = load();
const car = currentCar();
const setup = { ...defaultSetup(car), ...(d.setups[car.id] || {}) };
const trackDef = trackById(d.event.trackId);
const track = getTrack(trackDef.id);
const base = defaultSetup(car);

const app = $('#app');
app.innerHTML = `
  <div class="page-head">
    <div><p class="eyebrow">Engineering · ${esc(car.name)}</p><h1>Car setup</h1><p class="lead">Changes are saved per car. The readout recalculates the aero map, mechanical balance and a theoretical lap of ${esc(trackDef.name)} as you move each slider.</p></div>
    <div class="row">
      <div class="seg" id="presets"><button data-p="low">Low drag</button><button data-p="bal">Balanced</button><button data-p="high">High downforce</button></div>
      <button class="btn ghost" id="reset">Defaults</button>
    </div>
  </div>
  <div class="split">
    <div class="grid cols-2" id="groups"></div>
    <div class="grid" style="position:sticky;top:84px">
      <section class="card accent"><div class="card-title"><h2>Readout</h2><span class="pill teal" id="est"></span></div><div id="read"></div></section>
      <section class="card"><div class="card-title"><h3 style="margin:0">Aero map</h3></div><canvas id="aeroChart" class="chart"></canvas>
        <div class="legend"><span><i style="background:#ff3b2f"></i>Front downforce</span><span><i style="background:#2ee6c5"></i>Rear downforce</span><span><i style="background:#ffd23f"></i>Drag</span></div></section>
      <section class="card"><div class="card-title"><h3 style="margin:0">Floor · ride height</h3></div><canvas id="geChart" class="chart"></canvas>
        <div class="legend"><span><i style="background:#b14dff"></i>Ground-effect efficiency</span><span><i style="background:#ff3b2f"></i>Front</span><span><i style="background:#2ee6c5"></i>Rear (static height)</span></div></section>
    </div>
  </div>`;

const hopt = Math.round(car.aero.hOpt * 1000);
const groups = [
  ['Aerodynamics', 'Wing angles trade straight-line speed for cornering grip. Ride height and rake drive the floor.', [
    ['frontWing', 'Front wing', 0, 10, 1, (v) => `${v} clicks`],
    ['rearWing', 'Rear wing', 0, 12, 1, (v) => `${v} clicks`],
    ['rideF', 'Front ride height', hopt - 25, hopt + 45, 1, (v) => `${v} mm`],
    ['rideR', 'Rear ride height', hopt - 25, hopt + 55, 1, (v) => `${v} mm`],
  ]],
  ['Suspension', 'Stiffer springs hold the platform under aero load; anti-roll bars shift the balance. Dampers set how fast weight moves: more bump slows dive and roll, more rebound holds the car down.', [
    ['springF', 'Front springs', 60, 220, 5, (v) => `${v} N/mm`],
    ['springR', 'Rear springs', 60, 220, 5, (v) => `${v} N/mm`],
    ['arbF', 'Front anti-roll bar', 1, 11, 1, (v) => `${v}`],
    ['arbR', 'Rear anti-roll bar', 1, 11, 1, (v) => `${v}`],
    ['bumpF', 'Front bump damping', 1, 12, 1, (v) => `${v} clicks`],
    ['bumpR', 'Rear bump damping', 1, 12, 1, (v) => `${v} clicks`],
    ['reboundF', 'Front rebound damping', 1, 12, 1, (v) => `${v} clicks`],
    ['reboundR', 'Rear rebound damping', 1, 12, 1, (v) => `${v} clicks`],
  ]],
  ['Brakes', 'More front bias is stable; more rear helps rotation but locks the rears.', [
    ['brakeBias', 'Brake bias', 45, 70, 0.5, (v) => `${v.toFixed(1)}% F`],
    ['brakePressure', 'Brake pressure', 80, 110, 1, (v) => `${v}%`],
  ]],
  ['Differential', 'Locking on power improves traction but pushes the nose; coast locking stabilises entry.', [
    ['diffPower', 'Power lock', 10, 100, 1, (v) => `${v}%`],
    ['diffCoast', 'Coast lock', 10, 100, 1, (v) => `${v}%`],
    ['preload', 'Preload', 0, 300, 10, (v) => `${v} Nm`],
  ]],
  ['Tyres', 'Pressure sets the contact patch; camber adds lateral grip at a cost of wear and braking.', [
    ['pressureF', 'Front pressure', 20, 28, 0.1, (v) => `${v.toFixed(1)} psi`],
    ['pressureR', 'Rear pressure', 20, 28, 0.1, (v) => `${v.toFixed(1)} psi`],
    ['camberF', 'Front camber', -4.5, -0.5, 0.1, (v) => `${v.toFixed(1)}°`],
    ['camberR', 'Rear camber', -3.5, -0.5, 0.1, (v) => `${v.toFixed(1)}°`],
  ]],
  ['Drivetrain & fuel', 'Shorter final drive = acceleration; longer = top speed. Fuel weighs 0.74 kg per litre.', [
    ['finalDrive', 'Final drive', -10, 10, 1, (v) => `${v > 0 ? '+' : ''}${v}%`],
    ['fuel', 'Fuel load', 5, car.fuelCapacity, 1, (v) => `${v} L · ${(v * 0.74).toFixed(0)} kg`],
  ]],
];

const sliders = {};
const gEl = $('#groups');
for (const [title, desc, items] of groups) {
  const card = h(`<section class="card"><div class="card-title"><h2>${title}</h2></div><p class="hint" style="margin:-6px 0 16px">${desc}</p></section>`);
  for (const [key, label, min, max, step, fmt] of items) {
    const s = slider({ label, min, max, step, value: setup[key], format: fmt, onInput: (v) => { setup[key] = v; changed(); } });
    sliders[key] = s;
    card.append(s.el);
    if (key === 'camberR') {
      card.append(field('Compound', segmented(Object.values(COMPOUNDS).map((c) => ({ value: c.id, label: c.name })), setup.compound, (v) => { setup.compound = v; changed(); })));
    }
  }
  gEl.append(card);
}

let saveT = 0, estT = 0;
function changed() {
  render();
  clearTimeout(saveT);
  saveT = setTimeout(() => { d.setups[car.id] = { ...setup }; save(d); }, 250);
}

const aeroG = hiDPI($('#aeroChart'), 420, 200);
const geG = hiDPI($('#geChart'), 420, 150);

function render() {
  const p = buildParams(car, setup);
  const q = (kmh) => 0.5 * AIR_DENSITY * (kmh / 3.6) ** 2;
  const ge = (h0) => groundEffect(h0, p.hOpt);
  // estimate dynamic ride heights at 200 km/h
  const at = (kmh) => {
    const Q = q(kmh);
    let dfF = 0, dfR = 0;
    for (let k = 0; k < 6; k++) {
      const hF = p.rideF - dfF / (p.springF * 2000), hR = p.rideR - dfR / (p.springR * 2000);
      const rake = Math.max(-0.08, Math.min(0.1, (hR - hF) * 3.5));
      const share = 0.42 + rake;
      dfF = Q * (p.clF + p.floor * share * ge(hF));
      dfR = Q * (p.clR + p.floor * (1 - share) * ge(hR));
    }
    return { dfF, dfR, drag: Q * p.cdA, hF: p.rideF - dfF / (p.springF * 2000), hR: p.rideR - dfR / (p.springR * 2000) };
  };
  const a200 = at(200), a120 = at(120);
  const k = 0.5 * AIR_DENSITY;
  const lastRatio = p.ev ? p.final : p.gears[p.gears.length - 1] * p.final;
  const vGear = (p.engine.limiter * 2 * Math.PI / 60) / lastRatio * p.R * 3.6;
  const vPow = Math.cbrt(p.powerW * p.eff / (k * p.cdA)) * 3.6;
  const mass = p.massDry + p.fuel0;
  const bal = a200.dfF / (a200.dfF + a200.dfR);
  const mech = p.rsdF;
  $('#read').innerHTML = kv([
    ['Downforce @120', `${Math.round((a120.dfF + a120.dfR) / G)} kg`],
    ['Downforce @200', `${Math.round((a200.dfF + a200.dfR) / G)} kg`],
    ['Aero balance', `<span class="${bal > car.frontWeight + 0.06 ? 'yellow' : bal < car.frontWeight - 0.08 ? 'red' : 'green'}">${(bal * 100).toFixed(1)}% front</span>`],
    ['Drag @200', `${(a200.drag / 1000).toFixed(2)} kN · CdA ${p.cdA.toFixed(2)}`],
    ['L/D', `${((a200.dfF + a200.dfR) / a200.drag).toFixed(2)}`],
    ['Ride @200 F/R', `${Math.round(a200.hF * 1000)} / ${Math.round(a200.hR * 1000)} mm${Math.min(a200.hF, a200.hR) < 0.02 ? ' <span class="red">· bottoming</span>' : ''}`],
    ['Top speed', `${Math.round(Math.min(vGear, vPow))} km/h ${vGear < vPow ? '<span class="yellow">(gear-limited)</span>' : '(drag-limited)'}`],
    ['Mech. roll balance', `${(mech * 100).toFixed(0)}% front`],
    ['Weight', `${Math.round(mass)} kg · ${Math.round(car.powerKw / mass * 1000)} kW/t`],
    ['Tyre', `${COMPOUNDS[setup.compound].name} · grip ×${(p.pressF * p.camLatF).toFixed(3)} F / ×${(p.pressR * p.camLatR).toFixed(3)} R`],
  ]);
  drawAero(at);
  drawGe(ge, p, a200);
  clearTimeout(estT);
  estT = setTimeout(() => {
    const v = new Vehicle(car, setup, {});
    const est = estimateLap(track, v);
    $('#est').textContent = `${trackDef.name}: ${formatTime(est.time)}`;
  }, 120);
}

function drawAero(at) {
  const g = aeroG, W = 420, H = 200, pad = { l: 40, r: 8, t: 10, b: 22 };
  g.clearRect(0, 0, W, H);
  const pts = []; let max = 0;
  for (let kmh = 0; kmh <= 320; kmh += 10) { const a = at(kmh); pts.push([kmh, a.dfF / G, a.dfR / G, a.drag / G]); max = Math.max(max, a.dfF / G, a.dfR / G, a.drag / G); }
  max = Math.ceil(max / 200) * 200 || 200;
  const X = (v) => pad.l + (v / 320) * (W - pad.l - pad.r), Y = (v) => H - pad.b - (v / max) * (H - pad.t - pad.b);
  g.font = '10px Consolas, monospace'; g.fillStyle = '#8b96a3'; g.strokeStyle = 'rgba(255,255,255,0.07)';
  for (let y = 0; y <= max; y += max / 4) { g.beginPath(); g.moveTo(pad.l, Y(y)); g.lineTo(W - pad.r, Y(y)); g.stroke(); g.fillText(`${Math.round(y)}kg`, 0, Y(y) + 3); }
  for (let v = 0; v <= 300; v += 100) g.fillText(`${v}`, X(v) - 8, H - 6);
  for (const [i, col] of [[1, '#ff3b2f'], [2, '#2ee6c5'], [3, '#ffd23f']]) {
    g.strokeStyle = col; g.lineWidth = 2; g.beginPath();
    pts.forEach((p, k) => (k ? g.lineTo(X(p[0]), Y(p[i])) : g.moveTo(X(p[0]), Y(p[i])))); g.stroke();
  }
}

function drawGe(ge, p, a200) {
  const g = geG, W = 420, H = 150, pad = { l: 40, r: 8, t: 10, b: 22 };
  g.clearRect(0, 0, W, H);
  const hMax = 0.14;
  const X = (hh) => pad.l + (hh / hMax) * (W - pad.l - pad.r), Y = (v) => H - pad.b - v * (H - pad.t - pad.b);
  g.font = '10px Consolas, monospace'; g.fillStyle = '#8b96a3'; g.strokeStyle = 'rgba(255,255,255,0.07)';
  for (const v of [0, 0.5, 1]) { g.beginPath(); g.moveTo(pad.l, Y(v)); g.lineTo(W - pad.r, Y(v)); g.stroke(); g.fillText(`${v * 100}%`, 4, Y(v) + 3); }
  for (let hh = 0; hh <= 0.14; hh += 0.02) g.fillText(`${Math.round(hh * 1000)}`, X(hh) - 6, H - 6);
  g.strokeStyle = '#b14dff'; g.lineWidth = 2; g.beginPath();
  for (let k = 0; k <= 140; k++) { const hh = (k / 140) * hMax; k ? g.lineTo(X(hh), Y(ge(hh))) : g.moveTo(X(hh), Y(ge(hh))); }
  g.stroke();
  const mark = (hh, col, solid) => {
    g.strokeStyle = col; g.setLineDash(solid ? [] : [3, 3]); g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(X(hh), pad.t); g.lineTo(X(hh), H - pad.b); g.stroke(); g.setLineDash([]);
    g.fillStyle = col; g.beginPath(); g.arc(X(hh), Y(ge(hh)), 3.5, 0, Math.PI * 2); g.fill();
  };
  mark(p.rideF, '#ff3b2f', false); mark(p.rideR, '#2ee6c5', false);
  mark(Math.max(0, a200.hF), '#ff3b2f', true); mark(Math.max(0, a200.hR), '#2ee6c5', true);
  g.fillStyle = '#8b96a3'; g.fillText('dashed: static · solid: 200 km/h', W - 190, pad.t + 10);
}

function apply(obj) { Object.assign(setup, obj); for (const [k, s] of Object.entries(sliders)) s.set(setup[k]); changed(); }
$('#reset').addEventListener('click', () => { apply(defaultSetup(car)); toast('Setup reset to defaults'); });
$('#presets').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  const P = {
    low: { frontWing: 2, rearWing: 2, rideF: base.rideF + 4, rideR: base.rideR + 4, finalDrive: -4 },
    bal: { frontWing: base.frontWing, rearWing: base.rearWing, rideF: base.rideF, rideR: base.rideR, finalDrive: 0 },
    high: { frontWing: 8, rearWing: 10, rideF: base.rideF - 3, rideR: base.rideR + 2, finalDrive: 3 },
  }[b.dataset.p];
  apply(P);
  toast(`${b.textContent} preset applied`);
});

render();
