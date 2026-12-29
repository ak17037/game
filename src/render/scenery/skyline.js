// What stands on the horizon, past the last house of the plan: a business district by the bay,
// housing, a television tower, chimneys, cranes, wind turbines on the ridges, a village church, a
// lighthouse. Shapes: tools/blender/skyline -> assets/city/skyline.glb. Everything placed is
// joined into a few meshes, one per stretch of the horizon, so each stretch in view costs one
// draw call. Storeys, windows and their lights are drawn from metres along and up the walls.
// Without the file the horizon keeps its hills and the pictures of towers (distant.js).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { assetBase, modelLoader } from '../loader.js';
import { patch, after, worldPos } from '../surface/patch.js';
import { stream } from '../../core/seed.js';

export const skylineKit = { shapes: null }; let loading = null;
export function loadSkyline() {
  if (location.protocol === 'file:') return Promise.resolve();
  return loading ??= modelLoader().loadAsync(`${assetBase()}city/skyline.glb`).then(({ scene }) => { const s = {}; scene.traverse((o) => { if (o.isMesh) s[o.name] = o.geometry; }); skylineKit.shapes = s; }).catch((e) => { loading = null; console.warn('skyline not loaded:', e?.message || e); });
}

const TOWERS = ['stepped', 'crystal', 'turning', 'drum', 'twins', 'lantern', 'wedge'], HOMES = ['slab', 'point', 'court', 'wedge', 'slab'], TAU = Math.PI * 2;
const SHARE = { low: 0.4, medium: 0.7, high: 1, ultra: 1.25 };

// height: (angle, distance from the middle) -> ground; seaward: -1..1, how far an angle looks out
// to sea (null: no sea here). Returns [shape, x, y, z, turn, scale, tone]
function plan({ theme, seed, height, seaward, mid, R0, quality }) {
  const R = stream(seed, 'landmarks'), out = [], share = SHARE[quality] ?? 1;
  const put = (id, a, off, k = 1, turn = R.next() * TAU, tone = R.range(0.82, 1.12)) => { const r = R0 + off, y = height(a, r); if (y < 1.2 && id !== 'lighthouse') return false; out.push([id, mid.x + Math.cos(a) * r, Math.max(y, 0) - 1.5, mid.z + Math.sin(a) * r, turn, k, tone]); return true; };
  // an angle on land; by the bay where there is one
  const shore = () => { for (let k = 0; k < 40; k++) { const a = R.next() * TAU; if (!seaward || (seaward(a) < -0.05 && seaward(a) > -0.55)) return a; } return Math.PI; };
  const inland = () => { for (let k = 0; k < 40; k++) { const a = R.next() * TAU; if (!seaward || seaward(a) < -0.35) return a; } return Math.PI; };
  const district = (a0, wide, n, tall) => { // highest in the middle, thinning out
    for (let k = 0; k < n; k++) { const f = (k + 0.5) / n, s = k % 2 ? 1 : -1, a = a0 + s * wide * f ** 1.3 * R.range(0.8, 1.1), off = R.range(110, 330) + 260 * f; if (f < tall) put(TOWERS[(k + R.int(3)) % TOWERS.length], a, off, R.range(0.85, 1.15) * (1.12 - 0.5 * f / tall)); else put(HOMES[R.int(HOMES.length)], a, off, R.range(0.85, 1.15)); }
  };
  if (theme === 'forest') {
    const a = R.next() * TAU; for (let k = 0; k < 3; k++) put('church', a + (k + R.next()) * 2.1, R.range(40, 160), 1.15);
    put('mast', R.next() * TAU, 620, 0.55); const w = R.next() * TAU; for (let k = 0; k < 5; k++) put('turbine', w + (k - 2) * 0.085, R.range(430, 560), 1.1, null);
    for (let k = 0; k < 10 * share; k++) put(HOMES[k % 3 === 0 ? 0 : 2], a + R.range(-0.25, 0.25), R.range(60, 240), 0.8);
    return out;
  }
  const a = shore(), city = theme === 'city'; district(a, city ? 0.62 : 0.34, Math.round((city ? 58 : 30) * share), city ? 0.55 : 0.36);
  if (city) district(shore() + 2.4, 0.3, Math.round(24 * share), 0.4);
  put('mast', a + 0.42, 420, 1); put('works', inland(), 240, 1.05); for (let k = 0; k < (city ? 6 : 3); k++) put('crane', a + R.range(-0.4, 0.4), R.range(80, 260), 1.25);
  const w = inland(); for (let k = 0; k < (city ? 4 : 7); k++) put('turbine', w + (k - 3) * 0.06, R.range(420, 600), 1.05, null);
  for (let t = 0; t < 4; t++) { const c = inland(), far = R.range(50, 240); put('church', c, far - 30, 1.15); for (let k = 0; k < 7 * share; k++) put(['court', 'court', 'slab', 'court', 'point'][k % 5], c + R.range(-0.075, 0.075), far + R.range(-20, 110), k % 5 === 4 ? 0.7 : 0.8); } // small towns
  if (seaward) { let best = 0, e = 9; for (let k = 0; k < 120; k++) { const t = k / 120 * TAU, d = Math.abs(seaward(t) - 0.02); if (d < e) { e = d; best = t; } } put('lighthouse', best, 30, 1.4); }
  return out;
}

function place(src, [, x, y, z, turn, k, tone], n, rotor) {
  const P = src.attributes.position, N = src.attributes.normal, U = src.attributes.uv, C = src.attributes.color, m = P.count, c = Math.cos(turn), s = Math.sin(turn), pos = new Float32Array(m * 3), nor = new Int8Array(m * 3), uv = new Float32Array(m * 2), col = new Uint8Array(m * 4);
  for (let i = 0; i < m; i++) {
    const a = P.getX(i) * k, b = P.getY(i) * k, d = P.getZ(i) * k, nx = N.getX(i), nz = N.getZ(i);
    if (rotor) { const hz = 4.9 * k; pos.set([x + hz * s, y + 84 * k, z + hz * c], i * 3); nor.set([s * 127, 0, c * 127], i * 3); uv.set([a, b], i * 2); col.set([C.getX(i) * 255, C.getY(i) * 255, C.getZ(i) * 255, 25], i * 4); continue; } // code 0.1: turned by the shader about its hub
    pos.set([x + a * c + d * s, y + b, z - a * s + d * c], i * 3); nor.set([(nx * c + nz * s) * 127, N.getY(i) * 127, (-nx * s + nz * c) * 127], i * 3);
    uv.set([U.getX(i) + n * 90, U.getY(i)], i * 2); const code = C.getW(i), t = code > 0.5 ? tone : 1; col.set([Math.min(255, C.getX(i) * 255 * t), Math.min(255, C.getY(i) * 255 * t), Math.min(255, C.getZ(i) * 255 * t), Math.round(code * 255)], i * 4);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setAttribute('aSky', new THREE.BufferAttribute(col, 4, true));
  const I = src.index; g.setIndex(I ? new THREE.BufferAttribute(new Uint32Array(I.array), 1) : [...Array(m).keys()]); return g;
}

const HASH = 'float skHash( vec2 p ) { return fract( sin( dot( p, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ); }';

function wallMaterial({ night, wet, wind }) {
  return patch(new THREE.MeshStandardMaterial({ name: 'skyline', roughness: 0.8, metalness: 0, envMapIntensity: 0.9, side: THREE.DoubleSide }), `skyline${night ? 'n' : ''}`, (sh) => {
    sh.uniforms.uSkTime = wind; let v = `attribute vec4 aSky; varying vec4 vSky; varying vec2 vWall; uniform vec4 uSkTime;\n${sh.vertexShader}`;
    sh.vertexShader = after(v, '#include <begin_vertex>', `	vSky = aSky; vWall = uv; if ( aSky.a < 0.15 ) { float a = uSkTime.w * 1.05 + position.x * 0.7, c = cos( a ), s = sin( a ); vec3 t = normalize( vec3( normal.z, 0.0, - normal.x ) ); transformed += t * ( uv.x * c - uv.y * s ) + vec3( 0.0, uv.x * s + uv.y * c, 0.0 ); }`);
    let f = `varying vec4 vSky; varying vec2 vWall; ${HASH}\n${sh.fragmentShader}`;
    f = after(f, '#include <color_fragment>', `	float skCode = vSky.a, skPane = 0.0, skGlass = step( 0.5, skCode ) * step( skCode, 0.7 ), skWall = step( 0.7, skCode ) * step( skCode, 0.9 ); vec2 skQ = vWall / vec2( mix( 3.0, 2.0, skGlass ), 3.6 ), skW = fwidth( skQ ); diffuseColor.rgb = vSky.rgb;
	if ( skGlass + skWall > 0.5 ) { // windows, or their average where they are finer than the picture
	  vec2 e = abs( fract( skQ ) - 0.5 ), size = mix( vec2( 0.27, 0.30 ), vec2( 0.45, 0.36 ), skGlass ), soft = max( skW * 0.6, 0.02 ); vec2 in2 = 1.0 - smoothstep( size - soft, size + soft, e ); float fine = 1.0 - smoothstep( 0.35, 0.9, max( skW.x, skW.y ) ); skPane = mix( size.x * size.y * 4.0, in2.x * in2.y, fine );
	  float band = 0.88 + 0.24 * skHash( vec2( floor( vWall.y / 18.0 ), floor( vWall.x / 90.0 ) ) ); diffuseColor.rgb = mix( diffuseColor.rgb * band, mix( vec3( 0.045, 0.06, 0.075 ), diffuseColor.rgb * 0.55, skGlass ), skPane ); }`);
    f = after(f, '#include <roughnessmap_fragment>', '	roughnessFactor = mix( 0.88, mix( 0.30, 0.16, skGlass ), skPane * step( 0.5, skGlass + skWall ) );');
    f = after(f, '#include <emissivemap_fragment>', `	if ( skCode > 0.3 && skCode < 0.5 ) totalEmissiveRadiance += vec3( 1.0, 0.06, 0.03 ) * ${night ? '( 1.2 + 5.0 * smoothstep( 0.2, 0.9, sin( uSkTime.w * 2.1 + floor( vWall.x / 90.0 ) ) ) )' : '0.25'}; else if ( skCode > 0.15 && skCode < 0.3 ) totalEmissiveRadiance += vec3( 1.0, 0.92, 0.72 ) * ${night ? '7.0' : '0.4'};
${night ? `	if ( skGlass + skWall > 0.5 ) { // each window lit or not; from afar groups of them, so that the towers keep sparkling
	  vec2 g = max( skW.x, skW.y ) > 0.6 ? floor( skQ / vec2( 3.0, 2.0 ) ) + 0.37 : floor( skQ ); float on = step( mix( 0.70, 0.58, skGlass ), skHash( g + 3.1 ) ), h = skHash( g * 1.7 );
	  totalEmissiveRadiance += on * skPane * mix( vec3( 1.0, 0.68, 0.36 ), vec3( 0.78, 0.88, 1.0 ), step( 0.72, h ) ) * ( 0.35 + 0.9 * h ) * 0.85; }` : ''}`);
    sh.fragmentShader = f.replace('varying vec4 vSky;', 'varying vec4 vSky; uniform vec4 uSkTime;');
  });
}

export function buildSkyline(o) {
  const kit = skylineKit.shapes; if (!kit) return null;
  const list = plan(o), parts = Array.from({ length: 8 }, () => []); let n = 0, tris = 0;
  for (const item of list) {
    const [id, x, , z] = item, slot = Math.floor(((Math.atan2(z - o.mid.z, x - o.mid.x) / TAU + 1) % 1) * 8) & 7; if (item[4] === null) item[4] = 0.6 + (n % 3) * 0.05; // turbines all face the wind
    parts[slot].push(place(kit[id], item, ++n, false)); if (id === 'turbine') parts[slot].push(place(kit.turbine_rotor, item, n, true));
  }
  const group = new THREE.Group(), mat = wallMaterial(o); group.name = 'skyline';
  for (const p of parts) { if (!p.length) continue; const g = mergeGeometries(p, false); p.forEach((q) => q.dispose()); g.computeBoundingSphere(); g.boundingSphere.radius += 45; tris += g.index.count / 3; const m = new THREE.Mesh(g, mat); m.matrixAutoUpdate = false; m.receiveShadow = false; group.add(m); }
  group.userData = { tris, things: list.length }; return group;
}

// Hills: woods and meadows in patches, bare rock where it is steep, at night the lamps of
// scattered houses
export function hillMaterial(theme, { night, rich = true }) {
  const K = { coast: ['vec3( 0.045, 0.062, 0.022 )', 'vec3( 0.17, 0.165, 0.075 )', 'vec3( 0.30, 0.27, 0.21 )', '0.50'], forest: ['vec3( 0.018, 0.034, 0.018 )', 'vec3( 0.075, 0.115, 0.040 )', 'vec3( 0.20, 0.20, 0.20 )', '0.34'], city: ['vec3( 0.032, 0.050, 0.022 )', 'vec3( 0.095, 0.125, 0.050 )', 'vec3( 0.17, 0.17, 0.155 )', '0.52'] }[theme] || null;
  const m = new THREE.MeshStandardMaterial({ name: 'scenery-hills', vertexColors: true, roughness: 1, side: THREE.DoubleSide }); if (!K) return m;
  return patch(m, `hills-${theme}${night ? 'n' : ''}${rich ? '' : 's'}`, (sh) => {
    worldPos(sh); let f = `${HASH} float skNoise( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( skHash( i ), skHash( i + vec2( 1, 0 ) ), f.x ), mix( skHash( i + vec2( 0, 1 ) ), skHash( i + 1.0 ), f.x ), f.y ); }\n${sh.fragmentShader}`;
    // integrated chips get the patchwork without single crowns, rock grain and bent field borders
    f = rich ? after(f, '#include <color_fragment>', `	{ vec2 q = vHrWorld.xz; vec3 up = normalize( cross( dFdx( vHrWorld ), dFdy( vHrWorld ) ) ); float steep = 1.0 - abs( up.y ), far = clamp( fwidth( q.x + q.y ) / 9.0, 0.0, 1.0 ), big = skNoise( q / 190.0 ) * 0.62 + skNoise( q / 61.0 ) * 0.38, wood = smoothstep( ${K[3]} - 0.05, ${K[3]} + 0.05, big ), crown = mix( skNoise( q / 7.0 ) * 0.6 + skNoise( q / 3.1 + 9.0 ) * 0.4, 0.5, far ), field = skHash( floor( ( q + 26.0 * vec2( skNoise( q / 90.0 ), skNoise( q / 90.0 + 7.0 ) ) ) / 85.0 ) );
	  float snow = smoothstep( 0.45, 0.60, vColor.b ), rock = smoothstep( 0.42, 0.60, steep ) * ( 1.0 - snow ); vec3 c = mix( ${K[1]} * ( 0.72 + 0.56 * field ), ${K[0]} * ( 0.45 + 1.1 * crown ), wood ); c = mix( c, ${K[2]} * ( 0.7 + 0.6 * skNoise( vec2( q.x + q.y, vHrWorld.y * 3.0 ) / 14.0 ) ), rock ); diffuseColor.rgb = mix( mix( vColor.rgb, c, 0.86 ), vColor.rgb, snow ); }`) : after(f, '#include <color_fragment>', `	{ vec2 q = vHrWorld.xz; float wood = smoothstep( ${K[3]} - 0.06, ${K[3]} + 0.06, skNoise( q / 130.0 ) ), snow = smoothstep( 0.45, 0.60, vColor.b ); vec3 c = mix( ${K[1]} * ( 0.72 + 0.56 * skHash( floor( q / 85.0 ) ) ), ${K[0]}, wood ); diffuseColor.rgb = mix( mix( vColor.rgb, c, 0.8 ), vColor.rgb, snow ); }`);
    if (night) f = after(f, '#include <emissivemap_fragment>', `	{ vec2 c = floor( vHrWorld.xz / 34.0 ), l = ( fract( vHrWorld.xz / 34.0 ) - 0.5 - 0.35 * ( vec2( skHash( c ), skHash( c + 5.0 ) ) - 0.5 ) ) * 34.0; float town = smoothstep( ${theme === 'forest' ? '0.66, 0.80' : '0.46, 0.66'}, skNoise( vHrWorld.xz / 260.0 + 3.0 ) ), w = 1.2 + fwidth( l.x ) + fwidth( l.y ); totalEmissiveRadiance += step( 0.45, skHash( c + 1.3 ) ) * town * exp( - dot( l, l ) / ( w * w ) ) * min( 1.0, 9.0 / ( w * w ) ) * vec3( 1.0, 0.66, 0.34 ) * 1.6; }`);
    sh.fragmentShader = f;
  });
}
