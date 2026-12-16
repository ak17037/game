// Settings: graphics, camera, driving assists, controls, audio and data.
import { load, save, resetAll } from '../core/store.js';
import { mountNav, $, h, segmented, toggle, slider, field, toast } from '../ui/ui.js';
import { detectGPU, resolveQuality } from '../render/gpu.js';

mountNav('settings');
const d = load();
const S = d.settings;
const app = $('#app');
app.innerHTML = `
  <div class="page-head"><div><p class="eyebrow">Options</p><h1>Settings</h1><p class="lead">Saved automatically and applied the next time a session loads. Auto picks a preset to suit your graphics card; dynamic resolution keeps the frame rate up.</p></div></div>
  <div class="grid cols-2">
    <section class="card" id="gfx"><div class="card-title"><h2>Graphics</h2></div></section>
    <section class="card" id="assists"><div class="card-title"><h2>Driving assists</h2></div></section>
    <section class="card" id="view"><div class="card-title"><h2>Camera &amp; HUD</h2></div></section>
    <section class="card" id="ctrl"><div class="card-title"><h2>Controls</h2></div></section>
    <section class="card" id="audio"><div class="card-title"><h2>Audio</h2></div></section>
    <section class="card" id="data"><div class="card-title"><h2>Save data</h2></div></section>
  </div>`;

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
    msg += ' <span style="color:var(--warn,#ffd23f)">Your browser is drawing with the integrated chip, so the RTX settings will run slowly. In Windows Settings → System → Display → Graphics, set your browser to <b>High performance</b>, then restart it.</span>';
  }
  gpuHint.innerHTML = msg;
};
gfx.append(field('Graphics card', segmented([{ value: 'auto', label: 'Auto-detect' }, { value: 'integrated', label: 'Intel / integrated' }, { value: 'dedicated', label: 'NVIDIA RTX / dedicated' }], S.gpu || 'auto', (v) => { S.gpu = v; showGpu(); commit(); })));
gfx.append(gpuHint);
gfx.append(field('Quality preset', segmented([{ value: 'auto', label: 'Auto' }, { value: 'low', label: 'Low' }, { value: 'medium', label: 'Medium' }, { value: 'high', label: 'High' }, { value: 'ultra', label: 'Ultra' }], S.quality, (v) => { S.quality = v; showGpu(); commit(); })));
gfx.append(h('<div class="hint" style="margin:-8px 0 16px">Auto: follows the graphics card above (Intel → Medium, RTX → Ultra). Low: no shadows. Medium: 1K shadows, FXAA, light bloom. High: 2K shadows, 4× MSAA. Ultra: soft 4K shadows, ambient occlusion, sharper pixels.</div>'));
showGpu();
gfx.append(toggle('Dynamic resolution', 'Lowers the render resolution for a moment when the frame rate drops, so driving stays smooth.', S.dynamicRes !== false, set('dynamicRes')));
gfx.append(slider({ label: 'Resolution scale', min: 0.5, max: 1, step: 0.05, value: S.resolution, format: (v) => `${Math.round(v * 100)}%`, onInput: set('resolution') }).el);
gfx.append(toggle('Shadows', 'Sun shadows from cars, barriers and buildings.', S.shadows, set('shadows')));
gfx.append(toggle('Ambient occlusion', 'Ultra only: darkens creases, wheel arches and where objects meet the ground.', S.ao !== false, set('ao')));
gfx.append(toggle('Bloom', 'Glow on lights, brake discs and the sun.', S.bloom, set('bloom')));
gfx.append(toggle('Speed blur', 'Radial blur at the screen edges at high speed.', S.motionBlur, set('motionBlur')));
gfx.append(toggle('Particles', 'Tyre smoke, dust, spray and sparks.', S.particles, set('particles')));

const as = $('#assists');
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
vw.append(slider({ label: 'Camera shake', min: 0, max: 1, step: 0.05, value: S.shake, format: (v) => `${Math.round(v * 100)}%`, onInput: set('shake') }).el);
vw.append(field('Units', segmented([{ value: 'kmh', label: 'km/h' }, { value: 'mph', label: 'mph' }], S.units, set('units'))));
vw.append(toggle('Show FPS', 'Frame-rate counter at the bottom of the screen.', S.showFps, set('showFps')));

const ct = $('#ctrl');
ct.append(slider({ label: 'Steering sensitivity', min: 0.5, max: 1.6, step: 0.05, value: S.sensitivity, format: (v) => `${v.toFixed(2)}×`, onInput: set('sensitivity') }).el);
ct.append(slider({ label: 'Gamepad dead zone', min: 0, max: 0.3, step: 0.01, value: S.deadzone, format: (v) => `${Math.round(v * 100)}%`, onInput: set('deadzone') }).el);
ct.append(h(`<div class="keys">
  <div><span>Throttle</span><span><kbd>W</kbd> <kbd>↑</kbd> · RT</span></div>
  <div><span>Brake / reverse</span><span><kbd>S</kbd> <kbd>↓</kbd> · LT</span></div>
  <div><span>Steer</span><span><kbd>A</kbd><kbd>D</kbd> · stick</span></div>
  <div><span>Handbrake</span><span><kbd>Space</kbd> · B</span></div>
  <div><span>Shift up / down</span><span><kbd>E</kbd><kbd>Q</kbd> · RB/LB</span></div>
  <div><span>DRS</span><span><kbd>F</kbd> · X</span></div>
  <div><span>Pit request</span><span><kbd>P</kbd> · A</span></div>
  <div><span>Camera</span><span><kbd>C</kbd> · Y</span></div>
  <div><span>Look back</span><span><kbd>B</kbd> · L3</span></div>
  <div><span>Recover car</span><span><kbd>R</kbd> · Back</span></div>
  <div><span>Standings tower</span><kbd>Tab</kbd></div>
  <div><span>Mute</span><kbd>M</kbd></div>
</div>`));

const au = $('#audio');
au.append(slider({ label: 'Master volume', min: 0, max: 1, step: 0.05, value: S.volume, format: (v) => `${Math.round(v * 100)}%`, onInput: set('volume') }).el);
au.append(slider({ label: 'Engine', min: 0, max: 1, step: 0.05, value: S.engineVolume, format: (v) => `${Math.round(v * 100)}%`, onInput: set('engineVolume') }).el);
au.append(slider({ label: 'Effects (tyres, wind, impacts)', min: 0, max: 1, step: 0.05, value: S.sfxVolume, format: (v) => `${Math.round(v * 100)}%`, onInput: set('sfxVolume') }).el);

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
