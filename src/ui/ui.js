// Shared UI for the menu pages: navigation bar, form controls, formatting.
import { load } from '../core/store.js';
import { page } from '../core/pages.js';

export const PAGES = [
  { id: 'home', href: page('index'), label: 'Home' },
  { id: 'events', href: page('events'), label: 'Race' },
  { id: 'garage', href: page('garage'), label: 'Garage' },
  { id: 'tuning', href: page('tuning'), label: 'Tuning' },
  { id: 'tracks', href: page('tracks'), label: 'Circuits' },
  { id: 'coast', href: page('coast'), label: 'Coast Run' },
  { id: 'results', href: page('results'), label: 'Results' },
  { id: 'profile', href: page('profile'), label: 'Career' },
  { id: 'rules', href: page('rules'), label: 'Rulebook' },
  { id: 'settings', href: page('settings'), label: 'Settings' },
];

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export function h(html) { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; }
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function mountNav(active) {
  const d = load();
  const nav = h(`<header class="nav">
      <a class="brand" href="${page('index')}"><span class="brand-mark"></span>Horizon<b>Run</b></a>
      <nav class="nav-links">${PAGES.map((p) => `<a href="${p.href}" class="${p.id === active ? 'active' : ''}">${p.label}</a>`).join('')}</nav>
      <a class="btn primary small nav-cta" href="${page('race')}" title="Start the configured event">Race now <span class="arrow">→</span></a>
    </header>`);
  document.body.prepend(nav);
  const foot = h(`<footer class="footer"><span>Horizon Run · ${esc(d.profile.name)} #${d.profile.number}</span><span>Physics 240 Hz · Magic-formula tyres · Ground-effect aero</span><a href="${page('credits')}">Credits</a></footer>`);
  document.body.append(foot);
}

let toastEl = null, toastT = 0;
export function toast(text) {
  if (!toastEl) { toastEl = h('<div class="toast"></div>'); document.body.append(toastEl); }
  toastEl.textContent = text;
  toastEl.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

// Segmented control. options: [{value, label}] ; returns element
export function segmented(options, value, onChange) {
  const el = h(`<div class="seg">${options.map((o) => `<button type="button" data-v="${esc(o.value)}" class="${String(o.value) === String(value) ? 'on' : ''}">${esc(o.label)}</button>`).join('')}</div>`);
  el.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', el).forEach((x) => x.classList.toggle('on', x === b));
    const o = options.find((q) => String(q.value) === b.dataset.v);
    onChange(o ? o.value : b.dataset.v);
  });
  return el;
}

export function toggle(label, desc, checked, onChange) {
  const el = h(`<label class="toggle"><div class="t-text"><b>${esc(label)}</b>${desc ? `<span>${esc(desc)}</span>` : ''}</div><input type="checkbox" ${checked ? 'checked' : ''}><span class="switch"></span></label>`);
  $('input', el).addEventListener('change', (e) => onChange(e.target.checked));
  return el;
}

// Slider with label + formatted value. Returns {el, set(v)}
export function slider({ label, min, max, step = 1, value, format = (v) => v, hint = '', onInput }) {
  const el = h(`<div class="field"><div class="field-label"><span>${esc(label)}</span><b></b></div><input type="range" min="${min}" max="${max}" step="${step}" value="${value}">${hint ? `<div class="hint">${esc(hint)}</div>` : ''}</div>`);
  const input = $('input', el), out = $('b', el);
  const paint = () => {
    const v = +input.value;
    out.textContent = format(v);
    input.style.setProperty('--fill', ((v - min) / (max - min) * 100) + '%');
  };
  input.addEventListener('input', () => { paint(); onInput && onInput(+input.value); });
  paint();
  return { el, set(v) { input.value = v; paint(); } };
}

export function field(label, control) {
  const el = h(`<div class="field"><div class="field-label"><span>${esc(label)}</span></div></div>`);
  el.append(control);
  return el;
}

export function kv(rows) { return rows.map(([k, v]) => `<div class="kv"><span>${k}</span><b>${v}</b></div>`).join(''); }

export function ordinal(n) { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
export function dateStr(t) { return new Date(t).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }); }

// Canvas sized for the device pixel ratio. Returns 2d context scaled to CSS px.
export function hiDPI(canvas, w, h2) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h2 * dpr);
  canvas.style.width = '100%';
  canvas.style.aspectRatio = `${w} / ${h2}`;
  const g = canvas.getContext('2d');
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  return g;
}
