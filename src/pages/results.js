// Results: classification, lap-by-lap position chart, the player's laps with
// sector colours, telemetry trace of the best lap and stewards' decisions.
import { load, formatTime } from '../core/store.js';
import { trackById, carById, MODES, WEATHER, TIMES, TRACKS } from '../core/data.js';
import { mountNav, $, esc, kv, hiDPI, dateStr } from '../ui/ui.js';
import { page } from '../core/pages.js';

mountNav('results');
const d = load();
const r = d.lastResult;
const app = $('#app');

if (!r) {
  app.innerHTML = `<div class="card empty"><b>No results yet</b>Finish a session and the classification, lap chart and telemetry will appear here.<div class="row" style="justify-content:center;margin-top:20px"><a class="btn primary" href="${page('race')}">Race now <span class="arrow">→</span></a></div></div>`;
} else render();

function render() {
  const tr = trackById(r.trackId), car = carById(r.carId), P = r.player;
  const solo = r.mode === 'timetrial';
  const champ = r.championship && d.championship;
  const bestSecs = [0, 1, 2].map((k) => Math.min(...P.laps.filter((l) => l.valid && l.sectors[k] != null).map((l) => l.sectors[k])));
  app.innerHTML = `
    <div class="page-head">
      <div class="podium-head">
        <div class="pos-xl">${P.retired ? 'DNF' : solo ? 'TT' : `P${P.pos}`}${!solo && !P.retired ? `<small>/${r.classification.length}</small>` : ''}</div>
        <div><p class="eyebrow">${esc(MODES[r.mode].name)} · ${dateStr(r.date)}</p><h1>${esc(tr.name)}</h1>
          <p class="lead" style="margin-top:6px">${esc(car.name)} · ${r.laps} lap${r.laps > 1 ? "s" : ""} · ${WEATHER[r.weather].name} · ${TIMES[r.time].name}${r.newRecord ? ' · <span class="purple">New personal record</span>' : ''}</p></div>
      </div>
      <div class="row">
        ${champ && d.championship.round < d.championship.tracks.length ? `<a class="btn primary" href="${page('race')}">Next round: ${esc(trackById(d.championship.tracks[d.championship.round]).name)} <span class="arrow">→</span></a>` : `<a class="btn primary" href="${page('race')}">Race again <span class="arrow">→</span></a>`}
        <a class="btn" href="${page('tuning')}">Adjust setup</a>
      </div>
    </div>
    <div class="stats card" style="margin-bottom:18px">
      <div class="stat"><b class="mono">${formatTime(P.bestLap)}</b><span>Best lap</span></div>
      <div class="stat"><b>${Math.round(P.topSpeed * 3.6)}</b><span>Top speed km/h</span></div>
      <div class="stat"><b>${P.maxG.toFixed(2)}g</b><span>Peak combined g</span></div>
      <div class="stat"><b>${solo ? '—' : (P.startPos - P.pos >= 0 ? '+' : '') + (P.startPos - P.pos)}</b><span>Places gained</span></div>
      <div class="stat"><b>${P.penalties ? '+' + P.penalties + 's' : '0'}</b><span>Penalties</span></div>
      <div class="stat"><b>${P.warnings}</b><span>Track-limit strikes</span></div>
      <div class="stat"><b>${P.pitStops}</b><span>Pit stops</span></div>
    </div>
    <div class="split">
      <div class="grid">
        ${solo ? '' : `<section class="card"><div class="card-title"><h2>Classification</h2>${r.fastest ? `<span class="pill purple">Fastest lap ${esc(r.fastest.code)} ${formatTime(r.fastest.time)}</span>` : ''}</div>
          <table class="data"><thead><tr><th>Pos</th><th>Driver</th><th class="num">Laps</th><th class="num">Time / gap</th><th class="num">Best</th><th class="num">Grid</th><th class="num">Pen.</th>${r.championship ? '<th class="num">Pts</th>' : ''}</tr></thead><tbody>
          ${r.classification.map((c) => {
            const pts = r.championship ? (r.championship.awarded.find((a) => a.code === c.code) || {}).pts || 0 : null;
            const time = c.retired ? 'DNF' : c.pos === 1 ? formatTime(c.total) : typeof c.gap === 'number' ? '+' + c.gap.toFixed(3) : c.gap || 'DNF';
            return `<tr class="${c.isPlayer ? 'me' : ''}"><td>${c.pos}</td><td><span class="swatch" style="background:${c.color}"></span>${esc(c.name)} <span class="mute">${esc(c.code)} #${c.number}</span></td><td class="num">${c.laps}</td><td class="num mono">${time}</td><td class="num mono ${c.fastest ? 'purple' : ''}">${formatTime(c.bestLap)}</td><td class="num">${c.startPos}</td><td class="num">${c.penalties ? '+' + c.penalties + 's' : ''}</td>${pts != null ? `<td class="num">${pts}</td>` : ''}</tr>`;
          }).join('')}</tbody></table></section>
        <section class="card"><div class="card-title"><h2>Lap chart</h2><span class="mute">Position at the end of each lap</span></div><canvas id="lapChart" class="chart"></canvas></section>`}
        <section class="card"><div class="card-title"><h2>Telemetry · ${P.telemetry.length ? 'best lap' : 'no lap'}</h2></div><canvas id="tele" class="chart"></canvas>
          <div class="legend"><span><i style="background:#e9edf1"></i>Speed</span><span><i style="background:#38e07b"></i>Throttle</span><span><i style="background:#ff3b2f"></i>Brake</span><span><i style="background:#3aa0ff"></i>Gear</span></div></section>
      </div>
      <div class="grid">
        <section class="card"><div class="card-title"><h2>Your laps</h2></div>
          <table class="data"><thead><tr><th>Lap</th><th class="num">S1</th><th class="num">S2</th><th class="num">S3</th><th class="num">Time</th></tr></thead><tbody>
          ${P.laps.map((l) => `<tr><td>${l.n}${l.pit ? ' <span class="pill teal">PIT</span>' : ''}</td>${[0, 1, 2].map((k) => `<td class="num mono sector-cell ${l.valid && l.sectors[k] === bestSecs[k] ? 'purple' : ''}">${l.sectors[k] != null ? l.sectors[k].toFixed(3) : '—'}</td>`).join('')}<td class="num mono ${l.time === P.bestLap ? 'purple' : ''}" style="${l.valid ? '' : 'text-decoration:line-through;color:var(--dim)'}">${formatTime(l.time)}</td></tr>`).join('') || '<tr><td colspan="5" class="mute">No complete laps</td></tr>'}
          </tbody></table>
          <div class="hint" style="margin-top:10px">Purple: your best sector. Struck-through laps were deleted for track limits.</div></section>
        <section class="card"><div class="card-title"><h2>Stewards</h2></div>
          ${P.penaltyLog.length ? P.penaltyLog.map((p) => `<div class="kv"><span>Lap ${p.lap} · ${esc(p.reason)}</span><b class="red">+${p.seconds}s</b></div>`).join('') : '<p class="mute" style="margin:0">No penalties. Clean race.</p>'}
        </section>
        <section class="card"><div class="card-title"><h2>Car at the flag</h2></div>${kv([
          ['Damage', `${Math.round(P.damage * 100)}%`],
          ['Tyre wear FL / FR', `${Math.round(P.tyreWear[0] * 100)}% / ${Math.round(P.tyreWear[1] * 100)}%`],
          ['Tyre wear RL / RR', `${Math.round(P.tyreWear[2] * 100)}% / ${Math.round(P.tyreWear[3] * 100)}%`],
          ['Fuel remaining', `${P.fuelLeft.toFixed(1)} L`],
        ])}</section>
        ${champ ? champTable() : ''}
      </div>
    </div>`;
  if (!solo) drawLapChart();
  drawTelemetry(P.telemetry, r.trackLength);
}

function champTable() {
  const c = d.championship;
  const rows = Object.values(c.standings).sort((a, b) => b.points - a.points);
  const done = c.round >= c.tracks.length;
  return `<section class="card accent"><div class="card-title"><h2>Championship</h2><span class="pill ${done ? 'purple' : 'teal'}">${done ? 'Final standings' : `After round ${c.round} / ${c.tracks.length}`}</span></div>
    <table class="data"><thead><tr><th>Pos</th><th>Driver</th><th class="num">Wins</th><th class="num">Pts</th></tr></thead><tbody>
    ${rows.map((s, k) => `<tr class="${s.isPlayer ? 'me' : ''}"><td>${k + 1}</td><td><span class="swatch" style="background:${s.color}"></span>${esc(s.code)}</td><td class="num">${s.wins}</td><td class="num">${s.points}</td></tr>`).join('')}
    </tbody></table>${done ? `<p class="mute" style="margin-bottom:0">${rows[0].isPlayer ? 'Champion! ' : ''}${esc(rows[0].name)} takes the title with ${rows[0].points} points.</p>` : `<p class="mute" style="margin-bottom:0">Next: ${TRACKS.find((t) => t.id === c.tracks[c.round]).name}</p>`}</section>`;
}

function drawLapChart() {
  const W = 760, H = 300, pad = { l: 34, r: 56, t: 12, b: 26 };
  const g = hiDPI($('#lapChart'), W, H);
  const lines = r.lapChart;
  const n = lines.length, laps = Math.max(1, ...lines.map((l) => l.positions.length - 1));
  const X = (k) => pad.l + (k / laps) * (W - pad.l - pad.r), Y = (p) => pad.t + ((p - 1) / Math.max(1, n - 1)) * (H - pad.t - pad.b);
  g.font = '11px Consolas, monospace'; g.fillStyle = '#8b96a3'; g.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let p = 1; p <= n; p++) { g.beginPath(); g.moveTo(pad.l, Y(p)); g.lineTo(W - pad.r, Y(p)); g.stroke(); g.fillText(`P${p}`, 4, Y(p) + 4); }
  for (let k = 0; k <= laps; k++) g.fillText(k === 0 ? 'Grid' : `L${k}`, X(k) - 10, H - 8);
  const order = lines.slice().sort((a, b) => a.isPlayer - b.isPlayer);
  for (const l of order) {
    g.strokeStyle = l.isPlayer ? '#ff3b2f' : l.color; g.globalAlpha = l.isPlayer ? 1 : 0.55; g.lineWidth = l.isPlayer ? 3.5 : 1.8;
    g.beginPath(); l.positions.forEach((p, k) => (k ? g.lineTo(X(k), Y(p)) : g.moveTo(X(k), Y(p)))); g.stroke();
    const lastK = l.positions.length - 1;
    g.globalAlpha = 1; g.fillStyle = l.isPlayer ? '#ff3b2f' : '#c3cad2'; g.font = `${l.isPlayer ? 700 : 400} 11px Bahnschrift, sans-serif`;
    g.fillText(l.code, X(lastK) + 6, Y(l.positions[lastK]) + 4);
  }
  g.globalAlpha = 1;
}

function drawTelemetry(t, L) {
  const W = 760, H = 300;
  const g = hiDPI($('#tele'), W, H);
  if (!t || t.length < 3) { g.fillStyle = '#8b96a3'; g.font = '14px sans-serif'; g.fillText('Complete a valid lap to record telemetry.', 20, 40); return; }
  const pad = { l: 40, r: 10, t: 10, b: 24 };
  const sH = 170, pH = 46;
  const maxS = Math.max(...t.map((s) => s[1])) * 1.05;
  const len = L || t[t.length - 1][0];
  const X = (pos) => pad.l + (pos / len) * (W - pad.l - pad.r);
  const Ys = (v) => pad.t + sH - (v / maxS) * sH;
  g.font = '10px Consolas, monospace'; g.fillStyle = '#8b96a3'; g.strokeStyle = 'rgba(255,255,255,0.06)';
  for (let v = 0; v <= maxS; v += 50) { g.beginPath(); g.moveTo(pad.l, Ys(v)); g.lineTo(W - pad.r, Ys(v)); g.stroke(); g.fillText(`${v}`, 6, Ys(v) + 3); }
  for (let s = 1; s < 3; s++) { const x = X((len * s) / 3); g.strokeStyle = 'rgba(255,255,255,0.15)'; g.setLineDash([3, 3]); g.beginPath(); g.moveTo(x, pad.t); g.lineTo(x, H - pad.b); g.stroke(); g.setLineDash([]); g.fillText(`S${s + 1}`, x + 4, pad.t + 10); }
  // gear as stepped band
  g.strokeStyle = '#3aa0ff'; g.globalAlpha = 0.6; g.lineWidth = 1.5; g.beginPath();
  const maxGear = Math.max(...t.map((s) => s[5]));
  t.forEach((s, k) => { const y = pad.t + sH - (s[5] / Math.max(1, maxGear)) * sH * 0.35; k ? g.lineTo(X(s[0]), y) : g.moveTo(X(s[0]), y); });
  g.stroke(); g.globalAlpha = 1;
  g.strokeStyle = '#e9edf1'; g.lineWidth = 2; g.beginPath(); t.forEach((s, k) => (k ? g.lineTo(X(s[0]), Ys(s[1])) : g.moveTo(X(s[0]), Ys(s[1])))); g.stroke();
  const y0 = pad.t + sH + 18;
  const band = (idx, col, y) => {
    g.fillStyle = col;
    for (let k = 0; k < t.length - 1; k++) { const v = t[k][idx] / 100; if (v <= 0.01) continue; const x0 = X(t[k][0]), x1 = X(t[k + 1][0]); g.globalAlpha = 0.25 + v * 0.75; g.fillRect(x0, y + pH / 2 - (v * pH) / 2, Math.max(1, x1 - x0), v * pH * 0.5); }
    g.globalAlpha = 1;
  };
  g.fillStyle = '#8b96a3'; g.fillText('THR', 6, y0 + 14); g.fillText('BRK', 6, y0 + 40);
  band(2, '#38e07b', y0 - 4); band(3, '#ff3b2f', y0 + 22);
  g.fillStyle = '#8b96a3';
  for (let km = 0; km <= len / 1000; km += 0.5) g.fillText(`${km.toFixed(1)}`, X(km * 1000) - 8, H - 6);
}


