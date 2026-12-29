// Cascaded shadow maps for the sun.
//
// Three square maps side by side in one texture hold the world that stands still: a
// sharp one around the car, a medium one for the street, and a coarse one that reaches
// the horizon of ordinary driving. The sun does not move during a session, so each is
// drawn once and kept until the car has driven a good part of the way to its edge.
// Two more hold only the cars, near and further off, and are drawn every frame: a few
// shapes, next to nothing. They have a texture of their own, because touching any part
// of a large depth texture costs an integrated chip as much as touching all of it. A
// point is in shadow if the world or a car shades it.
//
// The maps are centred ahead of the car, not fitted to the view frustum, and snapped
// to their own texel grid, so shadows never crawl when the camera turns.
//
// It plugs into three.js' SunLight, whose shader already knows cascades; only the
// choice of cascade is replaced: a point uses the first map that contains it. The cars'
// texture comes in as the shadow of a second, black sun.
import * as THREE from 'three';
import { tick } from './sharp.js';
import { SunLight } from 'three/addons/lights/SunLight.js';

export const CASCADES = 3; // maps of the standing world
const CAR_MAPS = 2; // and of the cars
// tile: pixels per map. ext: half extents (m) of the world's maps; the cars' maps are
// smaller in pixels and metres alike, so just as sharp (CAR). age: frames after which a map is
// drawn again even if the car stands still (trees move, chunks load)
export const SHADOW_LEVELS = {
  medium: { tile: 1024, ext: [19, 72, 260], age: [12, 60, 240], radius: [1.6, 1.3, 1.0] },
  high:   { tile: 2048, ext: [22, 85, 330], age: [6, 30, 120], radius: [2.2, 1.7, 1.2] },
  ultra:  { tile: 2560, ext: [24, 95, 420], age: [3, 12, 60], radius: [2.6, 2.0, 1.4] },
};
const CAR = 0.75; // size of the cars' maps, as a share of the world's first two
const SLACK = [0.24, 0.15, 0.12]; // how far a map's centre may lag behind, in half extents

let patched = false;
// quick: one filtered look-up per point instead of five. Its place in the filter changes
// with every pixel and frame, and the temporal pass averages them into the same soft edge.
function patchChunks(quick) {
  if (patched) return; patched = true;
  let c = THREE.ShaderChunk.shadowmap_pars_fragment;
  if (quick) {
    const a = c.indexOf('shadow = (\n'), b = c.indexOf(') * 0.2;', a); if (a < 0 || b < 0) throw new Error('three.js shadow filter has changed');
    c = `${c.slice(0, a)}shadow = texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( int( fract( phi * 7.31 ) * 5.0 ), 5, phi ) * radius, shadowCoord.z ) );${c.slice(b + 8)}`;
  }
  c = c.replace('#define SUN_LIGHT_CASCADES 2', `#define SUN_LIGHT_CASCADES ${CASCADES}`);
  const from = c.indexOf('vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz'), to = c.indexOf('return shadow;', from);
  if (from < 0 || to < 0) throw new Error('three.js shadow chunk has changed');
  c = c.slice(0, from) + `
			// cascade data: x = offset along the normal (m), y = depth bias, z = filter radius (texels), 0 = map not in use
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 0.0, open = 1.0;
			hrPhase = sunShadowCascade[ cascadeOffset ].w * 5.588238;
			for ( int i = 0; i < ${CASCADES}; i ++ ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				vec4 q = sunShadowMatrix[ cascadeOffset + i ] * vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * cascade.x, 1.0 );
				vec2 l = vec2( q.x * float( SUN_LIGHT_CASCADES ) - float( i ), q.y );
				vec2 e = min( l, 1.0 - l );
				float w = smoothstep( 0.008, i == ${CASCADES - 1} ? 0.14 : 0.05, min( e.x, e.y ) );
				if ( w > 0.0 ) {
					shadow += open * w * getShadow( shadowMap, sunLightShadow.shadowMapSize, 1.0, cascade.y, cascade.z, q );
					open *= 1.0 - w;
					if ( open < 0.01 ) break;
				}
			}
			shadow = mix( 1.0, shadow + open, sunLightShadow.shadowIntensity );

			` + c.slice(to);
  // the noise that turns the filter's samples changes every frame (cascade.w)
  const noise = 'float interleavedGradientNoise( vec2 position ) {'; if (!c.includes(noise)) throw new Error('three.js shadow noise has changed');
  THREE.ShaderChunk.shadowmap_pars_fragment = c.replace(noise, `float hrPhase = 0.0;\n\t\t${noise}\n\t\t\tposition += hrPhase;`).replace('float getSunShadow(', `#if NUM_SUN_LIGHT_SHADOWS > 1

		// the cars, in maps of their own: the near one first, the wide one around it
		float getCarShadow( sampler2DShadow shadowMap, SunLightShadow sunLightShadow ) {
			float shadow = 1.0;
			for ( int i = 0; i < ${CAR_MAPS}; i ++ ) {
				vec4 cascade = sunShadowCascade[ ${CASCADES} + i ];
				if ( cascade.z <= 0.0 ) continue;
				vec4 q = sunShadowMatrix[ ${CASCADES} + i ] * vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * cascade.x, 1.0 );
				vec2 l = vec2( q.x * ${CAR_MAPS}.0 - float( i ), q.y ), e = min( l, 1.0 - l ); float d = min( e.x, e.y );
				if ( d > 0.004 ) { shadow = min( shadow, getShadow( shadowMap, sunLightShadow.shadowMapSize, 1.0, cascade.y, cascade.z, q ) ); if ( d > 0.10 ) break; }
			}
			return shadow;
		}

	#endif

		float getSunShadow(`);
  if (!THREE.ShaderChunk.shadowmap_pars_fragment.includes('getCarShadow')) throw new Error('three.js sun shadow code has changed');
  // one sun shines; the second only brings the cars' shadows
  let l = THREE.ShaderChunk.lights_fragment_begin; const start = l.indexOf('for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {'), shade = 'directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;';
  if (start < 0 || !l.includes(shade)) throw new Error('three.js sun light code has changed');
  l = l.replace('for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {', 'for ( int i = 0; i < 1; i ++ ) {').replace(shade, `if ( directLight.visible && receiveShadow ) {
			float hrShade = getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX );
			#if NUM_SUN_LIGHT_SHADOWS > 1
			if ( hrShade > 0.01 ) hrShade = min( hrShade, getCarShadow( sunShadowMap[ 1 ], sunLightShadows[ 1 ] ) );
			#endif
			directLight.color *= hrShade;
		}`);
  THREE.ShaderChunk.lights_fragment_begin = l;
}

const LEAD = [0.22, 0.45, 0.6]; // how far ahead of the car each map is centred, in half extents
const Z_REACH = 1500; // the sun's camera sits this far out; everything between casts

// One cascade, as three.js' shadow renderer expects a light's shadow to look.
class CascadeView {
  // map number `index` of the `count` side by side in the texture of `light`
  constructor(light, index, count, tile, ext) {
    this.light = light; this.index = index; this.count = count; this.ext = ext; this.mapSize = new THREE.Vector2(tile, tile);
    this.camera = new THREE.OrthographicCamera(-ext, ext, ext, -ext, 1, Z_REACH * 2);
    this.matrix = new THREE.Matrix4(); this.frustum = new THREE.Frustum();
    this.map = null; this.autoUpdate = true; this.needsUpdate = true;
    this.extents = new THREE.Vector2(count, 1); this.viewport = new THREE.Vector4(index, 0, 1, 1);
    this.cx = NaN; this.cy = NaN; this.age = 0;
  }
  getFrameExtents() { return this.extents; }
  getViewportCount() { return 1; }
  getViewport() { return this.viewport; }
  getCamera() { return this.camera; }
  getFrustum() { return this.frustum; }
  updateMatrices() { /* placed by SunCascades.aim() */ }
}

export class SunCascades {
  constructor(renderer, level, { color, intensity, direction, quick = false }) {
    patchChunks(quick);
    this.renderer = renderer; this.level = level;
    const light = this.light = new SunLight(color, intensity);
    this.dir = direction.clone().normalize();
    light.position.copy(this.dir); light.updateMatrixWorld();
    this.focus = new THREE.Vector3(); this.slack = 1; this.cheap = false; // see economy()
    this.crowded = false; // set by env.js: this frame already has extra work
    // cars: what throws the cars' shadows, drawn on its own; hidden: what the standing
    // world's maps leave out. Neither list is part of the scene graph
    this.cars = new THREE.Object3D(); this.cars.matrixAutoUpdate = false; this.hidden = []; this.wide = true;
    this.onCascade = null; // called before a map is drawn: which casters take part
    this.want = { x: 0, y: 0 }; this.one = [null];
    if (!level) return;
    light.castShadow = true;
    // axes of the light: x and y span the maps, z points at the sun
    const z = this.dir, x = this.ax = new THREE.Vector3().crossVectors(Math.abs(z.y) > 0.99 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0), z).normalize();
    this.ay = new THREE.Vector3().crossVectors(z, x).normalize();
    this.rot = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, this.ay, z));
    this.ext = [...level.ext, level.ext[0] * CAR, level.ext[1] * CAR]; this.radius = [...level.radius, level.radius[0], level.radius[1]];
    const second = this.carLight = new SunLight(0x000000, 1); second.name = 'car-shadows'; second.castShadow = true; second.position.copy(this.dir); second.updateMatrixWorld();
    this.views = this.ext.map((e, i) => (i < CASCADES ? new CascadeView(light, i, CASCADES, level.tile, e) : new CascadeView(second, i - CASCADES, CAR_MAPS, level.tile * CAR, e)));
    this.proxies = this.views.map((shadow) => ({ shadow, isSunLight: true, isPointLight: false, name: 'sun' }));
    // the light's own shadow object only hands matrices and the map to the shaders
    this.data = this.views.map((v, i) => new THREE.Vector4(0, 0, this.radius[i], 0)); this.biases();
    for (const l of [light, second]) {
      const S = l.shadow, own = this.views.filter((v) => v.light === l), data = this.data.filter((_, i) => this.views[i].light === l);
      S.autoUpdate = false; S.needsUpdate = false; S.mapSize.copy(own[0].mapSize);
      S._frameExtents.set(own.length, 1); S._viewportCount = CASCADES; // three.js counts the same number for every sun
      S._matrices = Array.from({ length: CASCADES }, (_, i) => own[i]?.matrix || new THREE.Matrix4()); S._cascadeData = Array.from({ length: CASCADES }, (_, i) => data[i] || new THREE.Vector4());
    }
    this.bias = new THREE.Matrix4();
  }

  // x: offset along the normal, y: depth offset, both by the size of a texel
  biases() { this.views.forEach((v, i) => { const texel = v.ext * 2 / v.mapSize.x; this.data[i].x = texel * 1.5 + 0.012; this.data[i].y = -(texel * 1.1 + 0.02) / (Z_REACH * 2); }); }

  get castShadow() { return !!this.level && this.light.castShadow; }

  // where cascade i will be centred next, in the light's own axes
  centre(i, camera, out) {
    const v = this.views[i], f = this.focus, e = camera.matrixWorld.elements, h = Math.hypot(e[8], e[10]) || 1, lead = v.ext * (LEAD[i] || 0);
    const px = f.x - e[8] / h * lead, pz = f.z - e[10] / h * lead, a = this.ax, b = this.ay;
    out.x = px * a.x + f.y * a.y + pz * a.z; out.y = px * b.x + f.y * b.y + pz * b.z; return out;
  }

  // centre cascade i a little ahead of the car, on its own texel grid
  aim(i, camera) {
    const v = this.views[i], f = this.focus, e = camera.matrixWorld.elements, h = Math.hypot(e[8], e[10]) || 1;
    const lead = v.ext * (LEAD[i] || 0), px = f.x - e[8] / h * lead, pz = f.z - e[10] / h * lead, py = f.y;
    const texel = v.ext * 2 / v.mapSize.x, a = this.ax, b = this.ay, d = this.dir;
    v.cx = Math.round((px * a.x + py * a.y + pz * a.z) / texel) * texel;
    v.cy = Math.round((px * b.x + py * b.y + pz * b.z) / texel) * texel;
    const cz = Math.round(px * d.x + py * d.y + pz * d.z) + Z_REACH, c = v.camera;
    c.position.set(a.x * v.cx + b.x * v.cy + d.x * cz, a.y * v.cx + b.y * v.cy + d.y * cz, a.z * v.cx + b.z * v.cy + d.z * cz);
    c.quaternion.copy(this.rot); c.updateMatrixWorld(); c.updateProjectionMatrix();
    v.matrix.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    v.frustum.setFromProjectionMatrix(v.matrix);
    // clip space -> this map's part of its texture
    v.matrix.premultiply(this.bias.set(0.5 / v.count, 0, 0, (v.index + 0.5) / v.count, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1));
  }

  // three.js draws shadow maps from inside renderer.render(); hook in there and
  // draw only the cascades that are due, each into its own part of the atlas.
  install(scene) {
    this.cost = { calls: 0, ms: 0 }; if (!this.level) return; scene.add(this.carLight);
    const sm = this.renderer.shadowMap, draw = sm.render.bind(sm);
    this.uninstall = () => { sm.render = draw; };
    sm.render = (lights, s, camera) => {
      if (s !== scene || !this.armed) return;
      // the player's car may be on a layer of its own (post/carLayer.js); it casts its shadow all the same
      const seen = camera.layers.mask; camera.layers.enable(3); this.armed = false; const info = this.renderer.info.render, c0 = info.calls, t0 = performance.now();
      const all = this.fresh; this.fresh = false;
      // the world: at most one map per frame, the one that is most overdue
      // (and not in a frame that also draws reflections, unless it cannot wait)
      let next = -1, worst = this.crowded ? 1.4 : 1; for (let i = 0; i < CASCADES; i++) { const d = this.overdue(i, camera); if (d > worst) { worst = d; next = i; } }
      if (all || next >= 0) {
        for (const o of this.hidden) { o.wasSeen = o.visible; o.visible = false; }
        for (let i = 0; i < CASCADES; i++) if (all || i === next) this.map(i, draw, s, camera);
        for (const o of this.hidden) o.visible = o.wasSeen;
      }
      // the cars: those near every frame, those further off every other one
      this.map(CASCADES, draw, this.cars, camera);
      const D = this.data[CASCADES + 1]; D.z = this.wide ? this.radius[CASCADES + 1] : 0; if (this.wide && (this.turn = !this.turn)) this.map(CASCADES + 1, draw, this.cars, camera);
      if (this.onCascade) this.onCascade(-1, null); camera.layers.mask = seen;
      this.cost.calls = info.calls - c0; this.cost.ms += (performance.now() - t0 - this.cost.ms) * 0.1;
    };
  }

  // how urgently a map of the world has to be drawn again: 1 = now
  overdue(i, camera) {
    const v = this.views[i]; if (!v.map || !(v.cx === v.cx)) return Infinity;
    const w = this.centre(i, camera, this.want); v.age++;
    return Math.max(Math.hypot(w.x - v.cx, w.y - v.cy) / (v.ext * SLACK[i] * this.slack), v.age / (this.level.age[i] * this.slack));
  }

  map(i, draw, scene, camera) {
    const v = this.views[i], tile = v.mapSize.x; this.aim(i, camera); v.age = 0;
    if (this.onCascade) this.onCascade(i, v);
    if (v.map) { v.map.scissorTest = true; v.map.scissor.set(v.index * tile, 0, tile, tile); }
    this.one[0] = this.proxies[i]; draw(this.one, scene, camera);
    if (v.map) v.map.scissorTest = false;
    if (!v.light.shadow.map) { v.light.shadow.map = v.map; for (const w of this.views) if (w.light === v.light) w.map = v.map; }
  }

  // the frame-rate guard's cheaper mode: smaller maps, kept longer
  economy() { if (!this.level || this.cheap) return; this.cheap = true; this.slack = 1.5; this.setTile(Math.min(1024, this.level.tile * 0.75)); }

  // the next render of the main scene refreshes the shadows (mirror and
  // reflection renders in between reuse what is there)
  arm(all = false) { if (this.level) this.data[0].w = tick.value; if (this.castShadow) { this.armed = true; if (all) this.fresh = true; } }

  setTile(tile) { // the frame-rate guard's way to shrink the maps
    if (!this.level || tile >= this.level.tile) return;
    this.level = { ...this.level, tile };
    this.free(); this.fresh = true;
    for (const v of this.views) { const t = v.light === this.light ? tile : tile * CAR; v.map = null; v.mapSize.set(t, t); v.light.shadow.mapSize.set(t, t); } this.biases();
  }

  free() { for (const l of [this.light, this.carLight]) if (l?.shadow.map) { l.shadow.map.depthTexture?.dispose(); l.shadow.map.dispose(); l.shadow.map = null; } }
  dispose() { this.uninstall?.(); this.free(); }
}
