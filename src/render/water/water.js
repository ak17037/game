// Water: the sea, the harbour, ponds and streams.
//
// The surfaces are drawn after the rest of the scene has been resolved, so the
// shader can look at what lies behind them: it bends that picture (refraction),
// darkens it with depth, and mixes in the reflection of the sky and, on High and
// Ultra, of the buildings and trees around, found by marching through the depth
// buffer. Waves come from a few moving sines in the mesh, a scrolling normal map
// and the ripple field.
import * as THREE from 'three';
import { waterNormal } from '../textures.js';
import { Ripples } from './ripples.js';
import { INDOOR_PARS, indoorUniforms } from '../structures/indoor.js';

export const timeU = { value: 0 };

// expanding rings of raindrops, cheap enough for puddles: returns a slope
export const RINGS = `
vec2 hrHash2( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * vec3( 0.1031, 0.1030, 0.0973 ) ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.xx + q.yz ) * q.zy ); }
vec2 rainRings( vec2 p, float t ) {
  vec2 s = vec2( 0.0 );
  for ( int k = 0; k < 2; k ++ ) {
    vec2 q = p * ( k == 0 ? 2.1 : 3.3 ) + float( k ) * 17.3, c = floor( q ); float tt = t * 1.35 + float( k ) * 0.37;
    vec2 r = hrHash2( c + floor( tt + hrHash2( c ).x ) * 7.1 ); float age = fract( tt + hrHash2( c ).x );
    vec2 d = fract( q ) - ( 0.28 + 0.44 * r ); float l = length( d ), w = l - age * 0.42;
    s += d / max( l, 1e-3 ) * cos( w * 62.0 ) * smoothstep( 0.075, 0.0, abs( w ) ) * ( 1.0 - age ) * smoothstep( 0.0, 0.06, age );
  }
  return s;
}`;

const VERT = `
uniform float uTime; uniform vec4 uWave; // height, length, speed, ripple height
uniform vec4 uRipRect; uniform sampler2D uRip;
attribute vec2 aFlow; attribute float aDepth; varying vec3 vW; varying vec2 vFlow; varying float vBank; varying vec2 vSlope;
void main() {
  vec4 w = modelMatrix * vec4( position, 1.0 ); float far = 1.0 - smoothstep( 90.0, 420.0, distance( w.xz, cameraPosition.xz ) ); vec2 s = vec2( 0.0 );
  #ifndef STREAM
  // four crossing swells, each with its slope for the light
  for ( int i = 0; i < 4; i ++ ) { float f = float( i ), a = f * 1.9 + 0.4; vec2 d = vec2( cos( a ), sin( a ) ); float k = 6.283 / ( uWave.y * ( 1.0 + f * 0.62 ) ), p = dot( w.xz, d ) * k + uTime * uWave.z * sqrt( k ) * 3.1, h = uWave.x / ( 1.0 + f * 0.5 ); w.y += sin( p ) * h * far; s += d * cos( p ) * h * k; }
  #endif
  #ifdef RIPPLES
  { vec2 u = ( w.xz - uRipRect.xy ) * uRipRect.z; if ( u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0 ) w.y += textureLod( uRip, u, 0.0 ).r * uWave.w; }
  #endif
  vW = w.xyz; vFlow = aFlow; vBank = aDepth; vSlope = s * far;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

const FRAG = `
precision highp float;
uniform highp sampler2D tDepth; uniform sampler2D tColor, tNormal, uRip; uniform samplerCube tSky; uniform vec4 uCam; uniform vec2 uRes; uniform mat4 uProj; uniform float uTime, uSkyGain, uFog, uChop, uRain, uNight;
uniform vec3 uSunDir, uSunColor, uDeep, uClear, uFogColor, uFlatSky; uniform vec4 uRipRect; uniform bool uCube;
varying vec3 vW; varying vec2 vFlow; varying float vBank; varying vec2 vSlope;
float linZ( float d ) { return uCam.x * uCam.y / ( uCam.y - ( uCam.y - uCam.x ) * d ); }
${RINGS}
vec3 sky( vec3 d ) { d.y = abs( d.y ) + 0.012; return uCube ? min( textureCube( tSky, d ).rgb * uSkyGain, vec3( 9.0 ) ) : uFlatSky; }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes; vec3 toCam = cameraPosition - vW; float dist = length( toCam ); vec3 V = toCam / dist; float z = ( viewMatrix * vec4( vW, 1.0 ) ).z * - 1.0;
  #ifdef SCENE
  float zs = linZ( textureLod( tDepth, uv, 0.0 ).r ); if ( z > zs + 0.01 * z * 0.05 ) discard;
  #endif
  // ---- surface
  float near = 1.0 - smoothstep( 60.0, 600.0, dist ); vec2 p = vW.xz, s = vSlope;
  #ifdef STREAM
  // two phases of the same picture drift with the current and fade into each other
  { float t = uTime * 0.55, a = fract( t ), b = fract( t + 0.5 ); vec2 f = vFlow * 1.5; vec2 n = mix( texture2D( tNormal, p * 0.45 - f * a ).xy, texture2D( tNormal, p * 0.45 + 0.37 - f * b ).xy, abs( a * 2.0 - 1.0 ) ) - 0.5; s += n * 1.15 * uChop; }
  #else
  s += ( texture2D( tNormal, p * 0.085 + uTime * vec2( 0.011, 0.007 ) ).xy + texture2D( tNormal, p.yx * 0.23 - uTime * vec2( 0.013, 0.019 ) ).xy - 1.0 ) * uChop * mix( 0.35, 1.0, near );
  #endif
  if ( uRain > 0.0 && dist < 70.0 ) s += rainRings( p, uTime ) * 0.16 * uRain * ( 1.0 - dist / 70.0 );
  #ifdef RIPPLES
  { vec2 u = ( p - uRipRect.xy ) * uRipRect.z; if ( u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0 ) s += textureLod( uRip, u, 0.0 ).ba * 1.3; }
  #endif
  vec3 N = normalize( vec3( - s.x, 1.0, - s.y ) ); float nv = clamp( dot( N, V ), 0.0, 1.0 ), fres = 0.02 + 0.98 * pow( 1.0 - max( nv, 0.03 ), 5.0 );
  // ---- what lies below
  vec3 body = uDeep; float shore = 1.0; vec3 under = uDeep;
  #ifdef SCENE
  float thick = max( zs - z, 0.0 ); vec2 bend = ( viewMatrix * vec4( N.x, 0.0, N.z, 0.0 ) ).xy * vec2( 0.05, 0.09 ) * min( thick, 1.2 ) / max( z * 0.18, 1.0 ); vec2 q = clamp( uv + bend, 0.002, 0.998 ); float zq = linZ( textureLod( tDepth, q, 0.0 ).r );
  if ( zq < z ) { q = uv; zq = zs; } // never bend something in front of the water into it
  float column = min( max( zq - z, 0.0 ) * mix( 1.0, abs( V.y ), 0.65 ), 60.0 ); vec3 keep = exp( - column * uClear );
  under = min( textureLod( tColor, q, 0.0 ).rgb, vec3( 6.0 ) ) * keep + uDeep * ( 1.0 - keep ); shore = smoothstep( 0.0, 0.10, thick );
  #endif
  // ---- reflection
  vec3 R = reflect( - V, N ); vec3 refl = sky( R );
  #ifdef SSR
  if ( dist < 380.0 && nv < 0.75 ) {
    vec3 o = ( viewMatrix * vec4( vW, 1.0 ) ).xyz, d = normalize( ( viewMatrix * vec4( normalize( vec3( R.x, abs( R.y ), R.z ) ), 0.0 ) ).xyz ); float st = 0.5 + dist * 0.012, t = st;
    for ( int i = 0; i < 18; i ++ ) {
      vec3 h = o + d * t; if ( h.z > - uCam.x ) break; vec2 u = vec2( uProj[ 0 ][ 0 ] * h.x, uProj[ 1 ][ 1 ] * h.y ) / - h.z * 0.5 + 0.5; if ( u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0 ) break;
      float zh = linZ( textureLod( tDepth, u, 0.0 ).r ), over = - h.z - zh;
      if ( over > 0.0 && over < st * 2.6 + 1.0 && zh < 6000.0 ) { vec2 e = smoothstep( vec2( 0.0 ), vec2( 0.12 ), min( u, 1.0 - u ) ); refl = mix( refl, min( textureLod( tColor, u, 0.0 ).rgb, vec3( 6.0 ) ), e.x * e.y * ( 1.0 - float( i ) / 22.0 ) ); break; }
      st *= 1.28; t += st;
    }
  }
  #endif
  vec3 c = mix( under, refl, fres );
  // sun on the crests, widened with distance so it never sparkles into noise
  vec3 H = normalize( V + uSunDir ); float g = mix( 900.0, 140.0, smoothstep( 20.0, 500.0, dist ) ); c += uSunColor * min( pow( max( dot( N, H ), 0.0 ), g ) * g * 0.018, 9.0 ) * ( 0.05 + fres );
  // foam: broken lines at the shore, streaks in the current
  float fn = texture2D( tNormal, p * 0.6 + uTime * 0.03 ).x * 0.6 + texture2D( tNormal, p.yx * 1.7 - uTime * 0.05 ).y * 0.4, foam = 0.0;
  #ifdef SCENE
  foam = smoothstep( 0.34, 0.0, thick * abs( V.y ) + 0.03 ) * smoothstep( 0.46, 0.62, fn ) * 0.55;
  #endif
  #ifdef STREAM
  foam = foam * 0.35 + smoothstep( 0.55, 0.72, fn + abs( vBank ) * 0.10 ) * 0.22 * ( 1.0 - smoothstep( 30.0, 90.0, dist ) );
  shore *= 1.0 - smoothstep( 0.62, 1.0, abs( vBank ) + ( fn - 0.5 ) * 0.5 ); // ragged, shallow edges
  #endif
  c = mix( c, ( uFogColor * 0.7 + uSunColor * 0.10 ) * 0.9, foam );
  float f = 1.0 - exp( - uFog * uFog * dist * dist ); c = mix( c, uFogColor, f );
  gl_FragColor = vec4( c, shore );
}`;

// Wet asphalt: buildings, lamps, headlights and cars mirrored in the puddles and,
// smeared, in the film of water between them. Drawn over the road once the scene is
// complete; where the march finds nothing the road keeps its own sky reflection.
const WET_VERT = 'varying vec3 vW; varying vec2 vR; void main() { vR = uv * 4.0; vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const WET_FRAG = `
precision highp float;
${INDOOR_PARS}
uniform highp sampler2D tDepth; uniform sampler2D tColor, uRip; uniform vec4 uCam, uRipRect; uniform vec2 uRes; uniform mat4 uProj; uniform float uTime, uRain;
varying vec3 vW; varying vec2 vR;
float linZ( float d ) { return uCam.x * uCam.y / ( uCam.y - ( uCam.y - uCam.x ) * d ); }
float hrH( vec2 p ) { vec3 q = fract( p.xyx * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float hrN( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( hrH( i ), hrH( i + vec2( 1, 0 ) ), f.x ), mix( hrH( i + vec2( 0, 1 ) ), hrH( i + 1.0 ), f.x ), f.y ); }
${RINGS}
void main() {
  vec3 toCam = cameraPosition - vW; float dist = length( toCam ); if ( dist > 260.0 ) discard; vec3 V = toCam / dist, o = ( viewMatrix * vec4( vW, 1.0 ) ).xyz; float z = - o.z;
  vec2 uv = gl_FragCoord.xy / uRes; if ( z > linZ( textureLod( tDepth, uv, 0.0 ).r ) * 1.004 + 0.06 ) discard;
  float low = hrN( vR * vec2( 0.42, 0.16 ) + 3.0 ) * 0.65 + hrN( vR * vec2( 1.3, 0.5 ) ) * 0.35, pool = smoothstep( 0.59, 0.68, low );
  float j = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) );
  vec2 s = vec2( hrN( vR * 9.0 ) - 0.5, hrN( vR * 9.0 + 17.0 ) - 0.5 ) * 0.05 * ( 1.0 - pool );
  if ( dist < 40.0 ) s += rainRings( vW.xz, uTime ) * 0.09 * pool * uRain * ( 1.0 - dist / 40.0 );
  { vec2 u = ( vW.xz - uRipRect.xy ) * uRipRect.z; if ( u.x > 0.0 && u.y > 0.0 && u.x < 1.0 && u.y < 1.0 ) s += textureLod( uRip, u, 0.0 ).ba * pool; }
  // on a slope the mirror tilts with the road, or its rays would run into the asphalt ahead
  vec3 G = normalize( cross( dFdx( vW ), dFdy( vW ) ) ); G *= sign( G.y ); vec3 N = normalize( G + vec3( - s.x, 0.0, - s.y ) ), R = reflect( - V, N ); R -= 2.0 * min( dot( R, G ), 0.0 ) * G; R.y = R.y + ( 1.0 - pool ) * ( j - 0.3 ) * 0.10; float nv = max( dot( N, V ), 0.03 ), fres = 0.02 + 0.98 * pow( 1.0 - nv, 5.0 );
  float gain = fres * mix( 0.42, 1.0, pool ) * smoothstep( 0.2, 0.6, uIndoorRect.z > 0.0 ? indoor( vW ).x : 1.0 ); // tunnels stay dry
  if ( gain < 0.015 ) discard;
  vec3 d = normalize( ( viewMatrix * vec4( normalize( R ), 0.0 ) ).xyz ); float st = 0.22 + dist * 0.014, t = st * ( 0.4 + j ); vec4 hit = vec4( 0.0 );
  for ( int i = 0; i < 20; i ++ ) {
    vec3 h = o + d * t; if ( h.z > - uCam.x ) break; vec2 u = vec2( uProj[ 0 ][ 0 ] * h.x, uProj[ 1 ][ 1 ] * h.y ) / - h.z * 0.5 + 0.5; if ( u.x < 0.0 || u.x > 1.0 || u.y < 0.0 || u.y > 1.0 ) break;
    float zh = linZ( textureLod( tDepth, u, 0.0 ).r ), over = - h.z - zh;
    if ( over > 0.0 && over < st * 2.4 + 0.5 && zh < 6000.0 ) { vec2 e = smoothstep( vec2( 0.0 ), vec2( 0.10 ), min( u, 1.0 - u ) ); hit = vec4( min( textureLod( tColor, u, 0.0 ).rgb, vec3( 10.0 ) ), e.x * e.y * ( 1.0 - float( i ) / 26.0 ) ); break; }
    st *= 1.24; t += st;
  }
  gl_FragColor = vec4( hit.rgb, hit.a * gain * ( 1.0 - smoothstep( 180.0, 260.0, dist ) ) );
}`;

// plane that is fine near its centre and coarse towards the horizon
function sheet(radius, rings, spokes, inner) {
  const pos = [0, 0, 0], idx = [];
  for (let i = 1; i <= rings; i++) { const r = inner * i + (radius - inner * rings) * (i / rings) ** 4; for (let k = 0; k < spokes; k++) { const a = k / spokes * 6.28319; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); } }
  for (let k = 0; k < spokes; k++) idx.push(0, 1 + (k + 1) % spokes, 1 + k);
  for (let i = 0; i < rings - 1; i++) for (let k = 0; k < spokes; k++) { const a = 1 + i * spokes + k, b = 1 + i * spokes + (k + 1) % spokes, c = a + spokes, d = b + spokes; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
}

export class WaterSystem {
  // level: 0 plain, 1 refraction, 2 + reflections of the scene and ripples
  constructor({ renderer, level, wet = false, night = false, theme }) {
    Object.assign(this, { renderer, level, wet, night, theme }); this.scene = new THREE.Scene(); this.meshes = []; this.scene.visible = false;
    this.ripples = level > 1 ? new Ripples(renderer) : null; this.time = 0; this.ponds = []; this.next = 1; this.onSplash = null; this.box = new THREE.Vector3();
    this.u = {
      tDepth: { value: null }, tColor: { value: null }, tNormal: { value: waterNormal() }, tSky: { value: null }, uCube: { value: false }, uFlatSky: { value: new THREE.Color(0x0b1424) }, uCam: { value: new THREE.Vector4() }, uRes: { value: new THREE.Vector2(1, 1) }, uProj: { value: new THREE.Matrix4() },
      uTime: timeU, uSkyGain: { value: 1 }, uFog: { value: 0 }, uFogColor: { value: new THREE.Color() }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunColor: { value: new THREE.Color() }, uRain: { value: wet ? 1 : 0 }, uNight: { value: night ? 1 : 0 },
      uRip: this.ripples ? this.ripples.map : { value: null }, uRipRect: this.ripples ? this.ripples.rect : { value: new THREE.Vector4() },
    };
  }

  material(kind, { deep, clear, wave, chop }) {
    const defines = { SCENE: 1 }; if (this.level > 1) { defines.SSR = 1; defines.RIPPLES = 1; } if (kind === 'stream') defines.STREAM = 1;
    return new THREE.ShaderMaterial({ name: `water-${kind}`, vertexShader: VERT, fragmentShader: FRAG, defines, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.FrontSide,
      uniforms: { ...this.u, uDeep: { value: new THREE.Color(deep) }, uClear: { value: new THREE.Vector3(...clear) }, uWave: { value: new THREE.Vector4(...wave) }, uChop: { value: chop } } });
  }
  add(geo, mat, x, y, z) {
    const n = geo.getAttribute('position').count; for (const [k, s] of [['aFlow', 2], ['aDepth', 1]]) if (!geo.getAttribute(k)) geo.setAttribute(k, new THREE.Float32BufferAttribute(new Float32Array(n * s), s));
    const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.updateMatrixWorld(); this.scene.add(m); this.meshes.push(m); this.scene.visible = true; return m;
  }

  sea(y, radius) {
    const city = this.theme === 'city', dim = this.night ? 0.12 : 1;
    this.open = this.add(sheet(radius, 70, 96, 1.3), this.material('sea', { deep: new THREE.Color(city ? 0x0d2a30 : 0x0e4a55).multiplyScalar(dim * 0.6), clear: city ? [0.55, 0.30, 0.28] : [0.42, 0.13, 0.10], wave: city ? [0.035, 5, 1, 0.05] : [0.11, 9, 1, 0.05], chop: city ? 0.16 : 0.24 }), 0, y, 0);
    this.open.frustumCulled = false; this.seaY = y;
  }
  plan(plan, ground) {
    const dim = this.night ? 0.1 : 1;
    if (plan.ponds.length) {
      const mat = this.material('pond', { deep: new THREE.Color(0x24361f).multiplyScalar(0.45 * dim), clear: [0.75, 0.42, 0.62], wave: [0.008, 2.4, 0.7, 0.06], chop: 0.07 });
      for (const p of plan.ponds) { const g = sheet(p.r * 1.42, 34, 48, p.r * 1.42 / 34); this.add(g, mat, p.x, p.level, p.z); g.computeBoundingSphere(); this.ponds.push(p); }
    }
    if (plan.streams.length) {
      const mat = this.material('stream', { deep: new THREE.Color(0x2e3a24).multiplyScalar(0.5 * dim), clear: [2.2, 1.5, 1.9], wave: [0, 1, 0, 0.03], chop: 0.55 });
      for (const s of plan.streams) this.stream(s.pts, mat, ground);
    }
  }
  stream(pts, mat, ground) {
    const pos = [], flow = [], bank = [], idx = [], C = 4;
    pts.forEach((p, i) => { for (let c = 0; c <= C; c++) { const f = c / C * 2 - 1, x = p.x - p.dz * p.w * f, z = p.z + p.dx * p.w * f; pos.push(x, Math.max(ground.height(p.x, p.z), ground.height(x, z)) + 0.10, z); flow.push(p.dx, p.dz); bank.push(f); } if (i) for (let c = 0; c < C; c++) { const a = (i - 1) * (C + 1) + c, b = a + C + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); } });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aFlow', new THREE.Float32BufferAttribute(flow, 2)); g.setAttribute('aDepth', new THREE.Float32BufferAttribute(bank, 1)); g.setIndex(idx); g.computeBoundingSphere();
    const m = this.add(g, mat, 0, 0, 0); m.material.side = THREE.DoubleSide; return m;
  }

  // mirror the scene in the wet road (High and Ultra)
  wetRoad(geos) {
    if (this.level < 2 || !this.wet) return;
    this.film = new THREE.ShaderMaterial({ name: 'wet-road', vertexShader: WET_VERT, fragmentShader: WET_FRAG, uniforms: { ...this.u, ...indoorUniforms }, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
    for (const g of geos) { const m = new THREE.Mesh(g, this.film); m.renderOrder = -1; this.scene.add(m); } this.scene.visible = true;
  }

  // a splash: ripples plus droplets (the race page owns the particles)
  splash(x, z, strength, y = null) { if (this.ripples) this.ripples.drop(x, z, 0.35 + strength * 0.3, 0.35 * strength); if (this.onSplash && y !== null) this.onSplash(x, y, z, strength); }

  update(dt, env, camera, focus) {
    this.time += dt; timeU.value = this.time % 3600; const U = this.u, P = env.pipeline;
    U.tDepth.value = P.scene.depthTexture; U.tColor.value = P.scene.texture; U.uCam.value.copy(P.cam); U.uRes.value.set(P.pw, P.ph); U.uProj.value.copy(camera.projectionMatrix);
    const bg = env.scene.background; if (bg?.isCubeTexture || bg?.isTexture) { U.tSky.value = bg; U.uCube.value = true; }
    U.uSkyGain.value = 1.15; U.uFog.value = env.scene.fog.density; U.uFogColor.value.copy(env.scene.fog.color); U.uSunDir.value.copy(env.lightDir); U.uSunColor.value.copy(env.sun.color).multiplyScalar(env.sun.intensity * (env.deck ? 0.25 : 1));
    if (this.open) { this.open.position.set(camera.position.x, this.seaY, camera.position.z); this.open.updateMatrixWorld(); }
    if (!this.ripples) return;
    // life on the ponds: a fish or a falling twig now and then, close to the camera
    this.next -= dt;
    if (this.next < 0) { this.next = 0.7 + Math.random() * 2.2; for (const p of this.ponds) { const d = Math.hypot(p.x - camera.position.x, p.z - camera.position.z); if (d < 90) { const a = Math.random() * 6.283, r = Math.sqrt(Math.random()) * p.r * 0.7; this.splash(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r, 0.5 + Math.random() * 0.5, p.level); } } }
    let near = null, best = 70; for (const p of this.ponds) { const d = Math.hypot(p.x - focus.x, p.z - focus.z); if (d < best) { best = d; near = p; } }
    // follow the car in the rain (puddles), otherwise the nearest pond
    if (this.wet) { for (let k = 0; k < 3; k++) this.ripples.drop(focus.x + (Math.random() - 0.5) * 40, focus.z + (Math.random() - 0.5) * 40, 0.12, 0.10 + Math.random() * 0.14); this.ripples.update(dt, focus.x, focus.z); }
    else if (near) this.ripples.update(dt, near.x, near.z);
  }

  dispose() { for (const m of this.meshes) { m.geometry.dispose(); m.material.dispose(); } this.film?.dispose(); this.ripples?.dispose(); }
}
