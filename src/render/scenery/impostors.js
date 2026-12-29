// Pictures instead of geometry for things too far away to have a shape. Every
// building and vehicle is photographed from eight sides into one atlas: colour, the
// direction its surfaces face, and its lit windows. A card turned towards the camera
// shows the two nearest sides blended, is lit by the real sun and carries the colour
// and height of the very building it stands for, so the town goes on to the horizon
// in one draw call.
import * as THREE from 'three';
import { patch, swap, after } from '../surface/patch.js';
import { TRIM } from './trimKit.js';

const VIEWS = 8, CELL = 128, SIZE = 2048, PER_ROW = SIZE / CELL / VIEWS, PITCH = 0.09;

const VERT = 'attribute vec4 aFlag; attribute vec3 color; varying vec2 vU; varying vec3 vN, vC, vP; varying vec2 vK; varying float vT; void main() { vP = position; vK = aFlag.yz; vU = uv; vN = normal; vC = color * ( 0.55 + 0.45 * aFlag.w ); vT = aFlag.x; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }';
const FRAG = {
  // uKit 2: a model of the trim kit, whose vertices say how the sheet is read
  color: `varying vec2 vU, vK; varying vec3 vC, vN, vP; uniform sampler2D tMap; uniform float uKit;${TRIM} void main() { vec3 c; if ( uKit > 1.5 ) { vec4 t = trimColor( tMap, vU, vK.x, vP, vN, 1.0 ); c = tkKind == 2 ? mix( t.rgb, vec3( 0.17, 0.24, 0.30 ), t.a * 0.6 ) : t.rgb; } else c = texture2D( tMap, vU ).rgb; gl_FragColor = vec4( sqrt( c * vC ), 1.0 ); }`,
  shape: 'varying vec3 vN; varying float vT; void main() { gl_FragColor = vec4( normalize( vN ) * 0.5 + 0.5, 0.25 + 0.75 * vT ); }',
  // uKit: the picture has no glow of its own; its window panes are told by its alpha
  glow: `varying vec2 vU, vK; varying vec3 vN, vP; uniform sampler2D tMap; uniform float uKit;${TRIM} void main() { if ( uKit > 1.5 ) { vec4 t = trimColor( tMap, vU, vK.x, vP, vN, 1.0 ); float o = vK.y > 0.35 && vK.y < 0.45 ? 1.0 : vK.y > 0.2 && vK.y < 0.35 ? t.a * 0.8 : tkKind == 2 ? t.a * step( 0.66, tkHash( tkBay ) ) : t.a * step( 0.5, vK.y ) * step( 0.52, fract( vK.y * 0.377 ) ); gl_FragColor = vec4( vec3( 0.62, 0.44, 0.22 ) * o, 1.0 ); return; } vec4 c = texture2D( tMap, vU ); float on = step( 0.45, fract( sin( dot( floor( vU * 150.0 ), vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) ); gl_FragColor = vec4( mix( c.rgb, vec3( 0.62, 0.44, 0.22 ) * c.a * on, uKit ), 1.0 ); }`,
};

export class Impostors {
  // items: { geometry, w, h, d } from the scenery, or { root, w, h, d } for a car
  constructor(renderer, items, { map, glow = null, night = false, rows = null, gain = 0.9 } = {}) {
    this.items = items; this.gain = gain; this.rows = rows ?? Math.ceil(items.length / PER_ROW); const height = Math.min(SIZE, 2 ** Math.ceil(Math.log2(this.rows * CELL))), kinds = night && glow ? ['color', 'shape', 'glow'] : ['color', 'shape']; this.v = CELL / height;
    this.rt = Object.fromEntries(kinds.map((k) => [k, new THREE.WebGLRenderTarget(SIZE, height, { generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, anisotropy: 2 })]));
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 900), scene = new THREE.Scene(), holder = new THREE.Group(); scene.add(holder);
    const keep = { t: renderer.getRenderTarget(), c: renderer.getClearColor(new THREE.Color()), a: renderer.getClearAlpha(), auto: renderer.autoClear, sm: renderer.shadowMap.autoUpdate };
    renderer.autoClear = false; renderer.shadowMap.autoUpdate = false;
    for (const kind of kinds) {
      const rt = this.rt[kind], mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG[kind], uniforms: { tMap: { value: kind === 'glow' ? glow : map }, uKit: { value: 0 } }, side: THREE.DoubleSide, toneMapped: false });
      renderer.setRenderTarget(rt); renderer.setClearColor(kind === 'shape' ? 0x808080 : 0x000000, 0); renderer.clear();
      items.forEach((it, n) => {
        const r = Math.hypot(it.w, it.d) / 2 * 1.02, dist = 300; mat.uniforms.tMap.value = it.kit || (kind === 'glow' ? glow : map); mat.uniforms.uKit.value = it.trim ? 2 : it.kit ? 1 : 0; cam.left = -r; cam.right = r; cam.top = it.h * 1.01; cam.bottom = 0; cam.updateProjectionMatrix();
        holder.clear(); const undo = []; if (it.geometry) holder.add(new THREE.Mesh(it.geometry, mat)); else { it.root.updateMatrixWorld(true); it.root.traverse((o) => { if (!o.isMesh || !o.visible || [].concat(o.material)[0].transparent && kind === 'shape') return; const m = new THREE.Mesh(o.geometry, plain([].concat(o.material)[0], kind, it.paint)); m.matrixAutoUpdate = false; m.matrix.copy(it.inverse).multiply(o.matrixWorld); holder.add(m); undo.push(m.material); }); }
        for (let k = 0; k < VIEWS; k++) {
          const a = k / VIEWS * Math.PI * 2, cx = (n % PER_ROW) * VIEWS + k, cy = Math.floor(n / PER_ROW);
          // seen slightly from above, with the vertical left unshortened
          cam.position.set(Math.sin(a) * dist, dist * PITCH, Math.cos(a) * dist); cam.up.set(0, 1, 0); cam.lookAt(0, 0, 0); cam.updateMatrixWorld();
          rt.viewport.set(cx * CELL + 1, cy * CELL + 1, CELL - 2, CELL - 2); rt.scissor.copy(rt.viewport); rt.scissorTest = true; renderer.setRenderTarget(rt); renderer.render(scene, cam);
        }
        undo.forEach((m) => m.dispose());
      });
      rt.viewport.set(0, 0, SIZE, height); rt.scissorTest = false; mat.dispose(); renderer.setRenderTarget(rt); // mip levels are made when the target is left
    }
    renderer.setRenderTarget(keep.t); renderer.setClearColor(keep.c, keep.a); renderer.autoClear = keep.auto; renderer.shadowMap.autoUpdate = keep.sm; holder.clear();
    this.material = this.build(night); this.geometry = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  }
  // atlas cell of item n: u and v of its first view
  cell(n) { return [(n % PER_ROW) * VIEWS * CELL / SIZE, Math.floor(n / PER_ROW) * this.v]; }
  size(n) { const it = this.items[n]; return [Math.hypot(it.w, it.d) * 1.02, it.h * 1.01]; }

  build(night) {
    const U = { tColor: { value: this.rt.color.texture }, tShape: { value: this.rt.shape.texture }, tGlow: { value: this.rt.glow?.texture || null }, uCellV: { value: this.v } };
    const m = patch(new THREE.MeshStandardMaterial({ roughness: 0.85, metalness: 0, envMapIntensity: 0.8 }), `card${night && U.tGlow.value ? 'n' : ''}`, (sh) => {
      Object.assign(sh.uniforms, U);
      let v = `attribute vec2 aCell; varying vec2 vA, vB; varying vec3 vTint; varying vec4 vTurn; uniform float uCellV;\n${sh.vertexShader}`;
      v = after(v, '#include <begin_vertex>', `
	vec3 cdP = instanceMatrix[ 3 ].xyz, cdD = cameraPosition - cdP; float cdW = length( instanceMatrix[ 0 ].xyz ), cdH = length( instanceMatrix[ 1 ].xyz ), cdY = atan( - instanceMatrix[ 0 ].z, instanceMatrix[ 0 ].x ), cdA = atan( cdD.x, cdD.z );
	float cdF = fract( ( cdA - cdY ) / 6.2831853 + 2.0 ) * ${VIEWS}.0, cdK = floor( cdF ), cdT = cdF - cdK; const float cdU = ${(CELL / SIZE).toFixed(6)};
	vec2 cdQ = vec2( ( uv.x * ${(CELL - 2).toFixed(1)} + 1.0 ) / ${SIZE}.0, ( uv.y * ${(CELL - 2).toFixed(1)} + 1.0 ) / ${CELL}.0 * uCellV );
	vA = aCell + cdQ + vec2( cdK * cdU, 0.0 ); vB = aCell + cdQ + vec2( mod( cdK + 1.0, ${VIEWS}.0 ) * cdU, 0.0 ); vTurn = vec4( cos( cdY ), sin( cdY ), smoothstep( 0.32, 0.68, cdT ), 0.0 ); vTint = instanceColor;
	vec3 cdS = normalize( vec3( cdD.z, 0.0, - cdD.x ) );`);
      v = swap(v, '#include <project_vertex>', 'vec4 mvPosition = viewMatrix * vec4( cdP + cdS * position.x * cdW + vec3( 0.0, position.y * cdH, 0.0 ), 1.0 ); gl_Position = projectionMatrix * mvPosition;');
      sh.vertexShader = v.replace('#include <worldpos_vertex>', 'vec4 worldPosition = vec4( cdP, 1.0 );');
      let f = `uniform sampler2D tColor, tShape, tGlow; varying vec2 vA, vB; varying vec3 vTint; varying vec4 vTurn;\n${sh.fragmentShader}`;
      f = swap(f, '#include <map_fragment>', '	vec4 cdC = mix( texture2D( tColor, vA ), texture2D( tColor, vB ), vTurn.z ), cdN = mix( texture2D( tShape, vA ), texture2D( tShape, vB ), vTurn.z ); if ( cdC.a < 0.45 ) discard;\n	cdC.rgb /= cdC.a; diffuseColor.rgb = cdC.rgb * cdC.rgb * mix( vec3( 1.0 ), vTint, clamp( ( cdN.a - 0.25 ) / 0.75, 0.0, 1.0 ) );');
      f = f.replace('#include <color_fragment>', '');
      f = after(f, '#include <normal_fragment_begin>', '	{ vec3 n = cdN.xyz * 2.0 - 1.0; n = vec3( n.x * vTurn.x + n.z * vTurn.y, n.y, - n.x * vTurn.y + n.z * vTurn.x ); normal = normalize( ( viewMatrix * vec4( n, 0.0 ) ).xyz ); nonPerturbedNormal = normal; }');
      if (night && U.tGlow.value) f = after(f, '#include <emissivemap_fragment>', `	totalEmissiveRadiance += mix( texture2D( tGlow, vA ), texture2D( tGlow, vB ), vTurn.z ).rgb * ${this.gain.toFixed(1)};`);
      sh.fragmentShader = f;
    });
    m.name = 'impostor'; return m;
  }
  dispose() { for (const k in this.rt) this.rt[k].dispose(); this.material.dispose(); this.geometry.dispose(); }
}

// flat colour stand-in for a car's own materials
function plain(src, kind, paint) {
  if (kind === 'shape') return new THREE.ShaderMaterial({ vertexShader: 'varying vec3 vN; void main() { vN = normalize( mat3( modelMatrix ) * normal ); gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }', fragmentShader: 'varying vec3 vN; void main() { gl_FragColor = vec4( normalize( vN ) * 0.5 + 0.5, ' + (src === paint ? '1.0' : '0.25') + ' ); }', side: THREE.DoubleSide, toneMapped: false });
  if (kind === 'glow') { const e = new THREE.Color(0, 0, 0); if (src.emissive && src.emissiveIntensity > 0.3) e.copy(src.emissive).multiplyScalar(Math.min(1, src.emissiveIntensity * 0.4)); return new THREE.MeshBasicMaterial({ color: e, side: THREE.DoubleSide, toneMapped: false }); }
  if (src === paint) return new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide, toneMapped: false });
  const c = (src.color || new THREE.Color(0.1, 0.1, 0.1)).clone(); if (src.uniforms?.baseColor?.value?.isColor) c.copy(src.uniforms.baseColor.value); if (src.emissiveIntensity > 0.5 && src.emissive) c.add(src.emissive.clone().multiplyScalar(0.6));
  return new THREE.ShaderMaterial({ defines: src.map ? { MAP: 1 } : {}, uniforms: { c: { value: c }, t: { value: src.map || null } }, vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }', fragmentShader: 'varying vec2 u; uniform vec3 c; uniform sampler2D t; void main() { vec3 k = c;\n#ifdef MAP\nk *= texture2D( t, u ).rgb;\n#endif\ngl_FragColor = vec4( sqrt( clamp( k, 0.0, 1.0 ) ), 1.0 ); }', side: THREE.DoubleSide, toneMapped: false });
}
