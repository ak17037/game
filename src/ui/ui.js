import gsap from 'gsap';
import { CAR_SPECS } from '../vehicles/CarFactory.js';
import { EVENTS, fmtTime } from '../game/Game.js';
import { centerX } from '../world/Track.js';

/*
 * DOM layer: loader, title screen, HUD and the single animated menu column.
 * The HUD only touches the DOM when a displayed value changes, and moving
 * parts (needle, bars) use transforms so they stay on the compositor.
 */

const $ = (s) => document.querySelector(s);
const PAINTS = ['#d4ddd3', '#1f8f8c', '#e0662e', '#5b2d8c', '#b3121b', '#f2c230', '#1b2a44', '#0e0f10', '#f4f4f0', '#3c6e3a'];
const TABS = {
  garage: { eyebrow: '01 · VEHICLE COLLECTION', title: 'THE GARAGE' },
  events: { eyebrow: '02 · FESTIVAL EVENTS', title: 'CHOOSE A RUN' },
  map: { eyebrow: '03 · SUNCOAST REGION', title: 'WORLD MAP' },
  setup: { eyebrow: '04 · DRIVING SETUP', title: 'TUNE THE ROAD' },
  pause: { eyebrow: 'SESSION TELEMETRY', title: 'PAUSED' },
  results: { eyebrow: 'EVENT COMPLETE', title: 'FINISH' },
};

export class UI {
  constructor() {
    this.game = null;
    this.menuOpen = false;
    this.tab = null;
    this.cache = {};
    this._mapT = 0;
    this._toastTimer = 0;
    this.body = document.body;
    this.el = {
      speed: $('#speed'), gear: $('#gear'), gearMode: $('#gearMode'), needle: $('#needle'), nitro: $('#nitro'),
      damage: $('#damage'), damageText: $('#damageText'), distance: $('#distance'), score: $('#score'), combo: $('#combo'),
      comboBox: $('#comboBox'), eventName: $('#eventName'), eventInfo: $('#eventInfo'), eventTimer: $('#eventTimer'),
      toast: $('#toast'), countdown: $('#countdown'), minimap: $('#minimap'), menuBody: $('#menuBody'), menuFoot: $('#menuFoot'),
      menuTitle: $('#menuTitle'), menuEyebrow: $('#menuEyebrow'),
    };
    this.mini = this.el.minimap.getContext('2d');
    this._buildTach();
  }

  // ------------------------------------------------------------------ loader / intro
  progress(p, label) {
    $('#loadBar').style.transform = `scaleX(${p})`;
    if (label) $('#loadStatus').textContent = label;
  }

  reveal() {
    this.body.classList.remove('is-loading');
  }

  bind(game) {
    this.game = game;
    $('#startDrive').onclick = () => this.startFreeDrive();
    document.querySelectorAll('[data-open]').forEach((b) => (b.onclick = () => this.openMenu(b.dataset.open)));
    document.querySelectorAll('#tabs [data-tab]').forEach((b) => (b.onclick = () => this.openMenu(b.dataset.tab)));
    $('#menuClose').onclick = () => this.closeMenu();
    document.querySelectorAll('.mobile [data-key]').forEach((b) => {
      const k = b.dataset.key;
      const on = (e) => { e.preventDefault(); game.keys.add(k); b.setPointerCapture?.(e.pointerId); };
      const off = (e) => { e.preventDefault(); game.keys.delete(k); };
      b.addEventListener('pointerdown', on);
      for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) b.addEventListener(ev, off);
    });
  }

  startFreeDrive() {
    const g = this.game;
    if (g.mode !== 'FREE DRIVE' || g.state === 'finished') {
      g.mode = 'FREE DRIVE';
      g.restart();
    }
    this.body.classList.remove('is-intro');
    this.menuOpen = false;
    this.body.classList.remove('menu-open');
    g.enterDrive();
    setTimeout(() => $('#keysHint').classList.add('fade'), 100);
  }

  // ------------------------------------------------------------------ menu
  togglePause() {
    if (this.menuOpen) this.closeMenu();
    else if (this.game.state !== 'intro') this.openMenu('pause');
  }

  openMenu(tab) {
    const g = this.game;
    if (!this.menuOpen) {
      this.menuOpen = true;
      this.body.classList.add('menu-open');
      $('#menu').setAttribute('aria-hidden', 'false');
      g.setMenu(true);
    }
    this.showTab(tab);
  }

  closeMenu() {
    const g = this.game;
    if (!this.menuOpen) return;
    this.menuOpen = false;
    this.body.classList.remove('menu-open');
    $('#menu').setAttribute('aria-hidden', 'true');
    if (g.state === 'intro') {
      g.menuOpen = false;
      gsap.to(g.engine, { timeScale: 1, duration: 0.6, overwrite: true });
      gsap.to(g.post.uniforms.uSaturation, { value: 1.14, duration: 1 });
    } else if (g.state === 'finished') {
      this.startFreeDrive();
    } else {
      g.setMenu(false);
    }
  }

  showTab(tab) {
    this.tab = tab;
    const meta = TABS[tab];
    this.el.menuEyebrow.textContent = meta.eyebrow;
    this.el.menuTitle.textContent = meta.title;
    document.querySelectorAll('#tabs [data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === tab));
    const body = this.el.menuBody;
    body.classList.remove('stagger');
    void body.offsetWidth; // restart entrance animation
    body.classList.add('stagger');
    this[`_tab_${tab}`]();
    [...body.children].forEach((c, i) => c.style.setProperty('--i', i));
    body.scrollTop = 0;
  }

  _foot(html) {
    this.el.menuFoot.innerHTML = html;
  }

  _tab_garage() {
    const g = this.game;
    const maxTop = 340;
    this.el.menuBody.innerHTML = CAR_SPECS.map((c, i) => `
      <article class="card ${i === g.selected ? 'selected' : ''}" data-car="${i}">
        <div class="row1"><strong>${c.name}</strong><span class="tag">${c.type}</span></div>
        <small>${c.desc}</small>
        <div class="stat">TOP SPEED<div class="bar"><i data-w="${c.top / maxTop}"></i></div><span class="v">${c.top} KM/H</span></div>
        <div class="stat">POWER<div class="bar"><i data-w="${c.power / 680000}"></i></div><span class="v">${Math.round(c.power / 745.7)} HP</span></div>
        <div class="stat">GRIP<div class="bar"><i data-w="${c.grip / 1.25}"></i></div><span class="v">${Math.round(c.grip * 80)}/100</span></div>
      </article>`).join('') + `
      <div class="section-label">PAINT · ${CAR_SPECS[g.selected].name}</div>
      <div class="swatches">${PAINTS.map((p) => `<button class="swatch" data-paint="${p}" style="background:${p}" aria-label="Paint ${p}"></button>`).join('')}</div>`;
    requestAnimationFrame(() => this.el.menuBody.querySelectorAll('[data-w]').forEach((i) => (i.style.transform = `scaleX(${Math.min(1, +i.dataset.w)})`)));
    this.el.menuBody.querySelectorAll('[data-car]').forEach((el) => (el.onclick = () => {
      g.selectCar(+el.dataset.car);
      this.el.menuBody.querySelectorAll('[data-car]').forEach((c) => c.classList.toggle('selected', c === el));
      this.el.menuBody.querySelector('.section-label').textContent = `PAINT · ${CAR_SPECS[g.selected].name}`;
      this._markPaint();
    }));
    this.el.menuBody.querySelectorAll('[data-paint]').forEach((el) => (el.onclick = () => {
      g.setPaint(el.dataset.paint);
      this._markPaint(el.dataset.paint);
    }));
    this._markPaint();
    this._foot(`<span class="grow" id="bodyStatus">${g.damage > 1 ? `BODY DAMAGE ${Math.round(g.damage)}%` : 'BODY CONDITION · CLEAN'}</span>
      <button class="btn" id="repairBtn">PIT SERVICE</button><button class="btn cta" id="driveBtn">DRIVE <b>↗</b></button>`);
    $('#repairBtn').onclick = () => { g.repair(); $('#bodyStatus').textContent = 'BODY RESTORED · PIT SERVICE COMPLETE'; };
    $('#driveBtn').onclick = () => (g.state === 'intro' ? this.startFreeDrive() : this.closeMenu());
  }

  _markPaint(hex) {
    const cur = hex || this.game.settings.paints[this.game.selected] || CAR_SPECS[this.game.selected].paint;
    this.el.menuBody.querySelectorAll('[data-paint]').forEach((s) => s.classList.toggle('on', s.dataset.paint.toLowerCase() === cur.toLowerCase()));
  }

  _tab_events() {
    const g = this.game;
    let chosen = g.mode === 'FINISHED' ? 'FREE DRIVE' : g.mode;
    this.el.menuBody.innerHTML = Object.entries(EVENTS).map(([name, ev]) => `
      <article class="card ${name === chosen ? 'selected' : ''}" data-mode="${name}">
        <div class="row1"><strong>${name}</strong><span class="tag">${ev.finish ? `${(ev.finish / 1000).toFixed(1)} KM` : 'OPEN'}</span></div>
        <small>${ev.desc}</small>
        <div class="stat">PERSONAL BEST<span></span><span class="v">${ev.finish ? fmtTime(g.records[name]) : '—'}</span></div>
      </article>`).join('');
    const cards = this.el.menuBody.querySelectorAll('[data-mode]');
    cards.forEach((el) => (el.onclick = () => {
      chosen = el.dataset.mode;
      cards.forEach((c) => c.classList.toggle('selected', c === el));
      $('#evName').textContent = chosen;
    }));
    this._foot(`<span class="grow">SELECTED · <b id="evName" style="color:var(--lime)">${chosen}</b></span><button class="btn cta" id="launchBtn">START EVENT <b>↗</b></button>`);
    $('#launchBtn').onclick = () => this.launch(chosen);
  }

  launch(mode) {
    const g = this.game;
    this.body.classList.remove('is-intro');
    this.menuOpen = false;
    this.body.classList.remove('menu-open');
    g.audio.start();
    g.audio.setMuted(g.settings.muted);
    setTimeout(() => $('#keysHint').classList.add('fade'), 100);
    if (mode === 'FREE DRIVE') {
      g.mode = mode;
      g.restart();
      g.state = 'drive';
      g.setMenu(false);
      return;
    }
    g.startEvent(mode);
    g.setMenu(false);
  }

  _tab_map() {
    this.el.menuBody.innerHTML = `<div class="mapwrap"><canvas id="bigMap"></canvas></div>
      <div class="legend"><span><i style="background:var(--lime)"></i>YOU</span><span><i style="background:#ff6a50"></i>RIVALS</span><span><i style="background:#fff"></i>FINISH</span><span><i style="background:#2a7d8c"></i>PACIFIC</span></div>`;
    this._foot(`<span class="grow">${(this.game.s / 1000).toFixed(2)} KM COVERED · ${this.game.mode}</span><button class="btn" id="backBtn">BACK TO ROAD</button>`);
    $('#backBtn').onclick = () => this.closeMenu();
    requestAnimationFrame(() => this._drawBigMap());
  }

  _drawBigMap() {
    const c = $('#bigMap');
    if (!c) return;
    const g = this.game;
    const r = c.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    c.width = r.width * d;
    c.height = r.height * d;
    const ctx = c.getContext('2d');
    ctx.scale(d, d);
    const w = r.width;
    const h = r.height;
    const s0 = Math.max(0, g.s - 600);
    const s1 = Math.max(s0 + 3000, g.finishAt ? g.finishAt + 300 : 0);
    const sy = (s) => h - 20 - ((s - s0) / (s1 - s0)) * (h - 40);
    const sx = (x) => w * 0.5 - x * 2.6;
    const grad = ctx.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#2c4a35');
    grad.addColorStop(1, '#1d3328');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);
    // Sea on the -X side (screen right)
    ctx.fillStyle = '#1d5866';
    ctx.beginPath();
    ctx.moveTo(w, 0);
    for (let s = s1; s >= s0; s -= 30) ctx.lineTo(sx(centerX(s) - 45), sy(s));
    ctx.lineTo(w, h);
    ctx.fill();
    ctx.strokeStyle = '#d9c99a55';
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let s = s0; s <= s1; s += 30) ctx.lineTo(sx(centerX(s) - 30), sy(s));
    ctx.stroke();
    // Road
    for (const [col, lw] of [['#0008', 9], ['#e8e2c4', 6], ['#3b4442', 4]]) {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      for (let s = s0; s <= s1; s += 15) ctx.lineTo(sx(centerX(s)), sy(s));
      ctx.stroke();
    }
    ctx.font = '10px Consolas, monospace';
    ctx.fillStyle = '#ffffffaa';
    ctx.fillText('PACIFIC', w - 80, 24);
    ctx.fillText('SUNCOAST HILLS', 16, 24);
    if (g.finishAt) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(sx(centerX(g.finishAt)) - 12, sy(g.finishAt) - 2, 24, 4);
      ctx.fillText('FINISH', sx(centerX(g.finishAt)) + 16, sy(g.finishAt) + 4);
    }
    for (const rv of g.rivals) {
      if (!rv.active) continue;
      ctx.fillStyle = '#ff6a50';
      ctx.beginPath();
      ctx.arc(sx(centerX(rv.s) + rv.laneX), sy(rv.s), 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#c9fb61';
    ctx.shadowColor = '#c9fb61';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(sx(centerX(g.s) + g.lateral), sy(g.s), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  _tab_setup() {
    const g = this.game;
    const s = g.settings;
    const row = (label, key, opts, val) => `<div class="setting"><label>${label}</label><div class="seg" data-key="${key}">${opts
      .map((o) => `<button data-v="${o}" class="${o === val ? 'on' : ''}">${o}</button>`).join('')}</div></div>`;
    this.el.menuBody.innerHTML = [
      row('TIME OF DAY', 'timeOfDay', ['GOLDEN HOUR', 'NOON', 'NIGHT'], s.timeOfDay),
      row('WEATHER', 'weather', ['CLEAR', 'OVERCAST', 'RAIN'], s.weather),
      row('CAMERA', 'cameraMode', ['CHASE', 'FAR', 'HOOD'], s.cameraMode),
      row('TRANSMISSION', 'manual', ['AUTOMATIC', 'MANUAL'], s.manual ? 'MANUAL' : 'AUTOMATIC'),
      row('STEER ASSIST', 'assist', ['ON', 'OFF'], s.assist ? 'ON' : 'OFF'),
      row('GRAPHICS', 'quality', ['PERFORMANCE', 'HIGH', 'ULTRA'], s.quality),
      row('SOUND', 'muted', ['ON', 'OFF'], s.muted ? 'OFF' : 'ON'),
    ].join('');
    this.el.menuBody.querySelectorAll('.seg').forEach((seg) => {
      seg.querySelectorAll('button').forEach((b) => (b.onclick = () => {
        seg.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b));
        const key = seg.dataset.key;
        const v = b.dataset.v;
        if (key === 'manual') s.manual = v === 'MANUAL';
        else if (key === 'assist') s.assist = v === 'ON';
        else if (key === 'muted') { g.setMuted(v === 'OFF'); return; }
        else if (key === 'quality') { s.quality = v; g.onQuality?.(v); }
        else s[key] = v;
        g.applySettings();
        $('#setupStatus').textContent = key === 'timeOfDay' || key === 'weather' ? 'ATMOSPHERE BLENDING LIVE…' : 'SETUP SAVED';
      }));
    });
    this._foot(`<span class="grow" id="setupStatus">CHANGES APPLY INSTANTLY</span><button class="btn cta" id="doneBtn">DONE <b>↗</b></button>`);
    $('#doneBtn').onclick = () => this.closeMenu();
  }

  _tab_pause() {
    const g = this.game;
    const cells = [
      ['SPEED', `${Math.round(g.speed * 3.6)} <small>KM/H</small>`],
      ['DISTANCE', `${(g.s / 1000).toFixed(2)} <small>KM</small>`],
      ['STYLE SCORE', Math.round(g.score).toLocaleString(), 'hi'],
      ['CAR CONDITION', `${Math.round(100 - g.damage)}%`],
      ['CLEAN PASSES', g.nearMisses],
      ['COLLISIONS', g.collisions],
    ];
    if (g.finishAt) cells.push(['EVENT TIME', fmtTime(g.time), 'hi'], ['PERSONAL BEST', fmtTime(g.records[g.mode])]);
    this.el.menuBody.innerHTML = `<div class="telemetry">${cells.map(([l, v, c]) => `<div><label>${l}</label><b class="${c || ''}">${v}</b></div>`).join('')}</div>`;
    this._foot(`<button class="btn" id="restartBtn">RESTART</button><span class="grow"></span><button class="btn cta" id="resumeBtn">RESUME <b>↗</b></button>`);
    $('#restartBtn').onclick = () => {
      if (g.mode === 'FREE DRIVE') { g.restart(); this.closeMenu(); }
      else this.launch(g.mode);
    };
    $('#resumeBtn').onclick = () => this.closeMenu();
  }

  showResults(r) {
    this._result = r;
    this.openMenu('results');
  }

  _tab_results() {
    const r = this._result;
    const g = this.game;
    const cells = [
      ['TIME', fmtTime(r.time), 'hi'],
      ['PERSONAL BEST', `${fmtTime(r.best)}${r.isBest ? ' ★' : ''}`],
      ...(r.rivals ? [['POSITION', `${r.place} / ${r.rivals + 1}`, r.place === 1 ? 'hi' : '']] : []),
      ['STYLE SCORE', Math.round(r.score).toLocaleString()],
      ['CLEAN PASSES', r.nearMisses],
      ['COLLISIONS', r.collisions],
    ];
    this.el.menuTitle.textContent = r.isBest ? 'NEW RECORD' : r.place === 1 && r.rivals ? 'VICTORY' : 'FINISH';
    this.el.menuEyebrow.textContent = `${r.mode} · COMPLETE`;
    this.el.menuBody.innerHTML = `<div class="telemetry">${cells.map(([l, v, c]) => `<div><label>${l}</label><b class="${c || ''}">${v}</b></div>`).join('')}</div>`;
    this._foot(`<button class="btn" id="evBtn">EVENTS</button><span class="grow"></span><button class="btn" id="freeBtn">FREE DRIVE</button><button class="btn cta" id="retryBtn">RETRY <b>↗</b></button>`);
    $('#retryBtn').onclick = () => this.launch(r.mode);
    $('#evBtn').onclick = () => this.showTab('events');
    $('#freeBtn').onclick = () => this.launch('FREE DRIVE');
    void g;
  }

  // ------------------------------------------------------------------ HUD
  toast(msg, kind = '') {
    const t = this.el.toast;
    t.textContent = msg;
    t.className = `toast on ${kind}`;
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => (t.className = `toast ${kind}`), 1300);
  }

  countdown(n) {
    const c = this.el.countdown;
    c.textContent = n === 0 ? 'GO' : String(n);
    c.classList.toggle('go', n === 0);
    c.classList.remove('pop');
    void c.offsetWidth;
    c.classList.add('pop');
  }

  onRestart(mode) {
    this._set('eventName', mode);
    this.el.eventTimer.textContent = '';
    this.cache.timer = '';
  }

  _set(key, value) {
    if (this.cache[key] === value) return;
    this.cache[key] = value;
    this.el[key].textContent = value;
  }

  _buildTach() {
    const svg = $('#tachSvg');
    const parts = [];
    const cx = 100;
    const cy = 100;
    const arc = (r, a0, a1) => {
      const p0 = [cx + r * Math.sin(a0), cy - r * Math.cos(a0)];
      const p1 = [cx + r * Math.sin(a1), cy - r * Math.cos(a1)];
      return `M${p0[0].toFixed(2)} ${p0[1].toFixed(2)} A${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p1[0].toFixed(2)} ${p1[1].toFixed(2)}`;
    };
    const A0 = (-135 * Math.PI) / 180;
    const A1 = (135 * Math.PI) / 180;
    const red = A0 + (A1 - A0) * (7 / 9);
    parts.push(`<circle cx="100" cy="100" r="94" fill="#081013" fill-opacity=".62" stroke="#ffffff18"/>`);
    parts.push(`<path d="${arc(86, A0, A1)}" stroke="#ffffff30" stroke-width="2" fill="none"/>`);
    parts.push(`<path d="${arc(86, red, A1)}" stroke="#ff5a45" stroke-width="4" fill="none"/>`);
    for (let i = 0; i <= 45; i++) {
      const a = A0 + ((A1 - A0) * i) / 45;
      const major = i % 5 === 0;
      const r0 = major ? 74 : 80;
      parts.push(`<line x1="${(cx + r0 * Math.sin(a)).toFixed(2)}" y1="${(cy - r0 * Math.cos(a)).toFixed(2)}" x2="${(cx + 86 * Math.sin(a)).toFixed(2)}" y2="${(cy - 86 * Math.cos(a)).toFixed(2)}" stroke="${a >= red ? '#ff5a45' : '#ffffff'}" stroke-opacity="${major ? 0.9 : 0.35}" stroke-width="${major ? 2 : 1}"/>`);
      if (major) {
        const rt = 63;
        parts.push(`<text x="${(cx + rt * Math.sin(a)).toFixed(2)}" y="${(cy - rt * Math.cos(a) + 3).toFixed(2)}" fill="#ffffffaa" font-size="8" font-family="Consolas,monospace" text-anchor="middle">${i / 5}</text>`);
      }
    }
    parts.push(`<text x="100" y="168" fill="#ffffff66" font-size="6.5" font-family="Consolas,monospace" letter-spacing="1.5" text-anchor="middle">RPM ×1000</text>`);
    svg.innerHTML = parts.join('');
  }

  hud(g, dt) {
    if (this.body.classList.contains('is-intro')) return;
    const kmh = Math.round(g.speed * 3.6);
    this._shownSpeed = (this._shownSpeed ?? kmh) + (kmh - (this._shownSpeed ?? kmh)) * Math.min(1, dt * 14);
    this._set('speed', String(Math.round(this._shownSpeed)));
    this._set('gear', String(g.gear));
    this._set('gearMode', g.settings.manual ? 'MANUAL' : 'AUTO');
    const rpmA = -135 + (Math.min(9000, g.displayRpm) / 9000) * 270;
    this.el.needle.style.transform = `rotate(${rpmA.toFixed(1)}deg)`;
    this.el.nitro.style.transform = `scaleX(${g.nitro.toFixed(3)})`;
    this.el.damage.style.transform = `scaleX(${(g.damage / 100).toFixed(3)})`;
    this._set('damageText', g.damage > 75 ? 'CRITICAL' : g.damage > 30 ? 'DAMAGED' : 'CLEAN');
    this._set('distance', (g.s / 1000).toFixed(2));
    this._set('score', Math.round(g.score).toLocaleString());
    const combo = g.combo > 1.05 ? `x${g.combo.toFixed(1)}` : 'x1';
    this._set('combo', combo);
    const comboOn = g.combo > 1.05;
    if (this.cache.comboOn !== comboOn) {
      this.cache.comboOn = comboOn;
      this.el.comboBox.classList.toggle('on', comboOn);
    }
    const s = g.settings;
    let info = `${s.timeOfDay} · ${s.weather}`;
    if (g.finishAt) {
      const left = Math.max(0, g.finishAt - g.s);
      info = `${(left / 1000).toFixed(2)} KM TO FINISH`;
      if (g.rivals.some((r) => r.active)) {
        const pos = 1 + g.rivals.filter((r) => r.active && r.s > g.s).length;
        info = `P${pos} / ${1 + g.rivals.filter((r) => r.active).length} · ${info}`;
      }
      this._set('eventTimer', fmtTime(g.time));
    } else this._set('eventTimer', '');
    this._set('eventInfo', info);
    this._set('eventName', g.mode);

    this._mapT -= dt;
    if (this._mapT <= 0) {
      this._mapT = 1 / 24;
      this._drawMini(g);
    }
  }

  _drawMini(g) {
    const ctx = this.mini;
    const W = 200;
    const scale = 0.32;
    ctx.save();
    ctx.clearRect(0, 0, W, W);
    ctx.beginPath();
    ctx.arc(100, 100, 99, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#1b2f26';
    ctx.fillRect(0, 0, W, W);
    const px = centerX(g.s) + g.lateral;
    const pz = g.s;
    const yaw = g.yaw || 0;
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    // world → minimap: forward up, -X (sea) to the right
    const tx = (x, z) => {
      const dx = x - px;
      const dz = z - pz;
      const lx = dx * cy - dz * sy;
      const lz = dx * sy + dz * cy;
      return [100 - lx * scale, 138 - lz * scale];
    };
    ctx.fillStyle = '#1f5a68';
    ctx.beginPath();
    let p = tx(centerX(pz - 200) - 48, pz - 200);
    ctx.moveTo(p[0], p[1]);
    for (let s = pz - 200; s <= pz + 500; s += 20) {
      p = tx(centerX(s) - 48, s);
      ctx.lineTo(p[0], p[1]);
    }
    ctx.lineTo(260, -60);
    ctx.lineTo(260, 260);
    ctx.fill();
    for (const [col, lw] of [['#e9e3c5', 9], ['#39423f', 6]]) {
      ctx.strokeStyle = col;
      ctx.lineWidth = lw;
      ctx.beginPath();
      for (let s = pz - 200; s <= pz + 500; s += 10) {
        p = tx(centerX(s), s);
        if (s === pz - 200) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      }
      ctx.stroke();
    }
    if (g.finishAt && g.finishAt - pz < 500) {
      p = tx(centerX(g.finishAt), g.finishAt);
      ctx.fillStyle = '#fff';
      ctx.fillRect(p[0] - 8, p[1] - 1.5, 16, 3);
    }
    ctx.fillStyle = '#e5e8e6';
    for (const t of g.traffic.cars) {
      if (!t.active || Math.abs(t.s - pz) > 400) continue;
      p = tx(centerX(t.s) + t.laneX, t.s);
      ctx.fillRect(p[0] - 1.5, p[1] - 2.5, 3, 5);
    }
    ctx.fillStyle = '#ff6a50';
    for (const r of g.rivals) {
      if (!r.active) continue;
      p = tx(centerX(r.s) + r.laneX, r.s);
      ctx.beginPath();
      ctx.arc(p[0], p[1], 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#c9fb61';
    ctx.beginPath();
    ctx.moveTo(100, 130);
    ctx.lineTo(106, 145);
    ctx.lineTo(100, 141);
    ctx.lineTo(94, 145);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}
