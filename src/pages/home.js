// Home: hero with the current car in the studio, quick actions, and a card
// for every panel of the game.
import { load, currentCar, currentSetup, formatTime, recordKey } from '../core/store.js';
import { trackById, MODES, WEATHER, TIMES, DIFFICULTY } from '../core/data.js';
import { mountNav, $, esc, ordinal } from '../ui/ui.js';
import { Showroom } from '../ui/showroom.js';
import { page } from '../core/pages.js';
import { cityName } from '../core/seed.js';

mountNav('home');
const d = load();
const car = currentCar();
const ev = d.event;
const track = trackById(ev.mode === 'championship' && d.championship ? d.championship.tracks[Math.min(d.championship.round, 2)] : ev.trackId);
const prof = d.profile;
const last = d.lastResult;
const rec = prof.records[recordKey(track.id, car.id)];
const time = ev.time === 'auto' ? TIMES[track.defaultTime].name : (TIMES[ev.time] || TIMES.golden).name;

const app = $('#app');
app.innerHTML = `
  <section class="hero">
    <div class="speedlines"></div>
    <div class="hero-stage"><canvas id="stage"></canvas></div>
    <div class="hero-copy fade-in">
      <p class="eyebrow">Season ${new Date().getFullYear()} · ${esc(prof.name)} #${prof.number}</p>
      <h1>Horizon<br><em>Run</em></h1>
      <p class="lead">Simulation racing in the browser: four-wheel tyre physics at 240 Hz, real aerodynamic downforce and drag, slipstream and DRS, and full race control — flags, track limits and penalties.</p>
      <div class="row">
        <a class="btn primary big" href="${page('race')}">Race now <span class="arrow">→</span></a>
        <a class="btn big" href="${page('roam')}">Free Roam</a>
        <a class="btn big ghost" href="${page('events')}">Set up event</a>
      </div>
      <div class="hero-meta">
        <div class="stat"><b>${esc(MODES[ev.mode].name)}</b><span>${esc(track.name)}</span></div>
        <div class="stat"><b>${ev.mode === 'timetrial' ? 'Solo' : ev.opponents + 1 + ' cars'}</b><span>${DIFFICULTY[ev.difficulty].name} · ${WEATHER[ev.weather].name}</span></div>
        <div class="stat"><b class="mono">${rec ? formatTime(rec.time) : '—'}</b><span>Your record</span></div>
      </div>
    </div>
  </section>
  <section class="page" style="padding-top:12px">
    <div class="page-head"><div><p class="eyebrow">Paddock</p><h2 style="font-size:30px;margin:0">Every panel, its own page</h2></div></div>
    <div class="panel-grid">
      ${card('01', page('events'), 'Race', `${MODES[ev.mode].name} at ${track.name}. Choose mode, circuit, field, weather, time of day and the rules that apply.`)}
      ${card('02', page('garage'), 'Garage', `${car.name} — ${car.class}, ${car.powerKw} kW, ${car.mass} kg. Compare cars and paint your livery.`)}
      ${card('03', page('tuning'), 'Tuning', `Wings, ride height, springs, bars, brake bias, differential, gearing, tyre pressures and camber — with live aero numbers.`)}
      ${card('04', page('tracks'), 'Circuits', `Maps with sectors, DRS zones and corner numbers, elevation profiles and your best laps.`)}
      ${card('05', page('results'), 'Results', last ? `Last: ${last.player.retired ? 'DNF' : ordinal(last.player.pos)} at ${trackById(last.trackId).name}. Classification, lap chart and telemetry.` : 'Classification, lap chart, sector times and telemetry from your latest session.')}
      ${card('06', page('profile'), 'Career', `${prof.races} races · ${prof.wins} wins · ${prof.podiums} podiums · ${prof.distance.toFixed(0)} km driven.`)}
      ${card('07', page('rules'), 'Rulebook', 'Start procedure, flags, track limits, penalties, DRS, pit lane — and how the physics and aerodynamics work.')}
      ${card('08', page('settings'), 'Settings', `Graphics quality (${d.settings.quality}), camera, assists, controls, audio and units.`)}
      ${card('09', page('coast'), 'Coast Run', 'Open-road mode on a streaming seaside highway: golden hour to night, rain, traffic, rivals and checkpoint sprints.')}
      ${card('10', page('roam'), 'Free Roam', `Drive ${car.name} wherever you like in ${cityName(ev.seed)}: streets, avenues, a highway loop with a tunnel, a park and a harbour. No race.`)}
    </div>
  </section>`;

function card(n, href, title, text) {
  return `<a class="card link panel-card" href="${href}"><span class="num">${n}</span><b>${title}</b><p>${esc(text)}</p><span class="go">Open →</span></a>`;
}

const room = new Showroom($('#stage'), { mood: 'hero', autoRotate: 0.22, distance: 8.2, interactive: true });
const colors = d.garage.colors[car.id] || { body: car.color, accent: car.accent };
room.setCar(car, colors, prof.number, currentSetup());
room.target.set(0.6, 0.45, 0);
