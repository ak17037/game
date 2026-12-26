// Small additions to three.js' own materials, stackable: each patch edits the
// shader text once and contributes to the program cache key.
export function patch(mat, key, edit) {
  const before = mat.userData.hrPatches;
  if (!before) {
    const list = mat.userData.hrPatches = []; // [key, edit]
    // keep an edit the material came with (car paint)
    if (Object.hasOwn(mat, 'onBeforeCompile')) list.push([mat.customProgramCacheKey(), mat.onBeforeCompile.bind(mat)]);
    mat.onBeforeCompile = (sh, r) => { for (const [, fn] of list) fn(sh, r); };
    mat.customProgramCacheKey = () => list.map((e) => e[0]).join('|');
  }
  mat.userData.hrPatches.push([key, edit]);
  mat.needsUpdate = true;
  return mat;
}

export function swap(src, find, put) {
  if (!src.includes(find)) throw new Error(`shader text not found: ${find.slice(0, 60)}`);
  return src.replace(find, () => put);
}
export const after = (src, find, add) => swap(src, find, `${find}\n${add}`);
export const before = (src, find, add) => swap(src, find, `${add}\n${find}`);

// world position in the fragment shader, whatever kind of mesh it is
export function worldPos(sh) {
  if (sh.vertexShader.includes('vHrWorld')) return;
  sh.vertexShader = 'varying vec3 vHrWorld;\n' + after(sh.vertexShader, '#include <project_vertex>', `
	{ vec4 hrW = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
	  hrW = instanceMatrix * hrW;
	#endif
	  vHrWorld = ( modelMatrix * hrW ).xyz; }`);
  sh.fragmentShader = 'varying vec3 vHrWorld;\n' + sh.fragmentShader;
}

// Tangent frame straight from the screen: metres per texture unit along u and v,
// valid for any mesh without tangent attributes.
export const FRAME = `
struct HrFrame { vec3 t; vec3 b; };
HrFrame hrFrame( vec3 p, vec2 uv ) {
  vec3 px = dFdx( p ), py = dFdy( p ); vec2 ux = dFdx( uv ), uy = dFdy( uv ); float det = ux.x * uy.y - ux.y * uy.x;
  det = abs( det ) < 1e-14 ? ( det < 0.0 ? - 1e-14 : 1e-14 ) : det;
  return HrFrame( ( px * uy.y - py * ux.y ) / det, ( py * ux.x - px * uy.x ) / det );
}`;
