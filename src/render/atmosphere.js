// Air: steam from vents and chimneys, drifting dust in the sunbeams, soft
// particles, and the shimmer above hot exhausts. Everything here is animated in
// the vertex shader or is a handful of sprites; nothing is simulated per puff.
import * as THREE from 'three';
import { Rotating } from './rotating.js';
import { smokeSprite } from './textures.js';

// depth of the scene behind a sprite: hides what is behind walls and fades the
// line where a sprite would cut into the ground
export const softUniforms = { tDepth: { value: null }, uCam: { value: new THREE.Vector4() }, uRes: { value: new THREE.Vector2(1, 1) }, uSub: { value: new THREE.Vector4(0, 0, 1, 1) } }; // uSub: where a part of the screen drawn on its own lies in it (post/carLayer.js)
// Drawn over a picture without touching its alpha, which in the car's own picture says where the car is
export const over = (add = false) => ({ blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: add ? THREE.OneFactor : THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor });
export const SOFT = `
uniform highp sampler2D tDepth; uniform vec4 uCam, uSub; uniform vec2 uRes;
float softEdge( float z, float over ) { float d = textureLod( tDepth, ( gl_FragCoord.xy * uSub.zw + uSub.xy ) / uRes, 0.0 ).r, s = uCam.x * uCam.y / ( uCam.y - ( uCam.y - uCam.x ) * d ); return clamp( ( s - z ) / over, 0.0, 1.0 ); }`;

export class Steam {
  // sources: [{ x, y, z, kind }]  kind: vent (street), stack (chimney), pond (mist off water)
  constructor(sources, { puffs = 12, active = 10 } = {}) {
    this.sources = sources; this.active = Math.min(active, sources.length); this.puffs = puffs; this.timer = 0;
    const n = Math.max(1, this.active * puffs), g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    this.at = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage); this.kind = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('aAt', this.at); g.setAttribute('aKind', this.kind); g.instanceCount = 0; this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      name: 'steam', transparent: true, depthTest: false, depthWrite: false, toneMapped: false,
      uniforms: { ...softUniforms, tMap: { value: smokeSprite() }, uTime: { value: 0 }, uWind: { value: new THREE.Vector3(0.83, 0.56, 0.5) }, uLight: { value: new THREE.Color(1, 1, 1) }, uShade: { value: new THREE.Color(0.5, 0.55, 0.6) }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uAlpha: { value: 1 } },
      vertexShader: `attribute vec4 aAt, aKind; uniform float uTime; uniform vec3 uWind; varying vec2 vUv; varying float vA, vZ, vLitUp; varying vec2 vTurn;
        void main() {
          // aAt: source, phase; aKind: rise (m), size, life (s), opacity
          float t = fract( uTime / aKind.z + aAt.w ), seed = aAt.w * 97.0; vec3 p = aAt.xyz;
          float w = uWind.z * ( 0.6 + 0.4 * sin( uTime * 0.31 + p.x * 0.05 ) ); p.y += aKind.x * ( 1.0 - pow( 1.0 - t, 1.7 ) );
          p.xz += uWind.xy * w * aKind.x * 0.75 * t * t + vec2( sin( seed + uTime * 0.7 ), cos( seed * 1.7 + uTime * 0.55 ) ) * aKind.y * 0.28 * t;
          float s = aKind.y * ( 0.28 + 1.15 * t ); vec4 mv = viewMatrix * vec4( p, 1.0 ); mv.xy += position.xy * s; vZ = - mv.z; vUv = uv; float a = seed + uTime * ( 0.12 + 0.1 * fract( seed ) ); vTurn = vec2( cos( a ), sin( a ) );
          vA = aKind.w * smoothstep( 0.0, 0.12, t ) * pow( 1.0 - t, 1.5 ) * smoothstep( 1.0, 5.0, vZ ) * ( 1.0 - smoothstep( 120.0, 190.0, vZ ) ); vLitUp = t;
          gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `${SOFT}\nuniform sampler2D tMap; uniform vec3 uLight, uShade, uSunDir; uniform float uAlpha; varying vec2 vUv, vTurn; varying float vA, vZ, vLitUp;
        void main() { vec2 q = vUv - 0.5; q = mat2( vTurn.x, vTurn.y, - vTurn.y, vTurn.x ) * q + 0.5; float m = texture2D( tMap, q ).a, m2 = texture2D( tMap, q.yx * 0.8 + 0.1 ).a;
          // the puff wears thin from the edges as it dissolves
          float a = smoothstep( vLitUp * 0.30, vLitUp * 0.30 + 0.55, m * ( 0.6 + 0.8 * m2 ) ) * vA * uAlpha; if ( a < 0.004 ) discard; a *= softEdge( vZ, 1.1 );
          vec3 s = ( viewMatrix * vec4( uSunDir, 0.0 ) ).xyz; float l = clamp( 0.5 + dot( normalize( vec3( ( vUv - 0.5 ) * 2.0, 0.6 ) ), s ) * 0.6, 0.0, 1.0 );
          gl_FragColor = vec4( mix( uShade, uLight, l ), a ); }`,
    });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; this.turns = new Rotating(this.mesh, ['aAt', 'aKind']); this.mesh.geometry.instanceCount = 0;
  }
  update(dt, cam) {
    this.mat.uniforms.uTime.value += dt; this.timer -= dt; if (this.timer > 0 || !this.active) return; this.timer = 0.4;
    const near = this.sources.map((s) => [(s.x - cam.x) ** 2 + (s.z - cam.z) ** 2, s]).filter((e) => e[0] < 190 * 190).sort((a, b) => a[0] - b[0]).slice(0, this.active);
    // far sources first, so nearer puffs are blended over them
    let k = 0; for (const [, s] of near.reverse()) { const K = KIND[s.kind] || KIND.vent; for (let i = 0; i < this.puffs; i++, k++) { this.at.setXYZW(k, s.x, s.y, s.z, (i + (s.x * 0.37 % 1 + 1) % 1) / this.puffs); this.kind.setXYZW(k, ...K); } }
    if (k) this.turns.send(k); this.mesh.geometry.instanceCount = k;
  }
  dispose() { this.turns.dispose(); this.mat.dispose(); }
}
//             rise, size, life, opacity
const KIND = { vent: [3.4, 1.7, 3.6, 0.32], stack: [16, 6.5, 10, 0.55], chimney: [5, 1.8, 6, 0.16], pond: [1.1, 7, 12, 0.10] };

// Specks of dust and pollen: visible only against the light.
export class Motes {
  constructor(n = 420) {
    const p = new Float32Array(n * 3); for (let i = 0; i < p.length; i++) p[i] = Math.random();
    const g = this.geo = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    this.mat = new THREE.ShaderMaterial({
      name: 'motes', transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
      uniforms: { ...softUniforms, uTime: { value: 0 }, uAt: { value: new THREE.Vector3() }, uSunDir: { value: new THREE.Vector3() }, uColor: { value: new THREE.Color() }, uScale: { value: 600 } },
      vertexShader: `uniform float uTime, uScale; uniform vec3 uAt, uSunDir; varying float vA, vZ;
        void main() { vec3 B = vec3( 26.0, 9.0, 26.0 ), p = position * B + vec3( sin( uTime * 0.21 + position.y * 40.0 ), sin( uTime * 0.17 + position.x * 50.0 ) * 0.5, cos( uTime * 0.19 + position.z * 45.0 ) ) * 0.9 + vec3( uTime * 0.35, 0.0, uTime * 0.22 );
          p = mod( p - uAt, B ) - B * 0.5 + uAt; vec4 mv = viewMatrix * vec4( p, 1.0 ); vZ = - mv.z; vec3 v = normalize( p - cameraPosition );
          vA = pow( max( dot( v, uSunDir ), 0.0 ), 7.0 ) * smoothstep( 0.6, 2.5, vZ ) * smoothstep( 13.0, 7.0, vZ ); gl_PointSize = clamp( 0.012 * uScale / max( vZ, 0.1 ), 1.0, 5.0 ); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `${SOFT}\nuniform vec3 uColor; varying float vA, vZ; void main() { float d = length( gl_PointCoord - 0.5 ); float a = smoothstep( 0.5, 0.1, d ) * vA * step( 0.01, softEdge( vZ, 0.2 ) ); if ( a < 0.004 ) discard; gl_FragColor = vec4( uColor * a, 1.0 ); }`,
    });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 6;
  }
  update(dt, cam, scale) { const U = this.mat.uniforms; U.uTime.value = (U.uTime.value + dt) % 1000; U.uAt.value.copy(cam.position); U.uScale.value = scale; }
  dispose() { this.geo.dispose(); this.mat.dispose(); }
}

// Shimmer above exhausts and flames: drawn into a small buffer as offsets, which
// the lens pass applies to the finished picture.
export class HeatHaze {
  constructor(max = 12) {
    this.max = max; const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.setAttribute('position', q.attributes.position); g.setAttribute('uv', q.attributes.uv);
    this.at = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage); this.size = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2).setUsage(THREE.DynamicDrawUsage); g.setAttribute('aAt', this.at); g.setAttribute('aSize', this.size); g.instanceCount = 0; this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      name: 'heat', depthTest: false, depthWrite: false, blending: THREE.NoBlending, toneMapped: false, uniforms: { ...softUniforms, uRes: { value: new THREE.Vector2(1, 1) }, uTime: { value: 0 } },
      vertexShader: 'attribute vec4 aAt; attribute vec2 aSize; varying vec2 vUv; varying float vS, vZ; void main() { vec4 mv = viewMatrix * vec4( aAt.xyz, 1.0 ); mv.xy += position.xy * aSize; vZ = - mv.z; vS = aAt.w; vUv = uv; gl_Position = projectionMatrix * mv; }',
      fragmentShader: `${SOFT}\nuniform float uTime; varying vec2 vUv; varying float vS, vZ;
        float n( vec2 p ) { return sin( p.x * 1.9 + 1.7 * sin( p.y * 1.3 + uTime * 5.0 ) ) * sin( p.y * 2.7 - uTime * 11.0 + sin( p.x * 2.1 ) ); }
        void main() { vec2 q = vUv - 0.5; float m = smoothstep( 0.5, 0.08, length( q * vec2( 1.0, 0.9 ) ) ) * vS * step( 0.01, softEdge( vZ - 0.35, 0.4 ) ); if ( m < 0.01 ) discard;
          vec2 p = vUv * vec2( 13.0, 9.0 ); gl_FragColor = vec4( vec2( n( p ), n( p.yx + 5.0 ) ) * m * 0.0085 / max( vZ * 0.45, 1.0 ), m, vZ ); }`,
    });
    this.scene = new THREE.Scene(); const mesh = this.mesh = new THREE.Mesh(g, this.mat); mesh.frustumCulled = false; this.scene.add(mesh); this.n = 0; this.turns = new Rotating(mesh, ['aAt', 'aSize']);
  }
  begin() { this.n = 0; }
  add(x, y, z, strength, w, h) { if (this.n >= this.max || strength < 0.03) return; this.at.setXYZW(this.n, x, y, z, Math.min(1, strength)); this.size.setXY(this.n++, w, h); }
  // called by the pipeline
  pass = (r, target, camera) => {
    if (this.n) this.turns.send(this.n); this.mesh.geometry.instanceCount = this.n; this.mat.uniforms.uRes.value.set(target.width, target.height); this.mat.uniforms.uTime.value = performance.now() / 1000 % 1000;
    const c = r.getClearColor(TMP), a = r.getClearAlpha(); r.setRenderTarget(target); r.setClearColor(0x000000, 0); r.clear(); if (this.n) r.render(this.scene, camera); r.setClearColor(c, a);
  };
  dispose() { this.turns.dispose(); this.mat.dispose(); }
}
const TMP = new THREE.Color();
