// Ambient light baked in Blender (tools/world/light.py) for the buildings and street
// furniture: how much sky and bounced light reaches each vertex. The file is keyed by
// prototype and checked against the geometry, so a model that has changed since the
// last bake simply keeps its painted shading. The value travels in the fourth number
// of aFlag and dims ambient light only: sun, shadows, lamps and headlights stay live.
import * as THREE from 'three';

export function applyBake(protos, bake, theme) {
  if (!bake) return 0; let used = 0, total = 0; const { index, data } = bake;
  for (const p of protos) p.lods.forEach((g, l) => {
    total++; const e = index[`${theme}/${p.id}/${l}`], n = g.attributes.position.count; if (!e || e[1] !== n) return;
    const F = g.attributes.aFlag, q = new Float32Array(n * 4), c = g.attributes.color.array, shade = g.userData.shade, top = c instanceof Float32Array ? 1 : 255;
    for (let i = 0; i < n; i++) { q[i * 4] = F.getX(i); q[i * 4 + 1] = F.getY(i); q[i * 4 + 2] = F.getZ(i); q[i * 4 + 3] = data[e[0] + i] / 255; const k = shade ? 1 / Math.max(shade[i], 0.5) : 1; for (let j = 0; j < 3; j++) c[i * 3 + j] = Math.min(top, c[i * 3 + j] * k); } // real light replaces the painted kind
    g.setAttribute('aFlag', new THREE.BufferAttribute(q, 4)); g.attributes.color.needsUpdate = true; used++;
  });
  return used / total;
}

export async function loadBake(base) {
  const [index, data] = await Promise.all([fetch(`${base}world/light.json`).then((r) => r.json()), fetch(`${base}world/light.bin`).then((r) => r.arrayBuffer())]);
  return { index, data: new Uint8Array(data) };
}
