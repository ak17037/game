// Circuit guide: plan view with sectors, DRS and corners, elevation profile,
// corner list and the player's records.
import { load, save, defaultSetup, formatTime, recordKey } from '../core/store.js';
import { TRACKS, CARS, TIMES } from '../core/data.js';
import { Vehicle } from '../core/vehicle.js';
import { estimateLap } from '../core/ai.js';
import { mountNav, $, esc, kv, hiDPI, segmented } from '../ui/ui.js';
import { getTrack, drawTrackMap, drawElevation } from '../ui/trackmap.js';
import { page } from '../core/pages.js';

mountNav('tracks');
const d = load();
const app = $('#app');
let sel = new URLSearchParams(location.search).get('id') || d.event.trackId;
app.innerHTML = `
  <div class="page-head">
    <div><p class="eyebrow">Circuit guide</p><h1 id="tName"></h1><p class="lead" id="tDesc"></p></div>
    <div class="row" id="picker"></div>
  </div>
  <div class="split">
    <div class="grid">
      <section class="card flush"><canvas id="map" class="chart"></canvas>
        <div class="legend" style="padding:0 20px 16px"><span><i style="background:#ff3b2f"></i>Sector 1</span><span><i style="background:#2ee6c5"></i>Sector 2</span><span><i style="background:#ffd23f"></i>Sector 3</span><span><i style="background:#fff"></i>DRS zone (dashed)</span><span><i style="background:#b14dff"></i>Racing line</span><span><i style="background:rgba(255,255,255,0.3)"></i>Pit lane</span></div>
      </section>
      <section class="card"><div class="card-title"><h2>Elevation</h2></div><canvas id="elev" class="chart"></canvas></section>
    </div>
    <div class="grid">
      <section class="card accent"><div class="card-title"><h2>Fact sheet</h2></div><div id="facts"></div></section>
      <section class="card"><div class="card-title"><h2>Corners</h2></div><div style="max-height:340px;overflow:auto"><table class="data"><thead><tr><th>#</th><th>Dir</th><th class="num">Radius</th><th class="num">Approach</th></tr></thead><tbody id="corners"></tbody></table></div></section>
      <section class="card"><div class="card-title"><h2>Your records</h2></div><table class="data"><thead><tr><th>Car</th><th class="num">Best lap</th><th class="num">Theoretical</th></tr></thead><tbody id="records"></tbody></table></section>
      <button class="btn primary" id="raceHere">Race here <span class="arrow">→</span></button>
    </div>
  </div>`;

$('#picker').append(segmented(TRACKS.map((t) => ({ value: t.id, label: t.name })), sel, (v) => { sel = v; history.replaceState(null, '', `?id=${v}`); render(); }));
const mapG = hiDPI($('#map'), 900, 620);
const elG = hiDPI($('#elev'), 900, 170);
const estCache = new Map();

function render() {
  const def = TRACKS.find((t) => t.id === sel);
  const tr = getTrack(sel);
  $('#tName').textContent = def.name;
  $('#tDesc').textContent = def.description;
  mapG.clearRect(0, 0, 900, 620);
  drawTrackMap(mapG, tr, 900, 620, { sectors: true, drs: true, corners: true, pit: true, start: true, line: true, pad: 50 });
  drawElevation(elG, tr, 900, 170);
  let minY = Infinity, maxY = -Infinity; for (let i = 0; i < tr.N; i++) { minY = Math.min(minY, tr.py[i]); maxY = Math.max(maxY, tr.py[i]); }
  const longest = Math.max(...(tr.straights || []).map((s) => s.len || 0), ...tr.drsZones.map((z) => z.length + 180));
  $('#facts').innerHTML = kv([
    ['Location', esc(def.country)],
    ['Length', `${(tr.length / 1000).toFixed(3)} km`],
    ['Width', `${def.width} m`],
    ['Corners', `${tr.corners.length} (${tr.corners.filter((c) => c.dir === 'L').length} left, ${tr.corners.filter((c) => c.dir === 'R').length} right)`],
    ['Longest straight', `${Math.round(longest)} m`],
    ['DRS zones', `${tr.drsZones.length}`],
    ['Elevation change', `${(maxY - minY).toFixed(1)} m`],
    ['Run-off', def.street ? 'Walls (street circuit)' : 'Gravel traps and tarmac'],
    ['Race distance', `${def.laps} laps · ${(def.laps * tr.length / 1000).toFixed(1)} km`],
    ['Default session', TIMES[def.defaultTime].name],
  ]);
  $('#corners').innerHTML = tr.corners.map((c) => `<tr><td>T${c.number}</td><td>${c.dir === 'L' ? 'Left' : 'Right'}</td><td class="num">${Math.round(c.radius)} m</td><td class="num">${Math.round(c.straightBefore)} m</td></tr>`).join('');
  $('#records').innerHTML = CARS.map((car) => {
    const rec = d.profile.records[recordKey(sel, car.id)];
    const key = sel + car.id;
    if (!estCache.has(key)) {
      const setup = { ...defaultSetup(car), ...(d.setups[car.id] || {}) };
      estCache.set(key, estimateLap(tr, new Vehicle(car, setup, {})).time);
    }
    return `<tr class="${car.id === d.garage.carId ? 'me' : ''}"><td>${car.name}</td><td class="num mono">${rec ? formatTime(rec.time) : '—'}</td><td class="num mono mute">${formatTime(estCache.get(key))}</td></tr>`;
  }).join('');
}

$('#raceHere').addEventListener('click', () => { d.event.trackId = sel; if (d.event.mode === 'championship') d.event.mode = 'grandprix'; save(d); location.href = page('events'); });
render();
