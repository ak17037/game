// Event setup: mode, circuit, race length, field, conditions and rules.
import { load, save, currentCar, formatTime, recordKey } from '../core/store.js';
import { TRACKS, MODES, WEATHER, TIMES, DIFFICULTY, POINTS, setWorldSeed } from '../core/data.js';
import { cityName, cityCharacter, cleanSeed } from '../core/seed.js';
import { mountNav, $, $$, h, esc, segmented, toggle, slider, field, kv, hiDPI, toast } from '../ui/ui.js';
import { getTrack, drawTrackMap } from '../ui/trackmap.js';
import { page } from '../core/pages.js';

mountNav('events');
const d = load();
const ev = d.event;
const car = currentCar();
const app = $('#app');

app.innerHTML = `
  <div class="page-head">
    <div><p class="eyebrow">Race weekend</p><h1>Event setup</h1><p class="lead">Pick a format and circuit, set the field and conditions, and choose which parts of the sporting regulations race control enforces.</p></div>
    <div class="row"><a class="btn" href="${page('garage')}">Garage</a><button class="btn primary big" id="go">Start event <span class="arrow">→</span></button></div>
  </div>
  <div class="split">
    <div class="grid">
      <section class="card"><div class="card-title"><h2>Format</h2></div><div class="tiles" id="modes"></div>
        <a class="roam-entry" href="${page('roam')}"><div><b>Free Roam</b><span>No race: the car, livery and setup from your garage in an open city. Uses the weather, time of day and world seed set below.</span></div><span class="btn">Drive <span class="arrow">→</span></span></a></section>
      <section class="card"><div class="card-title"><h2>Circuit</h2><span class="mute" id="trackNote"></span></div><div class="tiles" id="tracks"></div>
        <div class="field seed-field"><div class="field-label"><span>World seed</span><b id="seedName"></b></div><div class="row" style="gap:8px"><input id="seed" class="input" inputmode="numeric" autocomplete="off" aria-label="World seed"><button class="btn small" id="seedNew" type="button">New city</button></div><div class="hint">One number lays out everything: the generated street circuit, and the streets, buildings, trees and hills around every other track. The same number always gives the same world. Lap records of the generated circuit are kept per seed.</div></div></section>
      <section class="card"><div class="card-title"><h2>Field &amp; length</h2></div><div class="grid cols-2" id="field"></div></section>
      <section class="card"><div class="card-title"><h2>Conditions</h2></div><div id="cond"></div></section>
    </div>
    <div class="grid">
      <section class="card accent" id="summary"></section>
      <section class="card"><div class="card-title"><h2>Regulations</h2><a class="mute" href="${page('rules')}">Read the rulebook →</a></div><div id="rules"></div></section>
      <section class="card hidden" id="champ"></section>
    </div>
  </div>`;

function persist() { save(d); renderSummary(); }

// ---- modes
const modes = $('#modes');
for (const m of Object.values(MODES)) {
  const t = h(`<button class="tile ${ev.mode === m.id ? 'on' : ''}" data-id="${m.id}"><b>${m.name}</b><span>${esc(m.blurb)}</span></button>`);
  t.addEventListener('click', () => {
    ev.mode = m.id;
    $$('.tile', modes).forEach((x) => x.classList.toggle('on', x === t));
    if (m.id === 'sprint') ev.laps = Math.min(ev.laps, 3);
    if (m.id === 'endurance') ev.laps = Math.max(ev.laps, 10);
    renderField(); persist();
  });
  modes.append(t);
}

// ---- tracks
const tracksEl = $('#tracks');
function renderTracks() {
  tracksEl.innerHTML = '';
for (const def of TRACKS) {
  const tr = getTrack(def.id);
  const rec = d.profile.records[recordKey(def.id, car.id)];
  const t = h(`<button class="tile ${ev.trackId === def.id ? 'on' : ''}"><canvas></canvas><b>${def.name}</b><span>${def.country} · ${(tr.length / 1000).toFixed(2)} km · ${tr.corners.length} corners</span><span class="mono" style="margin-top:6px">${rec ? 'PB ' + formatTime(rec.time) : 'No lap set'}</span></button>`);
  const g = hiDPI($('canvas', t), 220, 140);
  drawTrackMap(g, tr, 220, 140, { start: true, width: 3, pad: 12 });
  t.addEventListener('click', () => {
    ev.trackId = def.id;
    $$('.tile', tracksEl).forEach((x) => x.classList.toggle('on', x === t));
    persist();
  });
  tracksEl.append(t);
}
}
renderTracks();
const seedIn = $('#seed');
const showSeed = () => { seedIn.value = ev.seed; $('#seedName').textContent = `${cityName(ev.seed)} · ${cityCharacter(ev.seed).name}`; };
const useSeed = (v) => { ev.seed = setWorldSeed(cleanSeed(v)); showSeed(); renderTracks(); persist(); };
seedIn.addEventListener('change', () => useSeed(seedIn.value));
$('#seedNew').addEventListener('click', () => { ev.trackId = 'seedline'; useSeed(1 + Math.floor(Math.random() * 999999)); });
showSeed();

// ---- field
function renderField() {
  const f = $('#field');
  f.innerHTML = '';
  const solo = ev.mode === 'timetrial', champ = ev.mode === 'championship';
  const lapsMax = ev.mode === 'endurance' ? 30 : ev.mode === 'sprint' ? 3 : 20;
  ev.laps = Math.min(ev.laps, lapsMax);
  const left = h('<div></div>'), right = h('<div></div>');
  if (!champ) left.append(slider({ label: solo ? 'Timed laps' : 'Race distance', min: ev.mode === 'endurance' ? 10 : 1, max: lapsMax, value: ev.laps, format: (v) => `${v} lap${v > 1 ? 's' : ''}`, onInput: (v) => { ev.laps = v; persist(); } }).el);
  else left.append(h(`<div class="field"><div class="field-label"><span>Race distance</span><b>Per circuit</b></div><div class="hint">Championship rounds use each circuit's standard distance.</div></div>`));
  if (!solo) left.append(slider({ label: 'Opponents', min: 1, max: 9, value: ev.opponents, format: (v) => `${v} cars`, onInput: (v) => { ev.opponents = v; persist(); } }).el);
  if (!solo) right.append(field('AI difficulty', segmented(Object.values(DIFFICULTY).map((x) => ({ value: x.id, label: x.name })), ev.difficulty, (v) => { ev.difficulty = v; persist(); })));
  if (!solo) left.append(slider({ label: 'Opponent pace', min: -10, max: 10, value: ev.aiPace || 0, format: (v) => (v === 0 ? 'Standard' : `${v > 0 ? '+' : ''}${v}%`), onInput: (v) => { ev.aiPace = v; persist(); } }).el);
  if (!solo) right.append(field('Catch-up', segmented([{ value: 'off', label: 'Off' }, { value: 'light', label: 'Light' }, { value: 'strong', label: 'Strong' }], ev.catchup || 'off', (v) => { ev.catchup = v; persist(); })));
  if (!solo) right.append(h('<div class="hint">Catch-up gives opponents who fall behind you extra power and corner speed, and eases off the ones far ahead, so the pack stays close.</div>'));
  if (!solo && !champ) right.append(field('Grid position', segmented([{ value: 'pole', label: 'Pole' }, { value: 'middle', label: 'Middle' }, { value: 'back', label: 'Back' }, { value: 'random', label: 'Random' }], ev.startPos, (v) => { ev.startPos = v; persist(); })));
  if (solo) right.append(h(`<div class="hint" style="margin-top:8px">Time trial runs a rolling start. Your fastest valid lap is saved as a ghost car to chase next time.</div>`));
  f.append(left, right);
  renderChamp();
}
renderField();

// ---- conditions
const cond = $('#cond');
cond.append(field('Weather', segmented(Object.values(WEATHER).map((w) => ({ value: w.id, label: w.name })), ev.weather, (v) => { ev.weather = v; persist(); })));
cond.append(field('Time of day', segmented([{ value: 'auto', label: 'Circuit default' }, ...Object.values(TIMES).map((t) => ({ value: t.id, label: t.name }))], ev.time, (v) => { ev.time = v; persist(); })));
cond.append(h('<div class="hint">Rain cuts grip by a third, disables DRS and forces wet tyres; spray reduces visibility behind other cars. Track temperature follows the time of day.</div>'));

// ---- rules
const R = ev.rules;
const rules = $('#rules');
const ruleDefs = [
  ['penalties', 'Penalties', 'Time penalties for jump starts, track limits, collisions, yellow and blue flags.'],
  ['flags', 'Flags', 'Marshals show yellow flags in sectors with stopped cars; blue flags for lapped cars.'],
  ['drs', 'DRS', 'Drag reduction within 1.0 s at the detection point, from lap 3, in the dry.'],
  ['damage', 'Damage', 'Wing and floor damage costs downforce and adds drag; heavy hits hurt the engine.'],
  ['tyreWear', 'Tyre wear', 'Tyres wear with slip energy and lose grip; overheating and graining.'],
  ['fuel', 'Fuel', 'Fuel burns with throttle and rpm; the car gets lighter as it burns.'],
  ['ghost', 'Ghost car', 'Show your best lap as a ghost in time trial.'],
];
for (const [k, label, desc] of ruleDefs) rules.append(toggle(label, desc, R[k], (v) => { R[k] = v; persist(); }));

// ---- summary
function renderSummary() {
  const def = TRACKS.find((t) => t.id === ev.trackId);
  const tr = getTrack(def.id);
  const laps = ev.mode === 'championship' ? def.laps : ev.laps;
  const dist = (tr.length * laps) / 1000;
  const time = ev.time === 'auto' ? TIMES[def.defaultTime].name : TIMES[ev.time].name;
  $('#summary').innerHTML = `<div class="card-title"><h2>Event</h2><span class="pill red">${MODES[ev.mode].name}</span></div>
    ${kv([
      ['Circuit', ev.mode === 'championship' ? 'Suncoast → Ironwood → Harbour' : def.name],
      ['Car', `${car.name} (${car.class})`],
      ['World seed', String(ev.seed)],
      ['Distance', ev.mode === 'championship' ? '3 rounds' : `${laps} lap${laps > 1 ? "s" : ""} · ${dist.toFixed(1)} km`],
      ['Field', ev.mode === 'timetrial' ? 'Solo' : `${ev.opponents + 1} cars · ${DIFFICULTY[ev.difficulty].name}`],
      ['Conditions', `${WEATHER[ev.weather].name} · ${time}`],
      ['Rules', Object.entries(R).filter(([, v]) => v).length + ' of ' + Object.keys(R).length + ' active'],
    ])}`;
  $('#trackNote').textContent = ev.mode === 'championship' ? 'Championship visits the three permanent circuits' : '';
}
renderSummary();

function renderChamp() {
  const el = $('#champ');
  const c = d.championship;
  if (ev.mode !== 'championship') { el.classList.add('hidden'); return; }
  el.classList.remove('hidden');
  if (!c || c.round >= c.tracks.length) {
    el.innerHTML = `<div class="card-title"><h2>Championship</h2></div><p class="mute">Three rounds, one per circuit. Points ${POINTS.slice(0, 8).join('-')} plus one for the fastest lap. Starting a new championship resets the standings.</p>`;
    return;
  }
  const rows = Object.values(c.standings).sort((a, b) => b.points - a.points).map((s, k) => `<tr class="${s.isPlayer ? 'me' : ''}"><td>${k + 1}</td><td><span class="swatch" style="background:${s.color}"></span>${esc(s.code)}</td><td class="num">${s.points}</td></tr>`).join('');
  el.innerHTML = `<div class="card-title"><h2>Championship</h2><span class="pill teal">Round ${c.round + 1} / ${c.tracks.length}</span></div>
    <p class="mute" style="margin-top:0">Next: ${TRACKS.find((t) => t.id === c.tracks[c.round]).name}</p>
    ${rows ? `<table class="data"><thead><tr><th>Pos</th><th>Driver</th><th class="num">Pts</th></tr></thead><tbody>${rows}</tbody></table>` : ''}
    <button class="btn small ghost" id="resetChamp" style="margin-top:14px">Start over</button>`;
  $('#resetChamp').addEventListener('click', () => { d.championship = null; save(d); renderChamp(); toast('Championship reset'); });
}

$('#go').addEventListener('click', () => {
  if (ev.mode === 'championship' && (!d.championship || d.championship.round >= d.championship.tracks.length)) {
    d.championship = { round: 0, tracks: TRACKS.filter((t) => !t.generated).map((t) => t.id), standings: {}, results: [], started: Date.now() };
  }
  save(d);
  location.href = page('race');
});
