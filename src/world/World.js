import * as THREE from 'three';
import { centerX, roadYaw, terrainHeight, beachHeight, fbm2, SEA_LEVEL } from './Track.js';
import { mulberry32, ROAD_HALF_WIDTH, ROAD_TILE_LENGTH } from './textures.js';
import {
  palmGeometry, broadleafGeometry, pineGeometry, rockGeometry, tuftGeometry,
  reflectorPostGeometry, guardrailGeometry, lampGeometry,
} from './Props.js';
import { createMatcapBounceMaterial } from '../shaders/matcapBounceShader.js';

/*
 * Streaming coast world. A ring of fixed-size chunks leapfrogs ahead of the
 * player; recycled chunks rewrite their pre-allocated vertex buffers and their
 * slice of every prop InstancedMesh in place — zero allocations while driving.
 */

export const CHUNK_LEN = 96;
const CHUNK_COUNT = 12;
const ROAD_STEP = 2;
const ROAD_ROWS = CHUNK_LEN / ROAD_STEP + 1;
const ROAD_COLS = [-7.2, -6.6, -5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4, 6.6, 7.2];
const TERR_STEP = 4;
const TERR_ROWS = CHUNK_LEN / TERR_STEP + 1;
const TERR_D = [7.12, 7.7, 8.5, 9.6, 11.2, 13.5, 16.5, 20.5, 26, 33, 42, 54, 70, 92, 122, 165, 225, 310, 430, 600, 850];
const DCOLS = TERR_D.length;
const TERRAIN_UV = 1 / 6; // 96 / 6 is an integer → seamless across chunks

const PER_CHUNK = {
  palm: 9, broadleaf: 16, pine: 22, rock: 12, tuft: 150, post: 8, rail: 24, lamp: 2,
};

// Linear-space palette (vertex colours are divided by the detail texture's mean)
const DETAIL_MEAN = 0.5;
const C = (hex) => new THREE.Color(hex).multiplyScalar(1 / DETAIL_MEAN);
const PAL = {
  grassA: C('#56743a'), grassB: C('#6e8b42'), grassC: C('#44622f'), dry: C('#a3925a'),
  verge: C('#867a5c'), sand: C('#d6c39b'), wetSand: C('#a08c66'), seabed: C('#6e6a52'), rock: C('#7b766c'),
};

const _m = new THREE.Matrix4();
const _q = new THREE.Quaternion();
const _p = new THREE.Vector3();
const _s = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _c = new THREE.Color();
const _c2 = new THREE.Color();
const _zero = new THREE.Matrix4().makeScale(0, 0, 0);

function smooth(a, b, x) {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
}

export class World {
  /**
   * @param {Object} o
   * @param {THREE.Scene} o.scene
   * @param {Object} o.textures  { asphalt:{map,orm,normal}, terrain:{map,normal}, blob, pool }
   * @param {THREE.Texture} o.matcap baked matcap texture
   */
  constructor({ scene, textures, matcap }) {
    this.scene = scene;
    this.group = new THREE.Group();
    scene.add(this.group);

    // --- Materials ---------------------------------------------------------------
    const a = textures.asphalt;
    this.roadMat = new THREE.MeshStandardMaterial({
      map: a.map, roughnessMap: a.orm, aoMap: a.orm, normalMap: a.normal, roughness: 1, metalness: 0,
      normalScale: new THREE.Vector2(0.9, 0.9), envMapIntensity: 0.9,
    });
    this.roadMat.aoMapIntensity = 0.8;
    this.terrainMat = new THREE.MeshStandardMaterial({
      map: textures.terrain.map, normalMap: textures.terrain.normal, vertexColors: true, roughness: 0.96, metalness: 0,
      normalScale: new THREE.Vector2(1.2, 1.2), envMapIntensity: 0.6,
    });
    this._addMacroVariation(this.roadMat, 0.16);
    this._addMacroVariation(this.terrainMat, 0.22);

    this.foliageMat = createMatcapBounceMaterial({
      matcapTexture: matcap, tint: '#ffffff', bounceColor: '#4a5a2c', bounceHeight: 1.6, bounceIntensity: 0.35,
      vertexColors: true, fog: true, wind: 1,
    });
    // Vertex colours are authored as sRGB albedo; lift them to match the PBR terrain exposure
    this.foliageMat.uniforms.uTint.value.setScalar(2.4);
    this.foliageMat.side = THREE.DoubleSide;
    this.propMat = createMatcapBounceMaterial({
      matcapTexture: matcap, tint: '#ffffff', bounceColor: '#5d5a4a', bounceHeight: 1.2, bounceIntensity: 0.3,
      vertexColors: true, fog: true,
    });
    this.propMat.uniforms.uTint.value.setScalar(2.0);

    // --- Chunks --------------------------------------------------------------------
    this.chunks = [];
    for (let i = 0; i < CHUNK_COUNT; i++) this.chunks.push(this._createChunk(i));

    // --- Instanced props ---------------------------------------------------------------
    this.props = {};
    const mk = (key, geo, mat, castBlob = 0) => {
      const count = PER_CHUNK[key] * CHUNK_COUNT;
      const mesh = new THREE.InstancedMesh(geo, mat, count);
      mesh.frustumCulled = false;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      for (let i = 0; i < count; i++) {
        mesh.setMatrixAt(i, _zero);
        mesh.setColorAt(i, _c.setRGB(1, 1, 1));
      }
      this.group.add(mesh);
      this.props[key] = { mesh, per: PER_CHUNK[key], blob: castBlob };
    };
    mk('palm', palmGeometry(), this.foliageMat, 2.4);
    mk('broadleaf', broadleafGeometry(), this.foliageMat, 2.8);
    mk('pine', pineGeometry(), this.foliageMat, 2.6);
    mk('rock', rockGeometry(), this.propMat, 1.1);
    mk('tuft', tuftGeometry(), this.foliageMat);
    mk('post', reflectorPostGeometry(), this.propMat);
    mk('rail', guardrailGeometry(4), this.propMat);
    mk('lamp', lampGeometry(), this.propMat);

    // Soft contact shadows under trees/rocks (1 draw call)
    const blobTotal = (PER_CHUNK.palm + PER_CHUNK.broadleaf + PER_CHUNK.pine + PER_CHUNK.rock) * CHUNK_COUNT;
    const blobGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    this.blobMat = new THREE.MeshBasicMaterial({
      color: '#0b120b', alphaMap: textures.blob, transparent: true, depthWrite: false, opacity: 0.55,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    this.blobs = new THREE.InstancedMesh(blobGeo, this.blobMat, blobTotal);
    this.blobs.frustumCulled = false;
    this.blobs.renderOrder = 1;
    for (let i = 0; i < blobTotal; i++) this.blobs.setMatrixAt(i, _zero);
    this.group.add(this.blobs);
    this.blobPer = blobTotal / CHUNK_COUNT;

    // Street lamp bulbs (HDR emissive → bloom) and their light pools on the asphalt
    const lampCount = PER_CHUNK.lamp * CHUNK_COUNT;
    this.bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 0.78, 0.5) });
    this.bulbs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.62, 0.05, 0.24), this.bulbMat, lampCount);
    this.bulbs.frustumCulled = false;
    this.poolMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(1, 0.72, 0.42), alphaMap: textures.pool, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, opacity: 0, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    this.pools = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), this.poolMat, lampCount);
    this.pools.frustumCulled = false;
    this.pools.renderOrder = 2;
    for (let i = 0; i < lampCount; i++) {
      this.bulbs.setMatrixAt(i, _zero);
      this.pools.setMatrixAt(i, _zero);
    }
    this.group.add(this.bulbs, this.pools);

    this._lastPlaced = -Infinity;
    this.reset(0);
  }

  /** Low-frequency world-space brightness variation breaks texture tiling. */
  _addMacroVariation(mat, amount) {
    mat.onBeforeCompile = (s) => {
      s.vertexShader = s.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vMacroW;')
        .replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvMacroW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', `#include <common>
          varying vec3 vMacroW;
          float mhash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float mnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
            return mix(mix(mhash(i),mhash(i+vec2(1,0)),f.x),mix(mhash(i+vec2(0,1)),mhash(i+vec2(1,1)),f.x),f.y); }`)
        .replace('#include <map_fragment>', `#include <map_fragment>
          float macro = mnoise(vMacroW.xz * 0.045) * 0.6 + mnoise(vMacroW.xz * 0.17) * 0.4;
          diffuseColor.rgb *= 1.0 + (macro - 0.5) * ${amount.toFixed(3)} * 2.0;`);
    };
    mat.customProgramCacheKey = () => `macro-${amount}`;
  }

  _createChunk(index) {
    // Road ribbon
    const rv = ROAD_ROWS * ROAD_COLS.length;
    const roadGeo = new THREE.BufferGeometry();
    roadGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rv * 3), 3).setUsage(THREE.DynamicDrawUsage));
    roadGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(rv * 3), 3).setUsage(THREE.DynamicDrawUsage));
    const ruv = new Float32Array(rv * 2);
    const ridx = [];
    for (let r = 0; r < ROAD_ROWS; r++) {
      for (let c = 0; c < ROAD_COLS.length; c++) {
        const i = r * ROAD_COLS.length + c;
        ruv[i * 2] = (ROAD_COLS[c] + ROAD_HALF_WIDTH) / (ROAD_HALF_WIDTH * 2);
        ruv[i * 2 + 1] = (r * ROAD_STEP) / ROAD_TILE_LENGTH;
        if (r < ROAD_ROWS - 1 && c < ROAD_COLS.length - 1) {
          const a = i;
          const b = i + ROAD_COLS.length;
          ridx.push(a, b, a + 1, a + 1, b, b + 1);
        }
      }
    }
    roadGeo.setAttribute('uv', new THREE.BufferAttribute(ruv, 2));
    roadGeo.setIndex(ridx);
    const road = new THREE.Mesh(roadGeo, this.roadMat);
    this.group.add(road);

    // Terrain: two strips (seaward side 0 → -X, inland side 1 → +X)
    const tv = TERR_ROWS * DCOLS * 2;
    const tGeo = new THREE.BufferGeometry();
    tGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(tv * 3), 3).setUsage(THREE.DynamicDrawUsage));
    tGeo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(tv * 3), 3).setUsage(THREE.DynamicDrawUsage));
    tGeo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(tv * 3), 3).setUsage(THREE.DynamicDrawUsage));
    tGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(tv * 2), 2).setUsage(THREE.DynamicDrawUsage));
    const tidx = [];
    for (let side = 0; side < 2; side++) {
      const base = side * TERR_ROWS * DCOLS;
      for (let r = 0; r < TERR_ROWS - 1; r++) {
        for (let c = 0; c < DCOLS - 1; c++) {
          const a = base + r * DCOLS + c;
          const b = a + DCOLS;
          // Winding depends on which side of the road we extend toward
          if (side === 1) tidx.push(a, b, a + 1, a + 1, b, b + 1);
          else tidx.push(a, a + 1, b, a + 1, b + 1, b);
        }
      }
    }
    tGeo.setIndex(tidx);
    const terrain = new THREE.Mesh(tGeo, this.terrainMat);
    this.group.add(terrain);
    return { index, start: index * CHUNK_LEN, road, terrain, slot: index };
  }

  reset(progress) {
    const first = Math.floor(progress / CHUNK_LEN) * CHUNK_LEN - CHUNK_LEN;
    for (let i = 0; i < this.chunks.length; i++) this._buildChunk(this.chunks[i], first + i * CHUNK_LEN);
  }

  /** Recycle chunks that fell behind the camera to the front of the ring. */
  update(progress) {
    let maxStart = -Infinity;
    for (const c of this.chunks) maxStart = Math.max(maxStart, c.start);
    for (const c of this.chunks) {
      if (c.start + CHUNK_LEN < progress - CHUNK_LEN * 0.9) {
        maxStart += CHUNK_LEN;
        this._buildChunk(c, maxStart);
        return; // at most one rebuild per frame keeps frame time flat
      }
    }
  }

  _buildChunk(chunk, start) {
    chunk.start = start;
    // --- Road
    const rp = chunk.road.geometry.attributes.position.array;
    const rn = chunk.road.geometry.attributes.normal.array;
    for (let r = 0; r < ROAD_ROWS; r++) {
      const s = start + r * ROAD_STEP;
      const cx = centerX(s);
      for (let c = 0; c < ROAD_COLS.length; c++) {
        const i = (r * ROAD_COLS.length + c) * 3;
        const x = ROAD_COLS[c];
        const k = x / ROAD_HALF_WIDTH;
        const crown = 0.07 * (1 - k * k);
        rp[i] = cx + x;
        rp[i + 1] = crown;
        rp[i + 2] = s;
        const slope = (-2 * 0.07 * x) / (ROAD_HALF_WIDTH * ROAD_HALF_WIDTH);
        const l = Math.hypot(slope, 1);
        rn[i] = -slope / l;
        rn[i + 1] = 1 / l;
        rn[i + 2] = 0;
      }
    }
    chunk.road.geometry.attributes.position.needsUpdate = true;
    chunk.road.geometry.attributes.normal.needsUpdate = true;
    chunk.road.geometry.computeBoundingSphere();

    // --- Terrain
    const tg = chunk.terrain.geometry;
    const tp = tg.attributes.position.array;
    const tn = tg.attributes.normal.array;
    const tc = tg.attributes.color.array;
    const tu = tg.attributes.uv.array;
    for (let side = 0; side < 2; side++) {
      const sign = side === 0 ? -1 : 1;
      for (let r = 0; r < TERR_ROWS; r++) {
        const z = start + r * TERR_STEP;
        const cx = centerX(z);
        for (let c = 0; c < DCOLS; c++) {
          const d = TERR_D[c];
          const x = cx + sign * d;
          const y = terrainHeight(x, z);
          const vi = side * TERR_ROWS * DCOLS + r * DCOLS + c;
          const i3 = vi * 3;
          tp[i3] = x;
          tp[i3 + 1] = y;
          tp[i3 + 2] = z;
          // Analytic normal (finite differences) → no seams between chunks
          const e = Math.max(0.5, d * 0.05);
          const hx = terrainHeight(x + e, z) - terrainHeight(x - e, z);
          const hz = terrainHeight(x, z + e) - terrainHeight(x, z - e);
          let nx = -hx / (2 * e);
          let nz = -hz / (2 * e);
          const nl = Math.hypot(nx, 1, nz);
          nx /= nl;
          const ny = 1 / nl;
          nz /= nl;
          tn[i3] = nx;
          tn[i3 + 1] = ny;
          tn[i3 + 2] = nz;
          this._terrainColor(x, y, z, d, sign, ny, _c);
          tc[i3] = _c.r;
          tc[i3 + 1] = _c.g;
          tc[i3 + 2] = _c.b;
          tu[vi * 2] = x * TERRAIN_UV;
          tu[vi * 2 + 1] = (z - start) * TERRAIN_UV;
        }
      }
    }
    tg.attributes.position.needsUpdate = true;
    tg.attributes.normal.needsUpdate = true;
    tg.attributes.color.needsUpdate = true;
    tg.attributes.uv.needsUpdate = true;
    tg.computeBoundingSphere();

    this._placeProps(chunk);
  }

  _terrainColor(x, y, z, d, sign, ny, out) {
    const n = fbm2(x * 0.05, z * 0.05, 3);
    const n2 = fbm2(x * 0.012 + 7, z * 0.012, 2);
    out.copy(PAL.grassA).lerp(PAL.grassB, smooth(0.35, 0.65, n)).lerp(PAL.grassC, smooth(0.55, 0.75, n2) * 0.6);
    // Golden dry grass on higher, sun-baked ground
    out.lerp(PAL.dry, smooth(0.45, 0.75, n2) * 0.55 + smooth(20, 60, y) * 0.3);
    // Worn verge next to the asphalt
    out.lerp(PAL.verge, 1 - smooth(7.4, 10.5, d));
    if (sign < 0) {
      // Beach: sand above the waterline, wet sand at it, sea bed below
      const beach = smooth(11, 17, d);
      _c2.copy(PAL.sand).lerp(PAL.wetSand, smooth(SEA_LEVEL + 0.9, SEA_LEVEL + 0.1, y)).lerp(PAL.seabed, smooth(SEA_LEVEL, SEA_LEVEL - 1.2, y));
      out.lerp(_c2, beach);
    }
    // Rock on steep slopes
    out.lerp(PAL.rock, smooth(0.86, 0.7, ny));
    return out;
  }

  _placeProps(chunk) {
    const rand = mulberry32(((chunk.start / CHUNK_LEN) | 0) * 7919 + 17);
    const slot = chunk.slot;
    let blobIndex = slot * this.blobPer;

    const place = (key, fn) => {
      const p = this.props[key];
      const base = slot * p.per;
      for (let i = 0; i < p.per; i++) {
        const ok = fn(i, _p, _s);
        if (!ok) {
          p.mesh.setMatrixAt(base + i, _zero);
          continue;
        }
        _q.setFromAxisAngle(_up, rand() * Math.PI * 2);
        if (ok === 'aligned') _q.setFromAxisAngle(_up, this._yawAt);
        _m.compose(_p, _q, _s);
        p.mesh.setMatrixAt(base + i, _m);
        const v = 0.82 + rand() * 0.3;
        p.mesh.setColorAt(base + i, _c.setRGB(v * (0.94 + rand() * 0.12), v, v * (0.92 + rand() * 0.1)));
        if (p.blob) {
          const r = p.blob * _s.x * 1.6;
          _m.compose(_p.set(_p.x + 0.4, _p.y + 0.05, _p.z + 0.2), _q.identity(), _s.set(r, 1, r * 1.15));
          this.blobs.setMatrixAt(blobIndex++, _m);
        }
      }
      p.mesh.instanceMatrix.needsUpdate = true;
      if (p.mesh.instanceColor) p.mesh.instanceColor.needsUpdate = true;
    };

    const start = chunk.start;
    const sideHeight = (x, z) => terrainHeight(x, z);

    // Palms on the seaward dunes
    place('palm', (i, p, s) => {
      const z = start + rand() * CHUNK_LEN;
      const d = 10.5 + rand() * 22;
      const x = centerX(z) - d;
      const y = sideHeight(x, z);
      if (y < SEA_LEVEL + 0.4 || rand() < 0.15) return false;
      p.set(x, y - 0.1, z);
      const k = 0.85 + rand() * 0.45;
      s.set(k, k * (0.9 + rand() * 0.25), k);
      return true;
    });
    // Broadleaf trees inland, thinning with distance
    place('broadleaf', (i, p, s) => {
      const z = start + rand() * CHUNK_LEN;
      const d = 11 + Math.pow(rand(), 1.6) * 150;
      const x = centerX(z) + d;
      p.set(x, sideHeight(x, z) - 0.15, z);
      const k = 0.8 + rand() * 0.7;
      s.set(k, k * (0.85 + rand() * 0.3), k);
      return true;
    });
    // Pines further up the hills
    place('pine', (i, p, s) => {
      const z = start + rand() * CHUNK_LEN;
      const d = 26 + Math.pow(rand(), 1.2) * 380;
      const x = centerX(z) + d;
      p.set(x, sideHeight(x, z) - 0.2, z);
      const k = 1 + rand() * 0.9 + d * 0.0015;
      s.set(k, k * (0.9 + rand() * 0.4), k);
      return true;
    });
    // Rocks: beach boulders + hillside outcrops
    place('rock', (i, p, s) => {
      const z = start + rand() * CHUNK_LEN;
      const sea = i % 2 === 0;
      const d = sea ? 12 + rand() * 40 : 12 + rand() * 120;
      const x = centerX(z) + (sea ? -d : d);
      p.set(x, sideHeight(x, z) - 0.25, z);
      const k = 0.5 + Math.pow(rand(), 2) * (sea ? 2.4 : 3.2);
      s.set(k * (0.8 + rand() * 0.5), k, k * (0.8 + rand() * 0.5));
      return true;
    });
    // Grass tufts hugging the road
    place('tuft', (i, p, s) => {
      const z = start + rand() * CHUNK_LEN;
      const inland = rand() < 0.8;
      const d = inland ? 7.9 + Math.pow(rand(), 1.8) * 38 : 7.8 + rand() * 4;
      const x = centerX(z) + (inland ? d : -d);
      p.set(x, sideHeight(x, z) - 0.02, z);
      const k = 0.7 + rand() * 1.0;
      s.set(k, k * (0.7 + rand() * 0.7), k);
      return true;
    });
    // Reflector posts every 24 m on both sides
    place('post', (i, p, s) => {
      const z = start + (i >> 1) * 24 + 6;
      const side = i % 2 ? 1 : -1;
      const x = centerX(z) + side * 7.75;
      p.set(x, terrainHeight(x, z) - 0.05, z);
      s.set(1, 1, 1);
      this._yawAt = roadYaw(z);
      return 'aligned';
    });
    // Guardrail on the seaward side, continuous 4 m segments
    place('rail', (i, p, s) => {
      const z = start + i * 4 + 2;
      const x = centerX(z) - 7.95;
      p.set(x, -0.15, z);
      s.set(1, 1, 1.02);
      this._yawAt = roadYaw(z);
      return 'aligned';
    });
    // Street lamps (inland side) + bulbs + light pools
    const lampBase = slot * PER_CHUNK.lamp;
    place('lamp', (i, p, s) => {
      const z = start + i * (CHUNK_LEN / PER_CHUNK.lamp) + 20;
      const yaw = roadYaw(z);
      const x = centerX(z) + 8.5;
      p.set(x, terrainHeight(x, z) - 0.1, z);
      s.set(1, 1, 1);
      this._yawAt = yaw;
      // Bulb under the lamp head (arm reaches toward the road, local -X)
      const hx = x - Math.cos(yaw) * 2.05;
      const hz = z + Math.sin(yaw) * 2.05;
      _q.setFromAxisAngle(_up, yaw);
      _m.compose(_p.set(hx, p.y + 6.88, hz), _q, _s.set(1, 1, 1));
      this.bulbs.setMatrixAt(lampBase + i, _m);
      _m.compose(_p.set(hx - 1.5, 0.12, hz), _q, _s.set(15, 1, 15));
      this.pools.setMatrixAt(lampBase + i, _m);
      p.set(x, terrainHeight(x, z) - 0.1, z);
      s.set(1, 1, 1);
      return 'aligned';
    });
    this.bulbs.instanceMatrix.needsUpdate = true;
    this.pools.instanceMatrix.needsUpdate = true;

    // Clear unused blob slots for this chunk
    const blobEnd = (slot + 1) * this.blobPer;
    while (blobIndex < blobEnd) this.blobs.setMatrixAt(blobIndex++, _zero);
    this.blobs.instanceMatrix.needsUpdate = true;
  }

  /** Night lighting & wet-road response (called by the atmosphere system). */
  setConditions({ lamps = 0, wet = 0 }) {
    this.poolMat.opacity = lamps * 0.24;
    this.bulbMat.color.setRGB(1 + lamps * 7, 0.78 + lamps * 4.6, 0.5 + lamps * 2.4);
    this.bulbs.visible = true;
    this.roadMat.roughness = 1 - wet * 0.62;
    this.roadMat.color.setScalar(1 - wet * 0.38);
    this.roadMat.envMapIntensity = 0.9 + wet * 1.1;
    this.terrainMat.roughness = 0.96 - wet * 0.25;
    this.terrainMat.color.setScalar(1 - wet * 0.18);
  }

  setTime(t) {
    this.foliageMat.uniforms.uTime.value = t;
  }
}

export { beachHeight };
