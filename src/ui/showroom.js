// Studio scene used by the home page and the garage: the selected car on a
// turntable with soft studio lighting, reflections and a contact shadow.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { buildCar, loadCarModels, hasCarModel } from '../render/carModel.js';

export class Showroom {
  constructor(canvas, { interactive = true, autoRotate = 0.18, mood = 'studio', distance = 7.2 } = {}) {
    this.canvas = canvas;
    const r = this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    r.outputColorSpace = THREE.SRGBColorSpace;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 0.95;
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFShadowMap;
    const scene = this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(r);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = mood === 'hero' ? 0.75 : 0.9;
    pmrem.dispose();
    this.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
    this.distance = this.baseDistance = distance;
    // floor: dark glossy disc that fades to transparent
    const floorTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 512;
      const g = c.getContext('2d');
      const grad = g.createRadialGradient(256, 256, 0, 256, 256, 256);
      grad.addColorStop(0, 'rgba(30,34,40,1)'); grad.addColorStop(0.55, 'rgba(18,21,26,0.95)'); grad.addColorStop(1, 'rgba(10,12,15,0)');
      g.fillStyle = grad; g.fillRect(0, 0, 512, 512);
      g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 2;
      for (let k = 1; k < 6; k++) { g.beginPath(); g.arc(256, 256, k * 40, 0, Math.PI * 2); g.stroke(); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
    })();
    const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 64), new THREE.MeshStandardMaterial({ map: floorTex, transparent: true, roughness: 0.35, metalness: 0.4 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true;
    scene.add(floor);
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.55, 3.62, 96), new THREE.MeshBasicMaterial({ color: 0xff3b2f, transparent: true, opacity: 0.55 }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; scene.add(ring);
    this.ring = ring;
    // lights
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-4, 7, 5); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 20 });
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.02; key.shadow.radius = 4;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff6a5c, mood === 'hero' ? 2.4 : 1.2); rim.position.set(5, 3, -6); scene.add(rim);
    const fill = new THREE.DirectionalLight(0x9fd8ff, 0.6); fill.position.set(6, 2, 6); scene.add(fill);
    this.turntable = new THREE.Group();
    scene.add(this.turntable);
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
    const m = buildCar(car, colors, number, { rearWing: setup ? setup.rearWing : 6 });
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
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.fov = w / h < 1.1 ? 42 : 30;
    this.camera.updateProjectionMatrix();
  }

  frame(dt) {
    dt = Math.min(dt, 0.05);
    if (this.vel !== this.autoRotate) this.vel += (this.autoRotate - this.vel) * Math.min(1, dt * 1.5);
    this.yaw += this.vel * dt;
    const c = this.camera, d = this.distance;
    c.position.set(Math.sin(this.yaw) * Math.cos(this.pitch) * d, this.target.y + Math.sin(this.pitch) * d, Math.cos(this.yaw) * Math.cos(this.pitch) * d);
    c.lookAt(this.target);
    this.renderer.render(this.scene, c);
  }
}
