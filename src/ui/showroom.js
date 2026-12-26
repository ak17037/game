// Studio used by the home page and the garage: the selected car on a turntable
// under softboxes. The boxes are really there: they light the car (as area light
// approximated by a shadowed key, a rim and a fill) and they are what the paint,
// glass and floor reflect. The picture goes through the same pipeline as a race:
// occlusion, a photographer's depth of field, bloom and the "showcase" grading.
import * as THREE from 'three';
import { buildCar, loadCarModels, hasCarModel } from '../render/carModel.js';
import { Pipeline } from '../render/post/pipeline.js';
import { LOOKS } from '../render/looks.js';
import { detectGPU, resolveQuality } from '../render/gpu.js';
import { load } from '../core/store.js';

// [width, height, x, y, z, brightness, colour]: every box faces the car
const BOXES = [
  [5.4, 2.6, -3.4, 5.4, 2.6, 7.0, 0xfff6ea],   // large soft key, above and in front
  [1.1, 5.6, 6.0, 2.6, -2.6, 9.0, 0xd9e8ff],   // tall strip: rim light along the flank
  [1.1, 5.6, -6.2, 2.6, -3.2, 6.0, 0xfff0e0],  // second strip behind
  [6.4, 0.55, 0, 6.4, -1.2, 11.0, 0xffffff],   // long overhead line: the highlight that runs along the roof
  [4.2, 2.6, 6.2, 2.4, 4.6, 1.5, 0xbfd8ff],    // cool, weak fill
];

export class Showroom {
  constructor(canvas, { interactive = true, autoRotate = 0.18, mood = 'studio', distance = 7.2 } = {}) {
    this.canvas = canvas; this.mood = mood; canvas.classList.add(`studio-${mood}`);
    const save = load().settings || {}, level = resolveQuality(save.quality, save.gpu), rich = level === 'high' || level === 'ultra';
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    this.pr = Math.min(window.devicePixelRatio || 1, level === 'low' ? 1 : detectGPU().kind === 'dedicated' ? 2 : 1.25);
    r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.NoToneMapping;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFShadowMap;
    const scene = this.scene = new THREE.Scene(), hero = mood === 'hero';
    scene.background = new THREE.Color(0x000000); // dark: the page's own background shows there

    // ---- what the car reflects: the boxes in a dark, slightly graded room
    const room = this.room = new THREE.Scene(), shell = new THREE.Mesh(new THREE.SphereGeometry(30, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }', fragmentShader: 'varying vec3 v; void main(){ float h = normalize( v ).y; gl_FragColor = vec4( mix( vec3( 0.030, 0.032, 0.037 ), vec3( 0.155, 0.165, 0.185 ), smoothstep( - 0.25, 0.9, h ) ), 1.0 ); }' }));
    room.add(shell);
    for (const [w, h, x, y, z, k, c] of BOXES) {
      // bright in the middle, falling off towards the frame, like diffuser cloth
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(c).multiplyScalar(k * (hero ? 0.9 : 1)) } }, vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }', fragmentShader: 'varying vec2 u; uniform vec3 c; void main(){ vec2 e = smoothstep( vec2( 0.0 ), vec2( 0.05 ), min( u, 1.0 - u ) ), q = u - 0.5; gl_FragColor = vec4( c * e.x * e.y * ( 1.0 - 0.75 * dot( q, q ) ), 1.0 ); }' }));
      m.position.set(x, y, z); m.lookAt(0, 0.6, 0); room.add(m);
    }
    const pmrem = new THREE.PMREMGenerator(r); this.envRT = pmrem.fromScene(room, 0.006, 0.1, 100, { size: 512, position: new THREE.Vector3(0, 0.7, 0) }); pmrem.dispose();
    scene.environment = this.envRT.texture; scene.environmentIntensity = hero ? 0.95 : 1.05;

    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
    this.distance = this.baseDistance = distance;

    // ---- floor: polished concrete that mirrors the car and fades into the dark
    this.mirror = { rt: null, cam: new THREE.PerspectiveCamera(), m: new THREE.Matrix4(), on: level !== 'low' };
    const fu = this.floorU = { tMirror: { value: null }, uMirror: { value: this.mirror.m }, uOn: { value: this.mirror.on ? 1 : 0 }, uBg: { value: scene.background } };
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x23272d, roughness: 0.42, metalness: 0.1, envMapIntensity: 0.5 });
    floorMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, fu);
      sh.vertexShader = 'varying vec3 vP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
      sh.fragmentShader = `varying vec3 vP; uniform sampler2D tMirror; uniform mat4 uMirror; uniform float uOn; uniform vec3 uBg;
float fh( vec2 p ) { vec3 q = fract( p.xyx * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }
float fn( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( fh( i ), fh( i + vec2( 1, 0 ) ), f.x ), mix( fh( i + vec2( 0, 1 ) ), fh( i + 1.0 ), f.x ), f.y ); }\n` + sh.fragmentShader
        .replace('#include <map_fragment>', 'float grain = fn( vP.xz * 1.7 ) * 0.5 + fn( vP.xz * 7.0 ) * 0.3 + fn( vP.xz * 41.0 ) * 0.2; diffuseColor.rgb *= 0.72 + 0.56 * grain;')
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor *= 0.8 + 0.45 * grain;')
        .replace('#include <opaque_fragment>', `if ( uOn > 0.5 ) {
  // the car's own image, sharper where it touches the floor than further up
  vec4 q = uMirror * vec4( vP, 1.0 ); vec2 u = q.xy / q.w * 0.5 + 0.5; float nv = clamp( dot( normalize( vViewPosition ), normal ), 0.0, 1.0 ), fr = 0.045 + 0.62 * pow( 1.0 - nv, 4.0 );
  vec4 c = vec4( 0.0 ); for ( int i = 0; i < 6; i ++ ) { float a = float( i ) * 2.4 + fh( gl_FragCoord.xy ) * 6.28; c += textureLod( tMirror, u + vec2( cos( a ), sin( a ) ) * ( 0.0015 + 0.0022 * grain ) * float( i ), 1.0 ); }
  outgoingLight += c.rgb / 6.0 * fr * ( 1.15 - 0.5 * grain );
}
float fade = 1.0 - smoothstep( 3.4, 8.8, length( vP.xz ) ); outgoingLight = mix( uBg, outgoingLight, fade );
#include <opaque_fragment>`);
    };
    const floor = this.floor = new THREE.Mesh(new THREE.CircleGeometry(16, 72), floorMat); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
    const ring = this.ring = new THREE.Mesh(new THREE.RingGeometry(3.55, 3.60, 128), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xff3b2f).multiplyScalar(1.6), transparent: true, opacity: 0.75, toneMapped: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; scene.add(ring);

    // ---- direct light: the same boxes for diffuse shading and soft shadows
    const key = new THREE.DirectionalLight(0xfff3e4, 1.9);
    key.position.set(-3.4, 6.4, 3.0); key.castShadow = true; key.shadow.mapSize.set(rich ? 2048 : 1024, rich ? 2048 : 1024);
    Object.assign(key.shadow.camera, { left: -4.2, right: 4.2, top: 4.2, bottom: -4.2, near: 1, far: 16 });
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 7; scene.add(key);
    const rim = new THREE.DirectionalLight(hero ? 0xff7a68 : 0xd9e8ff, hero ? 2.4 : 1.7); rim.position.set(6, 2.8, -4.5); scene.add(rim);
    const fill = new THREE.DirectionalLight(0xbfd8ff, 0.35); fill.position.set(6, 2.4, 5); scene.add(fill);

    // ---- picture
    const P = this.pipeline = new Pipeline(r, { samples: level === 'low' ? 0 : 4, ao: rich ? 10 : 0, mist: false, bloomDiv: save.bloom === false ? 0 : 2, bloomLevels: 5, rays: 0, dofTaps: rich ? 32 : 18 });
    P.setLook(LOOKS.showcase); P.grade.uClear.value = 1; P.on.dof = level !== 'low' && save.dof !== false;
    this.turntable = new THREE.Group(); scene.add(this.turntable);
    this.yaw = -0.7; this.pitch = 0.16; this.vel = autoRotate; this.autoRotate = autoRotate;
    this.target = new THREE.Vector3(0, 0.55, 0);
    if (interactive) this.bindDrag();
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.last = performance.now();
    const loop = (now) => { this.raf = requestAnimationFrame(loop); this.frame((now - this.last) / 1000); this.last = now; };
    this.raf = requestAnimationFrame(loop);
  }

  bindDrag() {
    let down = false, px = 0, py = 0;
    const c = this.canvas;
    c.addEventListener('pointerdown', (e) => { down = true; px = e.clientX; py = e.clientY; c.setPointerCapture(e.pointerId); this.vel = 0; });
    c.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - px, dy = e.clientY - py; px = e.clientX; py = e.clientY;
      this.yaw -= dx * 0.008; this.pitch = Math.max(0.02, Math.min(0.75, this.pitch + dy * 0.004));
      this.vel = -dx * 0.4;
    });
    c.addEventListener('pointerup', () => { down = false; });
    c.addEventListener('wheel', (e) => { e.preventDefault(); this.distance = Math.max(4.6, Math.min(11, this.distance * (1 + Math.sign(e.deltaY) * 0.08))); }, { passive: false });
  }

  setCar(car, colors, number, setup) {
    // show the car straight away; swap in the detailed model once it has loaded
    this.pending = [car, colors, number, setup];
    loadCarModels([car.id]).then(() => {
      if (this.pending && this.pending[0] === car && hasCarModel(car.id) && !(this.model?.car === car && this.model.detailed)) this.setCar(...this.pending);
    });
    if (this.model) { this.turntable.remove(this.model.root); this.model.dispose(); }
    const m = buildCar(car, colors, number, { rearWing: setup ? setup.rearWing : 6, showroom: true });
    m.root.position.z = -(m.bounds.zF + m.bounds.zR) / 2;
    // frame long cars (the 5.5 m single-seater) as fully as the 4.6 m ones
    this.distance = Math.min(11, this.baseDistance * Math.max(1, (m.bounds.zF - m.bounds.zR) / 4.7));
    this.turntable.add(m.root);
    m.car = car;
    this.model = m;
    // static pose for the model update
    this.fake = {
      susp: { pitch: 0, roll: 0, heave: 0, bump: 0 }, controls: { brake: 0, throttle: 0 }, brakeTemp: [300, 300], drsOpen: false,
      wheels: [0, 1, 2, 3].map((i) => ({ steer: i < 2 ? 0.22 : 0, rot: 0, omega: 0 })),
    };
    m.update(this.fake, {});
  }

  resize() {
    const w = this.canvas.clientWidth || 800, h = this.canvas.clientHeight || 500;
    this.renderer.setPixelRatio(this.pr); this.renderer.setSize(w, h, false); this.pipeline.setSize(w, h, this.pr);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1.1 ? 42 : 30;
    this.camera.updateProjectionMatrix();
    if (this.mirror.on) {
      const M = this.mirror, mw = Math.max(1, Math.round(w * this.pr / 2)), mh = Math.max(1, Math.round(h * this.pr / 2));
      if (!M.rt) { M.rt = new THREE.WebGLRenderTarget(mw, mh, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter }); this.floorU.tMirror.value = M.rt.texture; } else M.rt.setSize(mw, mh);
    }
  }

  // the car seen from below the floor
  drawMirror() {
    const M = this.mirror, c = this.camera, k = M.cam, r = this.renderer;
    k.fov = c.fov; k.aspect = c.aspect; k.near = c.near; k.far = c.far; k.updateProjectionMatrix();
    k.position.set(c.position.x, -c.position.y, c.position.z); k.up.set(0, 1, 0); k.lookAt(this.target.x, -this.target.y, this.target.z); k.updateMatrixWorld();
    M.m.multiplyMatrices(k.projectionMatrix, k.matrixWorldInverse);
    const bg = this.scene.background; this.floor.visible = this.ring.visible = false; this.scene.background = null; const a = r.getClearAlpha(), cc = r.getClearColor(TMP); r.setClearColor(0x000000, 1);
    r.setRenderTarget(M.rt); r.clear(); r.render(this.scene, k); r.setRenderTarget(null); r.setClearColor(cc, a); this.scene.background = bg; this.floor.visible = this.ring.visible = true;
  }

  frame(dt) {
    dt = Math.min(dt, 0.05);
    if (this.vel !== this.autoRotate) this.vel += (this.autoRotate - this.vel) * Math.min(1, dt * 1.5);
    this.yaw += this.vel * dt;
    const c = this.camera, d = this.distance;
    c.position.set(Math.sin(this.yaw) * Math.cos(this.pitch) * d, this.target.y + Math.sin(this.pitch) * d, Math.cos(this.yaw) * Math.cos(this.pitch) * d);
    c.lookAt(this.target); c.updateMatrixWorld();
    if (this.mirror.on && this.model) this.drawMirror();
    // focus on the near side of the car: the far corners melt a little
    const D = this.pipeline.dof; D.focus = Math.max(2, d - 1.5); D.aperture = 0.55; D.near = 0.6; D.radius = 10;
    this.pipeline.render(this.scene, c, { dt });
  }
}
const TMP = new THREE.Color();
