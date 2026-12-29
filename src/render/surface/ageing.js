// Car paint that has been used: a dull film over the clearcoat, dust thrown up along the sills,
// chips on the nose, colour bleached by the sun, and a little rust, which starts in the gaps
// between panels and low down where water stays. All of it follows from the place on the car,
// so it needs no pictures and stays put.
import { patch, after, before } from './patch.js';

// p: place on the car in metres (y up from the road, z ahead), n: which way it faces there, gap:
// 0 on open panels to 1 deep in a joint, age: 0 new, 1 well used
export const AGE = `
float agHash( vec3 p ) { p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) ); p += dot( p, p.yxz + 33.33 ); return fract( ( p.x + p.y ) * p.z ); }
float agNoise( vec3 x ) { vec3 i = floor( x ), f = fract( x ); i -= 512.0 * floor( i / 512.0 ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mix( agHash( i ), agHash( i + vec3( 1, 0, 0 ) ), f.x ), mix( agHash( i + vec3( 0, 1, 0 ) ), agHash( i + vec3( 1, 1, 0 ) ), f.x ), f.y ), mix( mix( agHash( i + vec3( 0, 0, 1 ) ), agHash( i + vec3( 1, 0, 1 ) ), f.x ), mix( agHash( i + vec3( 0, 1, 1 ) ), agHash( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z ); }
// returns how much of the clearcoat is left
float agePaint( vec3 p, vec3 n, float gap, float age, inout vec3 col, inout float rough, inout float metal ) {
  float px = length( fwidth( p ) ), fine = 1.0 - smoothstep( 0.004, 0.020, px ), a = agNoise( p * vec3( 3.1, 3.9, 2.7 ) + 7.0 ), b = agNoise( p * 16.0 + 31.0 ), c = mix( 0.5, agNoise( p * 74.0 ), fine ), low = 1.0 - smoothstep( 0.18, 0.78, p.y ), lum = dot( col, vec3( 0.25, 0.65, 0.10 ) );
  float eaten = a * 0.42 + b * 0.35 + c * 0.23 + gap * 0.24 + low * 0.18 - ( 0.885 - 0.13 * age ), rust = smoothstep( 0.0, 0.045, eaten ), stain = smoothstep( -0.075, 0.02, eaten ) * ( 1.0 - rust );
  float run = smoothstep( 0.60, 0.86, agNoise( vec3( p.x * 13.0, p.y * 1.3, p.z * 13.0 ) + 3.0 ) ) * smoothstep( 0.40, 0.70, a ) * ( 1.0 - abs( n.y ) ) * age;
  float dust = clamp( low * 0.80 + 0.05 + max( n.y, 0.0 ) * 0.12 + ( b - 0.5 ) * 0.30 * low + run * 0.18, 0.0, 1.0 ) * ( 0.45 + 0.55 * age ), chip = fine * step( 0.865, agNoise( p * 118.0 + 5.0 ) ) * smoothstep( 0.35, 0.80, n.z ) * step( 0.42, b ) * age;
  col = mix( col, vec3( lum * 1.08 ), 0.20 * age + 0.14 * max( n.y, 0.0 ) * a ); col *= 0.80 + 0.20 * a;
  col = mix( col, vec3( 0.155, 0.128, 0.095 ), dust * 0.66 ); col = mix( col, vec3( 0.30, 0.31, 0.32 ), chip ); col = mix( col, mix( col, vec3( 0.105, 0.045, 0.020 ), 0.62 ), max( stain, run * 0.35 ) );
  col = mix( col, mix( vec3( 0.060, 0.021, 0.010 ), vec3( 0.265, 0.098, 0.030 ), clamp( c * 0.8 + ( b - 0.5 ) * 0.9, 0.0, 1.0 ) ), rust );
  rough = mix( clamp( rough + 0.10 + 0.14 * b * age + 0.35 * dust, 0.0, 1.0 ), 0.94, max( rust, stain * 0.55 ) ); metal *= ( 1.0 - rust ) * ( 1.0 - 0.6 * dust );
  return ( 1.0 - rust ) * ( 1.0 - 0.65 * stain ) * ( 1.0 - chip ) * ( 1.0 - 0.72 * dust ) * mix( 1.0, 0.55, age );
}`;

// for a painted body of its own material
export function aged(mat, age = 0.8) {
  mat.userData.age = { value: age };
  return patch(mat, 'aged', (sh) => {
    sh.uniforms.uAge = mat.userData.age; sh.vertexShader = `varying vec3 vAgeP, vAgeN;\n${after(sh.vertexShader, '#include <begin_vertex>', 'vAgeP = position; vAgeN = normal;')}`;
    let f = `varying vec3 vAgeP, vAgeN; uniform float uAge;\n${AGE}\n${sh.fragmentShader}`;
    f = before(f, '#include <lights_physical_fragment>', `	float agGap = 0.0;
	#ifdef USE_AOMAP
	agGap = 1.0 - smoothstep( 0.30, 0.78, texture2D( aoMap, vAoMapUv ).r );
	#endif
	float agCoat = agePaint( vAgeP, normalize( vAgeN ), agGap, uAge, diffuseColor.rgb, roughnessFactor, metalnessFactor );`);
    sh.fragmentShader = after(f, '#include <lights_physical_fragment>', `#ifdef USE_CLEARCOAT
	material.clearcoat *= agCoat; material.clearcoatRoughness = clamp( material.clearcoatRoughness + 0.07 + 0.19 * uAge + 0.35 * ( 1.0 - agCoat ), 0.0, 1.0 );
#endif`);
  });
}
