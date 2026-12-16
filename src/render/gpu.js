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

// Quality preset for a card type: integrated -> Medium, dedicated -> Ultra on
// RTX-class cards (High on older ones), software rendering -> Low.
export function resolveQuality(q, gpu = 'auto') {
  if (PRESETS.includes(q)) return q;
  const det = detectGPU();
  const kind = gpu === 'integrated' || gpu === 'dedicated' ? gpu : det.kind;
  if (kind === 'software') return 'low';
  if (kind === 'integrated') return 'medium';
  return gpu === 'dedicated' || det.highEnd ? 'ultra' : 'high';
}
