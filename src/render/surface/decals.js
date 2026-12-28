// Marks lying on the asphalt: worn-off top layer, oil, sealed cracks and repairs. They
// follow the road's shape, take their places from the world seed and are one draw call.
import * as THREE from 'three';
import { scans } from './scans.js';
import { patch, after, FRAME } from './patch.js';
import { tex } from '../sharp.js';
import { stream } from '../../core/seed.js';

//        tile, share, width, length (m)
const KINDS = [[0, 0.22, [1.2, 2.6], [1.2, 2.8]], [1, 0.20, [0.9, 1.9], [0.9, 1.9]], [2, 0.34, [1.4, 2.4], [5, 11]], [3, 0.24, [1.6, 3.0], [2.2, 7]]];

export function roadDecals(track, seed, { wet = false, gap = 13 } = {}) {
  const R = stream(seed, 'road-decals'), pos = [], uv = [], nor = [], idx = [], hw = track.halfW, span = ([a, b]) => a + (b - a) * R.next();
  for (let s = 24; s < track.length - 24; s += gap * (0.4 + 1.2 * R.next())) {
    let pick = R.next(), kind = KINDS[0]; for (const k of KINDS) { kind = k; if ((pick -= k[1]) < 0) break; }
    const [tile, , W, L] = kind, w = span(W), l = span(L), lat = (R.next() * 2 - 1) * (hw - w * 0.5 - 0.5), fu = R.next() < 0.5, fv = R.next() < 0.5, rows = Math.max(1, Math.ceil(l / 1.5)), k0 = pos.length / 3;
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= 2; c++) {
      const f = r / rows, g = c / 2, p = track.pointAt(track.wrapS(s + (f - 0.5) * l), lat + (g - 0.5) * w), i = track.wrap(Math.round(track.wrapS(s) / track.ds));
      pos.push(p.x, p.y + 0.004, p.z); nor.push(0, 1, 0);
      uv.push((tile % 2 + 0.004 + (fu ? 1 - g : g) * 0.992) / 2, (Math.floor(tile / 2) + 0.004 + (fv ? 1 - f : f) * 0.992) / 2);
    }
    for (let r = 0; r < rows; r++) for (let c = 0; c < 2; c++) { const a = k0 + r * 3 + c; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const m = new THREE.MeshStandardMaterial({ map: scans.tex.decal_a, transparent: true, depthWrite: false, side: THREE.DoubleSide, forceSinglePass: true, envMapIntensity: wet ? 0.8 : 0.28, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, opacity: 0.9 }); m.name = 'road-decals';
  patch(m, 'road-decal', (sh) => {
    sh.uniforms.uDecalB = { value: scans.tex.decal_b };
    let f = `uniform sampler2D uDecalB;\n${FRAME}\n${sh.fragmentShader}`;
    f = after(f, '#include <map_fragment>', `	vec4 dcB = ${tex('uDecalB', 'vMapUv')};${wet ? ' diffuseColor.rgb *= 0.6;' : ''}`);
    f = after(f, '#include <roughnessmap_fragment>', `	roughnessFactor = ${wet ? 'dcB.b * 0.5' : '0.62 + 0.36 * dcB.b'}; // a lamp seen at a flat angle must not light them up`);
    f = after(f, '#include <normal_fragment_maps>', '	{ HrFrame F = hrFrame( - vViewPosition, vMapUv ); normal = normalize( vNormal ); normal = normalize( normal + ( normalize( F.t ) * ( dcB.r - 0.5 ) - normalize( F.b ) * ( dcB.g - 0.5 ) ) * 1.4 ); }');
    sh.fragmentShader = f;
  });
  const mesh = new THREE.Mesh(g, m); mesh.name = 'road-decals'; mesh.receiveShadow = true; mesh.renderOrder = -1; return mesh;
}
