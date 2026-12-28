// Full-screen shaders of the post pipeline (pipeline.js).
export const VERT = `out vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

// camera helpers: uCam = (near, far, tan(fovX/2), tan(fovY/2))
const CAM = `
uniform highp sampler2D tDepth; uniform vec4 uCam; uniform mat4 uView2World;
float linZ(float d){ return uCam.x * uCam.y / (uCam.y - (uCam.y - uCam.x) * d); }
float depthAt(vec2 uv){ return linZ(textureLod(tDepth, uv, 0.0).r); }
vec3 viewPos(vec2 uv, float z){ return vec3((uv * 2.0 - 1.0) * uCam.zw * z, -z); }
`;
const HASH = `
float ign(vec2 p){ return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
`;
const HEAD = 'precision highp float; in vec2 vUv; layout(location = 0) out highp vec4 outColor;\n';

// ---------------------------------------------------------------- ambient occlusion
// Creases and contact darkening from the depth buffer alone, at half size.
export const AO = HEAD + CAM + HASH + `
uniform vec2 uPx; uniform float uRadius, uTick;
vec3 P(vec2 uv){ return viewPos(uv, depthAt(uv)); }
void main(){
  float d = textureLod(tDepth, vUv, 0.0).r;
  float z = linZ(d);
  if (d > 0.99999 || z > 180.0) { outColor = vec4(1.0, z, 0.0, 1.0); return; }
  vec3 p = viewPos(vUv, z);
  // the flatter side of each axis gives a clean normal at silhouettes
  vec3 r = P(vUv + vec2(uPx.x, 0.0)) - p, l = p - P(vUv - vec2(uPx.x, 0.0));
  vec3 u = P(vUv + vec2(0.0, uPx.y)) - p, b = p - P(vUv - vec2(0.0, uPx.y));
  vec3 n = normalize(cross(abs(r.z) < abs(l.z) ? r : l, abs(u.z) < abs(b.z) ? u : b));
  float rad = uRadius * (1.0 + z * 0.02); vec2 sr = min(vec2(rad) / (z * uCam.zw * 2.0), vec2(0.16));
  float a = ign(gl_FragCoord.xy + uTick * 5.588238) * 6.2831853, occ = 0.0;
  for (int i = 0; i < SAMPLES; i++) {
    float f = (float(i) + 0.5) / float(SAMPLES), t = a + float(i) * 2.399963;
    vec2 q = vUv + vec2(cos(t), sin(t)) * sr * sqrt(f);
    vec3 v = P(q) - p; float vv = dot(v, v), vn = dot(v, n) - 0.012 * z * 0.2 - 0.008;
    occ += max(0.0, vn) / (vv + 0.02) * max(0.0, 1.0 - vv / (rad * rad)) * rad;
  }
  outColor = vec4(clamp(1.0 - occ * 1.35 / float(SAMPLES), 0.0, 1.0), z, 0.0, 1.0);
}`;

// ---------------------------------------------------------------- resolve
// Copies the scene into the buffer that water and particles are drawn over, adding
// ambient occlusion and the low mist, both of which need the depth buffer.
export const RESOLVE = HEAD + CAM + HASH + `
uniform sampler2D tColor;
#ifdef USE_AO
uniform sampler2D tAO; uniform vec2 uAOPx; uniform float uAOAmount;
#endif
#ifdef USE_MIST
uniform vec4 uMist;      // density at the ground, falloff per metre, ground height, time
uniform vec3 uMistColor, uSunColor, uSunDir, uCamPos;
#endif
void main(){
  vec3 c = textureLod(tColor, vUv, 0.0).rgb;
  float d = textureLod(tDepth, vUv, 0.0).r, z = linZ(d);
#ifdef USE_AO
  float sum = 0.0, w = 0.0;
  for (int j = -1; j <= 2; j++) for (int i = -1; i <= 2; i++) {
    vec2 a = textureLod(tAO, vUv + (vec2(i, j) - 0.5) * uAOPx, 0.0).rg;
    float k = 1.0 / (0.02 + abs(a.g - z) / (0.02 * z + 0.02)); sum += a.r * k; w += k;
  }
  c *= mix(1.0, sum / w, uAOAmount * (1.0 - smoothstep(90.0, 180.0, z)));
#endif
#ifdef USE_MIST
  if (uMist.x > 0.0) {
    vec3 ray = mat3(uView2World) * viewPos(vUv, 1.0); float len = length(ray); ray /= len;
    float t = min(z * len, 900.0), h = uCamPos.y - uMist.z;
    // drifting banks: density varies slowly over the land
    vec2 q = (uCamPos.xz + ray.xz * min(t, 160.0) * 0.6) * 0.012 + uMist.w * vec2(0.012, 0.007);
    float bank = 0.62 + 0.38 * sin(q.x + 1.7 * sin(q.y * 0.8)) * sin(q.y * 1.3 + q.x * 0.6);
    float ry = abs(ray.y) < 1e-3 ? 1e-3 : ray.y;
    float amt = uMist.x * bank * exp(-uMist.y * max(h, 0.0)) * (1.0 - exp(-t * ry * uMist.y)) / (ry * uMist.y);
    amt = (1.0 - exp(-max(amt, 0.0))) * smoothstep(4.0, 45.0, t);
    float s = pow(max(dot(ray, uSunDir), 0.0), 6.0);
    c = mix(c, uMistColor + uSunColor * s, min(amt, 0.85));
  }
#endif
  outColor = vec4(c, 1.0);
}`;

// ---------------------------------------------------------------- bloom (dual filter)
export const BLOOM_IN = HEAD + `
uniform sampler2D tColor; uniform vec2 uPx; uniform vec2 uKnee; // threshold, knee
vec3 pick(vec2 uv){ vec3 c = textureLod(tColor, uv, 0.0).rgb; float m = max(max(c.r, c.g), c.b); if (!(m < 6.0e4)) return vec3(0.0); return m > 24.0 ? c * 24.0 / m : c; }
void main(){
  // weighting by brightness stops single hot pixels from flickering
  vec3 s = vec3(0.0); float w = 0.0;
  for (int i = 0; i < 4; i++) { vec3 c = pick(vUv + (vec2(i & 1, i >> 1) * 2.0 - 1.0) * uPx); float k = 1.0 / (1.0 + max(max(c.r, c.g), c.b)); s += c * k; w += k; }
  s /= w;
  float m = max(max(s.r, s.g), s.b), soft = clamp(m - uKnee.x + uKnee.y, 0.0, 2.0 * uKnee.y);
  soft = soft * soft / (4.0 * uKnee.y + 1e-4);
  outColor = vec4(s * max(soft, m - uKnee.x) / max(m, 1e-4), 1.0);
}`;
export const BLOOM_DOWN = HEAD + `
uniform sampler2D tColor; uniform vec2 uPx;
void main(){ vec3 s = textureLod(tColor, vUv, 0.0).rgb * 4.0;
  s += textureLod(tColor, vUv + uPx, 0.0).rgb + textureLod(tColor, vUv - uPx, 0.0).rgb + textureLod(tColor, vUv + vec2(uPx.x, -uPx.y), 0.0).rgb + textureLod(tColor, vUv - vec2(uPx.x, -uPx.y), 0.0).rgb;
  outColor = vec4(s / 8.0, 1.0); }`;
export const BLOOM_UP = HEAD + `
uniform sampler2D tColor, tHigh; uniform vec2 uPx; uniform float uSpread;
void main(){ vec2 h = uPx * 0.5; vec3 s = textureLod(tColor, vUv + vec2(-uPx.x, 0.0), 0.0).rgb + textureLod(tColor, vUv + vec2(uPx.x, 0.0), 0.0).rgb + textureLod(tColor, vUv + vec2(0.0, -uPx.y), 0.0).rgb + textureLod(tColor, vUv + vec2(0.0, uPx.y), 0.0).rgb;
  s += 2.0 * (textureLod(tColor, vUv + h, 0.0).rgb + textureLod(tColor, vUv - h, 0.0).rgb + textureLod(tColor, vUv + vec2(h.x, -h.y), 0.0).rgb + textureLod(tColor, vUv - vec2(h.x, -h.y), 0.0).rgb);
  outColor = vec4(mix(textureLod(tHigh, vUv, 0.0).rgb, s / 12.0, uSpread), 1.0); }`;

// ---------------------------------------------------------------- sun shafts
// Only open sky around the sun is a source, so leaves and roofs cut real gaps.
export const RAYS_IN = HEAD + CAM + `
uniform sampler2D tColor; uniform vec4 uSun; // uv, aspect, strength
void main(){
  float d = textureLod(tDepth, vUv, 0.0).r, sky = step(0.99999, d);
  vec2 v = (vUv - uSun.xy) * vec2(uSun.z, 1.0); float r = length(v);
  vec3 c = min(textureLod(tColor, vUv, 0.0).rgb, vec3(3.0));
  outColor = vec4(c * sky * (exp(-r * r * 9.0) + 0.12 * exp(-r * 2.6)), 1.0);
}`;
export const RAYS_BLUR = HEAD + HASH + `
uniform sampler2D tColor; uniform vec4 uSun; uniform float uLen, uJitter;
void main(){
  vec2 v = (uSun.xy - vUv) * uLen / 10.0; float j = mix(0.5, ign(gl_FragCoord.xy), uJitter); vec3 s = vec3(0.0); float w = 0.0, k = 1.0;
  for (int i = 0; i < 10; i++) { s += textureLod(tColor, clamp(vUv + v * (float(i) + j), 0.001, 0.999), 0.0).rgb * k; w += k; k *= 0.94; }
  outColor = vec4(s / w, 1.0);
}`;

// ---------------------------------------------------------------- depth of field
const COC = `
uniform vec4 uDof; // focus distance, aperture strength, max radius (px of this buffer), near-field weight
// signed circle of confusion, -1..1: negative in front of the focus
float cocOf(float z){ float c = (z - uDof.x) / max(z, 0.1) * uDof.y; return clamp(c < 0.0 ? c * uDof.w : c, -1.0, 1.0); }
`;
export const DOF_IN = HEAD + CAM + COC + `
uniform sampler2D tColor; uniform vec2 uPx;
void main(){ vec3 c = vec3(0.0); float far = 0.0, near = 0.0;
  for (int i = 0; i < 4; i++) { vec2 q = vUv + (vec2(i & 1, i >> 1) - 0.5) * uPx; c += min(textureLod(tColor, q, 0.0).rgb, vec3(12.0)); float k = cocOf(depthAt(q)); far = max(far, k); near = min(near, k); }
  outColor = vec4(c * 0.25, -near > far ? near : far); }`;
export const DOF_BLUR = HEAD + COC + HASH + `
uniform sampler2D tColor; uniform vec2 uPx;
void main(){
  vec4 c0 = textureLod(tColor, vUv, 0.0); float a = ign(gl_FragCoord.xy) * 6.2831853;
  vec3 s = c0.rgb; float w = 1.0, near = max(-c0.a, 0.0);
  for (int i = 1; i <= TAPS; i++) {
    float r = sqrt(float(i) / float(TAPS)), t = a + float(i) * 2.399963;
    vec4 c = textureLod(tColor, vUv + vec2(cos(t), sin(t)) * r * uDof.z * uPx, 0.0);
    // a sample reaches this pixel if its own disc is big enough; sharp things
    // behind the focus never smear over what is in front of them
    float reach = c.a < 0.0 ? -c.a : min(c.a, max(c0.a, 0.0) + 0.12), k = smoothstep(r - 0.12, r + 0.04, reach);
    k *= 1.0 + 1.6 * max(dot(c.rgb, vec3(0.299, 0.587, 0.114)) - 1.0, 0.0); // highlights become bokeh discs
    s += c.rgb * k; w += k; if (c.a < 0.0) near = max(near, -c.a * smoothstep(r - 0.12, r + 0.04, -c.a));
  }
  outColor = vec4(s / w, max(max(c0.a, 0.0), near));
}`;

// ---------------------------------------------------------------- motion blur
// Streaks of cars and wheels at half the picture's size, from the vectors in motion.js:
// colour times weight, weight. Where nothing moves the weight is 0 and the lens pass keeps
// the sharp picture. Each step follows the vector found where it stands, so the streaks of
// a wheel run in a circle. With CAMERA the scenery gets its own from depth and camera.
export const MOTION = HEAD + CAM + HASH + `
uniform sampler2D tColor, tVel; uniform vec2 uPx, uShutter; // pixel of the full picture; strength, longest streak (uv)
#ifdef CAMERA
uniform mat4 uWorld2Prev; uniform vec3 uCamPos;
#endif
vec2 streak(vec2 v, float wheel){ v *= uShutter.x; return v * min(1.0, uShutter.y * (1.0 + 3.0 * wheel) / max(length(v), 1e-6)); }
void main(){
  vec4 v = textureLod(tVel, vUv, 0.0); bool own = v.z > 0.5; vec2 vel = v.xy;
#ifdef CAMERA
  if (!own) { float d = textureLod(tDepth, vUv, 0.0).r; if (d < 0.99999) { vec3 w = mat3(uView2World) * viewPos(vUv, linZ(d)) + uCamPos; vec4 p = uWorld2Prev * vec4(w, 1.0); vel = (vUv - (p.xy / p.w * 0.5 + 0.5)) * 0.6; } }
#else
  if (!own) { outColor = vec4(0.0); return; }
#endif
  vel = streak(vel, v.w); float k = smoothstep(1.2, 3.0, length(vel / uPx)); // half size would only soften a short streak
  if (k <= 0.0) { outColor = vec4(0.0); return; }
  float j = ign(gl_FragCoord.xy); vec3 s = textureLod(tColor, vUv, 0.0).rgb; float n = 1.0;
  for (int side = -1; side <= 1; side += 2) {
    vec2 q = vUv, u = vel;
    for (int i = 0; i < 4; i++) {
      q += u * float(side) * (i == 0 ? (side < 0 ? j : 1.0 - j) + 0.01 : 1.0) / 8.0; if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0) break;
      // wheels, bodies and scenery keep to themselves: clean outlines
      vec4 o = textureLod(tVel, q, 0.0); if (abs(o.z - v.z) + abs(o.w - v.w) > 0.25) break; if (own) u = streak(o.xy, o.w);
      s += textureLod(tColor, q, 0.0).rgb; n += 1.0;
    }
  }
  outColor = vec4(s / n * k, k);
}`;

// ---------------------------------------------------------------- lens
// Heat shimmer, depth of field and the motion blur made above, in one pass.
export const LENS = HEAD + CAM + HASH + COC + `
uniform sampler2D tColor; uniform vec2 uPx; uniform float uTime;
#ifdef USE_HAZE
uniform sampler2D tHaze; uniform vec3 uHot; // hot-road strength, road height, camera height
#endif
#ifdef USE_DOF
uniform sampler2D tDof;
#endif
#ifdef USE_VELOCITY
uniform sampler2D tMotion;
#endif
float wave(vec2 p){ return sin(p.x * 1.7 + 1.3 * sin(p.y * 1.1)) * sin(p.y * 2.3 + 1.7 * sin(p.x * 0.7)); }
void main(){
  vec2 uv = vUv; float d = textureLod(tDepth, uv, 0.0).r, z = linZ(d);
#ifdef USE_HAZE
  vec4 hz = textureLod(tHaze, uv, 0.0); // offset, strength, distance of the source
  vec2 off = hz.xy;
  if (uHot.x > 0.0) {
    // air over hot asphalt: a thin layer, seen only at a grazing angle far away
    vec3 w = mat3(uView2World) * viewPos(uv, z); float h = uHot.z + w.y - uHot.y;
    float m = smoothstep(55.0, 170.0, z) * (1.0 - smoothstep(420.0, 900.0, z)) * smoothstep(-1.5, 0.0, h) * (1.0 - smoothstep(0.6, 2.4, h)) * uHot.x;
    if (m > 0.0) { vec2 q = vec2(uv.x * 90.0, uv.y * 420.0 - uTime * 7.0); off += vec2(wave(q), wave(q.yx * 0.83 + 4.0)) * m * vec2(0.0009, 0.0016); }
  }
  if (abs(off.x) + abs(off.y) > 1e-5) {
    vec2 q = clamp(uv + off, 0.001, 0.999);
    // never drag something nearer than the heat into the shimmer
    if (hz.z < 0.01 || depthAt(q) > hz.w - 0.6) { uv = q; }
  }
#endif
  vec3 c = textureLod(tColor, uv, 0.0).rgb;
#ifdef USE_DOF
  { vec2 e = uPx * 1.5; vec4 b = (textureLod(tDof, uv, 0.0) * 2.0 + textureLod(tDof, uv + e, 0.0) + textureLod(tDof, uv - e, 0.0) + textureLod(tDof, uv + vec2(e.x, -e.y), 0.0) + textureLod(tDof, uv + vec2(-e.x, e.y), 0.0)) / 6.0; float k = max(abs(cocOf(z)), b.a); c = mix(c, b.rgb, smoothstep(0.06, 0.34, k)); }
#endif
#ifdef USE_VELOCITY
  { vec4 m = textureLod(tMotion, uv, 0.0); c = c * (1.0 - m.a) + m.rgb; }
#endif
  outColor = vec4(c, 1.0);
}`;

// ---------------------------------------------------------------- develop
// Edge smoothing, bloom and sun shafts, then tone mapping and colour grading.
export const GRADE = HEAD + HASH + `
uniform sampler2D tColor, tBloom, tRays; uniform vec2 uPx; uniform vec4 uSize;
uniform float uSpeed, uVignette, uTime, uFlash, uExposure, uContrast, uSaturation, uSharpen, uAA, uBloom, uRays, uClear, uAdapt;
uniform vec3 uFlashColor, uBalance, uShadowTint, uHighTint, uRayColor;
#ifdef LAYER
in vec2 vL; uniform sampler2D tLayer; uniform highp sampler2D tLayerDepth, tSceneDepth; uniform vec4 uCamL; uniform float uNear;
float layerZ(float d){ return uCamL.x * uCamL.y / (uCamL.y - (uCamL.y - uCamL.x) * d); }
#endif
// ACES fitted (Stephen Hill), as used by three.js
vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
vec3 aces(vec3 color){
  const mat3 i = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
  const mat3 o = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
  color = i * color; color = RRTAndODTFit(color); color = o * color; return clamp(color, 0.0, 1.0);
}
// luma of an HDR colour squeezed into 0..1, so edge tests behave on highlights too
float lumaOf(vec3 c){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
vec3 T(vec2 uv){ return textureLod(tColor, uv, 0.0).rgb; }
// FXAA (console variant): 4 diagonal taps find the edge, 4 more blend along it.
vec3 fxaa(vec3 rgbM, vec2 px){
  float lM = lumaOf(rgbM), lNW = lumaOf(T(vUv + vec2(-0.5, -0.5) * px)), lNE = lumaOf(T(vUv + vec2(0.5, -0.5) * px)), lSW = lumaOf(T(vUv + vec2(-0.5, 0.5) * px)), lSE = lumaOf(T(vUv + vec2(0.5, 0.5) * px));
  float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE))), lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
  if (lMax - lMin < max(0.0312, lMax * 0.125)) return rgbM;
  vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
  float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0), rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
  dir = clamp(dir * rcpMin, -8.0, 8.0) * px;
  vec3 a = 0.5 * (T(vUv - dir * (1.0 / 6.0)) + T(vUv + dir * (1.0 / 6.0)));
  vec3 b = a * 0.5 + 0.25 * (T(vUv - dir * 0.5) + T(vUv + dir * 0.5));
  float lB = lumaOf(b); return (lB < lMin || lB > lMax) ? a : b;
}
vec3 soft(vec3 c){ return c / (1.0 + max(c.r, max(c.g, c.b))); }
vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c)); }
void main(){
  vec2 d = vUv - vec2(0.5, 0.52); float r = length(d);
#ifdef LAYER
  // the player's car from a picture of its own (carLayer.js), hidden by whatever is nearer
  vec4 L = textureLod(tLayer, vL, 0.0); if (L.a < 0.004) discard; float lz = textureLod(tLayerDepth, vL, 0.0).r; lz = lz < 1.0 ? layerZ(lz) * 0.97 - 0.12 : uNear;
  if (layerZ(textureLod(tSceneDepth, vUv, 0.0).r) < lz) discard;
  vec3 col = min(L.rgb / L.a, vec3(6.0e4));
#elif defined(UPSCALE) && !defined(EARLY)
  // The picture is a little smaller than the screen: a crisp bicubic filter enlarges it
  // on the way. It compares colours squeezed the way the eye sees them and may not
  // overshoot its neighbours, so highlights get no dark rims.
  vec2 p = vUv * uSize.xy, m = floor(p - 0.5) + 0.5, f = p - m; float k = 0.5 + 0.7 * uSharpen;
  vec2 w0 = f * (-k + f * (2.0 * k - k * f)), w1 = 1.0 + f * f * ((k - 3.0) + (2.0 - k) * f), w2 = f * (k + f * ((3.0 - 2.0 * k) + (k - 2.0) * f)), w3 = f * f * (-k + k * f), w12 = w1 + w2;
  vec2 a = (m - 1.0) * uSize.zw, b = (m + w2 / w12) * uSize.zw, q = (m + 2.0) * uSize.zw;
  vec3 C = soft(T(b)), N = soft(T(vec2(b.x, a.y))), W = soft(T(vec2(a.x, b.y))), E = soft(T(vec2(q.x, b.y))), S = soft(T(vec2(b.x, q.y))); float kc = w12.x * w12.y; vec4 kn = vec4(w12.x * w0.y, w0.x * w12.y, w3.x * w12.y, w12.x * w3.y);
  vec3 col = clamp((C * kc + N * kn.x + W * kn.y + E * kn.z + S * kn.w) / (kc + kn.x + kn.y + kn.z + kn.w), min(C, min(min(N, S), min(W, E))), min(max(C, max(max(N, S), max(W, E))), vec3(0.9999))); col /= 1.0 - max(col.r, max(col.g, col.b));
#else
  vec3 col = T(vUv);
#endif
#ifndef LAYER
  float amt = uSpeed * smoothstep(0.18, 0.75, r) * 0.035;
  if (amt > 0.0005) { vec3 acc = col; for (int i = 1; i < 6; i++) acc += T(vUv - d * amt * float(i)); col = acc / 6.0; }
#endif
#if !defined(UPSCALE) || defined(EARLY)
  else if (uAA > 0.5) col = fxaa(col, uPx);
#ifndef EARLY
  else if (uSharpen > 0.0) {
    // contrast-adaptive sharpening (after AMD's RCAS): as strong as each spot allows
    // without overshooting its neighbours
    vec3 n = soft(T(vUv + vec2(0.0, uPx.y))), s = soft(T(vUv - vec2(0.0, uPx.y))), e = soft(T(vUv + vec2(uPx.x, 0.0))), w = soft(T(vUv - vec2(uPx.x, 0.0))), c = soft(col);
    vec3 mn = min(min(n, s), min(e, w)), mx = max(max(n, s), max(e, w)), lo = min(mn, c) / (4.0 * mx + 1e-4), hi = (1.0 - max(mx, c)) / min(4.0 * mn - 4.0, -1e-4);
    vec3 lob = max(-lo, hi); float k = clamp(max(lob.r, max(lob.g, lob.b)), -0.1875, 0.0) * uSharpen;
    c = clamp((k * (n + s + e + w) + c) / (4.0 * k + 1.0), 0.0, 0.9999); col = c / (1.0 - max(c.r, max(c.g, c.b)));
  }
#endif
#endif
  if (uBloom > 0.0) col += textureLod(tBloom, vUv, 0.0).rgb * uBloom;
  if (uRays > 0.0) col += textureLod(tRays, vUv, 0.0).rgb * uRayColor * uRays;
  col = mix(col, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
  vec3 rgb = aces(col * uBalance * (uExposure * uAdapt / 0.6));
  float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
  rgb = max(mix(vec3(l), rgb, uSaturation), 0.0);
  rgb = toSRGB(clamp(rgb, 0.0, 1.0));
  // split toning: gentle tints for the dark and bright ends, then contrast around mid grey
  float y = dot(rgb, vec3(0.299, 0.587, 0.114));
  rgb *= mix(mix(uShadowTint, vec3(1.0), smoothstep(0.0, 0.55, y)), uHighTint, smoothstep(0.5, 1.0, y));
  rgb = clamp((rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
#ifdef EARLY
  outColor = vec4(rgb + (hash(vUv * 1000.0 + uTime) - 0.5) / 1023.0, 1.0); return;
#endif
  rgb *= 1.0 - uVignette * smoothstep(0.45, 1.0, r);
  rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * (1.5 / 255.0);
#ifdef LAYER
  outColor = vec4(rgb * L.a, L.a); return;
#endif
  // studio pages: darkness lets the page behind show through
  outColor = vec4(rgb, uClear > 0.5 ? clamp(max(rgb.r, max(rgb.g, rgb.b)) * 7.0, 0.0, 1.0) : 1.0);
}`;

// ---------------------------------------------------------------- finish
// The last step of the slim path: the picture is graded and at full size already, what
// is left are the darker corners and a grain that hides colour steps. (Sharpening here
// would read five finished pixels for every one: the small picture is sharpened instead.)
export const FINISH = HEAD + HASH + `
uniform sampler2D tColor; uniform vec4 uSize; uniform float uSpeed, uVignette, uTime, uSharpen;
vec3 T(vec2 uv){ return textureLod(tColor, uv, 0.0).rgb; }
void main(){
  vec2 d = vUv - vec2(0.5, 0.52); float r = length(d);
#ifdef UPSCALE
  // a little smaller than the screen: a crisp bicubic filter that may not overshoot
  vec2 g = vUv * uSize.xy, m = floor(g - 0.5) + 0.5, f = g - m; float k = 0.55 + 0.55 * uSharpen;
  vec2 w0 = f * (-k + f * (2.0 * k - k * f)), w1 = 1.0 + f * f * ((k - 3.0) + (2.0 - k) * f), w2 = f * (k + f * ((3.0 - 2.0 * k) + (k - 2.0) * f)), w3 = f * f * (-k + k * f), w12 = w1 + w2;
  vec2 a = (m - 1.0) * uSize.zw, b = (m + w2 / w12) * uSize.zw, q = (m + 2.0) * uSize.zw;
  vec3 C = T(b), N = T(vec2(b.x, a.y)), W = T(vec2(a.x, b.y)), E = T(vec2(q.x, b.y)), S = T(vec2(b.x, q.y)); float kc = w12.x * w12.y; vec4 kn = vec4(w12.x * w0.y, w0.x * w12.y, w3.x * w12.y, w12.x * w3.y);
  vec3 c = clamp((C * kc + N * kn.x + W * kn.y + E * kn.z + S * kn.w) / (kc + kn.x + kn.y + kn.z + kn.w), min(C, min(min(N, S), min(W, E))), max(C, max(max(N, S), max(W, E))));
#else
  ivec2 at = ivec2(gl_FragCoord.xy), top = ivec2(uSize.xy) - 1; vec3 c = texelFetch(tColor, at, 0).rgb;
  if (uSharpen > 0.0) {
    // contrast-adaptive sharpening (after AMD's RCAS) of the finished picture. Done before
    // the frames are put together, their average would take most of it away again
    vec3 n = texelFetch(tColor, min(at + ivec2(0, 1), top), 0).rgb, s = texelFetch(tColor, max(at - ivec2(0, 1), ivec2(0)), 0).rgb, e = texelFetch(tColor, min(at + ivec2(1, 0), top), 0).rgb, w = texelFetch(tColor, max(at - ivec2(1, 0), ivec2(0)), 0).rgb;
    vec3 mn = min(min(n, s), min(e, w)), mx = max(max(n, s), max(e, w)), lo = min(mn, c) / (4.0 * mx + 1e-4), hi = (1.0 - max(mx, c)) / min(4.0 * mn - 4.0, -1e-4), lob = max(-lo, hi);
    float k = clamp(max(lob.r, max(lob.g, lob.b)), -0.1875, 0.0) * uSharpen; c = clamp((k * (n + s + e + w) + c) / (4.0 * k + 1.0), 0.0, 1.0);
  }
#endif
  if (uSpeed > 0.0) { float amt = uSpeed * smoothstep(0.18, 0.75, r) * 0.035; vec3 acc = c; for (int i = 1; i < 6; i++) acc += T(vUv - d * amt * float(i)); c = acc / 6.0; }
  c *= 1.0 - uVignette * smoothstep(0.45, 1.0, r); outColor = vec4(c + (ign(gl_FragCoord.xy + uTime) - 0.5) * (1.5 / 255.0), 1.0);
}`;
