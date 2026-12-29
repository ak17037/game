// The main menu: what to drive, over pictures taken in the game.
import { load, currentCar } from '../core/store.js';
import { trackById, MODES, WEATHER, TIMES } from '../core/data.js';
import { mountNav, $, $$, esc } from '../ui/ui.js';
import { page } from '../core/pages.js';
import { cityName } from '../core/seed.js';

mountNav('home');
const d = load(), car = currentCar(), ev = d.event, champ = ev.mode === 'championship' && d.championship;
const track = trackById(champ ? champ.tracks[Math.min(champ.round, champ.tracks.length - 1)] : ev.trackId);
const sky = `${WEATHER[ev.weather].name}, ${(ev.time === 'auto' ? 'default light' : TIMES[ev.time].name).toLowerCase()}`;

// [picture, page, name, what it is]
const items = [
  ['roam', 'roam', 'Free Roam', `Drive anywhere in ${cityName(ev.seed)}. Traffic, people, no rules.`],
  ['race', 'race', champ ? `Championship, round ${Math.min(champ.round + 1, champ.tracks.length)}` : MODES[ev.mode].name, `${track.name}, ${ev.mode === 'timetrial' ? 'on your own' : `${ev.opponents + 1} cars`}. ${sky}.`],
  ['grid', 'events', 'Set up a race', 'Circuit, rivals, weather and rules.'],
  ['coast', 'coast', 'Coast Run', 'The seaside highway, with sprints against the clock.'],
  ['garage', 'garage', 'Garage', `${car.name}. Change car, colour or number.`],
];
$('#app').innerHTML = `<div class="home">
  <div class="home-pics" aria-hidden="true">${items.map(([pic], i) => `<img ${i ? 'data-src' : 'class="on" src'}="assets/ui/${pic}.webp" data-pic="${pic}" alt="">`).join('')}</div>
  <div class="home-menu"><h1>Horizon Run</h1><nav aria-label="Play">${items.map(([pic, to, name, text], i) => `<a href="${page(to)}" data-pic="${pic}" class="${i ? '' : 'first'}"><b>${esc(name)}</b><span>${esc(text)}</span></a>`).join('')}</nav></div>
  <p class="home-now" style="margin:0">Your car<b>${esc(car.name)} #${d.profile.number}</b></p>
</div>`;

const pics = $$('.home-pics img'), links = $$('.home-menu nav a');
const show = (id) => pics.forEach((p) => p.classList.toggle('on', p.dataset.pic === id));
for (const a of links) for (const e of ['mouseenter', 'focus']) a.addEventListener(e, () => show(a.dataset.pic));
// the other pictures come once the first is there
window.addEventListener('load', () => pics.forEach((p) => { if (p.dataset.src) p.src = p.dataset.src; }));
document.addEventListener('keydown', (e) => { const k = e.code === 'ArrowDown' ? 1 : e.code === 'ArrowUp' ? -1 : 0; if (!k) return; e.preventDefault(); const i = links.indexOf(document.activeElement); links[i < 0 ? 0 : (i + k + links.length) % links.length].focus(); });
