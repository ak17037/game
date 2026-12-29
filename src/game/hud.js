// Heads-up display. Free Roam: road map, street name and speedometer. Races: timing tower,
// lap and sector times with live delta, tyres, circuit map; aero and g-force panels if wanted;
// flags, start lights and race-control messages.
import { COMPOUNDS } from '../core/data.js';
import { formatTime, speedUnit } from '../core/store.js';

const $ = (root, sel) => root.querySelector(sel);
function setText(el, t) { if (el._t !== t) { el._t = t; el.textContent = t; } }
function setCls(el, c) { if (el._c !== c) { el._c = c; el.className = c; } }
// style and markup writes are cached too: an unchanged write still costs a style recalc
function setStyle(el, prop, v) { const k = '_s' + prop; if (el[k] !== v) { el[k] = v; el.style[prop] = v; } }
function setHTML(el, h) { if (el._h !== h) { el._h = h; el.innerHTML = h; } }
function tempColor(t, opt, win) {
  const d = t - opt;
  if (d < -win * 2) return '#5a8fd0';
  if (d < -win) return '#74b2dd';
  if (d <= win) return '#6cc07c';
  if (d <= win * 2) return '#f5b81c';
  return '#ee6a50';
}

export class HUD {
  constructor(root, race, settings, cityMap = null) {
    this.cityMap = cityMap; this.onMap = null;
    this.root = root;
    this.race = race;
    this.track = race.track;
    this.settings = settings;
    this.t = 0;
    this.slow = 0; this.fast = 0;
    // Free Roam shows where you are and how fast you go; a race adds timing, rivals and tyres.
    // The engineer's panels (aero, g-forces) are a setting.
    root.classList.toggle('roam', !!race.roam); root.classList.toggle('tele', !!settings.telemetry && !race.roam);
    root.innerHTML = `
      <div class="hud-tower" id="tower"><div class="tower-head"><span id="lapLabel">Lap</span><b id="lapCount">1/5</b></div><ol id="towerList"></ol></div>
      <div id="flag" class="flag"></div>
      <div class="hud-right">
        <div class="timing"><div class="t-now"><b id="lapTime">0:00.000</b><span id="delta" class="delta">--</span></div>
          <div class="sectors"><i id="s0"></i><i id="s1"></i><i id="s2"></i></div>
          <div class="t-row"><span>Last</span><b id="lastLap">--</b><span>Best</span><b id="bestLap">--</b></div></div>
        <div class="hud-map race-map"><canvas id="minimap" width="220" height="220"></canvas></div><div id="posBig" class="pos-big"></div>
      </div>
      <div class="hud-city"><div class="where"><b id="street"></b><span id="district"></span></div>
        <button type="button" class="city-map" id="cityMini" aria-label="Open the city map"><canvas></canvas><em>M</em></button>
        <div class="goal" id="goal"></div></div>
      <div class="hud-feed" id="feed" role="status"></div>
      <div class="hud-center">
        <div id="startLights" class="start-lights">${'<div class="sl-col"><i></i><i></i></div>'.repeat(5)}</div>
        <div id="banner" class="banner"></div>
        <div id="hint" class="hint"></div>
      </div>
      <div class="hud-left">
        <div class="panel tyres"><div class="p-title">Tyres <span id="compound" class="compound">M</span></div>
          <div class="car-outline">${[0, 1, 2, 3].map((i) => `<div class="tyre t${i}"><div class="tyre-fill" id="tf${i}"></div><span id="tt${i}">--</span><em id="tw${i}">100%</em></div>`).join('')}</div>
          <div class="p-foot">Brakes <span id="bt0">--</span> <span id="bt1">--</span></div></div>
        <div class="panel aero"><div class="p-title">Aero</div>
          <div class="kv"><span>Downforce</span><b id="aDf">0 kg</b></div>
          <div class="bar"><i id="aBal"></i></div>
          <div class="kv"><span id="aBalT">F 50%</span><span id="aRide">55/65 mm</span></div>
          <div class="kv"><span>Drag</span><b id="aDrag">0 N</b></div>
          <div class="kv"><span>Slipstream</span><b id="aTow">0%</b></div></div>
        <div class="panel gmeter"><canvas id="gcanvas" width="120" height="120"></canvas><div class="kv"><span id="gLat">0.0</span><span id="gLong">0.0</span></div></div>
      </div>
      <div class="hud-dash" id="dash">
        <div class="tags"><span id="drs" class="tag">DRS</span><span id="abs" class="tag">ABS</span><span id="tc" class="tag">TC</span><span id="pitLim" class="tag">Pit</span></div>
        <div class="dash-main"><div class="gear" id="gear">N</div><div class="speed"><b id="speed">0</b><span id="unit">km/h</span></div></div>
        <div class="rpm-bar"><i id="rpmFill"></i><em id="rpmRed"></em></div>
        <div class="dash-foot"><span id="camName"></span><span class="fuel">Fuel <b id="fuel">--</b></span><span class="fuel">Bias <b id="bb">57%</b></span><span id="pen" class="pen"></span><span id="dmg"></span></div>
      </div>
      <div id="fps" class="fps"></div>`;
    this.el = {};
    for (const id of ['lapCount', 'lapLabel', 'towerList', 'lapTime', 'delta', 's0', 's1', 's2', 'lastLap', 'bestLap', 'flag', 'feed', 'startLights', 'banner', 'hint', 'compound', 'aDf', 'aBal', 'aBalT', 'aRide', 'aDrag', 'aTow', 'gLat', 'gLong', 'dash', 'speed', 'unit', 'gear', 'rpmFill', 'rpmRed', 'drs', 'abs', 'tc', 'pitLim', 'fuel', 'bb', 'camName', 'pen', 'dmg', 'fps', 'posBig', 'street', 'district', 'goal'])
      this.el[id] = $(root, '#' + id);
    for (let i = 0; i < 4; i++) { this.el['tf' + i] = $(root, '#tf' + i); this.el['tt' + i] = $(root, '#tt' + i); this.el['tw' + i] = $(root, '#tw' + i); }
    this.el.bt0 = $(root, '#bt0'); this.el.bt1 = $(root, '#bt1');
    this.lightCols = Array.from(this.el.startLights.children);
    this.map = $(root, '#minimap');
    this.g = $(root, '#gcanvas');
    this.gTrail = new Float32Array(40); this.gAt = 0; // the last 20 points, overwritten in turn
    // small pictures, drawn by the processor: the graphics card has better things to do
    this.gx = this.g.getContext('2d', { willReadFrequently: true }); this.mapG = this.map.getContext('2d', { willReadFrequently: true });
    this.msgSeen = 0;
    this.bannerT = 0;
    if (race.roam) this.miniMap(); else this.buildMap();
    const p = race.player.vehicle;
    const red = p.p.engine.redline, lim = p.p.engine.limiter;
    this.el.rpmRed.style.left = (red / (lim + 300) * 100) + '%';
    setText(this.el.unit, settings.units === 'mph' ? 'mph' : 'km/h');
    this.towerRows = [];
    if (race.timeTrial) $(root, '#tower').classList.add('hidden');
  }

  // Free Roam: the small map (map/cityMap.js draws it); a click opens the large one
  miniMap() {
    const el = $(this.root, '#cityMini'), c = this.mini = $(el, 'canvas'), dpr = Math.min(1.5, window.devicePixelRatio || 1); this.miniK = dpr; c.width = Math.round(300 * dpr); c.height = Math.round(190 * dpr); this.miniG = c.getContext('2d', { willReadFrequently: true });
    el.addEventListener('click', () => { el.blur(); this.onMap?.(); });
  }

  buildMap() {
    const tr = this.track, c = this.map, W = c.width;
    const b = tr.bounds, pad = 14;
    const scale = (W - pad * 2) / b.size;
    this.mx = (x) => pad + (b.cx - x) * scale + (W - pad * 2) / 2; // +x is the driver's left
    this.mz = (z) => pad + (b.cz - z) * scale + (W - pad * 2) / 2; // +z up
    const off = document.createElement('canvas'); off.width = W; off.height = W;
    const g = off.getContext('2d');
    g.lineJoin = 'round'; g.lineCap = 'round';
    const path = (lat) => {
      g.beginPath();
      for (let i = 0; i <= tr.N; i += 2) {
        const k = i % tr.N;
        const x = tr.px[k] + tr.nx[k] * lat, z = tr.pz[k] + tr.nz[k] * lat;
        if (i === 0) g.moveTo(this.mx(x), this.mz(z)); else g.lineTo(this.mx(x), this.mz(z));
      }
      g.closePath();
    };
    g.strokeStyle = 'rgba(0,0,0,0.55)'; g.lineWidth = 9; path(0); g.stroke();
    g.strokeStyle = 'rgba(235,240,245,0.85)'; g.lineWidth = 4.5; path(0); g.stroke();
    // DRS zones
    g.strokeStyle = '#f3f0e7'; g.lineWidth = 4.5;
    for (const z of tr.drsZones) {
      g.beginPath();
      const i0 = Math.round(z.start / tr.ds), len = Math.round(((z.end - z.start + tr.length) % tr.length) / tr.ds);
      for (let n = 0; n <= len; n += 2) { const k = tr.wrap(i0 + n); const X = this.mx(tr.px[k]), Z = this.mz(tr.pz[k]); n ? g.lineTo(X, Z) : g.moveTo(X, Z); }
      g.stroke();
    }
    // start line
    const s0 = 0;
    g.strokeStyle = '#fff'; g.lineWidth = 2;
    g.beginPath();
    g.moveTo(this.mx(tr.px[s0] + tr.nx[s0] * 14), this.mz(tr.pz[s0] + tr.nz[s0] * 14));
    g.lineTo(this.mx(tr.px[s0] - tr.nx[s0] * 14), this.mz(tr.pz[s0] - tr.nz[s0] * 14));
    g.stroke();
    this.mapBg = off;
  }

  drawMap() {
    const c = this.map, g = this.mapG, race = this.race, tr = this.track;
    g.clearRect(0, 0, c.width, c.height);
    g.drawImage(this.mapBg, 0, 0);
    // yellow sectors
    for (let k = 0; k < 3; k++) {
      if (race.sectorYellow[k] <= 0) continue;
      g.strokeStyle = '#f5b81c'; g.lineWidth = 4.5; g.beginPath();
      const a = Math.round(tr.sectors[k] / tr.ds), bEnd = Math.round((k < 2 ? tr.sectors[k + 1] : tr.length) / tr.ds);
      for (let i = a; i <= bEnd; i += 2) { const q = tr.wrap(i); const X = this.mx(tr.px[q]), Z = this.mz(tr.pz[q]); i === a ? g.moveTo(X, Z) : g.lineTo(X, Z); }
      g.stroke();
    }
    for (const e of race.entries) {
      if (e.isPlayer) continue;
      const v = e.vehicle;
      g.fillStyle = e.color; g.strokeStyle = 'rgba(0,0,0,0.8)'; g.lineWidth = 1.5;
      g.beginPath(); g.arc(this.mx(v.x), this.mz(v.z), 3.6, 0, Math.PI * 2); g.fill(); g.stroke();
    }
    const v = race.player.vehicle;
    const X = this.mx(v.x), Z = this.mz(v.z);
    g.save(); g.translate(X, Z); g.rotate(-v.yaw);
    g.fillStyle = '#ee6a50'; g.strokeStyle = '#fff'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -7); g.lineTo(5, 5); g.lineTo(-5, 5); g.closePath(); g.fill(); g.stroke();
    g.restore();
  }

  drawG(v) {
    const c = this.g, g = this.gx, W = c.width, R = W / 2 - 6;
    g.clearRect(0, 0, W, W);
    g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 1;
    for (const r of [1, 2, 3]) { g.beginPath(); g.arc(W / 2, W / 2, R * r / 3, 0, Math.PI * 2); g.stroke(); }
    g.beginPath(); g.moveTo(W / 2, 4); g.lineTo(W / 2, W - 4); g.moveTo(4, W / 2); g.lineTo(W - 4, W / 2); g.stroke();
    // +lat (left) shown to the left: the dot moves the way the body is pushed
    const gx = W / 2 + Math.max(-3, Math.min(3, v.gLat)) / 3 * R;
    const gy = W / 2 + Math.max(-3, Math.min(3, v.gLong)) / 3 * R;
    const T = this.gTrail, k0 = this.gAt++ % 20; T[k0 * 2] = gx; T[k0 * 2 + 1] = gy;
    g.strokeStyle = 'rgba(243,240,231,0.35)'; g.lineWidth = 2; g.beginPath();
    for (let n = Math.min(20, this.gAt), k = 0; k < n; k++) { const j = (this.gAt - n + k) % 20; if (k) g.lineTo(T[j * 2], T[j * 2 + 1]); else g.moveTo(T[j * 2], T[j * 2 + 1]); } g.stroke();
    g.fillStyle = '#f3f0e7'; g.beginPath(); g.arc(gx, gy, 5, 0, Math.PI * 2); g.fill();
  }

  // live delta against the personal best lap trace (position -> time)
  delta(e) {
    const best = e.bestTelemetry;
    if (!best || best.length < 3) return null;
    const lapPos = e.dist - (e.nextLine - this.track.length);
    if (lapPos < 0) return null;
    let k = Math.min(best.length - 2, Math.max(0, Math.floor(lapPos / 10)));
    while (k > 0 && best[k][0] > lapPos) k--;
    while (k < best.length - 2 && best[k + 1][0] <= lapPos) k++;
    const a = best[k], b = best[k + 1];
    const f = Math.max(0, Math.min(1, (lapPos - a[0]) / Math.max(1, b[0] - a[0])));
    const tBest = a[4] + (b[4] - a[4]) * f;
    return (this.race.time - e.lapStart) - tBest;
  }

  showBanner(text, cls = '', time = 2.2) {
    this.el.banner.innerHTML = text;
    setCls(this.el.banner, 'banner show ' + cls);
    this.bannerT = time;
  }

  update(dt, extra = {}) {
    const race = this.race, e = race.player, v = e.vehicle, s = this.settings;
    this.t += dt;
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) setCls(this.el.banner, 'banner'); }
    // start lights: at once, they decide the start
    if (race.phase === 'lights' || race.phase === 'grid') {
      setCls(this.el.startLights, 'start-lights show');
      for (let k = 0; k < this.lightCols.length; k++) setCls(this.lightCols[k], k < race.lights ? 'sl-col on' : 'sl-col');
    } else if (this.el.startLights._c === 'start-lights show') {
      for (const col of this.lightCols) setCls(col, 'sl-col');
      this.lightsHide = (this.lightsHide || 0) + dt;
      if (this.lightsHide > 0.9) { setCls(this.el.startLights, 'start-lights'); this.lightsHide = 0; }
    }
    // ---------------------------------------------------- fast (20 Hz)
    // Every change makes the browser paint the panels again, on the thread that also
    // feeds the graphics card. Faster than this no figure can be read anyway.
    this.fast -= dt; this.slow -= dt;
    if (this.fast > 0) return;
    this.fast = Math.max(0, this.fast + 1 / 20);
    const spd = Math.round(speedUnit(v.speed, s.units));
    setText(this.el.speed, String(spd));
    const gear = v.shiftTimer > 0 ? v.targetGear : v.gear;
    setText(this.el.gear, gear === -1 ? 'R' : gear === 0 ? 'N' : String(gear));
    const eng = v.p.engine;
    const rpmMax = eng.limiter + 300;
    setStyle(this.el.rpmFill, 'transform', `scaleX(${Math.min(1, v.rpm / rpmMax).toFixed(2)})`);
    // the last part of the rev range turns the bar amber, the limit makes it blink
    const start = eng.redline * 0.86, late = !v.p.ev && v.rpm > start, over = !v.p.ev && v.rpm >= eng.redline * 0.985;
    setCls(this.el.dash, 'hud-dash' + (over && Math.floor(this.t * 12) % 2 ? ' limit' : late ? ' late' : ''));
    if (race.roam) this.cityMap.small(this.miniG, this.mini.width, this.mini.height, this.miniK);

    // lap time and delta
    const lapT = race.phase === 'green' || race.phase === 'chequered' ? Math.max(0, race.time - e.lapStart) : 0;
    setText(this.el.lapTime, e.finished ? formatTime(e.lastLap) : formatTime(lapT));
    // ---------------------------------------------------- slow (10 Hz: every second time)
    if (this.slow > 0) return;
    this.slow = 1 / 11;
    if (race.roam) this.trip(e, v); // no laps to count
    // lap counter
    else if (race.timeTrial) { setText(this.el.lapLabel, 'Lap'); setText(this.el.lapCount, String(Math.max(1, e.lap + 1))); }
    else setText(this.el.lapCount, `${Math.min(race.laps, e.lap + 1)}/${race.laps}`);
    // delta
    const d = race.roam ? null : this.delta(e);
    if (race.roam) { /* nothing to compare with */ } else if (d == null || race.phase !== 'green') { setText(this.el.delta, '--'); setCls(this.el.delta, 'delta'); }
    else { setText(this.el.delta, (d >= 0 ? '+' : '−') + Math.abs(d).toFixed(2)); setCls(this.el.delta, 'delta ' + (d >= 0 ? 'slower' : 'faster') + (e.lapValid ? '' : ' invalid')); }
    // sectors
    for (let k = 0; k < 3; k++) {
      const done = e.sectorColors && (k < e.sector || (e.sector === 0 && e.lap > 0 && race.time - e.lapStart < 4));
      setCls(this.el['s' + k], done ? (e.sectorColors[k] || 'yellow') : k === e.sector ? 'live' : '');
    }
    if (!race.roam) { setText(this.el.lastLap, e.lastLap != null ? formatTime(e.lastLap) : '--'); setText(this.el.bestLap, e.bestLap != null ? formatTime(e.bestLap) : '--'); }
    // position
    if (!race.timeTrial) setHTML(this.el.posBig, `<b>${e.position}</b><span>/${race.entries.length}</span>`);
    else if (!race.roam) setHTML(this.el.posBig, e.lapValid ? '' : '<span class="bad">Lap not valid</span>');
    // tower
    if (!race.timeTrial) this.updateTower();
    // flags
    let flag = '', flagCls = 'flag';
    if (race.phase === 'chequered' || e.finished) { flag = 'Chequered flag'; flagCls += ' show chequered'; }
    else if (e.yellow) { flag = 'Yellow flag: no overtaking'; flagCls += ' show yellow'; }
    else if (e.blue) { flag = 'Blue flag: let them pass'; flagCls += ' show blue'; }
    else if (e.bwFlag && race.wallTime - e.bwFlag < 6) { flag = 'Track limits: last warning'; flagCls += ' show bw'; }
    else if (e.pitState) { flag = e.pitState === 'stopped' ? `Pit stop ${Math.max(0, e.pitTimer).toFixed(1)} s` : 'Pit lane: 80 km/h'; flagCls += ' show pit'; }
    else if (e.pitRequested) { flag = 'Pit this lap'; flagCls += ' show pit'; }
    else if (race.phase === 'grid') { flag = 'Wait for the lights'; flagCls += ' show info'; }
    setText(this.el.flag, flag); setCls(this.el.flag, flagCls);
    // messages
    this.updateFeed();
    // tyres
    const comp = v.p.compound;
    setText(this.el.compound, comp.name[0]);
    setStyle(this.el.compound, 'background', comp.color);
    v.wheels.forEach((w, i) => {
      setStyle(this.el['tf' + i], 'background', tempColor(w.temp, comp.tOpt, comp.window));
      setStyle(this.el['tf' + i], 'transform', `scaleY(${(1 - w.wear * 0.9).toFixed(2)})`);
      setText(this.el['tt' + i], Math.round(w.temp) + '°');
      setText(this.el['tw' + i], Math.round((1 - w.wear) * 100) + '%');
    });
    for (let k = 0; k < 2; k++) {
      const t = v.brakeTemp[k];
      setText(this.el['bt' + k], Math.round(t) + '°');
      setStyle(this.el['bt' + k], 'color', t > 780 ? '#ee6a50' : t > 600 ? '#f5b81c' : t < 150 ? '#74b2dd' : '#f3f0e7');
    }
    // aero
    const df = (v.downforceF + v.downforceR) / 9.81;
    setText(this.el.aDf, `${Math.round(df)} kg`);
    const bal = v.downforceF / Math.max(1, v.downforceF + v.downforceR);
    setStyle(this.el.aBal, 'left', (bal * 100).toFixed(1) + '%');
    setText(this.el.aBalT, `F ${(bal * 100).toFixed(1)}%`);
    setText(this.el.aRide, `${Math.round(v.rideHF * 1000)}/${Math.round(v.rideHR * 1000)} mm`);
    setText(this.el.aDrag, `${(v.drag / 1000).toFixed(2)} kN`);
    setText(this.el.aTow, `${Math.round(v.tow * 100)}%`);
    setText(this.el.gLat, `Side ${Math.abs(v.gLat).toFixed(2)}g`);
    setText(this.el.gLong, `Long ${v.gLong.toFixed(2)}g`);
    // tags
    setCls(this.el.drs, 'tag' + (v.drsOpen ? ' active' : v.drsAvailable ? ' ready' : e.drsEligible && race.drsEnabled ? ' armed' : ''));
    setCls(this.el.abs, 'tag' + (!v.opts.abs ? ' off' : v.absActive ? ' active-y' : ''));
    setCls(this.el.tc, 'tag' + (!v.opts.tc && !v.opts.esc ? ' off' : v.tcActive || v.escActive ? ' active-y' : ''));
    setCls(this.el.pitLim, 'tag' + (e.pitState ? ' active-y' : ' hidden'));
    if (race.rules.fuel && v.p.fuel0 > 0) {
      const perLap = e.lap > 0 ? (v.p.fuel0 - v.fuel) / e.lap : null;
      setText(this.el.fuel, `${(v.fuel / 0.74).toFixed(1)} L${perLap > 0.05 ? ` · ${(v.fuel / perLap).toFixed(1)} laps` : ''}`);
    } else setText(this.el.fuel, 'off');
    setText(this.el.bb, `${Math.round(v.p.bias * 100)}%`);
    setText(this.el.camName, extra.camera || '');
    setText(this.el.pen, e.penalties ? `+${e.penalties} s penalty` : e.warnings ? `Strikes ${Math.min(e.warnings, 3)}/3` : '');
    const dmg = v.totalDamage();
    setText(this.el.dmg, dmg > 0.03 ? `Damage ${Math.round(dmg * 100)}%` : '');
    setText(this.el.fps, (s.showFps || extra.stats) && extra.fps ? `${extra.fps} FPS · ${extra.quality || ""} ${extra.res || 100}%${extra.stats ? `\n${extra.stats}` : ''}` : '');
    if (!race.roam) this.drawMap();
    if (s.telemetry && !race.roam) this.drawG(v);
    // hint
    let hint = '';
    if (race.phase === 'grid' || race.phase === 'lights') hint = 'Hold <kbd>S</kbd> and <kbd>W</kbd>. Let go of <kbd>S</kbd> when the lights go out';
    else if (e.offExcursion) hint = 'All four wheels off the track';
    if (this.el.hint._h !== hint) { this.el.hint._h = hint; this.el.hint.innerHTML = hint; }
  }

  // Free Roam: the street, the part of town, and how far the destination is
  trip(e, v) {
    const M = this.cityMap, q = this.track.project(v.x, v.z, v.q.i, this.q ??= {}), on = Math.abs(q.lat) < this.track.half[q.i] + 5;
    if (on) this.name = M.places.street(q.i); setText(this.el.street, this.name || ''); setText(this.el.district, M.places.district(v.x, v.z)); setHTML(this.el.goal, M.goal ? `<span>${M.goal.name}</span><b>${M.left}</b>` : '');
  }

  updateTower() {
    const race = this.race, list = this.el.towerList, order = race.order || race.entries;
    while (this.towerRows.length < order.length) {
      const li = document.createElement('li');
      li.innerHTML = '<span class="tw-pos"></span><i class="tw-col"></i><span class="tw-code"></span><span class="tw-tyre"></span><span class="tw-gap"></span>';
      list.appendChild(li);
      this.towerRows.push({ li, p: li.children[0], c: li.children[1], code: li.children[2], tyre: li.children[3], gap: li.children[4] });
    }
    order.forEach((e, k) => {
      const r = this.towerRows[k];
      setText(r.p, String(k + 1));
      setStyle(r.c, 'background', e.color);
      setText(r.code, e.code);
      const comp = COMPOUNDS[e.compound];
      setText(r.tyre, comp ? comp.name[0] : '');
      if (r.tyre._col !== e.compound) { r.tyre._col = e.compound; r.tyre.style.borderColor = comp ? comp.color : '#fff'; r.tyre.style.color = comp ? comp.color : '#fff'; }
      let gap;
      if (k === 0) gap = e.finished ? 'FIN' : 'Leader';
      else if (e.pitState) gap = 'PIT';
      else {
        const ahead = order[k - 1];
        if (ahead.lap > e.lap + (ahead.dist - e.dist > this.track.length ? 1 : 0) && ahead.dist - e.dist > this.track.length) gap = '+1 lap';
        else gap = '+' + race.gapBetween(ahead, e).toFixed(1);
      }
      if (e.finished && k > 0) gap = e.dnfTime ? 'DNF' : 'FIN';
      setText(r.gap, gap);
      setCls(r.li, (e.isPlayer ? 'me' : '') + (race.bestLap && race.bestLap.entry === e ? ' fl' : '') + (e.penalties ? ' pen' : ''));
    });
  }

  updateFeed() {
    const msgs = this.race.messages;
    const now = this.race.wallTime;
    const recent = msgs.filter((m) => now - m.t < 6 && m.text !== this.el.flag._t).slice(-4);
    const html = recent.map((m) => `<div class="msg ${m.type}">${m.text}</div>`).join('');
    if (this.el.feed._h !== html) { this.el.feed._h = html; this.el.feed.innerHTML = html; }
  }
}
