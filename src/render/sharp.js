// How finely surfaces are sampled. With temporal upscaling every frame looks at
// slightly different points, so textures may be read from a finer level than the
// frame's own size asks for: over a few frames the detail is really there.
// Shader text written by the materials takes these numbers in, so they are fixed
// before the first material is compiled.
import * as THREE from 'three';

export const sharp = {
  on: false,
  bias: 0, // added to the mip level of a plain texture look-up
  aniso: 8, // samples along the view for the generated surface textures
  grad: 1, // the same as a factor on the derivatives given to textureGrad
};
// changes every frame: dithering that moves is smoothed away by the history
export const tick = { value: 0 };

const LOOKUPS = { map_fragment: ['map, vMapUv'], normal_fragment_maps: ['normalMap, vNormalMapUv'], roughnessmap_fragment: ['roughnessMap, vRoughnessMapUv'], metalnessmap_fragment: ['metalnessMap, vMetalnessMapUv'], alphamap_fragment: ['alphaMap, vAlphaMapUv'], emissivemap_fragment: ['emissiveMap, vEmissiveMapUv'] };
let stock = null;
export function setSharp(bias, aniso = 8) {
  sharp.aniso = aniso;
  sharp.on = bias !== 0; sharp.bias = bias; sharp.grad = 2 ** bias;
  const C = THREE.ShaderChunk; stock ??= Object.fromEntries(Object.keys(LOOKUPS).map((k) => [k, C[k]]));
  for (const k in LOOKUPS) { C[k] = stock[k]; if (bias) for (const s of LOOKUPS[k]) { if (!stock[k].includes(`texture2D( ${s} )`)) throw new Error(`shader text not found: ${s}`); C[k] = C[k].replaceAll(`texture2D( ${s} )`, `texture2D( ${s}, ${bias.toFixed(3)} )`); } }
}
// for look-ups in our own shader text: tex(name, coordinates)
export const tex = (map, uv) => (sharp.bias ? `texture2D( ${map}, ${uv}, ${sharp.bias.toFixed(3)} )` : `texture2D( ${map}, ${uv} )`);

// Cut-out edges (leaves, wire fences): the limit moves a little from pixel to pixel
// and frame to frame, which the history averages into a soft edge.
export function softCut(sh, f, limit) {
  if (!sharp.on) return f; sh.uniforms.uTick = tick; const at = '#include <alphatest_fragment>'; if (!f.includes(at)) throw new Error('no alpha test');
  return `${f.includes('uniform float uTick') ? '' : 'uniform float uTick;\n'}${f.replace(at, `if ( diffuseColor.a < ${limit.toFixed(2)} + ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy + uTick * 5.588238, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) * 0.45 ) discard;`)}`;
}
