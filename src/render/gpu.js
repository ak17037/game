// Graphics-card detection, kept free of three.js so the menu pages stay small.
export const PRESETS = ['low', 'medium', 'high', 'ultra'];

// Reads the graphics card the browser renders with. kind: integrated (Intel,
// laptop and mobile chips), dedicated (NVIDIA / AMD cards) or software.
let gpuCache = null;
export function detectGPU() {
  if (gpuCache) return gpuCache;
  let name = 'Unknown graphics';
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (gl) {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      name = String(ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    } else name = 'No WebGL 2';
  } catch (_) { /* keep the default */ }
  // "ANGLE (Intel, Intel(R) UHD Graphics (0x...) Direct3D11 ...)" -> "Intel(R) UHD Graphics"
  let label = name.replace(/^ANGLE \([^,]*,\s*/, '');
  label = label.split(/ \(0x| Direct3D| OpenGL| Vulkan| Metal|, /)[0].replace(/\)$/, '').replace(/\s+/g, ' ').trim();
  let kind = 'dedicated';
  if (/swiftshader|llvmpipe|software|basic render|no webgl/i.test(name)) kind = 'software';
  else if (/intel|uhd|iris|hd graphics|mali|adreno|powervr|videocore|apple gpu|radeon\(tm\) graphics|vega \d+ graphics/i.test(name)) kind = 'integrated';
  const highEnd = /rtx|radeon rx [6-9]\d{3}|apple m\d (pro|max|ultra)|arc a7/i.test(name);
  gpuCache = { name: label, kind, highEnd };
  return gpuCache;
}

// How fast the card really is: the time it takes to shade a fixed picture, in ms. A
// name says little (the same chip runs at very different speeds in different laptops),
// so the automatic preset goes by this. Measured once and kept until the card changes.
const SPEED = 'horizon-run-gpu-speed', SIZE = 1024;
let speed = null;
export function gpuSpeed() {
  if (speed !== null) return speed;
  const name = detectGPU().name;
  try { const k = JSON.parse(localStorage.getItem(SPEED) || 'null'); if (k && k.name === name && k.ms > 0) return speed = k.ms; } catch (_) { /* measure again */ }
  if (detectGPU().kind === 'software') return speed = 1e3;
  speed = measure() || 12;
  try { localStorage.setItem(SPEED, JSON.stringify({ name, ms: Math.round(speed * 100) / 100 })); } catch (_) { /* storage blocked */ }
  return speed;
}
function measure() {
  try {
    const c = document.createElement('canvas'); c.width = c.height = SIZE; const gl = c.getContext('webgl2', { antialias: false, powerPreference: 'high-performance' }); if (!gl) return 0;
    const p = gl.createProgram(), add = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); };
    add(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2); gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0); }');
    add(gl.FRAGMENT_SHADER, '#version 300 es\nprecision highp float; out vec4 o; uniform float t; void main(){ vec3 v = vec3(gl_FragCoord.xy * 0.01, t); for (int i = 0; i < 48; i++) v = fract(v.yzx * 1.31 + sin(v * 3.7) * 0.5) + 0.1; o = vec4(v, 1.0); }');
    gl.linkProgram(p); gl.useProgram(p); const t = gl.getUniformLocation(p, 't'), px = new Uint8Array(4); let best = 1e9;
    // reading a pixel back waits for the drawing; the first rounds wake the card up
    const start = performance.now();
    for (let k = 0; k < 14 && performance.now() - start < 260; k++) { const a = performance.now(); for (let j = 0; j < 2; j++) { gl.uniform1f(t, k + j * 0.1); gl.drawArrays(gl.TRIANGLES, 0, 3); } gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (k > 1) best = Math.min(best, (performance.now() - a) / 2); }
    gl.getExtension('WEBGL_lose_context')?.loseContext(); return best < 1e9 ? best : 0;
  } catch (_) { return 0; }
}

// Races correct the choice: one preset down when the frame-rate guard had to take
// nearly everything away, one up when there was time left at full quality.
const STEP = 'horizon-run-auto-step';
export function autoStep(change = 0) {
  let k = null; try { k = JSON.parse(localStorage.getItem(STEP) || 'null'); } catch (_) { /* start at 0 */ }
  const name = detectGPU().name, now = k && k.name === name ? k : { name, by: 0, tried: 0 };
  if (change) { now.by = Math.max(-2, Math.min(1, now.by + change)); if (change < 0) now.tried = 1; try { localStorage.setItem(STEP, JSON.stringify(now)); } catch (_) { /* storage blocked */ } }
  return now;
}
const LIMITS = [1, 2.2, 16]; // ms of gpuSpeed() up to which Ultra, High and Medium are chosen

// Quality preset: the player's choice, else what a chosen card stands for, else by
// measured speed.
export function resolveQuality(q, gpu = 'auto') {
  if (PRESETS.includes(q)) return q;
  if (gpu === 'integrated') return 'medium';
  if (gpu === 'dedicated') return 'ultra';
  const ms = gpuSpeed(), tier = ms < LIMITS[0] ? 3 : ms < LIMITS[1] ? 2 : ms < LIMITS[2] ? 1 : 0;
  return PRESETS[Math.max(0, Math.min(3, tier + autoStep().by))];
}
// an integrated-class card, by the same measure
export const slowCard = (gpu = 'auto') => gpu === 'integrated' || (gpu !== 'dedicated' && gpuSpeed() >= LIMITS[1]);
// The same question for the detail of models. Here a dedicated card's name is believed: one
// that was still asleep when it was timed must not lose its close-up models for good.
export const weakChip = (gpu = 'auto') => gpu === 'integrated' || (detectGPU().kind !== 'dedicated' && slowCard(gpu));
