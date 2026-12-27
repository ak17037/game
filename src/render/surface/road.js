// Layered asphalt.
//
//   aggregate   1.6 m tile: stones in binder, height, tone and slope
//   macro       24 m tile: cracks, sealed joints, repair patches, potholes, wear
//   parallax    the ray is walked through cracks, holes and stones near the camera
//   on top      rubber on the racing line (vertex colours), tyre streaks, dust at
//               the edges, and in the rain a film of water with puddles
//
// It is visual only: the car's suspension follows Track.surfaceHeight(), which has
// its own bumps, and nothing here changes the road the physics drives on.
import * as THREE from 'three';
import { bake } from './bake.js';
import { sharp, tex } from '../sharp.js';
import { patch, after, swap, worldPos, FRAME } from './patch.js';
import { INDOOR_PARS, indoorUniforms, indoorOn } from '../structures/indoor.js';

const DETAIL = 1.6, MACRO = 24;

// The same puddle mask as in the shader (without the grain of the stones), so that
// wheels splash where water is really seen. lat, s: metres across and along.
const fr = (x) => x - Math.floor(x);
const H = (x, y) => { const a = fr(x * 0.1031), b = fr(y * 0.1031), d = a * (b + 33.33) + b * (a + 33.33) + a * (a + 33.33); return fr((a + d + b + d) * (a + d)); };
const N = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); return (H(i, j) * (1 - f) + H(i + 1, j) * f) * (1 - g) + (H(i, j + 1) * (1 - f) + H(i + 1, j + 1) * f) * g; };
export const puddleAt = (lat, s) => N(lat * 0.42 + 3, s * 0.16 + 3) * 0.65 + N(lat * 1.3, s * 0.5) * 0.35 > 0.62;

let shared = null;
export function roadTextures(renderer) {
  if (shared) return shared;
  // R height, G tone, BA slope
  const detail = bake(renderer, `
    float hgt(vec2 uv, out float tone){
      vec3 a = cells(uv * 150.0, vec2(150.0)), b = cells(uv * 260.0 + 11.0, vec2(260.0));
      float s1 = smoothstep(0.02, 0.24, a.y) * (0.45 + 0.55 * a.z), s2 = smoothstep(0.02, 0.26, b.y) * (0.3 + 0.5 * b.z);
      float big = step(0.42, a.z), n = fbm(uv * 14.0, vec2(14.0));
      tone = mix(0.30 + 0.25 * b.z * s2, 0.36 + 0.62 * fract(a.z * 7.3), s1 * big) * (0.82 + 0.36 * n);
      return clamp(max(s1 * big, s2 * 0.62) * 0.8 + 0.2 * n, 0.0, 1.0);
    }
    void main(){ float t, q; float e = 1.0 / 1024.0; float h = hgt(vUv, t), hx = hgt(vUv + vec2(e, 0.0), q), hy = hgt(vUv + vec2(0.0, e), q);
      outColor = vec4(h, t, clamp(0.5 + (h - hx) * 0.9, 0.0, 1.0), clamp(0.5 + (h - hy) * 0.9, 0.0, 1.0)); }`, 1024, { name: 'asphalt-detail' });
  // R depth of cracks and holes, G wear (0.5 = even), B repair patches, A sealed joints
  const macro = bake(renderer, `
    void main(){
      vec2 P = vUv * 24.0; float warp = fbm(vUv * 48.0, vec2(48.0)) - 0.5, warp2 = fbm(vUv * 48.0 + 19.0, vec2(48.0)) - 0.5; vec2 W = vec2(warp, warp2);
      // long wandering cracks along the borders of large cells, open only in places
      vec3 c = cells(vUv * 7.0 + W * 0.22, vec2(7.0)); float where = fbm(vUv * 5.0 + 3.0, vec2(5.0)), wide = 0.006 + 0.012 * fbm(vUv * 60.0, vec2(60.0));
      float line = c.y * 24.0 / 7.0, crack = (1.0 - smoothstep(wide * 0.5, wide * 1.5, line)) * smoothstep(0.50, 0.60, where);
      // tired areas break up into a fine net
      vec3 f = cells(vUv * 90.0 + W * 1.4, vec2(90.0)); float net = (1.0 - smoothstep(0.0, 0.055, f.y)) * smoothstep(0.66, 0.74, fbm(vUv * 6.0 + 21.0, vec2(6.0)));
      // some of the long cracks have been sealed with tar
      float seal = (1.0 - smoothstep(0.022, 0.034, line + 0.012 * warp)) * smoothstep(0.56, 0.50, where) * step(0.55, c.z);
      // repairs: rectangles square to the road
      vec2 g = P / vec2(6.0, 8.0), gi = floor(g), gf = fract(g) * vec2(6.0, 8.0); vec2 r = h22(gi + 5.0); float has = step(0.72, h21(gi + 9.0));
      vec2 size = vec2(0.8 + 2.2 * r.x, 1.0 + 3.6 * r.y), at = vec2(3.0, 4.0) + (r.yx - 0.5) * 1.6, q = abs(gf - at) - size * 0.5; float box = max(q.x, q.y) + warp * 0.05;
      float patchy = has * (1.0 - smoothstep(-0.01, 0.01, box)) * (0.55 + 0.45 * r.x), joint = has * (1.0 - smoothstep(0.008, 0.022, abs(box)));
      // potholes: a few ragged bowls
      vec2 k = P / 6.0, ki = floor(k), kf = (fract(k) - 0.5) * 6.0; vec2 kr = h22(ki + 31.0); float hole = step(0.80, h21(ki + 41.0)), rad = 0.16 + 0.26 * kr.x;
      vec2 bo = kf - (kr - 0.5) * 3.6; float ba = kr.y * 3.1, rag = fbm(vUv * 170.0 + 5.0, vec2(170.0)) - 0.5; bo = mat2(cos(ba), sin(ba), -sin(ba), cos(ba)) * bo;
      float bowl = hole * (1.0 - smoothstep(rad * 0.45, rad, length(bo * vec2(1.0, 0.55 + 0.4 * kr.x)) + warp * 0.55 + rag * 0.34)) * (0.55 + 0.45 * fbm(vUv * 210.0, vec2(210.0)));
      float wear = fbm(vUv * 9.0 + 2.0, vec2(9.0)) * 0.6 + fbm(vUv * 34.0, vec2(34.0)) * 0.4;
      outColor = vec4(max(max(crack, net * 0.55) * 0.42 * (1.0 - patchy), max(joint * 0.22, bowl)), wear, patchy, seal);
    }`, 2048, { name: 'asphalt-macro' });
  return shared = { detail, macro };
}

// opts: steps (0 = no parallax), half (road half width, 0 = no edges), age 0..1,
// wet, ripples ({ tex, rect } from water.js), tone, racing (tyre streaks)
export function roadMaterial(mat, renderer, { steps = 0, half = 0, age = 0.5, wet = false, ripples = null, tone = 1, racing = false, scale = 4 } = {}) {
  const T = roadTextures(renderer);
  mat.map = mat.normalMap = mat.roughnessMap = null; mat.color.setScalar(1); mat.roughness = 1; mat.metalness = 0;
  // the road's own coordinates, in metres: x across, y along
  return patch(mat, `road-${steps}-${half > 0 ? 1 : 0}-${wet ? 1 : 0}-${racing ? 1 : 0}-${ripples ? 1 : 0}`, (sh) => {
    Object.assign(sh.uniforms, { uRoadD: { value: T.detail }, uRoadM: { value: T.macro }, uRoad: { value: new THREE.Vector4(half, age, tone, scale) }, ...(ripples && { uRip: ripples.map, uRipRect: ripples.rect }) });
    worldPos(sh);
    sh.vertexShader = 'varying vec2 vRoad;\n' + after(sh.vertexShader, '#include <uv_vertex>', 'vRoad = uv;');
    const dry = wet && indoorOn(); if (dry) Object.assign(sh.uniforms, indoorUniforms);
    let f = `${dry ? INDOOR_PARS : ''}
varying vec2 vRoad; uniform sampler2D uRoadD, uRoadM; uniform vec4 uRoad;
${ripples ? 'uniform sampler2D uRip; uniform vec4 uRipRect;' : ''}
${FRAME}
float hrH( vec2 p ) { vec3 q = fract( p.xyx * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float hrN( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( hrH( i ), hrH( i + vec2( 1, 0 ) ), f.x ), mix( hrH( i + vec2( 0, 1 ) ), hrH( i + 1.0 ), f.x ), f.y ); }
vec4 hrMacro( vec2 p, vec2 gx, vec2 gy ) { return textureGrad( uRoadM, p / ${MACRO}.0, gx / ${MACRO}.0, gy / ${MACRO}.0 ); }
// depth below the surface (m): stones, cracks, holes
float hrDepth( vec2 p, vec2 gx, vec2 gy, float edge, out vec4 M, out vec4 D ) {
  M = hrMacro( p, gx, gy ); D = textureGrad( uRoadD, p / ${DETAIL}, gx / ${DETAIL}, gy / ${DETAIL} );
  float hole = smoothstep( 0.45, 1.0, M.r ) * edge;
  return ( 1.0 - D.r ) * 0.0055 + min( M.r, 0.45 ) * 0.040 * uRoad.y + hole * 0.045 - M.b * 0.003;
}
` + sh.fragmentShader;
    f = swap(f, '#include <map_fragment>', `
	vec2 hrP = vRoad * uRoad.w, hrGx = dFdx( hrP ) * ${sharp.grad.toFixed(3)}, hrGy = dFdy( hrP ) * ${sharp.grad.toFixed(3)}; vec4 hrM, hrD; float hrDist = length( vViewPosition );
	float hrLat = ${half > 0 ? 'abs( hrP.x ) - uRoad.x' : '- 1.0'}; // metres past the white line (negative on the road)
	float hrEdge = ${half > 0 ? 'smoothstep( - 2.4, - 0.6, hrLat )' : '1.0'} * uRoad.y;
	vec3 hrNg = normalize( cross( dFdx( vViewPosition ), dFdy( vViewPosition ) ) ); HrFrame hrF = hrFrame( - vViewPosition, hrP );
	float hrNear = 1.0 - smoothstep( 9.0, 17.0, hrDist );
	${steps ? `if ( hrNear > 0.0 ) {
		vec3 v = normalize( vViewPosition ), n = dot( hrNg, v ) < 0.0 ? - hrNg : hrNg; float vz = max( dot( v, n ), 0.16 );
		// how far the ray slides along the road per metre of depth
		vec2 slide = - vec2( dot( v, hrF.t ), dot( v, hrF.b ) ) / vz * hrNear; float top = 0.052, layer = top / float( ${steps} ), at = 0.0, d0 = 0.0, last = 0.0; vec2 q = hrP;
		for ( int i = 0; i < ${steps}; i ++ ) { d0 = hrDepth( q, hrGx, hrGy, hrEdge, hrM, hrD ); if ( at >= d0 ) break; last = d0 - at; at += layer; q = hrP + slide * at; }
		float over = at - d0; q -= slide * layer * clamp( over / max( over + last, 1e-5 ), 0.0, 1.0 ); hrP = q;
	}` : ''}
	float hrZ = hrDepth( hrP, hrGx, hrGy, hrEdge, hrM, hrD );
	// two rotated samples far apart hide the repetition of the big texture
	vec4 hrM2 = hrMacro( hrP.yx * vec2( 0.61, 0.57 ) + 7.3, hrGx.yx * 0.6, hrGy.yx * 0.6 );
	float hrFine = 1.0 - smoothstep( 30.0, 95.0, hrDist ), hrWear = ( hrM.g + hrM2.g ) - 1.0;
	float hrTone = mix( 0.62, hrD.g, hrFine ) * ( 1.0 + hrWear * 0.75 ) * 0.118 * uRoad.z;
	vec3 hrC = vec3( 1.0, 0.985, 0.955 ) * hrTone;
	hrC = mix( hrC, hrC * vec3( 0.62, 0.63, 0.66 ), hrM.b * 0.85 );            // fresh asphalt is darker and bluer
	hrC *= 1.0 - 0.80 * smoothstep( 0.05, 0.35, hrM.r ) * mix( uRoad.y, 1.0, hrEdge );
	hrC = mix( hrC, vec3( 0.012 ), hrM.a * 0.9 * uRoad.y );                    // tar
	${racing ? `{ // long streaks left by tyres
		float s = hrN( vec2( hrP.x * 7.0, hrP.y * 0.045 ) ) * hrN( vec2( hrP.x * 2.3 + 9.0, hrP.y * 0.013 ) ); hrC *= 1.0 - 0.42 * smoothstep( 0.30, 0.62, s ) * ( 1.0 - smoothstep( - 1.2, - 0.3, hrLat ) ); }` : ''}
	${half > 0 ? `{ // dust, grit and crumbling asphalt towards the edge
		float n = hrM2.g * 0.6 + hrM.g * 0.6, e = smoothstep( - 1.9, 0.1, hrLat + ( n - 0.6 ) * 1.6 ); hrC = mix( hrC, vec3( 0.150, 0.128, 0.096 ) * ( 0.7 + 0.6 * hrD.g ), e * 0.55 * ( 0.4 + 0.6 * uRoad.y ) ); }` : ''}
	diffuseColor.rgb *= hrC;
	float hrPuddle = 0.0;
	${wet ? `{ // water stands in the hollows; the rest is a thin film
		float low = hrN( hrP * vec2( 0.42, 0.16 ) + 3.0 ) * 0.65 + hrN( hrP * vec2( 1.3, 0.5 ) ) * 0.35 + hrZ * 6.0 - 0.04 * hrD.r + hrEdge * 0.10;
		float hrRain = ${dry ? 'smoothstep( 0.15, 0.6, indoor( vHrWorld ).x )' : '1.0'}; hrPuddle = smoothstep( 0.60, 0.70, low ) * hrRain; diffuseColor.rgb *= mix( 1.0, mix( 0.62, 0.36, hrPuddle ), hrRain ); }` : ''}`);
    f = after(f, '#include <roughnessmap_fragment>', `
	roughnessFactor = ${wet ? 'mix( mix( 0.46, 0.34, 1.0 - hrD.r ), 0.035, hrPuddle )' : 'clamp( 0.97 - 0.12 * hrD.r * hrFine - 0.10 * hrM.b - 0.45 * hrM.a * uRoad.y - 0.10 * hrWear, 0.35, 1.0 )'};`);
    f = after(f, '#include <normal_fragment_maps>', `
	{ // slope of the stones and of the crack walls
		vec2 s = ( hrD.ba - 0.5 ) * ${wet ? '0.55 * ( 1.0 - hrPuddle )' : '1.25'} * hrFine;
		if ( hrNear > 0.0 ) { float e = 0.012, m = min( hrM.r, 0.45 + 0.55 * hrEdge ); s += ( vec2( m - min( hrMacro( hrP + vec2( e, 0.0 ), hrGx, hrGy ).r, 0.45 + 0.55 * hrEdge ), m - min( hrMacro( hrP + vec2( 0.0, e ), hrGx, hrGy ).r, 0.45 + 0.55 * hrEdge ) ) ) * - 1.6 * uRoad.y * hrNear${wet ? ' * ( 1.0 - hrPuddle )' : ''}; }
		${ripples ? `if ( hrPuddle > 0.0 ) { vec2 u = ( vHrWorld.xz - uRipRect.xy ) * uRipRect.z; if ( u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0 ) { vec4 r = texture2D( uRip, u ); vec3 g = ( viewMatrix * vec4( r.z, 0.0, r.w, 0.0 ) ).xyz; normal = normalize( normal - g * 0.9 * hrPuddle ); } }` : ''}
		normal = normalize( normal + normalize( hrF.t ) * s.x + normalize( hrF.b ) * s.y );
	}`);
    sh.fragmentShader = f;
  });
}

// Painted lines: scuffed through to the asphalt below, still easy to read.
export function paintMaterial(mat, renderer, { wear = 0.5, scale = 4, half = 0 } = {}) {
  const T = roadTextures(renderer);
  return patch(mat, 'road-paint', (sh) => {
    Object.assign(sh.uniforms, { uRoadD: { value: T.detail }, uRoadM: { value: T.macro }, uPaint: { value: wear } });
    worldPos(sh);
    sh.fragmentShader = swap('uniform sampler2D uRoadD, uRoadM; uniform float uPaint;\n' + sh.fragmentShader, '#include <map_fragment>', `
	{ vec2 p = vHrWorld.xz; vec4 D = ${tex('uRoadD', `p / ${DETAIL}`)}, M = ${tex('uRoadM', 'p / 11.0')};
	  // worn spots show the asphalt's colour. They are not cut out: holes smaller than a
  // pixel would break a distant line into dashes. The grain fades before it gets there
  float near = 1.0 - smoothstep( 0.010, 0.045, length( fwidth( p ) ) ), bare = ( M.g - 0.5 ) * 1.5 + ( 0.5 - D.r ) * 0.55 * near + uPaint * 0.62 - 0.42;
	  diffuseColor.rgb *= mix( vec3( 0.86, 0.85, 0.82 ), vec3( 0.52, 0.50, 0.46 ), smoothstep( - 0.25, 0.22, bare ) ) * ( 0.86 + 0.2 * D.g );
  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.045, 0.044, 0.042 ), smoothstep( 0.18, 0.18 + mix( 0.30, 0.06, near ), bare ) ); }`);
  });
}

// Concrete, stone and kerbs: grain, stains and streaks in world space, so long
// barriers never show a repeating picture.
export function stoneMaterial(mat, renderer, { streaks = true, cracks = streaks, strength = 1 } = {}) {
  const T = roadTextures(renderer);
  return patch(mat, `stone-${streaks ? 1 : 0}${cracks ? 1 : 0}`, (sh) => {
    Object.assign(sh.uniforms, { uRoadD: { value: T.detail }, uRoadM: { value: T.macro }, uStone: { value: strength } });
    worldPos(sh);
    let f = `uniform sampler2D uRoadD, uRoadM; uniform float uStone;\n${FRAME}\n` + sh.fragmentShader;
    f = after(f, '#include <map_fragment>', `
	vec3 stN = normalize( cross( dFdx( vHrWorld ), dFdy( vHrWorld ) ) ); vec2 stP = abs( stN.y ) > 0.7 ? vHrWorld.xz : vec2( dot( vHrWorld.xz, vec2( - stN.z, stN.x ) ), vHrWorld.y );
	vec4 stD = ${tex('uRoadD', 'stP / 2.6')}, stM = ${tex('uRoadM', 'stP / 13.0')};
	diffuseColor.rgb *= mix( 1.0, ( 0.74 + 0.38 * stM.g ) * ( 0.90 + 0.16 * stD.g ) ${cracks ? '* ( 1.0 - 0.45 * smoothstep( 0.1, 0.4, stM.r ) )' : ''}, uStone );
	${streaks ? 'if ( abs( stN.y ) < 0.5 ) { float s = texture2D( uRoadM, vec2( stP.x / 9.0, stP.y / 70.0 ), 5.0 ).g; diffuseColor.rgb *= 1.0 - 0.5 * smoothstep( 0.52, 0.76, s ) * uStone; }' : ''}`);
    f = after(f, '#include <normal_fragment_maps>', `
	{ HrFrame F = hrFrame( - vViewPosition, stP ); normal = normalize( normal + ( normalize( F.t ) * ( stD.b - 0.5 ) + normalize( F.b ) * ( stD.a - 0.5 ) ) * 0.55 * uStone * ( 1.0 - smoothstep( 12.0, 40.0, length( vViewPosition ) ) ) ); }`);
    sh.fragmentShader = f;
  });
}

// Turf seen from above: layers of single blades. R tone, G height, BA slope
let turf = null;
function turfTexture(renderer) {
  return turf ??= bake(renderer, `
    vec2 lawn(vec2 uv){ float best = 0.0, tone = 0.20 + 0.12 * vn(uv * 90.0, vec2(90.0));
      for (int k = 0; k < 26; k++) { float fk = float(k); vec2 per = vec2(k < 13 ? 44.0 : 30.0), p = uv * per + vec2(fk * 0.37, fk * 0.71), c = floor(p), f = fract(p) - 0.5; vec2 id = mod(c, per) + fk * 13.7;
        vec4 r = vec4(h22(id), h22(id + 7.3)); if (r.w < 0.12) continue; float a = r.x * 6.2832, l = 0.22 + 0.22 * r.y; vec2 d = vec2(cos(a), sin(a)), q = f - (r.zw - 0.5) * 0.12;
        float t = clamp(dot(q, d) / l, -1.0, 1.0), bend = 0.10 * (r.z - 0.5) * t * t, w = 0.050 * (1.0 - 0.8 * smoothstep(-0.2, 1.0, t)); float dist = abs(dot(q, vec2(-d.y, d.x)) - bend) + max(abs(dot(q, d)) - l, 0.0) * 3.0;
        float h = 0.25 + 0.55 * fk / 26.0 + 0.2 * (t * 0.5 + 0.5); if (dist < w && h > best) { best = h; tone = (0.34 + 0.42 * h) * (0.78 + 0.5 * r.y) + 0.16 * (t * 0.5 + 0.5); } }
      return vec2(tone, best); }
    void main(){ float e = 1.0 / 1024.0; vec2 c = lawn(vUv); float x = lawn(vUv + vec2(e, 0.0)).y - c.y, y = lawn(vUv + vec2(0.0, e)).y - c.y; outColor = vec4(c, clamp(0.5 - vec2(x, y) * 0.8, 0.0, 1.0)); }`, 1024, { name: 'turf' });
}

// Open ground: grass at two scales, bare earth on slopes and in worn spots.
export function groundMaterial(mat, renderer, { dirt = 0x6b5a42, rock = 0x77716a, city = false, beach = null } = {}) {
  const T = roadTextures(renderer), d = new THREE.Color(dirt), k = new THREE.Color(rock), lawn = turfTexture(renderer);
  return patch(mat, `ground-${city ? 1 : 0}${beach === null ? '' : 'b'}`, (sh) => {
    Object.assign(sh.uniforms, { uRoadD: { value: T.detail }, uRoadM: { value: T.macro }, uDirt: { value: d }, uRock: { value: k }, ...(lawn && { uTurf: { value: lawn } }) });
    worldPos(sh);
    sh.vertexShader = 'varying vec3 vGrN;\n' + after(sh.vertexShader, '#include <begin_vertex>', 'vGrN = normal;');
    let f = `varying vec3 vGrN; uniform sampler2D uRoadD, uRoadM, uTurf; uniform vec3 uDirt, uRock;\n` + sh.fragmentShader;
    f = swap(f, '#include <map_fragment>', `
	vec4 grA = texture2D( map, vMapUv ), grB = texture2D( map, vMapUv.yx * 0.173 + 0.31 ); vec2 grW = vHrWorld.xz;
	vec4 grM = texture2D( uRoadM, grW / 61.0 ), grM2 = texture2D( uRoadM, grW.yx / 17.0 ); vec4 grD = ${tex('uRoadD', 'grW / 1.9')};
	${city ? `float grF = 1.0 - smoothstep( 20.0, 95.0, length( vViewPosition ) ), grV = smoothstep( 0.42, 0.58, vColor.a + ( grM2.g - 0.5 ) * 0.5 ); vec4 grT = ${tex('uTurf', 'grW / 2.3')}; grA.rgb = mix( grA.rgb, vec3( 0.050, 0.086, 0.030 ) * mix( 1.0, grT.r * 1.75 + 0.10, grF ) * 6.0, grV );` : `float grF = 1.0 - smoothstep( 20.0, 95.0, length( vViewPosition ) ); vec4 grT = mix( ${tex('uTurf', 'grW / 2.3')}, texture2D( uTurf, grW.yx / 3.7 + 0.4 ), 0.4 ); grA.rgb = mix( grA.rgb, vec3( 0.054, 0.090, 0.030 ) * ( grT.r * 1.75 + 0.10 ), 0.85 * grF + 0.1 );`}
	vec3 grC = grA.rgb * ( 0.55 + 0.45 * grB.rgb / max( dot( grB.rgb, vec3( 0.333 ) ), 0.02 ) ) * ( 0.72 + 0.56 * grM.g );
	${city ? '' : `float grS = 1.0 - normalize( vGrN ).y, grE = smoothstep( 0.60, 0.74, grM.g * 0.55 + grM2.g * 0.5 + grS * 0.8 );
	grC = mix( grC, uDirt * ( 0.45 + 0.8 * grD.g ), grE * 0.8 ); grC = mix( grC, uRock * ( 0.4 + 0.9 * grD.g ) * ( 0.7 + 0.5 * grM2.g ), smoothstep( 0.24, 0.42, grS + ( grM2.g - 0.5 ) * 0.2 ) );`}
	// sun-bleached and mown patches: real turf is far from a single green
	float grL = dot( grC, vec3( 0.25, 0.65, 0.10 ) ), grY = smoothstep( 0.35, 0.75, grM2.g * 0.45 + grM.a * 0.2 + grM.g * 0.6 );
	grC = mix( vec3( grL ), grC, 0.62 ) * mix( vec3( 1.0, 0.98, 0.86 ), vec3( 1.42, 1.14, 0.62 ), grY * ${city ? '0.0' : '0.75'} );
	${beach === null ? '' : `{ // sand along the sea, dark where the waves reach
		float h = vHrWorld.y - ( ${beach.toFixed(2)} ) + ( grM2.g - 0.5 ) * 1.6, s = 1.0 - smoothstep( 0.7, 1.7, h ); vec3 sand = vec3( 0.52, 0.42, 0.28 ) * ( 0.62 + 0.5 * grD.g ) * ( 0.85 + 0.3 * grM.g ); grC = mix( grC, sand * mix( 0.42, 1.0, smoothstep( 0.2, 0.9, h ) ), s ); }`}
	diffuseColor.rgb *= grC;`);
    f = after(f, '#include <lights_fragment_end>', '	reflectedLight.directSpecular *= 0.2; reflectedLight.indirectSpecular *= 0.4; // turf shades itself');
    sh.fragmentShader = f;
  });
}
