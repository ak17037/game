// Flat things on top of each other: road on ground, paint on road.
//
// They need a rule for which one wins. WebGL's polygonOffset moves a surface towards the
// camera by its own slope per pixel, which close to the camera is a lot, the more so the
// fewer pixels are drawn. The temporal pass reads that depth to find out where a spot was
// a frame ago, believes the road to be nearer than it is, and smears it a little more
// with every frame. This moves the depth by a share of the distance instead: next to
// nothing near the camera, where movement is fast, and more far away, where it is needed.
import { patch, after } from './patch.js';

export function layered(root) {
  root.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of [].concat(o.material)) {
      if (!m.polygonOffset || !m.depthWrite || m.isShaderMaterial || !(m.polygonOffsetFactor < 0)) continue;
      const n = -m.polygonOffsetFactor; m.polygonOffset = false; m.polygonOffsetFactor = 0;
      patch(m, `layer-${n}`, (sh) => {
        sh.vertexShader = after(sh.vertexShader, '#include <project_vertex>', `
	{ float far = max( gl_Position.w, 0.0 ), lift = min( ${(n * 0.00125).toFixed(5)} * far * far / ( far + 40.0 ), 0.25 ), at = gl_Position.w * ( 1.0 - lift );
	  if ( far > 0.0 ) gl_Position.z = ( projectionMatrix[ 3 ][ 2 ] - projectionMatrix[ 2 ][ 2 ] * at ) / at * gl_Position.w; }`);
      });
    }
  });
}
