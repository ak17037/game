// Automotive paint: MeshPhysicalMaterial with a metallic microflake layer under
// the clearcoat. The flakes are procedural and fixed to the bodywork: every flake
// is a tiny mirror with its own tilt, so it lights up only where the sun, a lamp or
// the sky happens to line up with it, while the clearcoat above stays smooth.
import * as THREE from 'three';
import { aged } from './surface/ageing.js';

export const PAINT_DEFAULTS = {
  baseColor: '#6a2bd6',
  metallic: 0.62,
  roughness: 0.36,
  clearcoat: 1,
  clearcoatRoughness: 0.03,
  flakeDensity: 0.62,   // share of the surface that carries a flake
  flakeSize: 0.00062,   // metres
  flakeStrength: 0.36,  // how far flakes lean away from the panel
  pearlIntensity: 0.22, // colour shift towards grazing angles
  pearlColor: null,     // null: derived from the base colour
};

// Finishes keep the chosen colour and change how the paint behaves.
export const PAINT_FINISHES = {
  metallic: { name: 'Metallic', metallic: 0.62, roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.03, flakeDensity: 0.62, flakeSize: 0.00062, flakeStrength: 0.36, pearlIntensity: 0.22 },
  pearl: { name: 'Pearl', metallic: 0.48, roughness: 0.40, clearcoat: 1, clearcoatRoughness: 0.025, flakeDensity: 0.50, flakeSize: 0.00050, flakeStrength: 0.30, pearlIntensity: 0.62 },
  candy: { name: 'Candy', metallic: 0.88, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.015, flakeDensity: 0.74, flakeSize: 0.00078, flakeStrength: 0.50, pearlIntensity: 0.12 },
  satin: { name: 'Satin', metallic: 0.55, roughness: 0.52, clearcoat: 0.35, clearcoatRoughness: 0.42, flakeDensity: 0.40, flakeSize: 0.00055, flakeStrength: 0.22, pearlIntensity: 0.14 },
  gloss: { name: 'Gloss', metallic: 0.05, roughness: 0.46, clearcoat: 1, clearcoatRoughness: 0.02, flakeDensity: 0, flakeSize: 0.0006, flakeStrength: 0, pearlIntensity: 0.05 },
};

// Complete factory paints: colour and finish together.
export const PAINT_PRESETS = {
  nightfallViolet: { ...PAINT_FINISHES.pearl, name: 'Nightfall Violet', baseColor: '#5a1fc4', pearlColor: '#e0489a' },
  solarOrange: { ...PAINT_FINISHES.metallic, name: 'Solar Orange', baseColor: '#ff5a08', pearlColor: '#ffc13a' },
  abyssBlue: { ...PAINT_FINISHES.candy, name: 'Abyss Blue', baseColor: '#0f3fc0', pearlColor: '#24b6e8' },
  venomGreen: { ...PAINT_FINISHES.pearl, name: 'Venom Green', baseColor: '#3fae1c', pearlColor: '#e8e04a' },
  emberRed: { ...PAINT_FINISHES.candy, name: 'Ember Red', baseColor: '#b80d12', pearlColor: '#ff7a2e' },
  liquidSilver: { ...PAINT_FINISHES.metallic, name: 'Liquid Silver', baseColor: '#a9b0b8', pearlColor: '#dfe9f5' },
  carbonBlack: { ...PAINT_FINISHES.metallic, name: 'Carbon Black', baseColor: '#0b0d11', pearlColor: '#3a4a66' },
  glacierWhite: { ...PAINT_FINISHES.pearl, name: 'Glacier White', baseColor: '#e9edf0', pearlColor: '#b9d4ff' },
};

const HEAD = /* glsl */`
uniform float uFlakeDensity, uFlakeSize, uFlakeStrength, uPearl;
uniform vec3 uPearlColor;
uniform mat3 normalMatrix;
varying vec3 vPaintPos;
vec3 flakeHash(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
// tilt (xyz) and presence (w) of the flake at p, for flakes of the given size
vec4 flakeLayer(vec3 p, float size) {
  vec3 cell = floor(p / size);
  cell -= 4096.0 * floor(cell / 4096.0);
  vec3 h = flakeHash(cell), t = flakeHash(cell.zxy + 17.0);
  return vec4(t * 2.0 - 1.0, step(1.0 - uFlakeDensity, h.x) * (0.45 + 0.55 * h.y));
}`;

const FLAKES = /* glsl */`
{
  vec3 paintN = normal;
  float ndv = saturate(dot(paintN, normalize(vViewPosition)));
  // pearl: a thin interference layer that shows towards the edges of the body
  float ink = 1.0;
  #ifdef USE_MAP
    ink = dot(sampledDiffuseColor.rgb, vec3(0.3333)); // printed stripes and dirt have no pearl
  #endif
  diffuseColor.rgb = mix(diffuseColor.rgb, uPearlColor, ink * uPearl * pow(1.0 - ndv, 2.2));
  if (uFlakeStrength > 0.0) {
    // flakes smaller than a pixel would shimmer: grow them to about a pixel and
    // fade them out, so the sparkle melts into plain metallic paint with distance
    float px = max(length(dFdx(vPaintPos)), length(dFdy(vPaintPos)));
    float lod = max(0.0, log2(px * 1.15 / uFlakeSize));
    float l0 = floor(lod);
    vec4 a = flakeLayer(vPaintPos, uFlakeSize * exp2(l0));
    vec4 b = flakeLayer(vPaintPos, uFlakeSize * exp2(l0 + 1.0));
    vec4 fl = mix(a, b, lod - l0);
    float amount = fl.w * uFlakeStrength * exp2(-0.85 * lod);
    normal = normalize(paintN + normalMatrix * fl.xyz * amount);
    // a flake is bare metal: more metallic, tighter highlight than the binder
    float metal = saturate(fl.w * uFlakeStrength * 1.6) * exp2(-0.70 * lod);
    metalnessFactor = mix(metalnessFactor, 1.0, metal * 0.55);
    roughnessFactor = mix(roughnessFactor, max(0.20, roughnessFactor * 0.62), metal);
    diffuseColor.rgb *= 1.0 + (fl.w - 0.35) * 0.30 * metal;
  }
}`;

const srgb = (c) => new THREE.Color(c);

function pearlFor(base) {
  // towards a lighter, slightly warmer or cooler neighbour of the paint
  const hsl = base.getHSL({}), c = new THREE.Color();
  const warm = hsl.h < 0.17 || hsl.h > 0.85;
  return c.setHSL((hsl.h + (warm ? 0.055 : -0.07) + 1) % 1, Math.min(1, hsl.s * 0.9), Math.min(0.72, hsl.l + 0.20));
}

// wear: { map, roughnessMap }: printed livery, dirt and stone chips that multiply the chosen
// colour; the roughness map holds CLEAN on spotless paint and more on dirt
const CLEAN = 0.42;
export function createCarPaint(params = {}, { map = null, aoMap = null, aoMapIntensity = 0.9, wear = null } = {}) {
  const P = { ...PAINT_DEFAULTS, ...params };
  const mat = new THREE.MeshPhysicalMaterial({ map: map || wear?.map || null, aoMap, aoMapIntensity, envMapIntensity: 0.68, ...(wear ? { roughnessMap: wear.roughnessMap, clearcoatRoughnessMap: wear.roughnessMap } : null) });
  mat.name = 'M_CarPaint';
  const u = { uFlakeDensity: { value: 0 }, uFlakeSize: { value: 0 }, uFlakeStrength: { value: 0 }, uPearl: { value: 0 }, uPearlColor: { value: new THREE.Color() } };
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vPaintPos;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvPaintPos = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\n' + HEAD)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FLAKES);
  };
  mat.customProgramCacheKey = () => 'car-paint-v2';
  // runtime parameters: mat.userData.setPaint({ flakeStrength: 0.6, ... })
  mat.userData.paint = P;
  mat.userData.setPaint = (next) => {
    Object.assign(P, next);
    const base = srgb(P.baseColor);
    // metallic paint is darker between its highlights than the flat swatch colour
    const depth = 1 + 0.45 * P.metallic;
    if (!map) mat.color.setRGB(base.r ** depth, base.g ** depth, base.b ** depth);
    mat.metalness = P.metallic; mat.roughness = P.roughness;
    if (wear) mat.roughness /= CLEAN;
    mat.clearcoat = P.clearcoat; mat.clearcoatRoughness = wear ? P.clearcoatRoughness / CLEAN + 0.03 : P.clearcoatRoughness;
    u.uFlakeDensity.value = P.flakeDensity; u.uFlakeSize.value = Math.max(1e-5, P.flakeSize);
    u.uFlakeStrength.value = P.flakeStrength; u.uPearl.value = P.pearlIntensity;
    u.uPearlColor.value.copy(P.pearlColor ? srgb(P.pearlColor) : pearlFor(base)); mat.userData.pearl = u.uPearlColor.value;
    return mat;
  };
  mat.userData.setPaint({}); return aged(mat);
}
