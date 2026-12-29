// The interior seen by the cockpit camera (tools/cars/cockpit.py -> assets/cars/<id>_cockpit.glb).
//
// Only the player's car has one, and it is drawn only while the camera sits inside. The
// parts of the ordinary model that stand in for an interior (seat, helmet, dark glass)
// are hidden meanwhile, so the cabin replaces them rather than adding to them.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { cockpitSkins, infoScreen } from './cockpitSkins.js';
import { mirrorMaterial } from './reflections.js';
import { modelLoader, assetBase } from './loader.js';
import { patch, after } from './surface/patch.js';
import { GT_ID, loadGT } from './gtCar.js';

const cache = new Map(); // car id -> promise of the loaded scene, null without a model
export function loadCockpit(id) {
  if (location.protocol === 'file:') return Promise.resolve(null);
  // the GT car has its cabin in its own file, see gtCar.js; this one is for its stand-in
  if (id === GT_ID && !cache.has(id)) cache.set(id, loadGT().then((ok) => { if (ok) return null; cache.delete(id); return loadCabin(id); }));
  return loadCabin(id);
}
function loadCabin(id) {
  if (!cache.has(id)) cache.set(id, modelLoader().loadAsync(`${assetBase()}cars/${id}_cockpit.glb`).then((g) => g.scene).catch((err) => { console.warn('cockpit not loaded:', err?.message || err); return null; }));
  return cache.get(id);
}

// what the interior replaces, by material name
const INSIDE = new Set(['helmet', 'visor', 'suit', 'glove', 'interior', 'glass', 'black']);
const INSIDE_FORMULA = new Set(['helmet', 'visor', 'suit', 'glove', 'interior']); // its black parts are the padding of the tub
// of the detailed hypercar only these stay
const SHELL = new Set(['M_CarPaint', 'M_Number', 'M_Mirror', 'mirror-view']);

const LIT = new Set(['ck_screen', 'ck_info', 'ck_glow', 'ck_mirror']); // shine by themselves
const JOIN = new Set(['ck_plastic', 'ck_accent', 'ck_gloss']);
const Z = new THREE.Vector3(0, 0, 1), MAX_TURN = 1.45;

export class Cockpit {
  // model: the car from buildCar; look: { suit, accent, night, units, fill: light of the horizon }
  constructor(scene, model, car, look) {
    this.model = model; this.shell = model.body.children[0]; this.car = car; this.on = false; this.owned = [];
    this.group = new THREE.Group(); this.group.name = 'cockpit'; this.group.visible = false; this.shell.add(this.group);
    const own = (m) => { this.owned.push(m); return m; };
    // Light that comes in through the windows and bounces around: neither the sun nor the
    // reflection probe (which looks out from the car's middle) knows about it. A tunnel dims it.
    this.fill = { value: new THREE.Color() }; this.sky = look.fill.clone(); this.sky.lerp(new THREE.Color().setScalar(this.sky.r * 0.21 + this.sky.g * 0.72 + this.sky.b * 0.07), 0.85); // a cabin's own colours should show
    const std = (name, o) => patch(own(new THREE.MeshStandardMaterial({ name, vertexColors: true, ...o })), 'cabin-fill', (sh) => {
      // of the sun itself little gets past roof, pillars and tinted glass, and it arrives paler
      sh.fragmentShader = after(sh.fragmentShader, '#include <lights_fragment_end>', `
	{ const vec3 l = vec3( 0.21, 0.72, 0.07 ); reflectedLight.directDiffuse = 0.2 * mix( reflectedLight.directDiffuse, vec3( dot( reflectedLight.directDiffuse, l ) ), 0.35 ); reflectedLight.directSpecular = 0.025 * mix( reflectedLight.directSpecular, vec3( dot( reflectedLight.directSpecular, l ) ), 0.5 ); }`);
      sh.uniforms.uCabinFill = this.fill; sh.fragmentShader = 'uniform vec3 uCabinFill;\n' + after(sh.fragmentShader, '#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * uCabinFill;');
    });
    this.display = new Display(car, look); this.owned.push(this.display);
    // The reflection probe looks out from the car's middle and sees the bare sun and sky.
    // Most of that never gets into a cabin: taken in full it turned the wheel to gold.
    const K = cockpitSkins(), bump = (v) => new THREE.Vector2(v, v), accent = new THREE.Color(look.accent), lum = accent.r * 0.3 + accent.g * 0.6 + accent.b * 0.1; if (lum < 0.05) accent.set(0xd8322a);
    this.info = infoScreen(look.track, `#${accent.getHexString()}`); this.owned.push(this.info);
    const glow = look.night ? 0.42 : 1.15, plain = (name, o) => own(new THREE.MeshBasicMaterial({ name, fog: false, ...o }));
    this.mats = {
      ck_soft: std('ck_soft', { roughness: 0.62, envMapIntensity: 0.22, ...K.leather, normalScale: bump(0.38) }),
      ck_suede: std('ck_suede', { roughness: 0.95, envMapIntensity: 0.12, ...K.suede, normalScale: bump(0.7) }),
      ck_plastic: std('ck_plastic', { roughness: 0.4, envMapIntensity: 0.24 }),
      ck_metal: std('ck_metal', { roughness: 0.34, metalness: 0.55, envMapIntensity: 0.55 }),
      ck_carbon: std('ck_carbon', { roughness: 0.36, metalness: 0.05, envMapIntensity: 0.14, ...K.carbon, normalScale: bump(0.35) }),
      ck_suit: std('ck_suit', { roughness: 0.85, envMapIntensity: 0.2, color: look.suit, ...K.cloth, normalScale: bump(0.6) }),
      ck_glove: std('ck_glove', { roughness: 0.8, envMapIntensity: 0.18, ...K.suede, normalScale: bump(0.6) }),
      ck_glow: plain('ck_glow', { color: accent.clone().multiplyScalar(look.night ? 0.5 : 0.9) }),
      ck_info: plain('ck_info', { map: this.info, color: new THREE.Color().setScalar(glow * 0.9) }),
      ck_mirror: look.mirror ? mirrorMaterial(look.mirror) : std('ck_mirror', { roughness: 0.1, metalness: 1, envMapIntensity: 1 }),
      ck_screen: this.display.mat,
    };
    const node = (n) => scene.getObjectByName(n), dress = (src, parent, shadow) => {
      const g = new THREE.Group(); g.name = src.name; g.position.copy(src.position); g.quaternion.copy(src.quaternion);
      // trim in the team's colour, plastic and gloss parts are drawn as one: the colour goes into the vertices
      const list = [], join = []; src.traverse((o) => { if (!o.isMesh) return; const name = o.material.name.replace(/\.\d+$/, ''); (JOIN.has(name) ? join : list).push([name, o.geometry]); });
      if (join.length) {
        const parts = join.map(([name, geo]) => {
          const k = name === 'ck_accent' ? accent : null, C = geo.attributes.color, n = C.count, a = new Float32Array(n * 3), out = new THREE.BufferGeometry(); for (let i = 0; i < n; i++) { a[i * 3] = C.getX(i) * (k ? k.r : 1); a[i * 3 + 1] = C.getY(i) * (k ? k.g : 1); a[i * 3 + 2] = C.getZ(i) * (k ? k.b : 1); }
          out.setAttribute('position', geo.attributes.position); out.setAttribute('normal', geo.attributes.normal); out.setAttribute('color', new THREE.BufferAttribute(a, 3)); out.setIndex(geo.index); return out;
        });
        const one = parts.length > 1 ? mergeGeometries(parts, false) : parts[0]; this.owned.push(one); list.push(['ck_plastic', one]);
      }
      list.forEach(([name, geo]) => {
        const m = new THREE.Mesh(geo, this.mats[name] || this.mats.ck_soft);
        m.name = name; m.receiveShadow = !LIT.has(name); m.castShadow = shadow && (name === 'ck_soft' || name === 'ck_suede'); g.add(m);
      });
      parent.add(g); return g;
    };
    dress(node('cabin'), this.group, true);
    // the column's tilt is on the outer node, the driver's turn on the inner one
    const wheel = node('wheel'); this.column = new THREE.Group(); this.column.position.copy(wheel.position); this.column.quaternion.copy(wheel.quaternion); this.group.add(this.column);
    const flat = { name: 'wheel', position: new THREE.Vector3(), quaternion: new THREE.Quaternion(), traverse: (f) => wheel.traverse(f) };
    this.wheel = dress(flat, this.column, false);
    this.eye = node('eye').position.clone(); this.wrist = node('wrist').position.clone();
    const s = node('shoulder').position, x = this.eye.x;
    this.arms = [1, -1].map((side) => ({ side, shoulder: new THREE.Vector3(x + side * (s.x - x), s.y, s.z), upper: dress(node('upperarm'), this.group, false), fore: dress(node('forearm'), this.group, false) }));
    // where the display is, for the picture's memory (temporal.js): figures that change must not blur
    for (const g of [this.group, this.wheel]) g.traverse((o) => { if (o.name !== 'ck_screen' || this.face) return; o.geometry.computeBoundingBox(); const b = o.geometry.boundingBox; this.face = { root: o, mid: b.getCenter(new THREE.Vector3()), half: b.getSize(new THREE.Vector3()).multiplyScalar(0.5).addScalar(0.004) }; });
    this.lengths = [0.29, 0.255]; // ARM_U and ARM_F in cockpit.py
    this.hidden = this.stand();
    this.a = new THREE.Vector3(); this.b = new THREE.Vector3(); this.c = new THREE.Vector3(); this.d = new THREE.Vector3();
    this.pose({ wheels: [{ steer: 0 }, { steer: 0 }] });
  }

  // the parts of the ordinary model that make way
  stand() {
    const m = this.model, list = [], names = this.car.style === 'formula' ? INSIDE_FORMULA : INSIDE;
    this.shell.traverse((o) => {
      if (!o.isMesh) return; for (let p = o; p; p = p.parent) if (p === this.group) return;
      if (m.supercar ? !SHELL.has(o.name) : names.has(o.name)) list.push(o);
    });
    if (m.steerNode) list.push(m.steerNode);
    return list;
  }

  // inside: the camera is in the car; back: it looks over the shoulder, where the seat would be in the way
  show(inside, back = false) {
    if (inside !== this.on) { this.on = inside; for (const o of this.hidden) o.visible = !inside; }
    this.group.visible = inside && !back;
  }

  update(view, v, info) {
    if (!this.on) return;
    const L = this.model.inLight.value; this.fill.value.copy(this.sky).multiplyScalar(L.x); this.fill.value.r += L.y * 0.1; this.fill.value.g += L.z * 0.1; this.fill.value.b += L.w * 0.1;
    this.pose(view); this.display.draw(v, info);
  }

  pose(view) {
    const st = (view.wheels[0].steer + view.wheels[1].steer) / 2, ratio = this.car.style === 'formula' ? 3.2 : 4.4;
    // hands stay on the rim, so the last part of the lock is shown compressed
    this.wheel.rotation.z = -MAX_TURN * Math.tanh(st * ratio / MAX_TURN);
    this.wheel.updateMatrix(); this.column.updateMatrix();
    const [U, F] = this.lengths, { a: hand, b: dir, c: pole, d: elbow } = this;
    for (const A of this.arms) {
      hand.set(A.side * this.wrist.x, this.wrist.y, this.wrist.z).applyMatrix4(this.wheel.matrix).applyMatrix4(this.column.matrix);
      dir.subVectors(hand, A.shoulder); let far = dir.length(); dir.divideScalar(far);
      // out of reach: the shoulder comes along, the arm keeps its length
      const reach = (U + F) * 0.985, lean = Math.max(0, far - reach); far -= lean;
      A.upper.position.copy(A.shoulder).addScaledVector(dir, lean);
      const along = (U * U - F * F + far * far) / (2 * far), out = Math.sqrt(Math.max(0, U * U - along * along));
      pole.set(A.side * 0.55, -1, -0.15); pole.addScaledVector(dir, -pole.dot(dir)).normalize();
      elbow.copy(A.upper.position).addScaledVector(dir, along).addScaledVector(pole, out);
      A.fore.position.copy(elbow);
      A.upper.quaternion.setFromUnitVectors(Z, pole.subVectors(elbow, A.upper.position).normalize());
      A.fore.quaternion.setFromUnitVectors(Z, pole.subVectors(hand, elbow).normalize());
    }
  }

  dispose() { for (const o of this.owned) o.dispose(); this.group.removeFromParent(); }
}

const FONT = 'Bahnschrift, "Arial Narrow", Arial, sans-serif', W = 512, H = 232;
const CHARS = '0123456789RNDLP:.- ', COLS = 8, CELL = 128, BLANK = CHARS.length - 1;
// where each character stands: [centre x, centre y, height], sizes in display pixels
const row = (n, x, y, h, step) => Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * step, y, h]);
const SLOTS = [[256, 120, 190], ...row(3, 90, 104, 104, 44), ...row(5, 420, 104, 80, 33), ...row(3, 46, 211, 48, 20), ...row(6, 256, 211, 48, 19), ...row(3, 470, 211, 48, 20)];
const AT = { gear: 0, speed: 1, rpm: 4, lap: 9, time: 12, pos: 18 };

// The driver's display. Sending a redrawn canvas to the graphics card costs integrated
// graphics 15 ms every time, so nothing is sent while driving: the characters and the
// background are drawn on canvases once, and the shader picks what to show.
export class Display {
  constructor(car, { units, accent, night }) {
    this.fresh = 0; this.last = '';
    this.mph = units === 'mph'; this.ev = car.engine.type === 'ev'; this.next = 0;
    this.back = this.sheet(W, H, (g) => {
      g.fillStyle = '#04070b'; g.fillRect(0, 0, W, H); g.fillStyle = accent; g.fillRect(12, 182, W - 24, 4);
      g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#9fb2c4'; g.font = `700 32px ${FONT}`; g.fillText(this.mph ? 'MPH' : 'KM/H', 90, 172); g.fillText('RPM', 420, 172);
    });
    this.back.colorSpace = THREE.SRGBColorSpace;
    this.font = this.sheet(COLS * CELL, Math.ceil(CHARS.length / COLS) * CELL, (g, w, h) => {
      g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `700 104px ${FONT}`;
      [...CHARS].forEach((c, i) => g.fillText(c, (i % COLS + 0.5) * CELL, (Math.floor(i / COLS) + 0.54) * CELL, CELL * 0.9));
    });
    this.chars = new Float32Array(SLOTS.length).fill(BLANK);
    this.uniforms = { uFont: { value: this.font }, uChar: { value: this.chars }, uSlot: { value: SLOTS.map((v) => new THREE.Vector3(...v)) }, uRevs: { value: new THREE.Vector3() } };
    this.mat = patch(new THREE.MeshBasicMaterial({ name: 'ck_screen', map: this.back, fog: false, color: new THREE.Color().setScalar(night ? 0.42 : 1.15) }), 'cockpit-display', (sh) => {
      Object.assign(sh.uniforms, this.uniforms); const n = SLOTS.length, rows = Math.ceil(CHARS.length / COLS);
      sh.fragmentShader = `uniform sampler2D uFont; uniform float uChar[ ${n} ]; uniform vec3 uSlot[ ${n} ]; uniform vec3 uRevs;\n` + after(sh.fragmentShader, '#include <map_fragment>', `
	{ vec2 p = vMapUv * vec2( ${W}.0, ${H}.0 ), px = dFdx( p ), py = dFdy( p ), grid = vec2( ${COLS}.0, ${rows}.0 ); float ink = 0.0;
	  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.02, 0.05, 0.5 ), uRevs.y );
	  for ( int i = 0; i < ${n}; i ++ ) { vec3 s = uSlot[ i ]; vec2 q = ( p - s.xy ) / s.z + 0.5; if ( abs( q.x - 0.5 ) > 0.34 || abs( q.y - 0.5 ) > 0.5 ) continue;
	    float c = uChar[ i ]; vec2 k = vec2( mod( c, grid.x ), floor( c / grid.x ) ); ink = max( ink, textureGrad( uFont, ( k + q ) / grid, px / s.z / grid, py / s.z / grid ).r ); }
	  diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 1.0 ), ink );
	  float cell = ( p.x - 12.0 ) / 15.3, id = floor( cell ), w = fwidth( cell ) + 0.02; vec2 inside = vec2( smoothstep( 0.0, w, fract( cell ) ) * ( 1.0 - smoothstep( 0.8 - w, 0.8, fract( cell ) ) ), step( 8.0, p.y ) * step( p.y, 46.0 ) );
	  if ( id >= 0.0 && id < 32.0 ) diffuseColor.rgb = mix( diffuseColor.rgb, id < uRevs.x ? ( id > 27.5 ? vec3( 1.0, 0.04, 0.02 ) : id > 21.5 ? vec3( 1.0, 0.52, 0.03 ) : vec3( 0.04, 0.62, 0.18 ) ) : vec3( 0.007, 0.011, 0.016 ), inside.x * inside.y );
	  if ( uRevs.z > 0.5 && abs( p.x - 256.0 ) < 60.0 && abs( p.y - 52.0 ) < 3.0 ) diffuseColor.rgb = vec3( 0.04, 0.8, 0.2 ); }`);
    });
  }

  sheet(w, h, draw) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d', { alpha: false }), w, h);
    const t = new THREE.CanvasTexture(c); t.flipY = false; t.anisotropy = 4; t.name = 'cockpit-display'; return t;
  }

  // text into the slots from `at`, right-aligned over n places
  put(at, n, text) { for (let i = 0; i < n; i++) { const k = text.length - n + i; this.chars[at + i] = k < 0 ? BLANK : CHARS.indexOf(text[k]); } }

  draw(v, info) {
    const now = performance.now(), E = v.p.engine, red = E.redline || 9000, top = E.limiter || red, R = this.uniforms.uRevs.value;
    R.x = Math.round(v.rpm / top * 32); R.y = !this.ev && v.rpm > red * 0.97 && now % 160 < 80 ? 1 : 0; R.z = v.drsOpen ? 1 : 0;
    this.put(AT.gear, 1, v.gear < 0 ? 'R' : v.gear === 0 ? 'N' : this.ev ? 'D' : String(v.gear));
    this.fresh = 0; if (now < this.next) return; this.next = now + 110; // figures that change faster cannot be read
    this.put(AT.speed, 3, String(Math.round(v.speed * (this.mph ? 2.23694 : 3.6)))); this.put(AT.rpm, 5, String(Math.round(v.rpm / 100) * 100));
    this.put(AT.lap, 3, `L${info.lap || '-'}`); this.put(AT.pos, 3, info.pos ? `P${info.pos}` : '');
    const t = info.time, m = Math.floor(t / 60), s = t - m * 60; this.put(AT.time, 6, t >= 0 && m < 10 ? `${m}:${s < 10 ? '0' : ''}${(Math.floor(s * 10) / 10).toFixed(1)}` : '-:--.-');
    const all = this.chars.join(); if (all !== this.last) { this.last = all; this.fresh = 1.18; } // drop the old figures altogether
  }

  dispose() { this.back.dispose(); this.font.dispose(); this.mat.dispose(); }
}
