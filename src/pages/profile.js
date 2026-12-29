// Career: driver identity, career statistics, personal records and history.
import { load, save, formatTime, recordKey } from '../core/store.js';
import { TRACKS, CARS, trackById, carById, MODES } from '../core/data.js';
import { mountNav, $, h, esc, dateStr, ordinal, toast } from '../ui/ui.js';
import { page } from '../core/pages.js';

mountNav('profile');
const d = load();
const P = d.profile;
const app = $('#app');
const winRate = P.races ? Math.round((P.wins / P.races) * 100) : 0;

app.innerHTML = `
  <div class="page-head">
    <div><h1>${esc(P.name)} #${P.number}</h1><p class="lead">Driving since ${dateStr(P.created)}.</p></div>
    <a class="btn" href="${page('results')}">Last result in detail</a>
  </div>
  <div class="stats card" style="margin-bottom:18px">
    <div class="stat"><b>${P.races}</b><span>Races</span></div>
    <div class="stat"><b>${P.wins}</b><span>Wins</span></div>
    <div class="stat"><b>${P.podiums}</b><span>Podiums</span></div>
    <div class="stat"><b>${P.poles}</b><span>Pole starts</span></div>
    <div class="stat"><b>${P.fastestLaps}</b><span>Fastest laps</span></div>
    <div class="stat"><b>${winRate}%</b><span>Win rate</span></div>
    <div class="stat"><b>${P.distance.toFixed(1)}</b><span>km driven</span></div>
    <div class="stat"><b>${P.penalties}</b><span>Penalties</span></div>
  </div>
  <div class="split">
    <div class="grid">
      <section class="card"><div class="card-title"><h2>Personal records</h2></div>
        <div class="scroll"><table class="data"><thead><tr><th>Circuit</th>${CARS.map((c) => `<th class="num">${esc(c.name)}</th>`).join('')}</tr></thead><tbody>
        ${TRACKS.map((t) => `<tr><td><a href="${page('tracks')}?id=${t.id}">${esc(t.name)}</a></td>${CARS.map((c) => { const r = P.records[recordKey(t.id, c.id)]; return `<td class="num mono">${r ? formatTime(r.time) : '<span class="mute">—</span>'}</td>`; }).join('')}</tr>`).join('')}
        </tbody></table></div></section>
      <section class="card"><div class="card-title"><h2>Recent sessions</h2></div>
        ${P.history.length ? `<table class="data"><thead><tr><th>Date</th><th>Event</th><th>Circuit</th><th>Car</th><th class="num">Result</th><th class="num">Best lap</th></tr></thead><tbody>
        ${P.history.map((r) => `<tr><td>${dateStr(r.date)}</td><td>${esc(MODES[r.mode] ? MODES[r.mode].name : r.mode)}</td><td>${esc(trackById(r.trackId).name)}</td><td>${esc(carById(r.carId).name)}</td><td class="num">${r.retired ? '<span class="red">DNF</span>' : r.mode === 'timetrial' ? 'Solo' : `${ordinal(r.pos)} / ${r.field}`}</td><td class="num mono">${formatTime(r.bestLap)}</td></tr>`).join('')}
        </tbody></table>` : `<p class="mute" style="margin:0">No sessions yet. <a class="yellow" href="${page('race')}">Start a race</a>.</p>`}</section>
    </div>
    <div class="grid">
      <section class="card accent"><div class="card-title"><h2>Driver</h2></div><div id="driver"></div></section>
      <section class="card"><div class="card-title"><h2>Form</h2></div><canvas id="form" class="chart"></canvas><div class="hint" style="margin-top:8px">Finishing position over your last races (top = win).</div></section>
    </div>
  </div>`;

const drv = $('#driver');
const nameF = h(`<div class="field"><div class="field-label"><span>Name</span></div><input type="text" maxlength="22" value="${esc(P.name)}"></div>`);
const codeF = h(`<div class="field"><div class="field-label"><span>Timing code (3 letters)</span></div><input type="text" maxlength="3" value="${esc(P.code)}" style="text-transform:uppercase"></div>`);
const numF = h(`<div class="field"><div class="field-label"><span>Race number</span></div><input type="number" min="1" max="99" value="${P.number}"></div>`);
const btn = h('<button class="btn primary">Save driver</button>');
drv.append(nameF, codeF, numF, btn);
btn.addEventListener('click', () => {
  P.name = $('input', nameF).value.trim() || 'Driver';
  P.code = ($('input', codeF).value.trim().toUpperCase().replace(/[^A-Z]/g, '') + 'XXX').slice(0, 3);
  P.number = Math.max(1, Math.min(99, Math.round(+$('input', numF).value || 17)));
  save(d);
  toast('Driver saved');
  setTimeout(() => location.reload(), 500);
});

// form chart
const races = P.history.filter((r) => r.mode !== 'timetrial').slice(0, 15).reverse();
const cv = $('#form');
const dpr = Math.min(2, window.devicePixelRatio || 1);
const W = 360, H = 160;
cv.width = W * dpr; cv.height = H * dpr; cv.style.aspectRatio = `${W}/${H}`;
const g = cv.getContext('2d'); g.setTransform(dpr, 0, 0, dpr, 0, 0);
if (races.length) {
  const maxF = Math.max(...races.map((r) => r.field));
  const bw = (W - 20) / Math.max(8, races.length);
  races.forEach((r, k) => {
    const v = r.retired ? 0 : 1 - (r.pos - 1) / Math.max(1, maxF - 1);
    const hh = 8 + v * (H - 30);
    g.fillStyle = r.retired ? '#5d6773' : r.pos === 1 ? '#f5b81c' : r.pos <= 3 ? '#ee6a50' : '#74b2dd';
    g.fillRect(10 + k * bw + 2, H - 14 - hh, bw - 4, hh);
    g.fillStyle = '#b0b4ae'; g.font = '10px Bahnschrift, sans-serif'; g.textAlign = 'center';
    g.fillText(r.retired ? 'DNF' : `P${r.pos}`, 10 + k * bw + bw / 2, H - 2);
  });
} else { g.fillStyle = '#b0b4ae'; g.font = '13px sans-serif'; g.fillText('No races yet.', 10, 30); }
