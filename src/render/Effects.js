import * as THREE from 'three';

/*
 * GPU-cheap effects, all pooled and allocation-free per frame:
 *  - Smoke/dust particles (one Points draw)
 *  - Rain streaks animated entirely in the vertex shader (one LineSegments draw)
 *  - Car contact shadows (one instanced draw)
 */

// ---------------------------------------------------------------------------------
// Smoke / dust
// ---------------------------------------------------------------------------------
export class Particles {
  constructor(sprite, count = 160) {
    this.count = count;
    this.pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    this.age = new Float32Array(count).fill(-1);
    this.life = new Float32Array(count).fill(1);
    this.tint = new Float32Array(count * 3);
    this.cursor = 0;
    const geo = new THREE.BufferGeometry();
    this.posAttr = new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage);
    this.ageAttr = new THREE.BufferAttribute(new Float32Array(count).fill(-1), 1).setUsage(THREE.DynamicDrawUsage);
    this.tintAttr = new THREE.BufferAttribute(this.tint, 3).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('position', this.posAttr);
    geo.setAttribute('aAge', this.ageAttr);
    geo.setAttribute('aTint', this.tintAttr);
    this.material = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, {
        uSprite: { value: sprite },
        uScale: { value: 600 },
        uLight: { value: new THREE.Color(1, 1, 1) },
      }]),
      vertexShader: /* glsl */ `
        attribute float aAge;
        attribute vec3 aTint;
        uniform float uScale;
        varying float vAge;
        varying vec3 vTint;
        #include <fog_pars_vertex>
        void main() {
          vAge = aAge;
          vTint = aTint;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          float size = mix(0.7, 4.2, sqrt(max(aAge, 0.0)));
          gl_PointSize = aAge < 0.0 ? 0.0 : size * uScale / max(0.5, -mvPosition.z);
          #include <fog_vertex>
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uSprite;
        uniform vec3 uLight;
        varying float vAge;
        varying vec3 vTint;
        #include <fog_pars_fragment>
        void main() {
          if (vAge < 0.0) discard;
          float a = texture2D(uSprite, gl_PointCoord).g * (1.0 - vAge) * 0.42;
          gl_FragColor = vec4(vTint * uLight, a);
          #include <fog_fragment>
        }
      `,
      transparent: true,
      depthWrite: false,
      fog: true,
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
    this.points.renderOrder = 5;
  }

  emit(x, y, z, vx, vy, vz, life, r, g, b) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.count;
    this.pos[i * 3] = x;
    this.pos[i * 3 + 1] = y;
    this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx;
    this.vel[i * 3 + 1] = vy;
    this.vel[i * 3 + 2] = vz;
    this.tint[i * 3] = r;
    this.tint[i * 3 + 1] = g;
    this.tint[i * 3 + 2] = b;
    this.age[i] = 0;
    this.life[i] = life;
  }

  update(dt) {
    const ages = this.ageAttr.array;
    for (let i = 0; i < this.count; i++) {
      if (this.age[i] < 0) {
        ages[i] = -1;
        continue;
      }
      this.age[i] += dt / this.life[i];
      if (this.age[i] >= 1) {
        this.age[i] = -1;
        ages[i] = -1;
        continue;
      }
      const drag = Math.exp(-1.8 * dt);
      this.vel[i * 3] *= drag;
      this.vel[i * 3 + 2] *= drag;
      this.vel[i * 3 + 1] = this.vel[i * 3 + 1] * drag + 0.6 * dt;
      this.pos[i * 3] += this.vel[i * 3] * dt;
      this.pos[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
      this.pos[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
      ages[i] = this.age[i];
    }
    this.posAttr.needsUpdate = true;
    this.ageAttr.needsUpdate = true;
    this.tintAttr.needsUpdate = true;
  }

  clear() {
    this.age.fill(-1);
    this.ageAttr.array.fill(-1);
    this.ageAttr.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------------
// Rain: streaks wrap inside a box around the camera; zero CPU per frame
// ---------------------------------------------------------------------------------
export function createRain(count = 3200) {
  const pos = new Float32Array(count * 2 * 3);
  const end = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    const x = Math.random();
    const y = Math.random();
    const z = Math.random();
    for (let k = 0; k < 2; k++) {
      pos.set([x, y, z], (i * 2 + k) * 3);
      end[i * 2 + k] = k;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aEnd', new THREE.BufferAttribute(end, 1));
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCenter: { value: new THREE.Vector3() },
      uVel: { value: new THREE.Vector3() },
      uAmount: { value: 0 },
      uColor: { value: new THREE.Color(0.75, 0.8, 0.88) },
    },
    vertexShader: /* glsl */ `
      attribute float aEnd;
      uniform float uTime;
      uniform vec3 uCenter;
      uniform vec3 uVel;
      varying float vA;
      void main() {
        vec3 box = vec3(70.0, 34.0, 90.0);
        vec3 p = position;
        p.y = fract(p.y - uTime * 0.62);
        // World-anchored wrap so drops don't swim with the camera
        vec3 w = uCenter + (fract(p - (uCenter / box) + 0.5) - 0.5) * box;
        w.y = uCenter.y - 6.0 + p.y * box.y;
        vec3 fall = vec3(0.0, -22.0, 0.0) - uVel;
        w += fall * 0.028 * aEnd;
        vA = (1.0 - aEnd * 0.7);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uAmount;
      uniform vec3 uColor;
      varying float vA;
      void main() { gl_FragColor = vec4(uColor, 0.32 * uAmount * vA); }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const mesh = new THREE.LineSegments(geo, material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  mesh.visible = false;
  return { mesh, material };
}

// ---------------------------------------------------------------------------------
// Car contact shadows (soft blobs, darkest under the wheels)
// ---------------------------------------------------------------------------------
export class CarShadows {
  constructor(texture, count = 24) {
    this.mesh = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({
        color: '#000000', alphaMap: texture, transparent: true, depthWrite: false, opacity: 0.78,
        polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4,
      }),
      count
    );
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 3;
    this.count = count;
    this._m = new THREE.Matrix4();
    this._s = new THREE.Vector3();
    this._p = new THREE.Vector3();
    this.clear();
  }

  clear() {
    this._m.makeScale(0, 0, 0);
    for (let i = 0; i < this.count; i++) this.mesh.setMatrixAt(i, this._m);
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  set(i, obj, width, length) {
    this._p.set(obj.position.x, 0.09, obj.position.z);
    this._s.set(width * 1.25, 1, length * 1.12);
    this._m.compose(this._p, obj.quaternion, this._s);
    this.mesh.setMatrixAt(i, this._m);
  }

  hide(i) {
    this._m.makeScale(0, 0, 0);
    this.mesh.setMatrixAt(i, this._m);
  }

  commit() {
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// ---------------------------------------------------------------------------------
// Boost flames (additive HDR cones parented to a car body)
// ---------------------------------------------------------------------------------
export function createFlames() {
  const geo = new THREE.ConeGeometry(0.075, 0.7, 12, 1, true);
  geo.rotateX(-Math.PI / 2).translate(0, 0, -0.35);
  const outer = new THREE.MeshBasicMaterial({
    color: new THREE.Color(3.2, 1.3, 0.45), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const inner = new THREE.MeshBasicMaterial({
    color: new THREE.Color(1.6, 2.6, 6), transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const group = new THREE.Group();
  const cones = [];
  for (const side of [-1, 1]) {
    const o = new THREE.Mesh(geo, outer);
    const i = new THREE.Mesh(geo, inner);
    i.scale.set(0.55, 0.55, 0.6);
    o.position.x = i.position.x = side * 0.36;
    group.add(o, i);
    cones.push(o, i);
  }
  group.visible = false;
  return { group, cones };
}
