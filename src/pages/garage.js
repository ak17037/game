// Garage: choose a car, inspect it on the turntable, compare specs computed
// from the physics model, and paint the livery.
import { load, save, currentSetup, defaultSetup } from '../core/store.js';
import { CARS, LIVERY_COLORS, G, AIR_DENSITY } from '../core/data.js';
import { buildParams, Vehicle } from '../core/vehicle.js';
import { mountNav, $, $$, h, esc, kv, toast, segmented } from '../ui/ui.js';
import { PAINT_FINISHES, PAINT_PRESETS } from '../render/carPaint.js';
import { SUPERCAR_ID } from '../render/supercar.js';
import { Showroom } from '../ui/showroom.js';
import { page } from '../core/pages.js';

mountNav('garage');
const d = load();
const app = $('#app');
app.innerHTML = `
  <div class="page-head">
    <div><p class="eyebrow">Garage</p><h1>Choose your car</h1><p class="lead">Every number below comes from the same vehicle model the race uses: mass and weight distribution, engine torque curve, gearing, drag and downforce.</p></div>
    <div class="row"><a class="btn" href="${page('tuning')}">Tune setup</a><a class="btn primary" href="${page('events')}">Continue <span class="arrow">→</span></a></div>
  </div>
  <div class="split-3">
    <aside class="car-list" id="cars"></aside>
    <div class="grid">
      <div class="stage"><canvas id="stage"></canvas><div class="stage-overlay"><div><div class="cls" id="cls"></div><div class="big" id="name"></div></div><div class="mute" style="font-size:12px">Drag to rotate · scroll to zoom</div></div></div>
      <section class="card"><div class="card-title"><h2>Performance</h2><span class="mute" id="tag"></span></div><div class="bars" id="bars"></div></section>
    </div>
    <div class="grid">
      <section class="card accent"><div class="card-title"><h2>Specification</h2></div><div id="spec"></div></section>
      <section class="card"><div class="card-title"><h2>Livery</h2></div>
        <h3>Body</h3><div class="colors" id="cBody"></div>
        <h3 style="margin-top:16px">Accent</h3><div class="colors" id="cAccent"></div>
        <div id="paintShop" hidden><h3 style="margin-top:16px">Finish</h3><div id="cFinish"></div>
          <h3 style="margin-top:16px">Factory paints</h3><div class="colors" id="cPresets"></div></div>
        <div class="field" style="margin-top:18px"><div class="field-label"><span>Race number</span></div><input type="number" id="num" min="1" max="99"></div>
        <button class="btn small ghost" id="resetLivery">Factory colours</button>
      </section>
    </div>
  </div>`;

const room = window.__room = new Showroom($('#stage'), { autoRotate: 0.25 });

// quick straight-line simulation for 0-100 / 0-200 / top speed
const perfCache = new Map();
function perf(car) {
  if (perfCache.has(car.id)) return perfCache.get(car.id);
  const setup = { ...defaultSetup(car), ...(d.setups[car.id] || {}) };
  const v = new Vehicle(car, setup, { abs: true, tc: true });
  // flat straight track stub
  const tr = {
    project: (x, z, i, out) => Object.assign(out, { i: 0, t: 0, s: z, lat: x, y: 0, grade: 0 }),
    nx: [1], nz: [0], tx: [0], tz: [1], halfW: 100, surfaceAt: () => 0, barrierAt: () => 1e9,
    vcurvAt: () => 0, surfaceHeight: () => 0, // level, smooth road; no walls
  };
  v.place(0, 0, 0);
  let t = 0, t100 = null, t200 = null, vmax = 0;
  const dt = 1 / 240;
  v.controls.throttle = 1;
  for (let k = 0; k < 240 * 60; k++) {
    v.autoGearbox(dt);
    v.step(dt, tr);
    t += dt;
    const kmh = v.speed * 3.6;
    if (t100 == null && kmh >= 100) t100 = t;
    if (t200 == null && kmh >= 200) t200 = t;
    vmax = Math.max(vmax, kmh);
  }
  // braking 200 -> 0
  v.controls.throttle = 0; v.controls.brake = 1;
  const p = buildParams(car, setup);
  v.place(0, 0, 0); v.vz = 200 / 3.6; for (const w of v.wheels) w.omega = v.vz / p.R; v.gear = Math.min(5, p.gears.length);
  let dist = 0;
  for (let k = 0; k < 240 * 10 && v.speed > 0.5; k++) { const z0 = v.z; v.step(dt, tr); dist += v.z - z0; }
  const q200 = 0.5 * AIR_DENSITY * (200 / 3.6) ** 2;
  const res = { t100, t200, vmax, brake: dist, df200: (p.clF + p.clR + p.floor * 0.85) * q200 / G, drag200: p.cdA * q200, pw: car.powerKw / (car.mass / 1000) };
  perfCache.set(car.id, res);
  return res;
}

function colorsOf(car) { return d.garage.colors[car.id] || (d.garage.colors[car.id] = { body: car.color, accent: car.accent }); }

const list = $('#cars');
for (const car of CARS) {
  const it = h(`<button class="car-item"><i style="background:${colorsOf(car).body}"></i><div><b>${car.name}</b><span>${car.class} · ${car.drivetrain} · ${car.powerKw} kW</span></div></button>`);
  it.dataset.id = car.id;
  it.addEventListener('click', () => select(car.id));
  list.append(it);
}

function select(id) {
  d.garage.carId = id; save(d);
  const car = CARS.find((c) => c.id === id);
  $$('.car-item', list).forEach((x) => x.classList.toggle('on', x.dataset.id === id));
  $('#cls').textContent = `${car.class} · ${car.layout} · ${car.drivetrain}`;
  $('#name').textContent = car.name;
  $('#tag').textContent = car.tagline;
  room.setCar(car, colorsOf(car), d.profile.number, currentSetup());
  // specs
  const P = perf(car);
  const p = buildParams(car, currentSetup());
  $('#spec').innerHTML = kv([
    ['Power', `${car.powerKw} kW · ${Math.round(car.powerKw * 1.341)} hp`],
    ['Peak torque', `${Math.max(...(car.engine.torque || [[0, car.engine.maxTorque]]).map((x) => x[1]))} Nm`],
    ['Engine', car.engine.type === 'ev' ? 'Dual electric motors' : `${car.engine.cylinders}-cyl · ${car.engine.redline} rpm`],
    ['Dry mass', `${car.mass} kg`],
    ['Weight distribution', `${Math.round(car.frontWeight * 100)} / ${Math.round((1 - car.frontWeight) * 100)}`],
    ['Wheelbase', `${car.wheelbase.toFixed(2)} m`],
    ['Gearbox', car.gears.length > 1 ? `${car.gears.length}-speed sequential` : 'Single-speed reduction'],
    ['Drag area CdA', `${p.cdA.toFixed(2)} m²`],
    ['Downforce @200', `${Math.round(P.df200)} kg`],
    ['Aero balance', `${Math.round(p.clF / (p.clF + p.clR) * 100)}% front (wings)`],
  ]);
  const bar = (label, val, max, txt) => `<div class="bar-row"><span>${label}</span><div class="track"><i style="width:${Math.min(100, val / max * 100)}%"></i></div><b>${txt}</b></div>`;
  $('#bars').innerHTML =
    bar('0–100', 1 / P.t100, 1 / 2.3, `${P.t100.toFixed(2)} s`) +
    bar('0–200', 1 / P.t200, 1 / 6, `${P.t200.toFixed(2)} s`) +
    bar('Top speed', P.vmax, 360, `${Math.round(P.vmax)} km/h`) +
    bar('Downforce', P.df200, 1500, `${Math.round(P.df200)} kg`) +
    bar('Braking', 1 / P.brake, 1 / 75, `${Math.round(P.brake)} m`) +
    bar('Power/wt', P.pw, 560, `${Math.round(P.pw)} kW/t`);
  renderColors(car);
  $('#num').value = d.profile.number;
}

function renderColors(car) {
  const c = colorsOf(car);
  for (const [key, el] of [['body', $('#cBody')], ['accent', $('#cAccent')]]) {
    el.innerHTML = '';
    for (const col of LIVERY_COLORS) {
      const b = h(`<button class="${c[key] === col ? 'on' : ''}" style="background:${col}" title="${col}"></button>`);
      b.addEventListener('click', () => { c[key] = col; if (key === 'body') delete c.preset; save(d); renderColors(car); repaint(car); });
      el.append(b);
    }
    const pick = h(`<input type="color" value="${c[key]}" title="Custom colour">`);
    pick.addEventListener('change', () => { c[key] = pick.value; if (key === 'body') delete c.preset; save(d); renderColors(car); repaint(car); });
    el.append(pick);
  }
  // layered paint (flakes, pearl, clearcoat) belongs to the detailed hypercar
  const shop = $('#paintShop');
  shop.hidden = car.id !== SUPERCAR_ID;
  if (shop.hidden) return;
  $('#cFinish').replaceChildren(segmented(Object.entries(PAINT_FINISHES).map(([value, f]) => ({ value, label: f.name })), c.finish || 'metallic', (v) => { c.finish = v; delete c.preset; save(d); renderColors(car); repaint(car); }));
  $('#cPresets').replaceChildren(...Object.entries(PAINT_PRESETS).map(([id, p]) => {
    const b = h(`<button class="${c.preset === id ? 'on' : ''}" style="background:linear-gradient(135deg, ${p.pearlColor}, ${p.baseColor} 45%)" title="${esc(p.name)}" aria-label="${esc(p.name)}"></button>`);
    b.addEventListener('click', () => { c.body = p.baseColor; c.preset = id; delete c.finish; save(d); renderColors(car); repaint(car); toast(p.name); });
    return b;
  }));
}
function repaint(car) {
  room.setCar(car, colorsOf(car), d.profile.number, currentSetup());
  $$('.car-item', list).forEach((x) => { if (x.dataset.id === car.id) $('i', x).style.background = colorsOf(car).body; });
}
$('#num').addEventListener('change', (e) => {
  const n = Math.max(1, Math.min(99, Math.round(+e.target.value || 1)));
  d.profile.number = n; e.target.value = n; save(d);
  repaint(CARS.find((c) => c.id === d.garage.carId));
  toast(`Race number #${n}`);
});
$('#resetLivery').addEventListener('click', () => {
  const car = CARS.find((c) => c.id === d.garage.carId);
  d.garage.colors[car.id] = { body: car.color, accent: car.accent }; save(d);
  renderColors(car); repaint(car);
});

select(d.garage.carId);
