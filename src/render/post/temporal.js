// Temporal anti-aliasing and upscaling.
//
// The scene is drawn at a fraction of the screen's resolution, each frame shifted by
// a different part of a pixel. This pass keeps a picture at full resolution and adds
// every frame's samples where they belong. What moved is looked up where it was: the
// world follows from the depth buffer and the camera, cars from their own movement
// (a box test tells which pixels are car). Whatever no longer matches its
// surroundings is pulled back to them, so nothing leaves a trail.
import * as THREE from 'three';

export const CARS = 4, KEEP = 14; // cars with their own motion; most samples remembered

const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

// With LDR defined the pictures are graded already (see `slim` in pipeline.js): plain
// screen colours need no taming.
const HEAD = `precision highp float; precision highp int; in vec2 vUv;
#ifdef LDR
vec3 enc(vec3 c){ return vec3(dot(c, vec3(0.25, 0.5, 0.25)), 0.5 * (c.r - c.b), dot(c, vec3(-0.25, 0.5, -0.25))); }
vec3 rgb(vec3 y){ float t = y.x - y.z; return clamp(vec3(t + y.y, y.x + y.z, t - y.y), 0.0, 1.0); }
vec3 dec(vec3 y){ return rgb(y); }
#else
// bright pixels are tamed and colour is split from brightness while comparing
vec3 enc(vec3 c){ c = clamp(c, 0.0, 6.0e4); c /= 1.0 + max(c.r, max(c.g, c.b)); return vec3(dot(c, vec3(0.25, 0.5, 0.25)), 0.5 * (c.r - c.b), dot(c, vec3(-0.25, 0.5, -0.25))); }
vec3 rgb(vec3 y){ float t = y.x - y.z; return clamp(vec3(t + y.y, y.x + y.z, t - y.y), 0.0, 0.9999); }
vec3 dec(vec3 y){ vec3 c = rgb(y); return c / (1.0 - max(c.r, max(c.g, c.b))); }
#endif
`;

// Once per pixel of the small picture: where was this spot a frame ago, and which
// colours are found around it (their mean and spread).
export const GATHER = `${HEAD}layout(location = 0) out highp vec4 outMean; layout(location = 1) out highp vec4 outMove;
#ifndef LDR
layout(location = 2) out highp vec4 outSpread;
#endif
uniform sampler2D tColor; uniform highp sampler2D tDepth; uniform vec4 uLow; uniform vec2 uJit; uniform mat4 uReproj;
uniform int uCars; uniform mat4 uCarIn[${CARS}], uCarOut[${CARS}]; uniform vec3 uCarMid[${CARS}], uCarHalf[${CARS}];
#define C(X, Y) enc(texelFetch(tColor, clamp(b + ivec2(X, Y), ivec2(0), top), 0).rgb)
#define D(X, Y) texelFetch(tDepth, clamp(b + ivec2(X, Y), ivec2(0), top), 0).r
void main(){
  ivec2 b = ivec2(gl_FragCoord.xy), top = ivec2(uLow.xy) - 1;
  vec3 c = C(0, 0), m1 = c * 0.25, m2 = c * c * 0.25;
  c = C(-1, 0); m1 += c * 0.125; m2 += c * c * 0.125; c = C(1, 0); m1 += c * 0.125; m2 += c * c * 0.125; c = C(0, -1); m1 += c * 0.125; m2 += c * c * 0.125; c = C(0, 1); m1 += c * 0.125; m2 += c * c * 0.125;
  c = C(-1, -1); m1 += c * 0.0625; m2 += c * c * 0.0625; c = C(1, -1); m1 += c * 0.0625; m2 += c * c * 0.0625; c = C(-1, 1); m1 += c * 0.0625; m2 += c * c * 0.0625; c = C(1, 1); m1 += c * 0.0625; m2 += c * c * 0.0625;
  // the nearest surface decides the motion, so outlines travel with their object
  float near = D(0, 0); vec2 from = vec2(0.0); vec4 z = vec4(D(-1, -1), D(1, -1), D(-1, 1), D(1, 1));
  if (z.x < near) { near = z.x; from = vec2(-1.0); } if (z.y < near) { near = z.y; from = vec2(1.0, -1.0); } if (z.z < near) { near = z.z; from = vec2(-1.0, 1.0); } if (z.w < near) { near = z.w; from = vec2(1.0); }
  vec4 ndc = vec4((gl_FragCoord.xy - uJit + from) * uLow.zw * 2.0 - 1.0, near * 2.0 - 1.0, 1.0), was = uReproj * ndc;
  if (near < 1.0) for (int i = 0; i < uCars; i++) { vec4 q = uCarIn[i] * ndc; q.xyz /= q.w; if (all(lessThan(abs(q.xyz - uCarMid[i]), uCarHalf[i]))) { was = uCarOut[i] * vec4(q.xyz, 1.0); break; } }
  vec3 dev = sqrt(max(m2 - m1 * m1, 0.0)); outMean = vec4(rgb(m1), 1.0);
#ifdef LDR
  outMean.a = sqrt(max(dev.x, max(dev.y, dev.z))); // the spread rides along: one look-up less for every finished pixel
#endif
  outMove = vec4(was.w > 0.0 ? (ndc.xy - was.xy / was.w) * 0.5 : vec2(9.0), 0.0, 1.0);
#ifndef LDR
  outSpread = vec4(dev, 1.0);
#endif
}`;

// Once per pixel of the finished picture.
export const TEMPORAL = `${HEAD}layout(location = 0) out highp vec4 outColor;
uniform sampler2D tColor, tHist, tMean, tSpread, tMove; uniform vec4 uLow, uOut; uniform vec2 uJit; uniform float uReset, uTick;
// history with a bicubic filter: repeated looks must not blur it
vec4 past(vec2 uv){
  vec2 p = uv * uOut.xy, m = floor(p - 0.5) + 0.5, f = p - m;
  vec2 w0 = f * (-0.5 + f * (1.0 - 0.5 * f)), w1 = 1.0 + f * f * (-2.5 + 1.5 * f), w2 = f * (0.5 + f * (2.0 - 1.5 * f)), w3 = f * f * (-0.5 + 0.5 * f), w12 = w1 + w2;
  vec2 a = (m - 1.0) * uOut.zw, b = (m + w2 / w12) * uOut.zw, c = (m + 2.0) * uOut.zw;
  vec4 s = textureLod(tHist, b, 0.0); vec4 n = vec4(w12.x * w0.y, w0.x * w12.y, w3.x * w12.y, w12.x * w3.y); float k = w12.x * w12.y;
  vec3 r = s.rgb * k + textureLod(tHist, vec2(b.x, a.y), 0.0).rgb * n.x + textureLod(tHist, vec2(a.x, b.y), 0.0).rgb * n.y + textureLod(tHist, vec2(c.x, b.y), 0.0).rgb * n.z + textureLod(tHist, vec2(b.x, c.y), 0.0).rgb * n.w;
  return vec4(max(r / (k + n.x + n.y + n.z + n.w), 0.0), s.a);
}
void main(){
  vec2 at = vUv * uLow.xy + uJit, near = floor(at) + 0.5, d = (near - at) * uOut.xy * uLow.zw, luv = at * uLow.zw;
  // the one sample of this frame that fell closest, and how close it is to the centre
  vec3 now = enc(texelFetch(tColor, clamp(ivec2(near), ivec2(0), ivec2(uLow.xy) - 1), 0).rgb); float sure = max(exp(-1.7 * dot(d, d)), 0.03);
  vec4 mt = textureLod(tMean, luv, 0.0); vec3 m = vec3(dot(mt.rgb, vec3(0.25, 0.5, 0.25)), 0.5 * (mt.r - mt.b), dot(mt.rgb, vec3(-0.25, 0.5, -0.25)));
  vec2 move = textureLod(tMove, near * uLow.zw, 0.0).rg;
#ifdef LDR
  vec3 dev = vec3(mt.a * mt.a);
#else
  vec3 dev = textureLod(tSpread, luv, 0.0).rgb;
#endif
  vec2 uv = vUv - move; vec4 h = past(uv);
  float mem = uReset > 0.5 || uv != clamp(uv, vec2(0.0), vec2(1.0)) ? 0.0 : h.a * ${KEEP.toFixed(1)}, speed = length(move * uOut.xy);
  // pull the memory into the range of the colours around it
  dev = dev * mix(1.7, 1.15, clamp(speed * 0.12, 0.0, 1.0)) + 5e-4; vec3 off = enc(h.rgb) - m, u = abs(off / dev); float far = max(u.x, max(u.y, u.z)); if (far > 1.0) { off /= far; mem *= mix(1.0, 0.6, clamp(far - 1.0, 0.0, 1.0)); }
  // with little to lean on, a soft look at this frame beats a blocky one
  float a = sure / (mem + sure); vec3 cur = mix(m, now, clamp(mem * 0.4, 0.0, 1.0));
  outColor = vec4(dec(mix(m + off, cur, a)), min(mem + sure, mix(${KEEP.toFixed(1)}, 7.0, clamp(speed * 0.04, 0.0, 1.0))) / ${KEEP.toFixed(1)});
#ifdef LDR
  // 10 bits per colour and 2 for the memory: noise decides which way to round, so the
  // average over a few frames is right and small differences do not get stuck
  float n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uTick * 5.588238, vec2(0.06711056, 0.00583715))));
  outColor = vec4(outColor.rgb + (n - 0.5) / 1023.0, floor(outColor.a * 3.0 + n) / 3.0);
#endif
}`;

export class Temporal {
  constructor() {
    this.jit = new THREE.Vector2(); this.k = 0; this.reproj = new THREE.Matrix4(); this.inv = new THREE.Matrix4(); this.m = new THREE.Matrix4(); this.reset = true;
    this.movers = []; // { root, mid, half } boxes in the space of root
    this.pos = new THREE.Vector3(1e9, 0, 0); this.dir = new THREE.Vector3(); this.d = new THREE.Vector3();
    this.in = Array.from({ length: CARS }, () => new THREE.Matrix4()); this.out = Array.from({ length: CARS }, () => new THREE.Matrix4()); this.mid = Array.from({ length: CARS }, () => new THREE.Vector3()); this.half = Array.from({ length: CARS }, () => new THREE.Vector3());
  }
  // shift the camera by part of a pixel; call after() once everything is drawn
  before(camera, w, h, scale) {
    const n = Math.min(32, Math.max(8, Math.ceil(8 / (scale * scale)))); this.k = (this.k + 1) % n; this.jit.set(halton(this.k + 1, 2) - 0.5, halton(this.k + 1, 3) - 0.5);
    const e = camera.projectionMatrix.elements; this.p8 = e[8]; this.p9 = e[9]; e[8] -= this.jit.x * 2 / w; e[9] -= this.jit.y * 2 / h; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  }
  after(camera) { const e = camera.projectionMatrix.elements; e[8] = this.p8; e[9] = this.p9; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert(); }
  // vp: this frame's view-projection without the shift, prev: the last one's
  // returns true after a cut, when nothing old can be used
  motion(vp, prev, camera) {
    this.inv.copy(vp).invert(); this.reproj.multiplyMatrices(prev, this.inv); camera.getWorldDirection(this.d);
    const cut = this.reset || camera.position.distanceTo(this.pos) > 14 || this.d.dot(this.dir) < 0.6; this.reset = false; this.pos.copy(camera.position); this.dir.copy(this.d);
    let n = 0; const near = this.movers.filter((c) => c.root.visible && (c.far = c.root.position.distanceToSquared(camera.position)) < 9000).sort((a, b) => a.far - b.far);
    for (const c of near) { if (n === CARS) break; this.in[n].copy(c.root.matrixWorld).invert().multiply(this.inv); this.out[n].multiplyMatrices(prev, c.last ??= c.root.matrixWorld.clone()); this.mid[n].copy(c.mid); this.half[n].copy(c.half); n++; }
    for (const c of this.movers) (c.last ??= new THREE.Matrix4()).copy(c.root.matrixWorld); this.cars = n; return cut;
  }
}
