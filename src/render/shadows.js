// Cascaded shadow maps for the sun.
//
// Three square maps lie side by side in one texture: a sharp one around the car,
// a medium one for the street, and a coarse one that reaches the horizon of
// ordinary driving. They are centred ahead of the car, not fitted to the view
// frustum, and snapped to their own texel grid, so shadows never crawl when the
// camera turns. Each cascade keeps its own matrix, which lets the far ones be
// redrawn only every few frames.
//
// It plugs into three.js' SunLight, whose shader already knows cascades; only the
// choice of cascade is replaced: a point uses the first map that contains it.
import * as THREE from 'three';
import { tick } from './sharp.js';
import { SunLight } from 'three/addons/lights/SunLight.js';

export const CASCADES = 3;
// tile: pixels per cascade. ext: half extents (m). every: frames between redraws.
export const SHADOW_LEVELS = {
  medium: { tile: 1024, ext: [19, 72, 260], every: [1, 3, 12], radius: [1.6, 1.3, 1.0] },
  high:   { tile: 2048, ext: [22, 85, 330], every: [1, 2, 8], radius: [2.2, 1.7, 1.2] },
  ultra:  { tile: 2560, ext: [24, 95, 420], every: [1, 1, 5], radius: [2.6, 2.0, 1.4] },
};

const NONE = [];
let patched = false;
function patchChunks() {
  if (patched) return; patched = true;
  let c = THREE.ShaderChunk.shadowmap_pars_fragment;
  c = c.replace('#define SUN_LIGHT_CASCADES 2', `#define SUN_LIGHT_CASCADES ${CASCADES}`);
  const from = c.indexOf('vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz'), to = c.indexOf('return shadow;', from);
  if (from < 0 || to < 0) throw new Error('three.js shadow chunk has changed');
  c = c.slice(0, from) + `
			// cascade data: x = offset along the normal (m), y = depth bias, z = filter radius (texels)
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 0.0, open = 1.0, cars = 1.0;
			for ( int i = 0; i < SUN_LIGHT_CASCADES; i ++ ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				hrPhase = cascade.w * 5.588238;
				vec4 q = sunShadowMatrix[ cascadeOffset + i ] * vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * cascade.x, 1.0 );
				vec2 l = vec2( q.x * float( SUN_LIGHT_CASCADES ) - float( i ), q.y );
				vec2 e = min( l, 1.0 - l );
				float w = smoothstep( 0.008, i == SUN_LIGHT_CASCADES - 1 ? 0.14 : 0.05, min( e.x, e.y ) );
				if ( w > 0.0 && cascade.z < 0.0 ) cars = mix( 1.0, getShadow( shadowMap, sunLightShadow.shadowMapSize, 1.0, cascade.y, - cascade.z, q ), w ); // a map with only the cars in it: see split()
				else if ( w > 0.0 ) {
					shadow += open * w * getShadow( shadowMap, sunLightShadow.shadowMapSize, 1.0, cascade.y, cascade.z, q );
					open *= 1.0 - w;
					if ( open < 0.01 ) break;
				}
			}
			shadow = mix( 1.0, min( shadow + open, cars ), sunLightShadow.shadowIntensity );

			` + c.slice(to);
  // the noise that turns the filter's samples changes every frame (cascade.w)
  const noise = 'float interleavedGradientNoise( vec2 position ) {'; if (!c.includes(noise)) throw new Error('three.js shadow noise has changed');
  THREE.ShaderChunk.shadowmap_pars_fragment = c.replace(noise, `float hrPhase = 0.0;\n\t\t${noise}\n\t\t\tposition += hrPhase;`);
}

const LEAD = [0.22, 0.45, 0.6]; // how far ahead of the car each map is centred, in half extents
const Z_REACH = 1500; // the sun's camera sits this far out; everything between casts

// One cascade, as three.js' shadow renderer expects a light's shadow to look.
class CascadeView {
  constructor(index, tile, ext) {
    this.index = index; this.ext = ext; this.mapSize = new THREE.Vector2(tile, tile);
    this.camera = new THREE.OrthographicCamera(-ext, ext, ext, -ext, 1, Z_REACH * 2);
    this.matrix = new THREE.Matrix4(); this.frustum = new THREE.Frustum();
    this.map = null; this.autoUpdate = true; this.needsUpdate = true;
    this.extents = new THREE.Vector2(CASCADES, 1); this.viewport = new THREE.Vector4(index, 0, 1, 1);
    this.cx = NaN; this.cy = NaN;
  }
  getFrameExtents() { return this.extents; }
  getViewportCount() { return 1; }
  getViewport() { return this.viewport; }
  getCamera() { return this.camera; }
  getFrustum() { return this.frustum; }
  updateMatrices() { /* placed by SunCascades.aim() */ }
}

export class SunCascades {
  constructor(renderer, level, { color, intensity, direction }) {
    patchChunks();
    this.renderer = renderer; this.level = level;
    const light = this.light = new SunLight(color, intensity);
    this.dir = direction.clone().normalize();
    light.position.copy(this.dir); light.updateMatrixWorld();
    this.focus = new THREE.Vector3(); this.frame = 0; this.slow = 1;
    this.statics = []; this.movers = []; this.cut = false; // see split()
    this.onCascade = null; // called before a cascade is drawn: which casters take part
    if (!level) return;
    light.castShadow = true;
    // axes of the light: x and y span the maps, z points at the sun
    const z = this.dir, x = this.ax = new THREE.Vector3().crossVectors(Math.abs(z.y) > 0.99 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0), z).normalize();
    this.ay = new THREE.Vector3().crossVectors(z, x).normalize();
    this.rot = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, this.ay, z));
    this.views = level.ext.map((e, i) => new CascadeView(i, level.tile, e));
    this.proxies = this.views.map((shadow) => ({ shadow, isSunLight: true, isPointLight: false, name: 'sun' }));
    // the light's own shadow object only hands matrices and the map to the shaders
    const S = light.shadow;
    S.autoUpdate = false; S.needsUpdate = false; S.mapSize.set(level.tile, level.tile);
    S._frameExtents.set(CASCADES, 1); S._viewportCount = CASCADES;
    S._matrices = this.views.map((v) => v.matrix);
    S._cascadeData = this.views.map((v, i) => { const texel = v.ext * 2 / level.tile; return new THREE.Vector4(texel * 1.5 + 0.012, -(texel * 1.1 + 0.02) / (Z_REACH * 2), level.radius[i], 0); });
    this.bias = new THREE.Matrix4().set(0.5 / CASCADES, 0, 0, 0, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1);
  }

  get castShadow() { return !!this.level && this.light.castShadow; }

  // where cascade i will be centred next, in the light's own axes
  centre(i, camera, out) {
    const v = this.views[i], f = this.focus, e = camera.matrixWorld.elements, h = Math.hypot(e[8], e[10]) || 1, lead = v.ext * LEAD[i];
    const px = f.x - e[8] / h * lead, pz = f.z - e[10] / h * lead, a = this.ax, b = this.ay;
    out.x = px * a.x + f.y * a.y + pz * a.z; out.y = px * b.x + f.y * b.y + pz * b.z; return out;
  }

  // centre cascade i a little ahead of the car, on its own texel grid
  aim(i, camera) {
    const v = this.views[i], f = this.focus, e = camera.matrixWorld.elements, h = Math.hypot(e[8], e[10]) || 1;
    const lead = v.ext * LEAD[i], px = f.x - e[8] / h * lead, pz = f.z - e[10] / h * lead, py = f.y;
    const texel = v.ext * 2 / this.level.tile, a = this.ax, b = this.ay, d = this.dir;
    v.cx = Math.round((px * a.x + py * a.y + pz * a.z) / texel) * texel;
    v.cy = Math.round((px * b.x + py * b.y + pz * b.z) / texel) * texel;
    const cz = Math.round(px * d.x + py * d.y + pz * d.z) + Z_REACH, c = v.camera;
    c.position.set(a.x * v.cx + b.x * v.cy + d.x * cz, a.y * v.cx + b.y * v.cy + d.y * cz, a.z * v.cx + b.z * v.cy + d.z * cz);
    c.quaternion.copy(this.rot); c.updateMatrixWorld(); c.updateProjectionMatrix();
    v.matrix.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
    v.frustum.setFromProjectionMatrix(v.matrix);
    // clip space -> this cascade's tile of the atlas
    this.bias.elements[12] = (v.index + 0.5) / CASCADES;
    v.matrix.premultiply(this.bias);
  }

  // three.js draws shadow maps from inside renderer.render(); hook in there and
  // draw only the cascades that are due, each into its own part of the atlas.
  install(scene) {
    this.cost = { calls: 0, ms: 0 }; if (!this.level) return;
    const sm = this.renderer.shadowMap, draw = sm.render.bind(sm);
    this.uninstall = () => { sm.render = draw; };
    sm.render = (lights, s, camera) => {
      if (s !== scene || !this.armed) return;
      this.armed = false; const info = this.renderer.info.render, c0 = info.calls, t0 = performance.now();
      const L = this.level, all = this.fresh; this.fresh = false; this.frame++;
      for (let i = 0; i < CASCADES; i++) {
        const v = this.views[i], every = i === 0 ? 1 : L.every[i] * this.slow;
        if (!all && v.map && (this.frame + i) % every !== 0) continue;
        this.aim(i, camera); const away = !this.cut ? NONE : i === 0 ? this.statics.filter((o) => o.visible) : this.movers.filter((o) => o.visible && o.position.distanceToSquared(this.focus) < 0.72 * L.ext[0] * L.ext[0]); for (const o of away) o.visible = false;
        if (this.onCascade) this.onCascade(i, v);
        if (v.map) { v.map.scissorTest = true; v.map.scissor.set(i * L.tile, 0, L.tile, L.tile); }
        draw([this.proxies[i]], s, camera);
        for (const o of away) o.visible = true;
        if (v.map) v.map.scissorTest = false;
        if (!this.light.shadow.map) { this.light.shadow.map = v.map; for (const w of this.views) w.map = v.map; }
      }
      if (this.onCascade) this.onCascade(-1, null);
      this.cost.calls = info.calls - c0; this.cost.ms += (performance.now() - t0 - this.cost.ms) * 0.1;
    };
  }
  // A cheaper mode: the sharp map, redrawn every frame, holds only the cars (movers);
  // what stands still (statics) throws its shadow from the wider maps.
  split() { if (!this.level || this.cut) return; this.cut = true; this.fresh = true; const d = this.light.shadow._cascadeData[0]; d.z = -Math.abs(d.z); }

  // the next render of the main scene refreshes the shadows (mirror and
  // reflection renders in between reuse what is there)
  arm(all = false) { if (this.level) for (const d of this.light.shadow._cascadeData) d.w = tick.value; if (this.castShadow) { this.armed = true; if (all) this.fresh = true; } }

  setTile(tile) { // the frame-rate guard's way to shrink the maps
    if (!this.level || tile >= this.level.tile) return;
    this.level = { ...this.level, tile };
    this.light.shadow.map?.dispose(); this.light.shadow.map = null; this.light.shadow.mapSize.set(tile, tile); this.fresh = true;
    this.views.forEach((v, i) => { v.map = null; v.mapSize.set(tile, tile); const texel = v.ext * 2 / tile; this.light.shadow._cascadeData[i].x = texel * 1.5 + 0.012; this.light.shadow._cascadeData[i].y = -(texel * 1.1 + 0.02) / (Z_REACH * 2); });
  }

  dispose() { this.uninstall?.(); this.light.shadow.map?.depthTexture?.dispose(); this.light.shadow.map?.dispose(); this.light.shadow.map = null; }
}
