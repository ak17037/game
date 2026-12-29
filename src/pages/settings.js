// Settings: graphics, camera, driving assists, controls, audio and data.
import { load, save, resetAll } from '../core/store.js';
import { mountNav, $, h, segmented, toggle, slider, field, toast } from '../ui/ui.js';
import { detectGPU, resolveQuality } from '../render/gpu.js';

mountNav('settings');
const d = load();
const S = d.settings;
const app = $('#app');
app.innerHTML = `
  <div class="page-head"><h1>Settings</h1></div>
  <div class="settings"><nav class="toc" aria-label="Sections"><a href="#gfx">Graphics</a><a href="#assists">Driving assists</a><a href="#view">Camera and HUD</a><a href="#ctrl">Controls</a><a href="#audio">Audio</a><a href="#data">Save data</a></nav><div class="grid">
    <section class="card" id="gfx"><div class="card-title"><h2>Graphics</h2></div></section>
    <section class="card" id="assists"><div class="card-title"><h2>Driving assists</h2></div></section>
    <section class="card" id="view"><div class="card-title"><h2>Camera &amp; HUD</h2></div></section>
    <section class="card" id="ctrl"><div class="card-title"><h2>Controls</h2></div></section>
    <section class="card" id="audio"><div class="card-title"><h2>Audio</h2></div></section>
    <section class="card" id="data"><div class="card-title"><h2>Save data</h2></div></section>
  </div></div>`;

let t = 0;
const commit = () => { clearTimeout(t); t = setTimeout(() => { save(d); toast('Settings saved'); }, 300); };
const set = (k) => (v) => { S[k] = v; commit(); };

const gfx = $('#gfx');
const gpu = detectGPU();
const PRESET_NAME = { low: 'Low', medium: 'Medium', high: 'High', ultra: 'Ultra' };
const gpuHint = h('<div class="hint" style="margin:-8px 0 16px"></div>');
const showGpu = () => {
  const used = resolveQuality(S.quality, S.gpu);
  let msg = `In use: <b>${gpu.name.replace(/[<>&"]/g, "")}</b> (${gpu.kind === 'integrated' ? 'integrated' : gpu.kind === 'software' ? 'software' : 'dedicated'}). Races run at <b>${PRESET_NAME[used]}</b>.`;
  if (S.gpu === 'dedicated' && gpu.kind !== 'dedicated') {
    msg += ' <span style="color:var(--warn,#f5b81c)">Your browser is drawing with the integrated chip, so the RTX settings will run slowly. In Windows Settings → System → Display → Graphics, set your browser to <b>High performance</b>, then restart it.</span>';
  }
  gpuHint.innerHTML = msg;
};
gfx.append(field('Graphics card', segmented([{ value: 'auto', label: 'Auto-detect' }, { value: 'integrated', label: 'Intel / integrated' }, { value: 'dedicated', label: 'NVIDIA RTX / dedicated' }], S.gpu || 'auto', (v) => { S.gpu = v; showGpu(); commit(); })));
gfx.append(gpuHint);
gfx.append(field('Quality preset', segmented([{ value: 'auto', label: 'Auto' }, { value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }, { value: 'ultra', label: 'Ultra' }], S.quality, (v) => { S.quality = v; showGpu(); commit(); })));
gfx.append(h('<div class="hint" style="margin:-8px 0 16px">Auto: a short speed test of your graphics card picks the preset, and measured frame times correct it after a race. If you choose a card above, Intel means Medium and RTX means Ultra.<br><b>Low</b>: no shadows, flat road, simple water. <b>Medium</b>: three-range sun shadows, road relief near the car, live car reflections and door mirrors, sun rays, steam. <b>High</b>: sharper shadows, 4× edge smoothing, ambient occlusion, deeper road and wall relief, reflecting water and puddles with ripples, motion blur, heat haze, depth of field. <b>Ultra</b>: the same at full size, longer view and sharper pixels.</div>'));
showGpu();
gfx.append(field('Scenery density', segmented([{ value: 'low', label: 'Low' }, { value: 'normal', label: 'Normal' }, { value: 'high', label: 'High' }], S.sceneryDensity || 'normal', set('sceneryDensity'))));
gfx.append(field('Scenery distance', segmented([{ value: 'near', label: 'Near' }, { value: 'normal', label: 'Normal' }, { value: 'far', label: 'Far' }], S.sceneryDistance || 'normal', set('sceneryDistance'))));
gfx.append(h('<div class="hint" style="margin:-8px 0 16px">How many trees, plants and garden details line the circuit, and how far away streets are built. Both scale the quality preset above.</div>'));
const LIFE = [{ value: 'off', label: 'Off' }, { value: 'few', label: 'Few' }, { value: 'normal', label: 'Normal' }, { value: 'many', label: 'Many' }];
gfx.append(field('Traffic', segmented(LIFE, S.traffic || 'normal', set('traffic'))));
gfx.append(field('Pedestrians', segmented(LIFE, S.people || 'normal', set('people'))));
gfx.append(h('<div class="hint" style="margin:-8px 0 16px">Free Roam: other cars on the streets and people on the pavements. The numbers grow with the quality preset; Many needs a faster graphics card.</div>'));
gfx.append(toggle('Dynamic resolution', 'Lowers the render resolution for a moment when the frame rate drops, so driving stays smooth.', S.dynamicRes !== false, set('dynamicRes')));
gfx.append(toggle('Steady frame pacing', 'On screens faster than 75 Hz: an even 60 frames per second while the graphics card cannot keep up with the screen, instead of an uneven mix. Off: as many frames as possible.', S.pacing !== false, set('pacing')));
gfx.append(slider({ label: 'Resolution scale', min: 0.5, max: 1, step: 0.05, value: S.resolution, format: (v) => `${Math.round(v * 100)}%`, onInput: set('resolution') }).el);
gfx.append(slider({ label: 'Sharpness', min: 0, max: 1, step: 0.05, value: S.sharpness ?? 0.5, format: (v) => (v < 0.02 ? 'Off' : `${Math.round(v * 100)}%`), onInput: set('sharpness') }).el);
gfx.append(h('<div class="hint" style="margin:-8px 0 16px">Finer textures and stronger sharpening of the finished picture. 50% suits most screens; lower it if edges look harsh or shimmer.</div>'));
gfx.append(toggle('Photographed surfaces', 'Medium and up: road, ground and walls from scans of real materials. Off: generated patterns.', S.scans !== false, set('scans')));
gfx.append(toggle('Window interiors', 'High and Ultra: rooms behind the windows of nearby buildings.', S.interiors !== false, set('interiors')));
gfx.append(toggle('Shadows', 'Sun shadows from cars, barriers, buildings, trees and street furniture.', S.shadows, set('shadows')));
gfx.append(toggle('Car reflections', 'Paint, glass and carbon mirror the scenery around the car. Off: a fixed sky.', S.reflections !== false, set('reflections')));
gfx.append(toggle('Working mirrors', 'The door mirrors show the road and rivals behind you. Off on the Low preset.', S.mirrors !== false, set('mirrors')));
gfx.append(toggle('Ambient occlusion', 'High and Ultra: darkens creases, wheel arches and where objects meet the ground.', S.ao !== false, set('ao')));
gfx.append(toggle('Bloom', 'Glow on lights, brake discs and the sun.', S.bloom, set('bloom')));
gfx.append(toggle('Sun rays', 'Shafts of light through trees and between buildings when the sun is low.', S.rays !== false, set('rays')));
gfx.append(toggle('Heat haze', 'High and Ultra: shimmer behind exhausts and over hot asphalt.', S.haze !== false, set('haze')));
const blurField = field('Motion blur', segmented([{ value: 'auto', label: 'Auto' }, { value: 'on', label: 'On' }, { value: 'off', label: 'Off' }], S.objectBlur === false ? 'off' : S.objectBlur === true ? 'auto' : S.objectBlur || 'auto', set('objectBlur'))); blurField.style.marginTop = '16px'; gfx.append(blurField);
gfx.append(h('<div class="hint" style="margin:-8px 0 16px">Spinning wheels and passing cars blur by how they move; the road stays sharp. Auto: High and Ultra only. On: also on Low and Medium, where it costs frames.</div>'));
gfx.append(toggle('Exhaust flames', 'Bangs on lifting off and on fast upshifts, anti-lag on the race cars. High and Ultra: they light up the road.', S.flames !== false, set('flames')));
gfx.append(toggle('Depth of field', 'High and Ultra: the TV camera softens what is out of focus. Photo mode always has it.', S.dof !== false, set('dof')));
gfx.append(toggle('Camera blur', 'A light blur of the scenery at speed. Off: only what moves by itself is blurred.', S.motionBlur, set('motionBlur')));
gfx.append(toggle('Particles', 'Tyre smoke, dust, spray and sparks.', S.particles, set('particles')));

const as = $('#assists');
as.append(field('Physics', segmented([{ value: 'simple', label: 'Simple' }, { value: 'real', label: 'Real' }], S.physics === 'real' ? 'real' : 'simple', set('physics'))));
as.append(h('<div class="hint" style="margin:-8px 0 16px">Simple: the car goes where you point it, cannot spin, and the handbrake (Space) starts a drift you steer with the arrow keys. Real: the full tyre, weight-transfer and aero model, where too much steering, throttle or brake makes the car slide. Also switchable from the pause menu.</div>'));
as.append(field('Handling', segmented([{ value: 'simulation', label: 'Simulation' }, { value: 'sport', label: 'Sport' }, { value: 'arcade', label: 'Arcade' }], S.handling || 'sport', set('handling'))));
as.append(h('<div class="hint" style="margin:-8px 0 16px">Simulation uses the plain tyre model. Sport adds 12% grip and Arcade 26%, so the car turns tighter and slides less.</div>'));
as.append(toggle('ABS', 'Releases brake pressure before the tyres lock.', S.abs, set('abs')));
as.append(toggle('Traction control', 'Trims engine torque when the driven wheels spin.', S.tc, set('tc')));
as.append(toggle('Stability control', 'Brakes individual wheels and trims power when the car starts to spin.', S.stability !== false, set('stability')));
as.append(toggle('Steering assist', 'Limits lock to the peak-grip slip angle and helps catch slides.', S.steeringAid, set('steeringAid')));
as.append(toggle('Automatic gearbox', 'Shifts at the redline and on braking. Off: E / Q to shift.', S.autoGears, set('autoGears')));
as.append(toggle('Automatic DRS', 'Opens the rear-wing flap when DRS is available and you are flat out.', S.autoDrs, set('autoDrs')));
as.append(field('Racing line', segmented([{ value: 'off', label: 'Off' }, { value: 'braking', label: 'Braking zones' }, { value: 'full', label: 'Full line' }], S.racingLine, set('racingLine'))));

const vw = $('#view');
vw.append(field('Default camera', segmented([{ value: 'chase', label: 'Chase' }, { value: 'far', label: 'Far' }, { value: 'bonnet', label: 'Bonnet' }, { value: 'cockpit', label: 'Cockpit' }, { value: 'tv', label: 'TV' }], S.camera, set('camera'))));
vw.append(slider({ label: 'Field of view', min: 50, max: 85, value: S.fov, format: (v) => `${v}°`, onInput: set('fov') }).el);
vw.append(slider({ label: 'Cockpit field of view', min: 55, max: 95, value: S.cockpitFov ?? 75, format: (v) => `${v}°`, onInput: set('cockpitFov') }).el);
vw.append(slider({ label: 'Camera shake', min: 0, max: 1, step: 0.05, value: S.shake, format: (v) => `${Math.round(v * 100)}%`, onInput: set('shake') }).el);
vw.append(field('Units', segmented([{ value: 'kmh', label: 'km/h' }, { value: 'mph', label: 'mph' }], S.units, set('units'))));
vw.append(toggle('Telemetry panels', 'Aero loads and a g-force meter beside the tyres in races.', S.telemetry, set('telemetry')));
vw.append(toggle('Show FPS', 'Frame-rate counter at the bottom of the screen.', S.showFps, set('showFps')));
vw.append(toggle('Rendering statistics', 'Adds visible chunks, instances, draw calls and triangles to the counter. Press I during a race to switch it.', S.showStats, set('showStats')));

const ct = $('#ctrl');
ct.append(slider({ label: 'Steering sensitivity', min: 0.5, max: 1.6, step: 0.05, value: S.sensitivity, format: (v) => `${v.toFixed(2)}×`, onInput: set('sensitivity') }).el);
ct.append(slider({ label: 'Gamepad dead zone', min: 0, max: 0.3, step: 0.01, value: S.deadzone, format: (v) => `${Math.round(v * 100)}%`, onInput: set('deadzone') }).el);
ct.append(slider({ label: 'Analog steering curve', min: 1, max: 2.5, step: 0.1, value: S.steerCurve ?? 1.5, format: (v) => (v <= 1.05 ? 'Linear (wheel)' : `${v.toFixed(1)} (finer near centre)`), onInput: set('steerCurve') }).el);
ct.append(toggle('Controller vibration', 'Rumble on kerbs, grass, gravel, wheelspin and impacts.', S.rumble !== false, set('rumble')));
ct.append(padPanel());
ct.append(h(`<div class="keys">
  <div><span>Throttle</span><span><kbd>W</kbd> <kbd>↑</kbd> · RT</span></div>
  <div><span>Brake / reverse</span><span><kbd>S</kbd> <kbd>↓</kbd> · LT</span></div>
  <div><span>Steer</span><span><kbd>A</kbd><kbd>D</kbd> · stick / wheel</span></div>
  <div><span>Handbrake</span><span><kbd>Space</kbd> · B</span></div>
  <div><span>Shift up / down</span><span><kbd>E</kbd><kbd>Q</kbd> · RB/LB</span></div>
  <div><span>DRS</span><span><kbd>F</kbd> · X</span></div>
  <div><span>Pit request</span><span><kbd>P</kbd> · A</span></div>
  <div><span>Camera</span><span><kbd>C</kbd> · Y</span></div>
  <div><span>City map (Free Roam)</span><kbd>M</kbd></div>
  <div><span>Look back</span><span><kbd>B</kbd> · L3</span></div>
  <div><span>Recover car</span><span><kbd>R</kbd> · Back</span></div>
  <div><span>Standings tower</span><kbd>Tab</kbd></div>
  <div><span>Mute all / music</span><span><kbd>K</kbd> <kbd>N</kbd></span></div>
  <div><span>Photo mode</span><kbd>O</kbd></div>
  <div><span>Rendering statistics</span><kbd>I</kbd></div>
  <div><span>Developer readout</span><kbd>F3</kbd></div>
</div>`));

// ---- controller: live readout and axis binding for wheels, pedals and pads
function padPanel() {
  if (!S.bindings || typeof S.bindings !== 'object') S.bindings = {};
  const B = S.bindings;
  const el = h(`<div class="field pad-panel">
    <div class="field-label"><span>Controller</span><b class="pad-name">None detected</b></div>
    <div class="hint pad-hint">Connect a gamepad or wheel and press any button. Xbox and PlayStation pads work straight away; for a wheel and pedals, bind each control below.</div>
    <div class="pad-bars"></div>
    <div class="row pad-binds" style="flex-wrap:wrap;gap:8px;margin-top:10px"></div>
    <div class="hint pad-status" style="min-height:1.2em"></div>
  </div>`);
  const name = $('.pad-name', el), bars = $('.pad-bars', el), status = $('.pad-status', el), binds = $('.pad-binds', el);
  const describe = (k) => {
    const b = B[k];
    if (!b) return k === 'steer' ? 'left stick' : k === 'throttle' ? 'right trigger' : 'left trigger';
    return b.kind === 'button' ? `button ${b.index}` : `axis ${b.index}${b.invert ? ' (inverted)' : ''}`;
  };
  const labels = { steer: 'Steering', throttle: 'Throttle', brake: 'Brake' };
  const btns = {};
  for (const k of ['steer', 'throttle', 'brake']) {
    const b = h(`<button class="btn small ghost" type="button"></button>`);
    btns[k] = b;
    b.addEventListener('click', () => bind(k));
    binds.append(b);
  }
  const reset = h('<button class="btn small ghost" type="button">Reset to pad layout</button>');
  reset.addEventListener('click', () => { for (const k of Object.keys(B)) delete B[k]; commit(); paintBinds(); status.textContent = 'Using the standard gamepad layout.'; });
  binds.append(reset);
  const paintBinds = () => { for (const k in btns) btns[k].textContent = `${labels[k]}: ${describe(k)}`; };
  paintBinds();

  const getPad = () => Array.from(navigator.getGamepads ? navigator.getGamepads() : []).find((p) => p && p.connected);
  let busy = false;
  function bind(k) {
    const pad = getPad();
    if (!pad) { status.textContent = 'No controller found: connect it and press any button first.'; return; }
    if (busy) return;
    busy = true;
    const base = pad.axes.slice(), baseBtn = pad.buttons.map((b) => b.value);
    status.textContent = k === 'steer' ? 'Turn the wheel or stick fully to the RIGHT…' : `Press the ${labels[k].toLowerCase()} fully, then release it…`;
    const t0 = performance.now();
    let found = null, extreme = 0, extremeAt = 0;
    const step = () => {
      const p = getPad();
      if (!p || performance.now() - t0 > 8000) { busy = false; status.textContent = 'Nothing moved: binding cancelled.'; return; }
      if (!found) {
        let best = -1, bestD = 0.5;
        p.axes.forEach((a, i) => { const d = Math.abs(a - base[i]); if (d > bestD) { bestD = d; best = i; } });
        if (best >= 0) { found = { kind: 'axis', index: best }; extreme = p.axes[best]; extremeAt = performance.now(); }
        else if (k !== 'steer') {
          const bi = p.buttons.findIndex((b, i) => b.value - (baseBtn[i] || 0) > 0.5);
          if (bi >= 0) { B[k] = { kind: 'button', index: bi }; done(`${labels[k]} bound to button ${bi}.`); return; }
        }
      } else {
        const a = p.axes[found.index], start = base[found.index];
        if (Math.abs(a - start) > Math.abs(extreme - start)) { extreme = a; extremeAt = performance.now(); }
        if (k === 'steer') {
          if (performance.now() - extremeAt > 400) { B.steer = { index: found.index, invert: extreme < start }; done(`Steering bound to axis ${found.index}${extreme < start ? ' (inverted)' : ''}.`); return; }
        } else {
          // released: the axis moved back towards where it started
          const released = Math.abs(a - extreme) > Math.abs(extreme - start) * 0.6;
          if (released || performance.now() - extremeAt > 3000) {
            const rest = released ? a : (start === 0 && Math.abs(extreme) > 0.5 ? -Math.sign(extreme) : start);
            B[k] = { kind: 'axis', index: found.index, rest, full: extreme };
            done(`${labels[k]} bound to axis ${found.index}.`);
            return;
          }
        }
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function done(msg) { busy = false; status.textContent = msg; commit(); paintBinds(); }

  // live axis readout
  const tick = () => {
    if (!el.isConnected) return;
    const pad = getPad();
    if (pad) {
      name.textContent = pad.id.replace(/\s*\(.*?\)\s*/g, ' ').trim().slice(0, 42) || 'Controller';
      if (bars.childElementCount !== pad.axes.length) bars.innerHTML = pad.axes.map((_, i) => `<div class="kv"><span>Axis ${i}</span><b class="ax" data-i="${i}"></b></div>`).join('');
      bars.querySelectorAll('.ax').forEach((b) => { b.textContent = (pad.axes[+b.dataset.i] || 0).toFixed(2); });
    } else { name.textContent = 'None detected'; bars.innerHTML = ''; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  return el;
}

const au = $('#audio');
au.append(slider({ label: 'Master volume', min: 0, max: 1, step: 0.05, value: S.volume, format: (v) => `${Math.round(v * 100)}%`, onInput: set('volume') }).el);
au.append(slider({ label: 'Engine', min: 0, max: 1, step: 0.05, value: S.engineVolume, format: (v) => `${Math.round(v * 100)}%`, onInput: set('engineVolume') }).el);
au.append(slider({ label: 'Effects (tyres, wind, impacts)', min: 0, max: 1, step: 0.05, value: S.sfxVolume, format: (v) => `${Math.round(v * 100)}%`, onInput: set('sfxVolume') }).el);

au.append(slider({ label: 'Music', min: 0, max: 1, step: 0.05, value: S.musicVolume ?? 0.45, format: (v) => (v ? `${Math.round(v * 100)}%` : 'Off'), onInput: set('musicVolume') }).el);
au.append(h('<div class="hint">The music is composed as you race, from the world seed: every seed has its own tempo, key and tune. Press N during a race to switch it.</div>'));

const dt = $('#data');
dt.append(h('<p class="mute" style="margin-top:0">Progress, setups, records and ghosts are stored in this browser only.</p>'));
const exp = h('<button class="btn small">Export save</button>');
exp.addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(load(), null, 1)], { type: 'application/json' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'horizon-run-save.json'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
const rst = h('<button class="btn small ghost">Reset everything</button>');
rst.addEventListener('click', () => { if (confirm('Erase career, records, setups and settings? This cannot be undone.')) { resetAll(); location.reload(); } });
dt.append(h('<div class="row"></div>'));
$('.row', dt).append(exp, rst);
