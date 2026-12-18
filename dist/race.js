(()=>{var Fp=0,qu=1,Up=2;var Ks=1,vc=2,Zr=3,Ei=0,tn=1,kt=2,on=0,gs=1,Kn=2,Yu=3,Ku=4,_c=5;var Zn=100,Op=101,Bp=102,zp=103,kp=104,Zs=200,Hp=201,Gp=202,Vp=203,Zu=204,$u=205,wo=206,Wp=207,To=208,Xp=209,qp=210,Yp=211,Kp=212,Zp=213,$p=214,kl=0,Hl=1,Gl=2,Nr=3,Vl=4,Wl=5,Xl=6,ql=7,Ju=0,Jp=1,jp=2,$n=0,ju=1,Qu=2,ed=3,Eo=4,td=5,nd=6,id=7,Pu="attached",Qp="detached",sd=300,$s=301,$r=302,yc=303,Mc=304,gn=1e3,cn=1001,Fr=1002,Ft=1003,Sc=1004;var Js=1005;var jt=1006,Jr=1007;var Ln=1008;var _n=1009,rd=1010,ad=1011,jr=1012,bc=1013,li=1014,Hn=1015,Vt=1016,wc=1017,Tc=1018,ji=1020,od=35902,ld=35899,cd=1021,hd=1022,Dn=1023,Gi=1026,ci=1027,Ec=1028,Ac=1029,xs=1030,Rc=1031;var Cc=1033,Ao=33776,Ro=33777,Co=33778,Po=33779,Pc=35840,Ic=35841,Lc=35842,Dc=35843,Nc=36196,Fc=37492,Uc=37496,Oc=37488,Bc=37489,Io=37490,zc=37491,kc=37808,Hc=37809,Gc=37810,Vc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Kc=37816,Zc=37817,$c=37818,Jc=37819,jc=37820,Qc=37821,eh=36492,th=36494,nh=36495,ih=36283,sh=36284,Lo=36285,rh=36286;var Fs=2300,Us=2301,Bl=2302,Iu=2303,Lu=2400,Du=2401,Nu=2402,em=2500;var ud=0,Do=1,Qr=2,tm=3200;var No=0,nm=1,hi="",Lt="srgb",Qt="srgb-linear",Ga="linear",wt="srgb";var zl=7680;var im=519,sm=512,rm=513,am=514,dd=515,om=516,lm=517,fd=518,pd=519,md=35044,Qi=35048;var gd="300 es",qn=2e3,Ur=2001;function lg(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function cg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Or(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function cm(){let s=Or("canvas");return s.style.display="block",s}var Hf={},Br=null;function Va(...s){let e="THREE."+s.shift();Br?Br("log",e,...s):console.log(e,...s)}function hm(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ze(...s){s=hm(s);let e="THREE."+s.shift();if(Br)Br("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=hm(s);let e="THREE."+s.shift();if(Br)Br("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ns(...s){let e=s.join(" ");e in Hf||(Hf[e]=!0,Ze(...s))}function um(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var dm={[kl]:kl,[Gl]:Xl,[Vl]:Vl,[Nr]:Wl,[Hl]:Hl,[Xl]:Gl,[ql]:ql,[Wl]:Nr},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gf=1234567,Ba=Math.PI/180,Os=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ht(s,e,t){return Math.max(e,Math.min(t,s))}function xd(s,e){return(s%e+e)%e}function hg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function ug(s,e,t){return s!==e?(t-s)/(e-s):0}function za(s,e,t){return(1-t)*s+t*e}function dg(s,e,t,n){return za(s,e,1-Math.exp(-t*n))}function fg(s,e=1){return e-Math.abs(xd(s,e*2)-e)}function pg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function mg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function gg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function xg(s,e){return s+Math.random()*(e-s)}function vg(s){return s*(.5-Math.random())}function _g(s){s!==void 0&&(Gf=s);let e=Gf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function yg(s){return s*Ba}function Mg(s){return s*Os}function Sg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function bg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function vd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function wg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Ze("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ah(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _d(s,e){if(e.constructor===Float32Array)return s;let t=ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function yd(s,e){if(e.constructor===Float32Array)return s;let t=ah(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var di={DEG2RAD:Ba,RAD2DEG:Os,generateUUID:ui,clamp:ht,euclideanModulo:xd,mapLinear:hg,inverseLerp:ug,lerp:za,damp:dg,pingpong:fg,smoothstep:pg,smootherstep:mg,randInt:gg,randFloat:xg,randFloatSpread:vg,seededRandom:_g,degToRad:yg,radToDeg:Mg,isPowerOfTwo:Sg,ceilPowerOfTwo:bg,floorPowerOfTwo:vd,setQuaternionFromProperEuler:wg,normalize:yd,denormalize:_d},Ed=class Ed{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ed.prototype.isVector2=!0;var le=Ed,xn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ze("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ad=class Ad{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nu.copy(this).projectOnVector(e),this.sub(nu)}reflect(e){return this.sub(nu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ad.prototype.isVector3=!0;var F=Ad,nu=new F,Vf=new xn,Rd=class Rd{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],_=i[7],w=i[2],b=i[5],y=i[8];return r[0]=a*x+o*v+l*w,r[3]=a*m+o*M+l*b,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+u*w,r[4]=c*m+h*M+u*b,r[7]=c*g+h*_+u*y,r[2]=d*x+f*v+p*w,r[5]=d*m+f*M+p*b,r[8]=d*g+f*_+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ns("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(iu.makeScale(e,t)),this}rotate(e){return Ns("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(iu.makeRotation(-e)),this}translate(e,t){return Ns("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(iu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rd.prototype.isMatrix3=!0;var rt=Rd,iu=new rt,Wf=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xf=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tg(){let s={enabled:!0,workingColorSpace:Qt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=Hi(i.r),i.g=Hi(i.g),i.b=Hi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Dr(i.r),i.g=Dr(i.g),i.b=Dr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Ga:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Qt]:{primaries:e,whitePoint:n,transfer:Ga,toXYZ:Wf,fromXYZ:Xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Wf,fromXYZ:Xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),s}var lt=Tg();function Hi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Dr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var mr,Yl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Or("canvas")),mr.width=e.width,mr.height=e.height;let i=mr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Or("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hi(t[n]/255)*255):t[n]=Hi(t[n]);return{data:t,width:e.width,height:e.height}}else return Ze("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Eg=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(su(i[a].image)):r.push(su(i[a]))}else r=su(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function su(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ze("Texture: Unable to serialize Texture."),{})}var Ag=0,ru=new F,en=class s extends Mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=cn,i=cn,r=jt,a=Ln,o=Dn,l=_n,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=ui(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ru).x}get height(){return this.source.getSize(ru).y}get depth(){return this.source.getSize(ru).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ze(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case Fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case Fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=sd;en.DEFAULT_ANISOTROPY=1;var Cd=class Cd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,_=(f+1)/2,w=(g+1)/2,b=(h+d)/4,y=(u+x)/4,S=(p+m)/4;return M>_&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=y/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=y/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cd.prototype.isVector4=!0;var Et=Cd,Kl=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new en({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Wa=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Zl=class extends en{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Ft,this.minFilter=Ft,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var xc=class xc{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),a=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rg,e,Cg)}lookAt(e,t,n){let i=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),rs.crossVectors(n,Un),rs.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),rs.crossVectors(n,Un)),rs.normalize(),ll.crossVectors(Un,rs),i[0]=rs.x,i[4]=ll.x,i[8]=Un.x,i[1]=rs.y,i[5]=ll.y,i[9]=Un.y,i[2]=rs.z,i[6]=ll.z,i[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],_=n[11],w=n[15],b=i[0],y=i[4],S=i[8],A=i[12],R=i[1],L=i[5],N=i[9],H=i[13],C=i[2],P=i[6],D=i[10],k=i[14],q=i[3],B=i[7],W=i[11],$=i[15];return r[0]=a*b+o*R+l*C+c*q,r[4]=a*y+o*L+l*P+c*B,r[8]=a*S+o*N+l*D+c*W,r[12]=a*A+o*H+l*k+c*$,r[1]=h*b+u*R+d*C+f*q,r[5]=h*y+u*L+d*P+f*B,r[9]=h*S+u*N+d*D+f*W,r[13]=h*A+u*H+d*k+f*$,r[2]=p*b+x*R+m*C+g*q,r[6]=p*y+x*L+m*P+g*B,r[10]=p*S+x*N+m*D+g*W,r[14]=p*A+x*H+m*k+g*$,r[3]=v*b+M*R+_*C+w*q,r[7]=v*y+M*L+_*P+w*B,r[11]=v*S+M*N+_*D+w*W,r[15]=v*A+M*H+_*k+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*d,M=o*f-c*u,_=o*d-l*u,w=a*f-c*h,b=a*d-l*h,y=a*u-o*h;return t*(x*v-m*M+g*_)-n*(p*v-m*w+g*b)+i*(p*M-x*w+g*y)-r*(p*_-x*b+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,M=t*l-i*a,_=t*c-r*a,w=n*l-i*o,b=n*c-r*o,y=i*c-r*l,S=h*x-u*p,A=h*m-d*p,R=h*g-f*p,L=u*m-d*x,N=u*g-f*x,H=d*g-f*m,C=v*H-M*N+_*L+w*R-b*A+y*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(o*H-l*N+c*L)*P,e[1]=(i*N-n*H-r*L)*P,e[2]=(x*y-m*b+g*w)*P,e[3]=(d*b-u*y-f*w)*P,e[4]=(l*R-a*H-c*A)*P,e[5]=(t*H-i*R+r*A)*P,e[6]=(m*_-p*y-g*M)*P,e[7]=(h*y-d*_+f*M)*P,e[8]=(a*N-o*R+c*S)*P,e[9]=(n*R-t*N-r*S)*P,e[10]=(p*b-x*_+g*v)*P,e[11]=(u*_-h*b-f*v)*P,e[12]=(o*A-a*L-l*S)*P,e[13]=(t*L-n*A+i*S)*P,e[14]=(x*M-p*w-m*v)*P,e[15]=(h*w-u*M+d*v)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,_=l*u,w=n.x,b=n.y,y=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+_)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-_)*b,i[5]=(1-(d+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+M)*y,i[9]=(m-v)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=gr.set(i[0],i[1],i[2]).length(),o=gr.set(i[4],i[5],i[6]).length(),l=gr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ur)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=qn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===qn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ur)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xc.prototype.isMatrix4=!0;var Je=xc,gr=new F,ni=new Je,Rg=new F(0,0,0),Cg=new F(1,1,1),rs=new F,ll=new F,Un=new F,qf=new Je,Yf=new xn,Vi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ze("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yf.setFromEuler(this),this.setFromQuaternion(Yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pg=0,Kf=new F,xr=new xn,Ni=new Je,cl=new F,Ta=new F,Ig=new F,Lg=new xn,Zf=new F(1,0,0),$f=new F(0,1,0),Jf=new F(0,0,1),jf={type:"added"},Dg={type:"removed"},vr={type:"childadded",child:null},au={type:"childremoved",child:null},Bt=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new F,t=new Vi,n=new xn,i=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new rt}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(Zf,e)}rotateY(e){return this.rotateOnAxis($f,e)}rotateZ(e){return this.rotateOnAxis(Jf,e)}translateOnAxis(e,t){return Kf.copy(e).applyQuaternion(this.quaternion),this.position.add(Kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zf,e)}translateY(e){return this.translateOnAxis($f,e)}translateZ(e){return this.translateOnAxis(Jf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cl.copy(e):cl.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Ta,cl,this.up):Ni.lookAt(cl,Ta,this.up),this.quaternion.setFromRotationMatrix(Ni),i&&(Ni.extractRotation(i.matrixWorld),xr.setFromRotationMatrix(Ni),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jf),vr.child=e,this.dispatchEvent(vr),vr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dg),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jf),vr.child=e,this.dispatchEvent(vr),vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,Lg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bt.DEFAULT_UP=new F(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},as={h:0,s:0,l:0},hl={h:0,s:0,l:0};function ou(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Ne=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=lt.workingColorSpace){return this.r=e,this.g=t,this.b=n,lt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=lt.workingColorSpace){if(e=xd(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ou(a,r,e+1/3),this.g=ou(a,r,e),this.b=ou(a,r,e-1/3)}return lt.colorSpaceToWorking(this,i),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&Ze("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ze("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ze("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let n=fm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ze("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hi(e.r),this.g=Hi(e.g),this.b=Hi(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return lt.workingToColorSpace(mn.copy(this),e),Math.round(ht(mn.r*255,0,255))*65536+Math.round(ht(mn.g*255,0,255))*256+Math.round(ht(mn.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(mn.copy(this),t);let n=mn.r,i=mn.g,r=mn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Lt){lt.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,i=mn.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(as),this.setHSL(as.h+e,as.s+t,as.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(as),e.getHSL(hl);let n=za(as.h,hl.h,t),i=za(as.s,hl.s,t),r=za(as.l,hl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new Ne;Ne.NAMES=fm;var qa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Bs=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new F,Fi=new F,lu=new F,Ui=new F,_r=new F,yr=new F,Qf=new F,cu=new F,hu=new F,uu=new F,du=new Et,fu=new Et,pu=new Et,ki=class s{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Fi.subVectors(n,t),lu.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Fi),l=ii.dot(lu),c=Fi.dot(Fi),h=Fi.dot(lu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return du.setScalar(0),fu.setScalar(0),pu.setScalar(0),du.fromBufferAttribute(e,t),fu.fromBufferAttribute(e,n),pu.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(du,r.x),a.addScaledVector(fu,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Fi.subVectors(e,t),ii.cross(Fi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Fi.subVectors(this.a,this.b),ii.cross(Fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;_r.subVectors(i,n),yr.subVectors(r,n),cu.subVectors(e,n);let l=_r.dot(cu),c=yr.dot(cu);if(l<=0&&c<=0)return t.copy(n);hu.subVectors(e,i);let h=_r.dot(hu),u=yr.dot(hu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(_r,a);uu.subVectors(e,r);let f=_r.dot(uu),p=yr.dot(uu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(yr,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Qf.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Qf,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(_r,a).addScaledVector(yr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ul.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(e.matrixWorld),this.union(ul)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ea),dl.subVectors(this.max,Ea),Mr.subVectors(e.a,Ea),Sr.subVectors(e.b,Ea),br.subVectors(e.c,Ea),os.subVectors(Sr,Mr),ls.subVectors(br,Sr),Cs.subVectors(Mr,br);let t=[0,-os.z,os.y,0,-ls.z,ls.y,0,-Cs.z,Cs.y,os.z,0,-os.x,ls.z,0,-ls.x,Cs.z,0,-Cs.x,-os.y,os.x,0,-ls.y,ls.x,0,-Cs.y,Cs.x,0];return!mu(t,Mr,Sr,br,dl)||(t=[1,0,0,0,1,0,0,0,1],!mu(t,Mr,Sr,br,dl))?!1:(fl.crossVectors(os,ls),t=[fl.x,fl.y,fl.z],mu(t,Mr,Sr,br,dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Oi=[new F,new F,new F,new F,new F,new F,new F,new F],si=new F,ul=new wn,Mr=new F,Sr=new F,br=new F,os=new F,ls=new F,Cs=new F,Ea=new F,dl=new F,fl=new F,Ps=new F;function mu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Ps.fromArray(s,r);let o=i.x*Math.abs(Ps.x)+i.y*Math.abs(Ps.y)+i.z*Math.abs(Ps.z),l=e.dot(Ps),c=t.dot(Ps),h=n.dot(Ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kt=new F,pl=new le,Fg=0,gt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=md,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?ah(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_d(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.array)}};var Ya=class extends gt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ka=class extends gt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends gt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ug=new wn,Aa=new F,gu=new F,Pn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ug.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Aa.subVectors(e,this.center);let t=Aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Aa,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Aa.copy(e.center).add(gu)),this.expandByPoint(Aa.copy(e.center).sub(gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Og=0,Xn=new Je,xu=new Bt,wr=new F,On=new wn,Ra=new wn,an=new F,pt=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lg(e)?Ka:Ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,n){return Xn.makeTranslation(e,t,n),this.applyMatrix4(Xn),this}scale(e,t,n){return Xn.makeScale(e,t,n),this.applyMatrix4(Xn),this}lookAt(e){return xu.lookAt(e),xu.updateMatrix(),this.applyMatrix4(xu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ze("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(On.min,Ra.min),On.expandByPoint(an),an.addVectors(On.max,Ra.max),On.expandByPoint(an)):(On.expandByPoint(Ra.min),On.expandByPoint(Ra.max))}On.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(wr.fromBufferAttribute(e,c),an.add(wr)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new F,l[A]=new F;let h=new F,u=new F,d=new F,f=new le,p=new le,x=new le,m=new F,g=new F;function v(A,R,L){c[A]=c[R]=c[L]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,L),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(N),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(N),o[A].add(m),o[R].add(m),o[L].add(m),l[A].add(g),l[R].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,R=M.length;A<R;++A){let L=M[A],N=L.start,H=L.count;for(let C=N,P=N+H;C<P;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let _=new F,w=new F,b=new F,y=new F;function S(A){b.fromBufferAttribute(i,A),y.copy(b);let R=o[A];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(y,R);let N=w.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,N)}for(let A=0,R=n.count;A<R;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new gt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new F,r=new F,a=new F,o=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new gt(d,h,u)}if(this.index===null)return Ze("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=md,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ep(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ep(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ep(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var bn=new F,Si=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ah(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Va("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Va("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):_d(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):yd(e,this.data.array)}},vu=new F,Bg=new F,zg=new rt,ri=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=vu.subVectors(n,t).cross(Bg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(vu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zg.getNormalMatrix(e),i=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,vn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=gs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=$u,this.blendEquation=Zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=im,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ze(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ze(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ne().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},zs=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tr,Ca=new F,Er=new F,Ar=new F,Rr=new le,Pa=new le,pm=new Je,ml=new F,Ia=new F,gl=new F,tp=new le,_u=new le,np=new le,Hr=class extends Bt{constructor(e=new zs){if(super(),this.isSprite=!0,this.type="Sprite",Tr===void 0){Tr=new pt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wi(t,5);Tr.setIndex([0,1,2,0,2,3]),Tr.setAttribute("position",new Si(n,3,0,!1)),Tr.setAttribute("uv",new Si(n,2,3,!1))}this.geometry=Tr,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Er.setFromMatrixScale(this.matrixWorld),pm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Er.multiplyScalar(-Ar.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;xl(ml.set(-.5,-.5,0),Ar,a,Er,i,r),xl(Ia.set(.5,-.5,0),Ar,a,Er,i,r),xl(gl.set(.5,.5,0),Ar,a,Er,i,r),tp.set(0,0),_u.set(1,0),np.set(1,1);let o=e.ray.intersectTriangle(ml,Ia,gl,!1,Ca);if(o===null&&(xl(Ia.set(-.5,.5,0),Ar,a,Er,i,r),_u.set(0,1),o=e.ray.intersectTriangle(ml,gl,Ia,!1,Ca),o===null))return;let l=e.ray.origin.distanceTo(Ca);l<e.near||l>e.far||t.push({distance:l,point:Ca.clone(),uv:ki.getInterpolation(Ca,ml,Ia,gl,tp,_u,np,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xl(s,e,t,n,i,r){Rr.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Pa.x=r*Rr.x-i*Rr.y,Pa.y=i*Rr.x+r*Rr.y):Pa.copy(Rr),s.copy(e),s.x+=Pa.x,s.y+=Pa.y,s.applyMatrix4(pm)}var Bi=new F,yu=new F,vl=new F,_l=new F,ks=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){yu.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),_l.copy(this.origin).sub(yu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(vl),o=_l.dot(this.direction),l=-_l.dot(vl),c=_l.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(yu).addScaledVector(vl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Bi.subVectors(e.center,this.origin);let n=Bi.dot(this.direction),i=Bi.dot(Bi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,S,A,R,L,N,H,C,P,D,k,q;if(_>=w&&_>=b?(A=l,N=u,P=p,q=g,l>=0?(y=c,S=h,R=d,L=f,H=x,C=m,D=v,k=M):(y=h,S=c,R=f,L=d,H=m,C=x,D=M,k=v)):w>=b?(A=c,N=d,P=x,q=v,c>=0?(y=h,S=l,R=f,L=u,H=m,C=p,D=M,k=g):(y=l,S=h,R=u,L=f,H=p,C=m,D=g,k=M)):(A=h,N=f,P=m,q=M,h>=0?(y=l,S=c,R=u,L=d,H=p,C=x,D=g,k=v):(y=c,S=l,R=d,L=u,H=x,C=p,D=v,k=g)),A===0)return null;let B=y/A,W=S/A,$=1/A,ve=R-B*N,te=L-W*N,G=H-B*P,oe=C-W*P,ae=D-B*q,ce=k-W*q,ne=ae*oe-ce*G,Me=ve*ce-te*ae,Fe=G*te-oe*ve;if(i){if(ne<0||Me<0||Fe<0)return null}else if((ne<0||Me<0||Fe<0)&&(ne>0||Me>0||Fe>0))return null;let ue=ne+Me+Fe;if(ue===0)return null;let Se=$*(ne*N+Me*P+Fe*q);return(ue>0?Se<0:Se>0)?null:this.at(Se/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Ju,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ip=new Je,Is=new ks,yl=new Pn,sp=new F,Ml=new F,Sl=new F,bl=new F,Mu=new F,wl=new F,rp=new F,Tl=new F,we=class extends Bt{constructor(e=new pt,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){wl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Mu.fromBufferAttribute(u,e),a?wl.addScaledVector(Mu,h):wl.addScaledVector(Mu.sub(t),h))}t.add(wl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yl.copy(n.boundingSphere),yl.applyMatrix4(r),Is.copy(e.ray).recast(e.near),!(yl.containsPoint(Is.origin)===!1&&(Is.intersectSphere(yl,sp)===null||Is.origin.distanceToSquared(sp)>(e.far-e.near)**2))&&(ip.copy(r).invert(),Is.copy(e.ray).applyMatrix4(ip),!(n.boundingBox!==null&&Is.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=M;_<w;_+=3){let b=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);i=El(this,g,e,n,c,h,u,b,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);i=El(this,a,e,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=M;_<w;_+=3){let b=_,y=_+1,S=_+2;i=El(this,g,e,n,c,h,u,b,y,S),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;i=El(this,a,e,n,c,h,u,v,M,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Hg(s,e,t,n,i,r,a,o){let l;if(e.side===tn?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ei,o),l===null)return null;Tl.copy(o),Tl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Tl);return c<t.near||c>t.far?null:{distance:c,point:Tl.clone(),object:s}}function El(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Ml),s.getVertexPosition(l,Sl),s.getVertexPosition(c,bl);let h=Hg(s,e,t,n,Ml,Sl,bl,rp);if(h){let u=new F;ki.getBarycoord(rp,Ml,Sl,bl,u),i&&(h.uv=ki.getInterpolatedAttribute(i,o,l,c,u,new le)),r&&(h.uv1=ki.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=ki.getInterpolatedAttribute(a,o,l,c,u,new F),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new F,materialIndex:0};ki.getNormal(Ml,Sl,bl,d.normal),h.face=d,h.barycoord=u}return h}var La=new Et,ap=new Et,op=new Et,Gg=new Et,lp=new Je,Al=new F,Su=new Pn,cp=new Je,bu=new ks,Za=class extends we{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Pu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingBox.expandByPoint(Al)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Al),this.boundingSphere.expandByPoint(Al)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Su.copy(this.boundingSphere),Su.applyMatrix4(i),e.ray.intersectsSphere(Su)!==!1&&(cp.copy(i).invert(),bu.copy(e.ray).applyMatrix4(cp),!(this.boundingBox!==null&&bu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,bu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Qp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ze("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;ap.fromBufferAttribute(i.attributes.skinIndex,e),op.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(La.copy(t),t.set(0,0,0,0)):(La.set(t.x,t.y,t.z,1),t.set(0,0,0)),La.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=op.getComponent(r);if(a!==0){let o=ap.getComponent(r);lp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Gg.copy(La).applyMatrix4(lp),a)}}return t.isVector4&&(t.w=La.w),t.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends en{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Ft,h=Ft,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hp=new Je,Vg=new Je,$a=class s{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ze("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Vg;hp.multiplyMatrices(o,t[r]),hp.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,Dn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ze("Skeleton: No bone found with UUID:",r),a=new Gr),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Xi=class extends gt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Je,up=new Je,Rl=[],dp=new wn,Wg=new Je,Da=new we,Na=new Pn,ai=class extends we{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Wg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),dp.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Na.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),e.ray.intersectsSphere(Na)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Cr),up.multiplyMatrices(n,Cr),Da.matrixWorld=up,Da.raycast(e,Rl);for(let a=0,o=Rl.length;a<o;a++){let l=Rl[a];l.instanceId=r,l.object=this,t.push(l)}Rl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,Ec,Hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ls=new Pn,Xg=new le(.5,.5),Cl=new F,us=class{constructor(e=new ri,t=new ri,n=new ri,i=new ri,r=new ri,a=new ri){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=qn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,g-p,w-v).normalize(),i[1].setComponents(c+a,f+h,g+p,w+v).normalize(),i[2].setComponents(c+o,f+u,g+x,w+M).normalize(),i[3].setComponents(c-o,f-u,g-x,w-M).normalize(),n)i[4].setComponents(l,d,m,_).normalize(),i[5].setComponents(c-l,f-d,g-m,w-_).normalize();else if(i[4].setComponents(c-l,f-d,g-m,w-_).normalize(),t===qn)i[5].setComponents(c+l,f+d,g+m,w+_).normalize();else if(t===Ur)i[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){Ls.center.set(0,0,0);let t=Xg.distanceTo(e.center);return Ls.radius=.7071067811865476+t,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Cl.x=i.normal.x>0?e.max.x:e.min.x,Cl.y=i.normal.y>0?e.max.y:e.min.y,Cl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fp=new Je,$l=class s{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];fp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new us),n[i].setFromProjectionMatrix(fp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new us),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var ds=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Jl=new F,jl=new F,pp=new Je,Fa=new ks,Pl=new Pn,wu=new F,mp=new F,Hs=class extends Bt{constructor(e=new pt,t=new ds){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Jl.fromBufferAttribute(t,i-1),jl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Jl.distanceTo(jl);e.setAttribute("lineDistance",new st(n,1))}else Ze("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(i),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;pp.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(pp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=Il(this,e,Fa,l,g,v,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Il(this,e,Fa,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Il(this,e,Fa,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Il(this,e,Fa,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Il(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if(Jl.fromBufferAttribute(o,i),jl.fromBufferAttribute(o,r),t.distanceSqToSegment(Jl,jl,wu,mp)>n)return;wu.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wu);if(!(c<e.near||c>e.far))return{distance:c,point:mp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var gp=new F,xp=new F,Gs=class extends Hs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)gp.fromBufferAttribute(t,i),xp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+gp.distanceTo(xp);e.setAttribute("lineDistance",new st(n,1))}else Ze("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ja=class extends Hs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Vr=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},vp=new Je,Fu=new ks,Ll=new Pn,Dl=new F,Vs=class extends Bt{constructor(e=new pt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(i),Ll.radius+=r,e.ray.intersectsSphere(Ll)===!1)return;vp.copy(i).invert(),Fu.copy(e.ray).applyMatrix4(vp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Dl.fromBufferAttribute(u,m),_p(Dl,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Dl.fromBufferAttribute(u,p),_p(Dl,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function _p(s,e,t,n,i,r,a){let o=Fu.distanceSqToPoint(s);if(o<t){let l=new F;Fu.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ja=class extends en{constructor(e=[],t=$s,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qa=class extends en{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends en{constructor(e,t,n=li,i,r,a,o=Ft,l=Ft,c,h=Gi,u=1){if(h!==Gi&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},eo=class extends oi{constructor(e,t=li,n=$s,i,r,a=Ft,o=Ft,l,c=Gi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},to=class extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yt=class s extends pt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2));function p(x,m,g,v,M,_,w,b,y,S,A){let R=_/y,L=w/S,N=_/2,H=w/2,C=b/2,P=y+1,D=S+1,k=0,q=0,B=new F;for(let W=0;W<D;W++){let $=W*L-H;for(let ve=0;ve<P;ve++){let te=ve*R-N;B[x]=te*v,B[m]=$*M,B[g]=C,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(ve/y),u.push(1-W/S),k+=1}}for(let W=0;W<S;W++)for(let $=0;$<y;$++){let ve=d+$+P*W,te=d+$+P*(W+1),G=d+($+1)+P*(W+1),oe=d+($+1)+P*W;l.push(ve,te,oe),l.push(te,G,oe),q+=6}o.addGroup(f,q,A),f+=q,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class s extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new F,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class s extends pt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new st(u,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(f,2));function v(){let _=new F,w=new F,b=0,y=(t-e)/n;for(let S=0;S<=r;S++){let A=[],R=S/r,L=R*(t-e)+e;for(let N=0;N<=i;N++){let H=N/i,C=H*l+o,P=Math.sin(C),D=Math.cos(C);w.x=L*P,w.y=-R*n+m,w.z=L*D,u.push(w.x,w.y,w.z),_.set(P,y,D).normalize(),d.push(_.x,_.y,_.z),f.push(H,1-R),A.push(p++)}x.push(A)}for(let S=0;S<i;S++)for(let A=0;A<r;A++){let R=x[A][S],L=x[A+1][S],N=x[A+1][S+1],H=x[A][S+1];(e>0||A!==0)&&(h.push(R,L,H),b+=3),(t>0||A!==r-1)&&(h.push(L,N,H),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){let w=p,b=new le,y=new F,S=0,A=_===!0?e:t,R=_===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let N=0;N<=i;N++){let C=N/i*l+o,P=Math.cos(C),D=Math.sin(C);y.x=A*D,y.y=m*R,y.z=A*P,u.push(y.x,y.y,y.z),d.push(0,R,0),b.x=P*.5+.5,b.y=D*.5*R+.5,f.push(b.x,b.y),p++}for(let N=0;N<i;N++){let H=w+N,C=L+N;_===!0?h.push(C,C+1,H):h.push(C+1,C,H),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},no=class s extends Bn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ql=class s extends pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new F,_=new F,w=new F;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],_),f(t[b+2],w),l(M,_,w,v)}function l(v,M,_,w){let b=w+1,y=[];for(let S=0;S<=b;S++){y[S]=[];let A=v.clone().lerp(_,S/b),R=M.clone().lerp(_,S/b),L=b-S;for(let N=0;N<=L;N++)N===0&&S===b?y[S][N]=A:y[S][N]=A.clone().lerp(R,N/L)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let R=Math.floor(A/2);A%2===0?(d(y[S][R+1]),d(y[S+1][R]),d(y[S][R])):(d(y[S][R+1]),d(y[S+1][R+1]),d(y[S+1][R]))}}function c(v){let M=new F;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new F;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(_,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],w=a[v+4],b=Math.max(M,_,w),y=Math.min(M,_,w);b>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=e[_+0],M.y=e[_+1],M.z=e[_+2]}function p(){let v=new F,M=new F,_=new F,w=new F,b=new le,y=new le,S=new le;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),b.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(v).add(M).add(_).divideScalar(3);let L=m(w);x(b,R+0,v,L),x(y,R+2,M,L),x(S,R+4,_,L)}}function x(v,M,_,w){w<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ze("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new le:new F);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,i=[],r=[],a=[],o=new F,l=new Je;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new F)}r[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ht(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ht(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends zn{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends Wr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Md(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var yp=new F,Mp=new F,Tu=new Md,Eu=new Md,Au=new Md,tc=class extends zn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new F){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Mp.subVectors(i[0],i[1]).add(i[0]),c=Mp);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(yp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=yp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Tu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Eu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Au.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Eu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Au.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Tu.calc(l),Eu.calc(l),Au.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new F().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Sp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function qg(s,e){let t=1-s;return t*t*e}function Yg(s,e){return 2*(1-s)*s*e}function Kg(s,e){return s*s*e}function ka(s,e,t,n){return qg(s,e)+Yg(s,t)+Kg(s,n)}function Zg(s,e){let t=1-s;return t*t*t*e}function $g(s,e){let t=1-s;return 3*t*t*s*e}function Jg(s,e){return 3*(1-s)*s*s*e}function jg(s,e){return s*s*s*e}function Ha(s,e,t,n,i){return Zg(s,e)+$g(s,t)+Jg(s,n)+jg(s,i)}var io=class extends zn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,i.x,r.x,a.x,o.x),Ha(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends zn{constructor(e=new F,t=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ha(e,i.x,r.x,a.x,o.x),Ha(e,i.y,r.y,a.y,o.y),Ha(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},so=class extends zn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends zn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends zn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,i.x,r.x,a.x),ka(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends zn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(ka(e,i.x,r.x,a.x),ka(e,i.y,r.y,a.y),ka(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ao=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Sp(o,l.x,c.x,h.x,u.x),Sp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},Uu=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:tc,CubicBezierCurve:io,CubicBezierCurve3:nc,EllipseCurve:Wr,LineCurve:so,LineCurve3:ic,QuadraticBezierCurve:ro,QuadraticBezierCurve3:sc,SplineCurve:ao}),rc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Uu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Uu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},oo=class extends rc{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new so(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new ro(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new io(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Wr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Xr=class extends oo{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new oo().fromJSON(i))}return this}};function Qg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=mm(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=sx(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return lo(r,a,t,o,l,c,0),a}function mm(s,e,t,n,i){let r;if(i===mx(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=bp(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=bp(a/n|0,s[a],s[a+1],r);return r&&qr(r,r.next)&&(ho(r),r=r.next),r}function Ws(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(qr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ho(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function lo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&cx(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?tx(s,n,i,r):ex(s)){e.push(l.i,s.i,c.i),ho(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=nx(Ws(s),e),lo(s,e,t,n,i,r,2)):a===2&&ix(s,e,t,n,i,r):lo(Ws(s),e,t,n,i,r,1);break}}}function ex(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Ua(i,o,r,l,a,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function tx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Gt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Ou(f,p,e,t,n),v=Ou(x,m,e,t,n),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Ua(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Ua(o,h,l,u,c,d,_.x,_.y)&&Gt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Ua(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==i&&_!==a&&Ua(o,h,l,u,c,d,_.x,_.y)&&Gt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function nx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!qr(n,i)&&xm(n,t,t.next,i)&&co(n,i)&&co(i,n)&&(e.push(n.i,t.i,i.i),ho(t),ho(t.next),t=s=i),t=t.next}while(t!==s);return Ws(t)}function ix(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&dx(a,o)){let l=vm(a,o);a=Ws(a,a.next),l=Ws(l,l.next),lo(a,e,t,n,i,r,0),lo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function sx(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=mm(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(ux(c))}i.sort(rx);for(let r=0;r<i.length;r++)t=ax(i[r],t);return t}function rx(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function ax(s,e){let t=ox(s,e);if(!t)return e;let n=vm(t,s);return Ws(n,n.next),Ws(t,t.next)}function ox(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(qr(s,t))return t;do{if(qr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&gm(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);co(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&lx(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function lx(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function cx(s,e,t,n){let i=s;do i.z===0&&(i.z=Ou(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,hx(i)}function hx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Ou(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function ux(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function gm(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Ua(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&gm(s,e,t,n,i,r,a,o)}function dx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fx(s,e)&&(co(s,e)&&co(e,s)&&px(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||qr(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function qr(s,e){return s.x===e.x&&s.y===e.y}function xm(s,e,t,n){let i=Fl(Gt(s,e,t)),r=Fl(Gt(s,e,n)),a=Fl(Gt(t,n,s)),o=Fl(Gt(t,n,e));return!!(i!==r&&a!==o||i===0&&Nl(s,t,e)||r===0&&Nl(s,n,e)||a===0&&Nl(t,s,n)||o===0&&Nl(t,e,n))}function Nl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Fl(s){return s>0?1:s<0?-1:0}function fx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&xm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function co(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function px(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function vm(s,e){let t=Bu(s.i,s.x,s.y),n=Bu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bp(s,e,t,n){let i=Bu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ho(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Bu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function mx(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var zu=class{static triangulate(e,t,n=2){return Qg(e,t,n)}},Ds=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];wp(e),Tp(n,e);let a=e.length;t.forEach(wp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Tp(n,t[l]);let o=zu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Tp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var uo=class s extends pt{constructor(e=new Xr([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new st(i,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:gx,M,_=!1,w,b,y,S;if(g){M=g.getSpacedPoints(h),_=!0,d=!1;let J=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,J),b=new F,y=new F,S=new F}d||(m=0,f=0,p=0,x=0);let A=o.extractPoints(c),R=A.shape,L=A.holes;if(!Ds.isClockWise(R)){R=R.reverse();for(let J=0,ge=L.length;J<ge;J++){let de=L[J];Ds.isClockWise(de)&&(L[J]=de.reverse())}}function H(J){let de=10000000000000001e-36,se=J[0];for(let xe=1;xe<=J.length;xe++){let ze=xe%J.length,Q=J[ze],Ae=Q.x-se.x,Re=Q.y-se.y,De=Ae*Ae+Re*Re,U=Math.max(Math.abs(Q.x),Math.abs(Q.y),Math.abs(se.x),Math.abs(se.y)),et=de*U*U;if(De<=et){J.splice(ze,1),xe--;continue}se=Q}}H(R),L.forEach(H);let C=L.length,P=R;for(let J=0;J<C;J++){let ge=L[J];R=R.concat(ge)}function D(J,ge,de){return ge||tt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ge,de)}let k=R.length;function q(J,ge,de){let se,xe,ze,Q=J.x-ge.x,Ae=J.y-ge.y,Re=de.x-J.x,De=de.y-J.y,U=Q*Q+Ae*Ae,et=Q*De-Ae*Re;if(Math.abs(et)>Number.EPSILON){let Ye=Math.sqrt(U),it=Math.sqrt(Re*Re+De*De),me=ge.x-Ae/Ye,ot=ge.y+Q/Ye,Ge=de.x-De/it,je=de.y+Re/it,I=((Ge-me)*De-(je-ot)*Re)/(Q*De-Ae*Re);se=me+Q*I-J.x,xe=ot+Ae*I-J.y;let T=se*se+xe*xe;if(T<=2)return new le(se,xe);ze=Math.sqrt(T/2)}else{let Ye=!1;Q>Number.EPSILON?Re>Number.EPSILON&&(Ye=!0):Q<-Number.EPSILON?Re<-Number.EPSILON&&(Ye=!0):Math.sign(Ae)===Math.sign(De)&&(Ye=!0),Ye?(se=-Ae,xe=Q,ze=Math.sqrt(U)):(se=Q,xe=Ae,ze=Math.sqrt(U/2))}return new le(se/ze,xe/ze)}let B=[];for(let J=0,ge=P.length,de=ge-1,se=J+1;J<ge;J++,de++,se++)de===ge&&(de=0),se===ge&&(se=0),B[J]=q(P[J],P[de],P[se]);let W=[],$,ve=B.concat();for(let J=0,ge=C;J<ge;J++){let de=L[J];$=[];for(let se=0,xe=de.length,ze=xe-1,Q=se+1;se<xe;se++,ze++,Q++)ze===xe&&(ze=0),Q===xe&&(Q=0),$[se]=q(de[se],de[ze],de[Q]);W.push($),ve=ve.concat($)}let te;if(m===0)te=Ds.triangulateShape(P,L);else{let J=[],ge=[];for(let de=0;de<m;de++){let se=de/m,xe=f*Math.cos(se*Math.PI/2),ze=p*Math.sin(se*Math.PI/2)+x;for(let Q=0,Ae=P.length;Q<Ae;Q++){let Re=D(P[Q],B[Q],ze);Me(Re.x,Re.y,-xe),se===0&&J.push(Re)}for(let Q=0,Ae=C;Q<Ae;Q++){let Re=L[Q];$=W[Q];let De=[];for(let U=0,et=Re.length;U<et;U++){let Ye=D(Re[U],$[U],ze);Me(Ye.x,Ye.y,-xe),se===0&&De.push(Ye)}se===0&&ge.push(De)}}te=Ds.triangulateShape(J,ge)}let G=te.length,oe=p+x;for(let J=0;J<k;J++){let ge=d?D(R[J],ve[J],oe):R[J];_?(y.copy(w.normals[0]).multiplyScalar(ge.x),b.copy(w.binormals[0]).multiplyScalar(ge.y),S.copy(M[0]).add(y).add(b),Me(S.x,S.y,S.z)):Me(ge.x,ge.y,0)}for(let J=1;J<=h;J++)for(let ge=0;ge<k;ge++){let de=d?D(R[ge],ve[ge],oe):R[ge];_?(y.copy(w.normals[J]).multiplyScalar(de.x),b.copy(w.binormals[J]).multiplyScalar(de.y),S.copy(M[J]).add(y).add(b),Me(S.x,S.y,S.z)):Me(de.x,de.y,u/h*J)}for(let J=m-1;J>=0;J--){let ge=J/m,de=f*Math.cos(ge*Math.PI/2),se=p*Math.sin(ge*Math.PI/2)+x;for(let xe=0,ze=P.length;xe<ze;xe++){let Q=D(P[xe],B[xe],se);Me(Q.x,Q.y,u+de)}for(let xe=0,ze=L.length;xe<ze;xe++){let Q=L[xe];$=W[xe];for(let Ae=0,Re=Q.length;Ae<Re;Ae++){let De=D(Q[Ae],$[Ae],se);_?Me(De.x,De.y+M[h-1].y,M[h-1].x+de):Me(De.x,De.y,u+de)}}}ae(),ce();function ae(){let J=i.length/3;if(d){let ge=0,de=k*ge;for(let se=0;se<G;se++){let xe=te[se];Fe(xe[2]+de,xe[1]+de,xe[0]+de)}ge=h+m*2,de=k*ge;for(let se=0;se<G;se++){let xe=te[se];Fe(xe[0]+de,xe[1]+de,xe[2]+de)}}else{for(let ge=0;ge<G;ge++){let de=te[ge];Fe(de[2],de[1],de[0])}for(let ge=0;ge<G;ge++){let de=te[ge];Fe(de[0]+k*h,de[1]+k*h,de[2]+k*h)}}n.addGroup(J,i.length/3-J,0)}function ce(){let J=i.length/3,ge=0;ne(P,ge),ge+=P.length;for(let de=0,se=L.length;de<se;de++){let xe=L[de];ne(xe,ge),ge+=xe.length}n.addGroup(J,i.length/3-J,1)}function ne(J,ge){let de=J.length;for(;--de>=0;){let se=de,xe=de-1;xe<0&&(xe=J.length-1);for(let ze=0,Q=h+m*2;ze<Q;ze++){let Ae=k*ze,Re=k*(ze+1),De=ge+se+Ae,U=ge+xe+Ae,et=ge+xe+Re,Ye=ge+se+Re;ue(De,U,et,Ye)}}}function Me(J,ge,de){l.push(J),l.push(ge),l.push(de)}function Fe(J,ge,de){Se(J),Se(ge),Se(de);let se=i.length/3,xe=v.generateTopUV(n,i,se-3,se-2,se-1);qe(xe[0]),qe(xe[1]),qe(xe[2])}function ue(J,ge,de,se){Se(J),Se(ge),Se(se),Se(ge),Se(de),Se(se);let xe=i.length/3,ze=v.generateSideWallUV(n,i,xe-6,xe-3,xe-2,xe-1);qe(ze[0]),qe(ze[1]),qe(ze[3]),qe(ze[1]),qe(ze[2]),qe(ze[3])}function Se(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function qe(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return xx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Uu[i.type]().fromJSON(i)),new s(n,e.options)}},gx={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(d,1-p),new le(x,1-g)]:[new le(o,1-l),new le(h,1-u),new le(f,1-p),new le(m,1-g)]}};function xx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var fo=class s extends Ql{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},po=class s extends pt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ht(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new F,d=new le,f=new F,p=new F,x=new F,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let M=n+v*h*i,_=Math.sin(M),w=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*_,u.y=e[b].y,u.z=e[b].x*w,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let y=l[3*b+0]*_,S=l[3*b+1],A=l[3*b+0]*w;c.push(y,S,A)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let _=M+v*e.length,w=_,b=_+e.length,y=_+e.length+1,S=_+1;r.push(w,b,S),r.push(y,S,b)}this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("uv",new st(o,2)),this.setAttribute("normal",new st(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Zt=class s extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(M,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var Yr=class s extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,_=a+M*o,w=e*Math.cos(_),b=Math.sqrt(e*e-w*w),y=0;g===0&&a===0?y=.5/t:g===n&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){let A=S/t,R=i+A*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=h[g][v+1],_=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(M,_,b),(g!==n-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new st(p,3)),this.setAttribute("normal",new st(x,3)),this.setAttribute("uv",new st(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mo=class s extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,_=(i+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function js(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Ep(i))i.isRenderTargetTexture?(Ze("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Ep(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function yn(s){let e={};for(let t=0;t<s.length;t++){let n=js(s[t]);for(let i in n)e[i]=n[i]}return e}function Ep(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function vx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Sd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Tn={clone:js,merge:yn},_x=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_x,this.fragmentShader=yx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=js(e.uniforms),this.uniformsGroups=vx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ne().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new rt().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ac=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ot=class extends Oe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ne(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ne(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ne(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ns('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var go=class extends vn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var oc=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lc=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Oa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Mx(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Ap(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function Sx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ti=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Du:r=e,o=2*t-n;break;case Nu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Du:a=e,l=2*n-t;break;case Nu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+_*a[u+w];return r}},hc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},uc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},dc=class extends Ti{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],_=e*d+p*2,w=h[_],b=h[_+1],y=wx(n,t,v,w,i);r[p]=_m(y,x,M,b,m)}return r}};function _m(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function bx(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function wx(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=_m(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=bx(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Oa(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fs:t=this.InterpolantFactoryMethodDiscrete;break;case Us:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case Iu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ze("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fs;case this.InterpolantFactoryMethodLinear:return Us;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Oa(this.settings)&&(Rp(this.settings.inTangents,e),Rp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Oa(this.settings)&&(Cp(this.settings.inTangents,e),Cp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&cg(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Oa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Rp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Cp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Us;var qi=class extends In{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Fs;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};xo.prototype.ValueTypeName="color";var Yi=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};Yi.prototype.ValueTypeName="number";var fc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ki=class extends In{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends In{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Fs;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends In{constructor(e,t,n,i){super(e,t,n,i)}};fs.prototype.ValueTypeName="vector";var vo=class{constructor(e="",t=-1,n=[],i=em){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Ex(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(In.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=Mx(l);l=Ap(l,1,h),c=Ap(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Yi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Tx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Yi;case"vector":case"vector2":case"vector3":case"vector4":return fs;case"color":return xo;case"quaternion":return Ki;case"bool":case"boolean":return qi;case"string":return Zi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Ex(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Tx(s.type);if(s.times===void 0){let n=[],i=[];Sx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Oa(s.settings)&&(t.settings={inTangents:hs(s.settings.inTangents,Float32Array),outTangents:hs(s.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Pp(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Pp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Pp(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ym=new pc,Yn=class{constructor(e){this.manager=e!==void 0?e:ym,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Yn.DEFAULT_MATERIAL_NAME="__DEFAULT";var zi={},ku=class extends Error{constructor(e,t){super(e),this.response=t}},$i=class extends Yn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(zi[e]!==void 0){zi[e].push({onLoad:t,onProgress:n,onError:i});return}zi[e]=[],zi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ze("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=zi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:_})=>{if(M)g.close();else{x+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,y=h.length;b<y;b++){let S=h[b];S.onProgress&&S.onProgress(w)}g.enqueue(_),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new ku(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);let h=zi[e];delete zi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete zi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,mc=class extends Yn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Pr.get(a);u===void 0&&(u=[],Pr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Or("img");function l(){h(),t&&t(this);let u=Pr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Pr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),yi.remove(`image:${e}`);let d=Pr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Pr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var _o=class extends Yn{constructor(e){super(e)}load(e,t,n,i){let r=new en,a=new mc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Xs=class extends Bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},yo=class extends Xs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ru=new Je,Ip=new F,Lp=new F,Kr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ip),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Ru.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ru,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Ur||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ru)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ul=new F,Ol=new xn,_i=new F,Mo=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ul,Ol,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ul,Ol,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ul,Ol,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},cs=new F,Dp=new le,Np=new le,Jt=class extends Mo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,t){return this.getViewBounds(e,Dp,Np),t.subVectors(Np,Dp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hu=class extends Kr{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Os*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ps=class extends Xs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Hu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Gu=class extends Kr{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0}},qs=class extends Xs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ji=class extends Mo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vu=class extends Kr{constructor(){super(new Ji(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ys=class extends Xs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Vu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var kn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Cu=new WeakMap,So=class extends Yn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ze("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ze("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Cu.has(a)===!0?(i&&i(Cu.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Cu.set(l,c),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ir=-90,Lr=1,ms=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Jt(Ir,Lr,e,t);i.layers=this.layers,this.add(i);let r=new Jt(Ir,Lr,e,t);r.layers=this.layers,this.add(r);let a=new Jt(Ir,Lr,e,t);a.layers=this.layers,this.add(a);let o=new Jt(Ir,Lr,e,t);o.layers=this.layers,this.add(o);let l=new Jt(Ir,Lr,e,t);l.layers=this.layers,this.add(l);let c=new Jt(Ir,Lr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gc=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},bo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Ax.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ax(){this._document.hidden===!1&&this.reset()}var bd="\\[\\]\\.:\\/",Rx=new RegExp("["+bd+"]","g"),wd="[^"+bd+"]",Cx="[^"+bd.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",wd),Ix=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wd),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wd),Nx=new RegExp("^"+Px+Ix+Lx+Dx+"$"),Fx=["material","materials","bones","map"],Wu=class{constructor(e,t,n){let i=n||It.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},It=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Fx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ze("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};It.Composite=Wu;It.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};It.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};It.prototype.GetterByBindingType=[It.prototype._getValue_direct,It.prototype._getValue_array,It.prototype._getValue_arrayElement,It.prototype._getValue_toArray];It.prototype.SetterByBindingTypeAndVersioning=[[It.prototype._setValue_direct,It.prototype._setValue_direct_setNeedsUpdate,It.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[It.prototype._setValue_array,It.prototype._setValue_array_setNeedsUpdate,It.prototype._setValue_array_setMatrixWorldNeedsUpdate],[It.prototype._setValue_arrayElement,It.prototype._setValue_arrayElement_setNeedsUpdate,It.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[It.prototype._setValue_fromArray,It.prototype._setValue_fromArray_setNeedsUpdate,It.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $S=new Float32Array(1);var Pd=class Pd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Pd.prototype.isMatrix2=!0;var Xu=Pd;function Td(s,e,t,n){let i=Ux(n);switch(t){case cd:return s*e;case Ec:return s*e/i.components*i.byteLength;case Ac:return s*e/i.components*i.byteLength;case xs:return s*e*2/i.components*i.byteLength;case Rc:return s*e*2/i.components*i.byteLength;case hd:return s*e*3/i.components*i.byteLength;case Dn:return s*e*4/i.components*i.byteLength;case Cc:return s*e*4/i.components*i.byteLength;case Ao:case Ro:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Dc:return Math.max(s,16)*Math.max(e,8)/4;case Pc:case Lc:return Math.max(s,8)*Math.max(e,8)/2;case Nc:case Fc:case Oc:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Uc:case Io:case zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Gc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Jc:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case eh:case th:case nh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ih:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Lo:case rh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ux(s){switch(s){case _n:case rd:return{byteLength:1,components:1};case jr:case ad:case Vt:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case li:case bc:case Hn:return{byteLength:4,components:1};case od:case ld:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ze("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Gm(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Bx(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kx=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$x=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,jx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Qx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,lv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,hv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,uv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",mv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,xv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ev=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Pv=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Iv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Uv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ov=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,zv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Hv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Kv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$v=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,t_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,i_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,s_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,l_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,p_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,M_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,S_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,b_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,E_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,R_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,I_=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,L_=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,D_=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,O_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,X_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,q_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Y_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,J_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Q_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ey=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ty=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ny=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ry=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ay=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ly=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,cy=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,fy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,py=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,my=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ut={alphahash_fragment:zx,alphahash_pars_fragment:kx,alphamap_fragment:Hx,alphamap_pars_fragment:Gx,alphatest_fragment:Vx,alphatest_pars_fragment:Wx,aomap_fragment:Xx,aomap_pars_fragment:qx,batching_pars_vertex:Yx,batching_vertex:Kx,begin_vertex:Zx,beginnormal_vertex:$x,bsdfs:Jx,iridescence_fragment:jx,bumpmap_pars_fragment:Qx,clipping_planes_fragment:ev,clipping_planes_pars_fragment:tv,clipping_planes_pars_vertex:nv,clipping_planes_vertex:iv,color_fragment:sv,color_pars_fragment:rv,color_pars_vertex:av,color_vertex:ov,common:lv,defaultnormal_vertex:cv,displacementmap_pars_vertex:hv,displacementmap_vertex:uv,emissivemap_fragment:dv,emissivemap_pars_fragment:fv,colorspace_fragment:pv,colorspace_pars_fragment:mv,envmap_fragment:gv,envmap_common_pars_fragment:xv,envmap_pars_fragment:vv,envmap_pars_vertex:_v,envmap_physical_pars_fragment:Pv,envmap_vertex:yv,fog_vertex:Mv,fog_pars_vertex:Sv,fog_fragment:bv,fog_pars_fragment:wv,gradientmap_pars_fragment:Tv,lightmap_pars_fragment:Ev,lights_lambert_fragment:Av,lights_lambert_pars_fragment:Rv,lights_pars_begin:Cv,lights_toon_fragment:Iv,lights_toon_pars_fragment:Lv,lights_phong_fragment:Dv,lights_phong_pars_fragment:Nv,lights_physical_fragment:Fv,lights_physical_pars_fragment:Uv,lights_fragment_begin:Ov,lights_fragment_maps:Bv,lights_fragment_end:zv,lightprobes_pars_fragment:kv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Vv,logdepthbuf_vertex:Wv,map_fragment:Xv,map_pars_fragment:qv,map_particle_fragment:Yv,map_particle_pars_fragment:Kv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:$v,morphinstance_vertex:Jv,morphcolor_vertex:jv,morphnormal_vertex:Qv,morphtarget_pars_vertex:e_,morphtarget_vertex:t_,normal_fragment_begin:n_,normal_fragment_maps:i_,normal_pars_fragment:s_,normal_pars_vertex:r_,normal_vertex:a_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:l_,clearcoat_normal_fragment_maps:c_,clearcoat_pars_fragment:h_,iridescence_pars_fragment:u_,opaque_fragment:d_,packing:f_,premultiplied_alpha_fragment:p_,project_vertex:m_,dithering_fragment:g_,dithering_pars_fragment:x_,roughnessmap_fragment:v_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:y_,shadowmap_pars_vertex:M_,shadowmap_vertex:S_,shadowmask_pars_fragment:b_,skinbase_vertex:w_,skinning_pars_vertex:T_,skinning_vertex:E_,skinnormal_vertex:A_,specularmap_fragment:R_,specularmap_pars_fragment:C_,tonemapping_fragment:P_,tonemapping_pars_fragment:I_,transmission_fragment:L_,transmission_pars_fragment:D_,uv_pars_fragment:N_,uv_pars_vertex:F_,uv_vertex:U_,worldpos_vertex:O_,background_vert:B_,background_frag:z_,backgroundCube_vert:k_,backgroundCube_frag:H_,cube_vert:G_,cube_frag:V_,depth_vert:W_,depth_frag:X_,distance_vert:q_,distance_frag:Y_,equirect_vert:K_,equirect_frag:Z_,linedashed_vert:$_,linedashed_frag:J_,meshbasic_vert:j_,meshbasic_frag:Q_,meshlambert_vert:ey,meshlambert_frag:ty,meshmatcap_vert:ny,meshmatcap_frag:iy,meshnormal_vert:sy,meshnormal_frag:ry,meshphong_vert:ay,meshphong_frag:oy,meshphysical_vert:ly,meshphysical_frag:cy,meshtoon_vert:hy,meshtoon_frag:uy,points_vert:dy,points_frag:fy,shadow_vert:py,shadow_frag:my,sprite_vert:gy,sprite_frag:xy},Be={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Ri={basic:{uniforms:yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:yn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:yn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ne(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:yn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:yn([Be.points,Be.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:yn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:yn([Be.common,Be.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:yn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:yn([Be.sprite,Be.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:yn([Be.common,Be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:yn([Be.lights,Be.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};Ri.physical={uniforms:yn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new rt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var oh={r:0,b:0,g:0},vy=new Je,Vm=new rt;Vm.set(-1,0,0,0,1,0,0,0,1);function _y(s,e,t,n,i,r){let a=new Ne(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=e.get(M,_)}return M}function p(v){let M=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new we(new yt(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:js(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vm),c.material.toneMapped=lt.getTransfer(_.colorSpace)!==wt,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new we(new Zt(2,2),new At({name:"BackgroundMaterial",uniforms:js(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(_.colorSpace)!==wt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(oh,Sd(s)),t.buffers.color.setClear(oh.r,oh.g,oh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function yy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(L,N,H,C,P){let D=!1,k=u(L,C,H,N);r!==k&&(r=k,c(r.object)),D=f(L,C,H,P),D&&p(L,C,H,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,_(L,N,H,C),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return s.createVertexArray()}function c(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,N,H,C){let P=C.wireframe===!0,D=n[N.id];D===void 0&&(D={},n[N.id]=D);let k=L.isInstancedMesh===!0?L.id:0,q=D[k];q===void 0&&(q={},D[k]=q);let B=q[H.id];B===void 0&&(B={},q[H.id]=B);let W=B[P];return W===void 0&&(W=d(l()),B[P]=W),W}function d(L){let N=[],H=[],C=[];for(let P=0;P<t;P++)N[P]=0,H[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,N,H,C){let P=r.attributes,D=N.attributes,k=0,q=H.getAttributes();for(let B in q)if(q[B].location>=0){let $=P[B],ve=D[B];if(ve===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&(ve=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&(ve=L.instanceColor)),$===void 0||$.attribute!==ve||ve&&$.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function p(L,N,H,C){let P={},D=N.attributes,k=0,q=H.getAttributes();for(let B in q)if(q[B].location>=0){let $=D[B];$===void 0&&(B==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),B==="instanceColor"&&L.instanceColor&&($=L.instanceColor));let ve={};ve.attribute=$,$&&$.data&&(ve.data=$.data),P[B]=ve,k++}r.attributes=P,r.attributesNum=k,r.index=C}function x(){let L=r.newAttributes;for(let N=0,H=L.length;N<H;N++)L[N]=0}function m(L){g(L,0)}function g(L,N){let H=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;H[L]=1,C[L]===0&&(s.enableVertexAttribArray(L),C[L]=1),P[L]!==N&&(s.vertexAttribDivisor(L,N),P[L]=N)}function v(){let L=r.newAttributes,N=r.enabledAttributes;for(let H=0,C=N.length;H<C;H++)N[H]!==L[H]&&(s.disableVertexAttribArray(H),N[H]=0)}function M(L,N,H,C,P,D,k){k===!0?s.vertexAttribIPointer(L,N,H,P,D):s.vertexAttribPointer(L,N,H,C,P,D)}function _(L,N,H,C){x();let P=C.attributes,D=H.getAttributes(),k=N.defaultAttributeValues;for(let q in D){let B=D[q];if(B.location>=0){let W=P[q];if(W===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let $=W.normalized,ve=W.itemSize,te=e.get(W);if(te===void 0)continue;let G=te.buffer,oe=te.type,ae=te.bytesPerElement,ce=oe===s.INT||oe===s.UNSIGNED_INT||W.gpuType===bc;if(W.isInterleavedBufferAttribute){let ne=W.data,Me=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Fe=W.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let ue=0;ue<B.locationSize;ue++)g(B.location+ue,ne.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);s.bindBuffer(s.ARRAY_BUFFER,G);for(let ue=0;ue<B.locationSize;ue++)M(B.location+ue,ve/B.locationSize,oe,$,Me*ae,(Fe+ve/B.locationSize*ue)*ae,ce)}else{if(W.isInstancedBufferAttribute){for(let ne=0;ne<B.locationSize;ne++)g(B.location+ne,W.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ne=0;ne<B.locationSize;ne++)m(B.location+ne);s.bindBuffer(s.ARRAY_BUFFER,G);for(let ne=0;ne<B.locationSize;ne++)M(B.location+ne,ve/B.locationSize,oe,$,ve*ae,ve/B.locationSize*ne*ae,ce)}}else if(k!==void 0){let $=k[q];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(B.location,$);break;case 3:s.vertexAttrib3fv(B.location,$);break;case 4:s.vertexAttrib4fv(B.location,$);break;default:s.vertexAttrib1fv(B.location,$)}}}}v()}function w(){A();for(let L in n){let N=n[L];for(let H in N){let C=N[H];for(let P in C){let D=C[P];for(let k in D)h(D[k].object),delete D[k];delete C[P]}}delete n[L]}}function b(L){if(n[L.id]===void 0)return;let N=n[L.id];for(let H in N){let C=N[H];for(let P in C){let D=C[P];for(let k in D)h(D[k].object),delete D[k];delete C[P]}}delete n[L.id]}function y(L){for(let N in n){let H=n[N];for(let C in H){let P=H[C];if(P[L.id]===void 0)continue;let D=P[L.id];for(let k in D)h(D[k].object),delete D[k];delete P[L.id]}}}function S(L){for(let N in n){let H=n[N],C=L.isInstancedMesh===!0?L.id:0,P=H[C];if(P!==void 0){for(let D in P){let k=P[D];for(let q in k)h(k[q].object),delete k[q];delete P[D]}delete H[C],Object.keys(H).length===0&&delete n[N]}}}function A(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function My(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Dn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==_n&&y!==Hn&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ze("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ze("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ze("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:b}}function by(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ri,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let w=0;w!==M;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Qs=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ja(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new yt(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:on});r.uniforms.tEquirect.value=t;let a=new we(i,r),o=t.minFilter;return t.minFilter===Ln&&(t.minFilter=jt),new ms(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},Mm=256,wy=3,Ty=20,Wm=256,Xm=16,Ey=3,Ay=new F,Ry=new Ne,ta=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ms(1,10,null),this._boxMesh=new we(new yt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Ay}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Ry));let m=new ms(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Mm,vd(e))}_fromTexture(e,t){e.mapping===$s||e.mapping===$r?this._setSize(e.image.length===0?Mm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sm(e,!1,!1),n=Math.log2(e)-wy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===$s||e.mapping===$r?(this._cubemapMaterial===null&&(this._cubemapMaterial=wm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=bm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cy(),this._integrationMaterial=Py());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Xm);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-Ey)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Wm*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Iy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function Sm(s,e,t){return new Qs(s,{minFilter:Ln,generateMipmaps:e,type:Vt,colorSpace:Qt,depthBuffer:t})}function Oo(s,e,t){return new At({name:s,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:tn,blending:on,depthTest:!1,depthWrite:!1})}function Cy(){return Oo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Wm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Py(){return Oo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Iy(){return Oo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ty}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function bm(){return Oo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function wm(){return Oo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ly(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===yc||f===Mc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Qs(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===yc||f===Mc,x=f===$s||f===$r;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ta(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ta(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===yc?d.mapping=$s:f===Mc&&(d.mapping=$r),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Dy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Ns("WebGLRenderer: "+n+" extension not supported."),i}}}function Ny(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Ka:Ya,_=new M(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,A=0;S<v;S+=3){let R=y[S+0],L=y[S+1],N=y[S+2];w[A++]=R,w[A++]=L,w[A++]=L,w[A++]=N,w[A++]=N,w[A++]=R}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let A=y+0,R=y+1,L=y+2;w[S++]=A,w[S++]=R,w[S++]=R,w[S++]=L,w[S++]=L,w[S++]=A}}_.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Fy(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Uy(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Oy(s,e,t){let n=new WeakMap,i=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*u),y=new Wa(b,_,w,u);y.type=Hn,y.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let L=m[R],N=g[R],H=v[R],C=_*w*4*R;for(let P=0;P<L.count;P++){let D=P*S;f===!0&&(i.fromBufferAttribute(L,P),b[C+D+0]=i.x,b[C+D+1]=i.y,b[C+D+2]=i.z,b[C+D+3]=0),p===!0&&(i.fromBufferAttribute(N,P),b[C+D+4]=i.x,b[C+D+5]=i.y,b[C+D+6]=i.z,b[C+D+7]=0),x===!0&&(i.fromBufferAttribute(H,P),b[C+D+8]=i.x,b[C+D+9]=i.y,b[C+D+10]=i.z,b[C+D+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new le(_,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function By(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var zy={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[ed]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[nd]:"AGX_TONE_MAPPING",[id]:"NEUTRAL_TONE_MAPPING",[td]:"CUSTOM_TONE_MAPPING"};function ky(s,e,t,n,i,r){let a=new zt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new pt;h.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new st([0,2,0,0,2,0],2));let u=new ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new we(h,u),f=new Ji(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let y=0;y<M.length;y++){let S=M[y];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let b=a.width,y=a.height;M.length>0&&o===null&&(o=new zt(b,y,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new zt(b,y,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&M.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new oi(b,y),r===!0&&(c.format=ci,c.type=ji)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(b,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===$n&&M.length===0)return!1;if(v=b,b!==null){let y=b.width,S=b.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=$n,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=g,m=!0;let y=a,S=o;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(w,S,y,b),R.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},lt.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let A=zy[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var qm=new en,Ym=new oi(1,1),Km=new eo(1),Zm=new Wa,$m=new Zl,Jm=new ja,Tm=[],Em=[],Am=new Float32Array(16),Rm=new Float32Array(9),Cm=new Float32Array(4);function na(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Tm[i];if(r===void 0&&(r=new Float32Array(i),Tm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function hh(s,e){let t=Em[e];t===void 0&&(t=new Int32Array(e),Em[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Hy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function Vy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function Wy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function Xy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Cm.set(n),s.uniformMatrix2fv(this.addr,!1,Cm),sn(t,n)}}function qy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Rm.set(n),s.uniformMatrix3fv(this.addr,!1,Rm),sn(t,n)}}function Yy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;Am.set(n),s.uniformMatrix4fv(this.addr,!1,Am),sn(t,n)}}function Ky(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function $y(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function Jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function jy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function eM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function tM(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function uh(s){return s.version===0&&(s.compareFunction=pd,s.needsUpdate=!0),s}function nM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uh(Ym):r=qm,t.setTexture2D(e||r,i)}function iM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$m,i)}function sM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uh(Km):r=Jm,t.setTextureCube(e||r,i)}function rM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zm,i)}function aM(s){switch(s){case 5126:return Hy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Yy;case 5124:case 35670:return Ky;case 35667:case 35671:return Zy;case 35668:case 35672:return $y;case 35669:case 35673:return Jy;case 5125:return jy;case 36294:return Qy;case 36295:return eM;case 36296:return tM;case 35678:case 36198:case 36298:case 36306:case 35682:return nM;case 35679:case 36299:case 36307:return iM;case 35680:case 36300:case 36308:case 36293:return sM;case 36289:case 36303:case 36311:case 36292:return rM}}function oM(s,e){s.uniform1fv(this.addr,e)}function lM(s,e){let t=na(e,this.size,2);s.uniform2fv(this.addr,t)}function cM(s,e){let t=na(e,this.size,3);s.uniform3fv(this.addr,t)}function hM(s,e){let t=na(e,this.size,4);s.uniform4fv(this.addr,t)}function uM(s,e){let t=na(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function dM(s,e){let t=na(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function fM(s,e){let t=na(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function pM(s,e){s.uniform1iv(this.addr,e)}function mM(s,e){s.uniform2iv(this.addr,e)}function gM(s,e){s.uniform3iv(this.addr,e)}function xM(s,e){s.uniform4iv(this.addr,e)}function vM(s,e){s.uniform1uiv(this.addr,e)}function _M(s,e){s.uniform2uiv(this.addr,e)}function yM(s,e){s.uniform3uiv(this.addr,e)}function MM(s,e){s.uniform4uiv(this.addr,e)}function SM(s,e,t){let n=this.cache,i=e.length,r=hh(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=uh(Ym):a=qm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function bM(s,e,t){let n=this.cache,i=e.length,r=hh(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||$m,r[a])}function wM(s,e,t){let n=this.cache,i=e.length,r=hh(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=uh(Km):a=Jm;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function TM(s,e,t){let n=this.cache,i=e.length,r=hh(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Zm,r[a])}function EM(s){switch(s){case 5126:return oM;case 35664:return lM;case 35665:return cM;case 35666:return hM;case 35674:return uM;case 35675:return dM;case 35676:return fM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return xM;case 5125:return vM;case 36294:return _M;case 36295:return yM;case 36296:return MM;case 35678:case 36198:case 36298:case 36306:case 35682:return SM;case 35679:case 36299:case 36307:return bM;case 35680:case 36300:case 36308:case 36293:return wM;case 36289:case 36303:case 36311:case 36292:return TM}}var Dd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=aM(t.type)}},Nd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EM(t.type)}},Fd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Id=/(\w+)(\])?(\[|\.)?/g;function Pm(s,e){s.seq.push(e),s.map[e.id]=e}function AM(s,e,t){let n=s.name,i=n.length;for(Id.lastIndex=0;;){let r=Id.exec(n),a=Id.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Pm(t,c===void 0?new Dd(o,s,e):new Nd(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Fd(o),Pm(t,u)),t=u}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);AM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Im(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var RM=37297,CM=0;function PM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Lm=new rt;function IM(s){lt._getMatrix(Lm,lt.workingColorSpace,s);let e=`mat3( ${Lm.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(s)){case Ga:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ze("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+PM(s.getShaderSource(e),o)}else return r}function LM(s,e){let t=IM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var DM={[ju]:"Linear",[Qu]:"Reinhard",[ed]:"Cineon",[Eo]:"ACESFilmic",[nd]:"AgX",[id]:"Neutral",[td]:"Custom"};function NM(s,e){let t=DM[e];return t===void 0?(Ze("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lh=new F;function FM(){lt.getLuminanceCoefficients(lh);let s=lh.x.toFixed(4),e=lh.y.toFixed(4),t=lh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function OM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function BM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Uo(s){return s!==""}function Nm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Fm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(s){return s.replace(zM,kM)}function kM(s,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ud(t)}var HM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Um(s){return s.replace(HM,GM)}function GM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Om(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var VM={[Ks]:"SHADOWMAP_TYPE_PCF",[Zr]:"SHADOWMAP_TYPE_VSM"};function WM(s){return VM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var XM={[$r]:"ENVMAP_MODE_REFRACTION"};function qM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":XM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var YM={[Ju]:"ENVMAP_BLENDING_MULTIPLY",[Jp]:"ENVMAP_BLENDING_MIX",[jp]:"ENVMAP_BLENDING_ADD"};function KM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":YM[s.combine]||"ENVMAP_BLENDING_NONE"}function ZM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=WM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=qM(t),u=KM(t),d=UM(t),f=OM(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),m.length>0&&(m+=`
`)):(x=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),m=[Om(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?ut.tonemapping_pars_fragment:"",t.toneMapping!==$n?NM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,LM("linearToOutputTexel",t.outputColorSpace),FM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),a=Ud(a),a=Nm(a,t),a=Fm(a,t),o=Ud(o),o=Nm(o,t),o=Fm(o,t),a=Um(a),o=Um(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=Im(i,i.VERTEX_SHADER,v),w=Im(i,i.FRAGMENT_SHADER,M);i.attachShader(p,_),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(R){if(s.debug.checkShaderErrors){let L=i.getProgramInfoLog(p)||"",N=i.getShaderInfoLog(_)||"",H=i.getShaderInfoLog(w)||"",C=L.trim(),P=N.trim(),D=H.trim(),k=!0,q=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,_,w);else{let B=Dm(i,_,"vertex"),W=Dm(i,w,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+B+`
`+W)}else C!==""?Ze("WebGLProgram: Program Info Log:",C):(P===""||D==="")&&(q=!1);q&&(R.diagnostics={runnable:k,programLog:C,vertexShader:{log:P,prefix:x},fragmentShader:{log:D,prefix:m}})}i.deleteShader(_),i.deleteShader(w),y=new ea(i,p),S=BM(i,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,RM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var $M=0,Od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Bd(e),t.set(e,n)),n}},Bd=class{constructor(e){this.id=$M++,this.code=e,this.usedTimes=0}};function JM(s){return s===xs||s===Io||s===Lo}function jM(s,e,t,n,i,r){let a=new Xa,o=new Od,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,A,R,L,N){let H=R.fog,C=L.geometry,P=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,D=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=e.get(y.envMap||P,D),q=d[y.type],B=n.precision;y.precision!==null&&(B=n.getMaxPrecision(y.precision),B!==y.precision&&Ze("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=W!==void 0?W.length:0,ve=0;C.morphAttributes.position!==void 0&&(ve=1),C.morphAttributes.normal!==void 0&&(ve=2),C.morphAttributes.color!==void 0&&(ve=3);let te,G,oe,ae;if(q){let Ie=Ri[q];te=Ie.vertexShader,G=Ie.fragmentShader}else{te=y.vertexShader,G=y.fragmentShader;let Ie=o.getVertexShaderStage(y),ct=o.getFragmentShaderStage(y);o.update(y,Ie,ct),oe=Ie.id,ae=ct.id}let ce=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),Me=L.isInstancedMesh===!0,Fe=L.isBatchedMesh===!0,ue=!!y.map,Se=!!y.matcap,qe=!!k,J=qe&&k.isPMREMTexture===!0,ge=!!y.aoMap,de=!!y.lightMap,se=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,ze=!!y.displacementMap,Q=!!y.emissiveMap,Ae=!!y.metalnessMap,Re=!!y.roughnessMap,De=y.anisotropy>0,U=y.clearcoat>0,et=y.diffuseRoughness>0,Ye=y.dispersion>0,it=y.retroreflectivity>0,me=y.iridescence>0,ot=y.sheen>0,Ge=y.transmission>0,je=De&&!!y.anisotropyMap,I=U&&!!y.clearcoatMap,T=U&&!!y.clearcoatNormalMap,Y=U&&!!y.clearcoatRoughnessMap,ye=et&&!!y.diffuseRoughnessMap,he=me&&!!y.iridescenceMap,be=me&&!!y.iridescenceThicknessMap,Ee=ot&&!!y.sheenColorMap,ee=ot&&!!y.sheenRoughnessMap,ie=!!y.specularMap,Te=!!y.specularColorMap,z=!!y.specularIntensityMap,X=Ge&&!!y.transmissionMap,O=Ge&&!!y.thicknessMap,pe=!!y.gradientMap,fe=!!y.alphaMap,re=y.alphaTest>0,ke=!!y.alphaHash,$e=!!y.extensions,_e=$n;y.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_e=s.toneMapping);let Ke=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Qe={shaderID:q,shaderType:y.type,shaderName:y.name,vertexShader:te,fragmentShader:G,defines:y.defines,customVertexShaderID:oe,customFragmentShaderID:ae,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:Fe,batchingColor:Fe&&L._colorsTexture!==null,instancing:Me,instancingColor:Me&&L.instanceColor!==null,instancingMorph:Me&&L.morphTexture!==null,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ue,matcap:Se,envMap:qe,envMapMode:qe&&k.mapping,envMapPMREM:J,envMapMaxLod:J?Ke.length-1:null,envMapSize:J?Ke[0].width:null,aoMap:ge,lightMap:de,bumpMap:se,normalMap:xe,displacementMap:ze,emissiveMap:Q,normalMapObjectSpace:xe&&y.normalMapType===nm,normalMapTangentSpace:xe&&y.normalMapType===No,packedNormalMap:xe&&y.normalMapType===No&&JM(y.normalMap.format),metalnessMap:Ae,roughnessMap:Re,anisotropy:De,anisotropyMap:je,clearcoat:U,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:et,diffuseRoughnessMap:ye,dispersion:Ye,retroreflection:it,iridescence:me,iridescenceMap:he,iridescenceThicknessMap:be,sheen:ot,sheenColorMap:Ee,sheenRoughnessMap:ee,specularMap:ie,specularColorMap:Te,specularIntensityMap:z,transmission:Ge,transmissionMap:X,thicknessMap:O,gradientMap:pe,opaque:y.transparent===!1&&y.blending===gs&&y.alphaToCoverage===!1,alphaMap:fe,alphaTest:re,alphaHash:ke,combine:y.combine,mapUv:ue&&f(y.map.channel),aoMapUv:ge&&f(y.aoMap.channel),lightMapUv:de&&f(y.lightMap.channel),bumpMapUv:se&&f(y.bumpMap.channel),normalMapUv:xe&&f(y.normalMap.channel),displacementMapUv:ze&&f(y.displacementMap.channel),emissiveMapUv:Q&&f(y.emissiveMap.channel),metalnessMapUv:Ae&&f(y.metalnessMap.channel),roughnessMapUv:Re&&f(y.roughnessMap.channel),anisotropyMapUv:je&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(y.sheenRoughnessMap.channel),specularMapUv:ie&&f(y.specularMap.channel),specularColorMapUv:Te&&f(y.specularColorMap.channel),specularIntensityMapUv:z&&f(y.specularIntensityMap.channel),transmissionMapUv:X&&f(y.transmissionMap.channel),thicknessMapUv:O&&f(y.thicknessMap.channel),alphaMapUv:fe&&f(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(xe||De),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(ue||fe),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ve,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:N.filter(Ie=>Ie.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:ue&&y.map.isVideoTexture===!0&&lt.getTransfer(y.map.colorSpace)===wt,decodeVideoTextureEmissive:Q&&y.emissiveMap.isVideoTexture===!0&&lt.getTransfer(y.emissiveMap.colorSpace)===wt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===kt,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$e&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&y.extensions.multiDraw===!0||Fe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=d[y.type],A;if(S){let R=Ri[S];A=Tn.clone(R.uniforms)}else A=y.uniforms;return A}function M(y,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new ZM(s,S,y,i),c.push(A),h.set(S,A)),A}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function QM(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function e1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Bm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||e1),n.length>1&&n.sort(f||Bm),i.length>1&&i.sort(f||Bm)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function t1(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new zm,s.set(n,[a])):i>=r.length?(a=new zm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function n1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ne};break;case"SpotLight":t={position:new F,direction:new F,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new F,halfWidth:new F,halfHeight:new F};break}return s[e.id]=t,t}}}function i1(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var s1=0;function r1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function a1(s){let e=new n1,t=i1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new F);let i=new F,r=new Je,a=new Je;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)n.probe[N].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,w=0,b=0,y=0,S=0,A=0,R=0;c.sort(r1);for(let N=0,H=c.length;N<H;N++){let C=c[N],P=C.color,D=C.intensity,k=C.distance,q=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xs?q=C.shadow.map.texture:q=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*D,u+=P.g*D,d+=P.b*D;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],D);R++}else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=q;let ve=W.getViewportCount();for(let te=0;te<ve;te++)n.sunShadowMatrix[x+te]=W.getMatrix(te),n.sunShadowCascade[x+te]=W._cascadeData[te];x+=ve,p++}n.sun[f]=B,f++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(P).multiplyScalar(D),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;let W=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=W.matrix,C.castShadow){let $=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=q,y++}v++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(P).multiplyScalar(D),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=B,M++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let W=C.shadow,$=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(D),B.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[_]=B,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let L=n.hash;(L.sunLength!==f||L.directionalLength!==m||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==M||L.hemiLength!==_||L.numSunShadows!==p||L.numDirectionalShadows!==w||L.numPointShadows!==b||L.numSpotShadows!==y||L.numSpotMaps!==S||L.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.sunLength=f,L.directionalLength=m,L.pointLength=g,L.spotLength=v,L.rectAreaLength=M,L.hemiLength=_,L.numSunShadows=p,L.numDirectionalShadows=w,L.numPointShadows=b,L.numSpotShadows=y,L.numSpotMaps=S,L.numLightProbes=R,n.version=s1++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function km(s){let e=new a1(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function o1(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new km(s),e.set(i,[o])):r>=a.length?(o=new km(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var l1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,h1=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],u1=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hm=new Je,Fo=new F,Ld=new F;function d1(s,e,t){let n=new us,i=new le,r=new le,a=new Et,o=new oc,l=new lc,c={},h=t.maxTextureSize,u={[Ei]:tn,[tn]:Ei,[kt]:kt},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:l1,fragmentShader:c1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new pt;p.setAttribute("position",new gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===vc&&(Ze("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),N=s.state;N.setBlending(on),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let H=g!==this.type;H&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=b.length;C<P;C++){let D=b[C],k=D.shadow;if(k===void 0){Ze("WebGLShadowMap:",D,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let q=k.getFrameExtents();i.multiply(q),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||H===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Zr){if(D.isPointLight){Ze("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zt(i.x,i.y,{format:xs,type:Vt,minFilter:jt,magFilter:jt,generateMipmaps:!1}),k.map.texture.name=D.name+".shadowMap",k.map.depthTexture=new oi(i.x,i.y,Hn),k.map.depthTexture.name=D.name+".shadowMapDepth",k.map.depthTexture.format=Gi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ft,k.map.depthTexture.magFilter=Ft}else D.isPointLight?(k.map=new Qs(i.x),k.map.depthTexture=new eo(i.x,li)):(k.map=new zt(i.x,i.y),k.map.depthTexture=new oi(i.x,i.y,li)),k.map.depthTexture.name=D.name+".shadowMap",k.map.depthTexture.format=Gi,this.type===Ks?(k.map.depthTexture.compareFunction=B?fd:dd,k.map.depthTexture.minFilter=jt,k.map.depthTexture.magFilter=jt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ft,k.map.depthTexture.magFilter=Ft);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();D.isPointLight!==!0&&k.updateMatrices(D,S);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ve=0;ve<W;ve++){let te=k.getCamera(ve);if(D.isPointLight){let G=k.camera,oe=k.matrix,ae=D.distance||G.far;ae!==G.far&&(G.far=ae,G.updateProjectionMatrix()),Fo.setFromMatrixPosition(D.matrixWorld),G.position.copy(Fo),Ld.copy(G.position),Ld.add(h1[ve]),G.up.copy(u1[ve]),G.lookAt(Ld),G.updateMatrixWorld(),oe.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Hm.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Hm,G.coordinateSystem,G.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ve),s.clear();else{ve===0&&(s.setRenderTarget(k.map),s.clear());let G=k.getViewport(ve);a.set(r.x*G.x,r.y*G.y,r.x*G.z,r.y*G.w),N.viewport(a)}n=k.getFrustum(ve),_(y,S,te,D,$,this.type)}k.isPointLightShadow!==!0&&this.type===Zr&&v(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,R,L)};function v(b,y){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new zt(i.x,i.y,{format:xs,type:Vt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,S,f,x,null)}function M(b,y,S,A){let R=null,L=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)R=L;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let N=R.uuid,H=y.uuid,C=c[N];C===void 0&&(C={},c[N]=C);let P=C[H];P===void 0&&(P=R.clone(),C[H]=P,y.addEventListener("dispose",w)),R=P}if(R.visible=y.visible,R.wireframe=y.wireframe,A===Zr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=s.properties.get(R);N.light=S}return R}function _(b,y,S,A,R,L){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Zr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let C=e.update(b),P=b.material;if(Array.isArray(P)){let D=C.groups;for(let k=0,q=D.length;k<q;k++){let B=D[k],W=P[B.materialIndex];if(W&&W.visible){let $=M(b,W,A,L);b.onBeforeShadow(s,b,y,S,C,$,B),s.renderBufferDirect(S,null,C,$,b,B),b.onAfterShadow(s,b,y,S,C,$,B)}}}else if(P.visible){let D=M(b,P,A,L);b.onBeforeShadow(s,b,y,S,C,D,null),s.renderBufferDirect(S,null,C,D,b,null),b.onAfterShadow(s,b,y,S,C,D,null)}}let H=b.children;for(let C=0,P=H.length;C<P;C++)_(H[C],y,S,A,R,L)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function f1(s,e){function t(){let z=!1,X=new Et,O=null,pe=new Et(0,0,0,0);return{setMask:function(fe){O!==fe&&!z&&(s.colorMask(fe,fe,fe,fe),O=fe)},setLocked:function(fe){z=fe},setClear:function(fe,re,ke,$e,_e){_e===!0&&(fe*=$e,re*=$e,ke*=$e),X.set(fe,re,ke,$e),pe.equals(X)===!1&&(s.clearColor(fe,re,ke,$e),pe.copy(X))},reset:function(){z=!1,O=null,pe.set(-1,0,0,0)}}}function n(){let z=!1,X=!1,O=null,pe=null,fe=null;return{setReversed:function(re){if(X!==re){let ke=e.get("EXT_clip_control");re?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),X=re;let $e=fe;fe=null,this.setClear($e)}},getReversed:function(){return X},setTest:function(re){re?ne(s.DEPTH_TEST):Me(s.DEPTH_TEST)},setMask:function(re){O!==re&&!z&&(s.depthMask(re),O=re)},setFunc:function(re){if(X&&(re=dm[re]),pe!==re){switch(re){case kl:s.depthFunc(s.NEVER);break;case Hl:s.depthFunc(s.ALWAYS);break;case Gl:s.depthFunc(s.LESS);break;case Nr:s.depthFunc(s.LEQUAL);break;case Vl:s.depthFunc(s.EQUAL);break;case Wl:s.depthFunc(s.GEQUAL);break;case Xl:s.depthFunc(s.GREATER);break;case ql:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pe=re}},setLocked:function(re){z=re},setClear:function(re){fe!==re&&(fe=re,X&&(re=1-re),s.clearDepth(re))},reset:function(){z=!1,O=null,pe=null,fe=null,X=!1}}}function i(){let z=!1,X=null,O=null,pe=null,fe=null,re=null,ke=null,$e=null,_e=null;return{setTest:function(Ke){z||(Ke?ne(s.STENCIL_TEST):Me(s.STENCIL_TEST))},setMask:function(Ke){X!==Ke&&!z&&(s.stencilMask(Ke),X=Ke)},setFunc:function(Ke,Qe,Ie){(O!==Ke||pe!==Qe||fe!==Ie)&&(s.stencilFunc(Ke,Qe,Ie),O=Ke,pe=Qe,fe=Ie)},setOp:function(Ke,Qe,Ie){(re!==Ke||ke!==Qe||$e!==Ie)&&(s.stencilOp(Ke,Qe,Ie),re=Ke,ke=Qe,$e=Ie)},setLocked:function(Ke){z=Ke},setClear:function(Ke){_e!==Ke&&(s.clearStencil(Ke),_e=Ke)},reset:function(){z=!1,X=null,O=null,pe=null,fe=null,re=null,ke=null,$e=null,_e=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,b=null,y=null,S=new Ne(0,0,0),A=0,R=!1,L=null,N=null,H=null,C=null,P=null,D=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,q=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=q>=1):B.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=q>=2);let W=null,$={},ve=s.getParameter(s.SCISSOR_BOX),te=s.getParameter(s.VIEWPORT),G=new Et().fromArray(ve),oe=new Et().fromArray(te);function ae(z,X,O,pe){let fe=new Uint8Array(4),re=s.createTexture();s.bindTexture(z,re),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ke=0;ke<O;ke++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,pe,0,s.RGBA,s.UNSIGNED_BYTE,fe):s.texImage2D(X+ke,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,fe);return re}let ce={};ce[s.TEXTURE_2D]=ae(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=ae(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=ae(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=ae(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(s.DEPTH_TEST),a.setFunc(Nr),se(!1),xe(qu),ne(s.CULL_FACE),ge(on);function ne(z){h[z]!==!0&&(s.enable(z),h[z]=!0)}function Me(z){h[z]!==!1&&(s.disable(z),h[z]=!1)}function Fe(z,X){return d[z]!==X?(s.bindFramebuffer(z,X),d[z]=X,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=X),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=X),!0):!1}function ue(z,X){let O=p,pe=!1;if(z){O=f.get(X),O===void 0&&(O=[],f.set(X,O));let fe=z.textures;if(O.length!==fe.length||O[0]!==s.COLOR_ATTACHMENT0){for(let re=0,ke=fe.length;re<ke;re++)O[re]=s.COLOR_ATTACHMENT0+re;O.length=fe.length,pe=!0}}else O[0]!==s.BACK&&(O[0]=s.BACK,pe=!0);pe&&s.drawBuffers(O)}function Se(z){return x!==z?(s.useProgram(z),x=z,!0):!1}let qe={[Zn]:s.FUNC_ADD,[Op]:s.FUNC_SUBTRACT,[Bp]:s.FUNC_REVERSE_SUBTRACT};qe[zp]=s.MIN,qe[kp]=s.MAX;let J={[Zs]:s.ZERO,[Hp]:s.ONE,[Gp]:s.SRC_COLOR,[Zu]:s.SRC_ALPHA,[qp]:s.SRC_ALPHA_SATURATE,[To]:s.DST_COLOR,[wo]:s.DST_ALPHA,[Vp]:s.ONE_MINUS_SRC_COLOR,[$u]:s.ONE_MINUS_SRC_ALPHA,[Xp]:s.ONE_MINUS_DST_COLOR,[Wp]:s.ONE_MINUS_DST_ALPHA,[Yp]:s.CONSTANT_COLOR,[Kp]:s.ONE_MINUS_CONSTANT_COLOR,[Zp]:s.CONSTANT_ALPHA,[$p]:s.ONE_MINUS_CONSTANT_ALPHA};function ge(z,X,O,pe,fe,re,ke,$e,_e,Ke){if(z===on){m===!0&&(Me(s.BLEND),m=!1);return}if(m===!1&&(ne(s.BLEND),m=!0),z!==_c){if(z!==g||Ke!==R){if((v!==Zn||w!==Zn)&&(s.blendEquation(s.FUNC_ADD),v=Zn,w=Zn),Ke)switch(z){case gs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFunc(s.ONE,s.ONE);break;case Yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ku:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",z);break}else switch(z){case gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Kn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yu:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ku:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",z);break}M=null,_=null,b=null,y=null,S.set(0,0,0),A=0,g=z,R=Ke}return}fe=fe||X,re=re||O,ke=ke||pe,(X!==v||fe!==w)&&(s.blendEquationSeparate(qe[X],qe[fe]),v=X,w=fe),(O!==M||pe!==_||re!==b||ke!==y)&&(s.blendFuncSeparate(J[O],J[pe],J[re],J[ke]),M=O,_=pe,b=re,y=ke),($e.equals(S)===!1||_e!==A)&&(s.blendColor($e.r,$e.g,$e.b,_e),S.copy($e),A=_e),g=z,R=!1}function de(z,X){z.side===kt?Me(s.CULL_FACE):ne(s.CULL_FACE);let O=z.side===tn;X&&(O=!O),se(O),z.blending===gs&&z.transparent===!1?ge(on):ge(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let pe=z.stencilWrite;o.setTest(pe),pe&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Q(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):Me(s.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){L!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),L=z)}function xe(z){z!==Fp?(ne(s.CULL_FACE),z!==N&&(z===qu?s.cullFace(s.BACK):z===Up?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Me(s.CULL_FACE),N=z}function ze(z){z!==H&&(k&&s.lineWidth(z),H=z)}function Q(z,X,O){z?(ne(s.POLYGON_OFFSET_FILL),(C!==X||P!==O)&&(C=X,P=O,a.getReversed()&&(X=-X,O=-O),s.polygonOffset(X,O))):Me(s.POLYGON_OFFSET_FILL)}function Ae(z){z?ne(s.SCISSOR_TEST):Me(s.SCISSOR_TEST)}function Re(z){z===void 0&&(z=s.TEXTURE0+D-1),W!==z&&(s.activeTexture(z),W=z)}function De(z,X,O){O===void 0&&(W===null?O=s.TEXTURE0+D-1:O=W);let pe=$[O];pe===void 0&&(pe={type:void 0,texture:void 0},$[O]=pe),(pe.type!==z||pe.texture!==X)&&(W!==O&&(s.activeTexture(O),W=O),s.bindTexture(z,X||ce[z]),pe.type=z,pe.texture=X)}function U(){let z=$[W];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function et(){try{s.compressedTexImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function Ye(){try{s.compressedTexImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function it(){try{s.texSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function me(){try{s.texSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function ot(){try{s.compressedTexSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function Ge(){try{s.compressedTexSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function je(){try{s.texStorage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function I(){try{s.texStorage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function T(){try{s.texImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function Y(){try{s.texImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function ye(z){return u[z]!==void 0?u[z]:s.getParameter(z)}function he(z,X){u[z]!==X&&(s.pixelStorei(z,X),u[z]=X)}function be(z){G.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),G.copy(z))}function Ee(z){oe.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),oe.copy(z))}function ee(z,X){let O=c.get(X);O===void 0&&(O=new WeakMap,c.set(X,O));let pe=O.get(z);pe===void 0&&(pe=s.getUniformBlockIndex(X,z.name),s.uniformBlockBinding(X,pe,pe),O.set(z,pe))}function ie(z,X,O){let fe=c.get(X).get(z);l[fe]!==O&&(s.bindBufferBase(s.UNIFORM_BUFFER,fe,O),l[fe]=O)}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,$={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,b=null,y=null,S=new Ne(0,0,0),A=0,R=!1,L=null,N=null,H=null,C=null,P=null,G.set(0,0,s.canvas.width,s.canvas.height),oe.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:Me,bindFramebuffer:Fe,drawBuffers:ue,useProgram:Se,setBlending:ge,setMaterial:de,setFlipSided:se,setCullFace:xe,setLineWidth:ze,setPolygonOffset:Q,setScissorTest:Ae,activeTexture:Re,bindTexture:De,unbindTexture:U,compressedTexImage2D:et,compressedTexImage3D:Ye,texImage2D:T,texImage3D:Y,pixelStorei:he,getParameter:ye,updateUBOMapping:ee,uniformBlockBinding:ie,texStorage2D:je,texStorage3D:I,texSubImage2D:it,texSubImage3D:me,compressedTexSubImage2D:ot,compressedTexSubImage3D:Ge,scissor:be,viewport:Ee,reset:Te}}function p1(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Or("canvas")}function v(I,T,Y){let ye=1,he=je(I);if((he.width>Y||he.height>Y)&&(ye=Y/Math.max(he.width,he.height)),ye<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let be=Math.floor(ye*he.width),Ee=Math.floor(ye*he.height);d===void 0&&(d=g(be,Ee));let ee=T?g(be,Ee):d;return ee.width=be,ee.height=Ee,ee.getContext("2d").drawImage(I,0,0,be,Ee),Ze("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+be+"x"+Ee+")."),ee}else return"data"in I&&Ze("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),I;return I}function M(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,T,Y,ye,he,be=!1){if(I!==null){if(s[I]!==void 0)return s[I];Ze("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ee;ye&&(Ee=e.get("EXT_texture_norm16"),Ee||Ze("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=T;if(T===s.RED&&(Y===s.FLOAT&&(ee=s.R32F),Y===s.HALF_FLOAT&&(ee=s.R16F),Y===s.UNSIGNED_BYTE&&(ee=s.R8),Y===s.UNSIGNED_SHORT&&Ee&&(ee=Ee.R16_EXT),Y===s.SHORT&&Ee&&(ee=Ee.R16_SNORM_EXT)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.R8UI),Y===s.UNSIGNED_SHORT&&(ee=s.R16UI),Y===s.UNSIGNED_INT&&(ee=s.R32UI),Y===s.BYTE&&(ee=s.R8I),Y===s.SHORT&&(ee=s.R16I),Y===s.INT&&(ee=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(ee=s.RG32F),Y===s.HALF_FLOAT&&(ee=s.RG16F),Y===s.UNSIGNED_BYTE&&(ee=s.RG8),Y===s.UNSIGNED_SHORT&&Ee&&(ee=Ee.RG16_EXT),Y===s.SHORT&&Ee&&(ee=Ee.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RG8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RG16UI),Y===s.UNSIGNED_INT&&(ee=s.RG32UI),Y===s.BYTE&&(ee=s.RG8I),Y===s.SHORT&&(ee=s.RG16I),Y===s.INT&&(ee=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RGB16UI),Y===s.UNSIGNED_INT&&(ee=s.RGB32UI),Y===s.BYTE&&(ee=s.RGB8I),Y===s.SHORT&&(ee=s.RGB16I),Y===s.INT&&(ee=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(ee=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(ee=s.RGBA16UI),Y===s.UNSIGNED_INT&&(ee=s.RGBA32UI),Y===s.BYTE&&(ee=s.RGBA8I),Y===s.SHORT&&(ee=s.RGBA16I),Y===s.INT&&(ee=s.RGBA32I)),T===s.RGB&&(Y===s.UNSIGNED_SHORT&&Ee&&(ee=Ee.RGB16_EXT),Y===s.SHORT&&Ee&&(ee=Ee.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(ee=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(ee=s.R11F_G11F_B10F)),T===s.RGBA){let ie=be?Ga:lt.getTransfer(he);Y===s.FLOAT&&(ee=s.RGBA32F),Y===s.HALF_FLOAT&&(ee=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(ee=ie===wt?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&Ee&&(ee=Ee.RGBA16_EXT),Y===s.SHORT&&Ee&&(ee=Ee.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(ee=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(ee=s.RGB5_A1)}return(ee===s.R16F||ee===s.R32F||ee===s.RG16F||ee===s.RG32F||ee===s.RGBA16F||ee===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(I,T){let Y;return I?T===null||T===li||T===ji?Y=s.DEPTH24_STENCIL8:T===Hn?Y=s.DEPTH32F_STENCIL8:T===jr&&(Y=s.DEPTH24_STENCIL8,Ze("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===li||T===ji?Y=s.DEPTH_COMPONENT24:T===Hn?Y=s.DEPTH_COMPONENT32F:T===jr&&(Y=s.DEPTH_COMPONENT16),Y}function S(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ft&&I.minFilter!==jt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),x.register(I,T,T)}function R(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function L(I){H(I.target)}function N(I){C(I.target)}function H(I){I.removeEventListener("dispose",L),R(I),D(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function C(I){I.removeEventListener("dispose",N),R(I),q(I)}function P(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):H(T))}p.clear(),u.clear()}function D(I){let T=n.get(I);if(T.__webglInit===void 0)return;let Y=I.source,ye=f.get(Y);if(ye){let he=ye[T.__cacheKey];he.usedTimes--,he.usedTimes===0&&k(I),Object.keys(ye).length===0&&f.delete(Y)}n.remove(I)}function k(I){let T=n.get(I);s.deleteTexture(T.__webglTexture);let Y=I.source,ye=f.get(Y);delete ye[T.__cacheKey],a.memory.textures--}function q(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&H(Y),I.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let be=0;be<T.__webglFramebuffer[he].length;be++)s.deleteFramebuffer(T.__webglFramebuffer[he][be]);else s.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)s.deleteFramebuffer(T.__webglFramebuffer[he]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ye=I.textures;for(let he=0,be=ye.length;he<be;he++){let Ee=n.get(ye[he]);Ee.__webglTexture&&(s.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(ye[he])}n.remove(I)}let B=0;function W(){B=0}function $(){return B}function ve(I){B=I}function te(){let I=B;return I>=i.maxTextures&&Ze("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,I}function G(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function oe(I,T){let Y=n.get(I);if(I.isVideoTexture&&ot(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let ye=I.image;if(ye===null)Ze("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)Ze("WebGLRenderer: Texture marked for update but image is incomplete");else{de(Y,I,T);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function ae(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){de(Y,I,T);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function ce(I,T){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){de(Y,I,T);return}t.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function ne(I,T){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){se(Y,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}let Me={[gn]:s.REPEAT,[cn]:s.CLAMP_TO_EDGE,[Fr]:s.MIRRORED_REPEAT},Fe={[Ft]:s.NEAREST,[Sc]:s.NEAREST_MIPMAP_NEAREST,[Js]:s.NEAREST_MIPMAP_LINEAR,[jt]:s.LINEAR,[Jr]:s.LINEAR_MIPMAP_NEAREST,[Ln]:s.LINEAR_MIPMAP_LINEAR},ue={[sm]:s.NEVER,[pd]:s.ALWAYS,[rm]:s.LESS,[dd]:s.LEQUAL,[am]:s.EQUAL,[fd]:s.GEQUAL,[om]:s.GREATER,[lm]:s.NOTEQUAL};function Se(I,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===jt||T.magFilter===Jr||T.magFilter===Js||T.magFilter===Ln||T.minFilter===jt||T.minFilter===Jr||T.minFilter===Js||T.minFilter===Ln)&&Ze("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,Me[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,Me[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,Me[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Fe[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Fe[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ft||T.minFilter!==Js&&T.minFilter!==Ln||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function qe(I,T){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",L),A(T));let ye=T.source,he=f.get(ye);he===void 0&&(he={},f.set(ye,he));let be=G(T);if(be!==I.__cacheKey){he[be]===void 0&&(he[be]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),he[be].usedTimes++;let Ee=he[I.__cacheKey];Ee!==void 0&&(he[I.__cacheKey].usedTimes--,Ee.usedTimes===0&&k(T)),I.__cacheKey=be,I.__webglTexture=he[be].texture}return Y}function J(I,T,Y){return Math.floor(Math.floor(I/Y)/T)}function ge(I,T,Y,ye){let be=I.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,Y,ye,T.data);else{be.sort((z,X)=>z.start-X.start);let Ee=0;for(let z=1;z<be.length;z++){let X=be[Ee],O=be[z],pe=X.start+X.count,fe=J(O.start,T.width,4),re=J(X.start,T.width,4);O.start<=pe+1&&fe===re&&J(O.start+O.count-1,T.width,4)===fe?X.count=Math.max(X.count,O.start+O.count-X.start):(++Ee,be[Ee]=O)}be.length=Ee+1;let ee=t.getParameter(s.UNPACK_ROW_LENGTH),ie=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let z=0,X=be.length;z<X;z++){let O=be[z],pe=Math.floor(O.start/4),fe=Math.ceil(O.count/4),re=pe%T.width,ke=Math.floor(pe/T.width),$e=fe,_e=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,ke),t.texSubImage2D(s.TEXTURE_2D,0,re,ke,$e,_e,Y,ye,T.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,ee),t.pixelStorei(s.UNPACK_SKIP_PIXELS,ie),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function de(I,T,Y){let ye=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ye=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ye=s.TEXTURE_3D);let he=qe(I,T),be=T.source;t.bindTexture(ye,I.__webglTexture,s.TEXTURE0+Y);let Ee=n.get(be);if(be.version!==Ee.__version||he===!0){if(t.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let _e=lt.getPrimaries(lt.workingColorSpace),Ke=T.colorSpace===hi?null:lt.getPrimaries(T.colorSpace),Qe=T.colorSpace===hi||_e===Ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qe)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let ie=v(T.image,!1,i.maxTextureSize);ie=Ge(T,ie);let Te=r.convert(T.format,T.colorSpace),z=r.convert(T.type),X=b(T.internalFormat,Te,z,T.normalized,T.colorSpace,T.isVideoTexture);Se(ye,T);let O,pe=T.mipmaps,fe=T.isVideoTexture!==!0,re=Ee.__version===void 0||he===!0,ke=be.dataReady,$e=S(T,ie);if(T.isDepthTexture)X=y(T.format===ci,T.type),re&&(fe?t.texStorage2D(s.TEXTURE_2D,1,X,ie.width,ie.height):t.texImage2D(s.TEXTURE_2D,0,X,ie.width,ie.height,0,Te,z,null));else if(T.isDataTexture)if(pe.length>0){fe&&re&&t.texStorage2D(s.TEXTURE_2D,$e,X,pe[0].width,pe[0].height);for(let _e=0,Ke=pe.length;_e<Ke;_e++)O=pe[_e],fe?ke&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,O.width,O.height,Te,z,O.data):t.texImage2D(s.TEXTURE_2D,_e,X,O.width,O.height,0,Te,z,O.data);T.generateMipmaps=!1}else fe?(re&&t.texStorage2D(s.TEXTURE_2D,$e,X,ie.width,ie.height),ke&&ge(T,ie,Te,z)):t.texImage2D(s.TEXTURE_2D,0,X,ie.width,ie.height,0,Te,z,ie.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,X,pe[0].width,pe[0].height,ie.depth);for(let _e=0,Ke=pe.length;_e<Ke;_e++)if(O=pe[_e],T.format!==Dn)if(Te!==null)if(fe){if(ke)if(T.layerUpdates.size>0){let Qe=Td(O.width,O.height,T.format,T.type);for(let Ie of T.layerUpdates){let ct=O.data.subarray(Ie*Qe/O.data.BYTES_PER_ELEMENT,(Ie+1)*Qe/O.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,Ie,O.width,O.height,1,Te,ct)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,O.width,O.height,ie.depth,Te,O.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,_e,X,O.width,O.height,ie.depth,0,O.data,0,0);else Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ke&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,_e,0,0,0,O.width,O.height,ie.depth,Te,z,O.data):t.texImage3D(s.TEXTURE_2D_ARRAY,_e,X,O.width,O.height,ie.depth,0,Te,z,O.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&re&&t.texStorage2D(s.TEXTURE_2D,$e,X,pe[0].width,pe[0].height);for(let _e=0,Ke=pe.length;_e<Ke;_e++)O=pe[_e],T.format!==Dn?Te!==null?fe?ke&&t.compressedTexSubImage2D(s.TEXTURE_2D,_e,0,0,O.width,O.height,Te,O.data):t.compressedTexImage2D(s.TEXTURE_2D,_e,X,O.width,O.height,0,O.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ke&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,O.width,O.height,Te,z,O.data):t.texImage2D(s.TEXTURE_2D,_e,X,O.width,O.height,0,Te,z,O.data)}else if(T.isDataArrayTexture)if(fe){if(re&&t.texStorage3D(s.TEXTURE_2D_ARRAY,$e,X,ie.width,ie.height,ie.depth),ke)if(T.layerUpdates.size>0){let _e=Td(ie.width,ie.height,T.format,T.type);for(let Ke of T.layerUpdates){let Qe=ie.data.subarray(Ke*_e/ie.data.BYTES_PER_ELEMENT,(Ke+1)*_e/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ke,ie.width,ie.height,1,Te,z,Qe)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Te,z,ie.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,X,ie.width,ie.height,ie.depth,0,Te,z,ie.data);else if(T.isData3DTexture)fe?(re&&t.texStorage3D(s.TEXTURE_3D,$e,X,ie.width,ie.height,ie.depth),ke&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Te,z,ie.data)):t.texImage3D(s.TEXTURE_3D,0,X,ie.width,ie.height,ie.depth,0,Te,z,ie.data);else if(T.isFramebufferTexture){if(re)if(fe)t.texStorage2D(s.TEXTURE_2D,$e,X,ie.width,ie.height);else{let _e=ie.width,Ke=ie.height;for(let Qe=0;Qe<$e;Qe++)t.texImage2D(s.TEXTURE_2D,Qe,X,_e,Ke,0,Te,z,null),_e>>=1,Ke>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let _e=s.canvas;if(_e.hasAttribute("layoutsubtree")||_e.setAttribute("layoutsubtree","true"),ie.parentNode!==_e){_e.appendChild(ie),u.add(T),_e.onpaint=Ke=>{let Qe=Ke.changedElements;for(let Ie of u)Qe.includes(Ie.image)&&(Ie.needsUpdate=!0)},_e.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,ie);else{let Qe=s.RGBA,Ie=s.RGBA,ct=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Qe,Ie,ct,ie)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pe.length>0){if(fe&&re){let _e=je(pe[0]);t.texStorage2D(s.TEXTURE_2D,$e,X,_e.width,_e.height)}for(let _e=0,Ke=pe.length;_e<Ke;_e++)O=pe[_e],fe?ke&&t.texSubImage2D(s.TEXTURE_2D,_e,0,0,Te,z,O):t.texImage2D(s.TEXTURE_2D,_e,X,Te,z,O);T.generateMipmaps=!1}else if(fe){if(re){let _e=je(ie);t.texStorage2D(s.TEXTURE_2D,$e,X,_e.width,_e.height)}ke&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,z,ie)}else t.texImage2D(s.TEXTURE_2D,0,X,Te,z,ie);M(T)&&T.mipmapsAutoUpdate===!0&&_(ye),Ee.__version=be.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function se(I,T,Y){if(T.image.length!==6)return;let ye=qe(I,T),he=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Y);let be=n.get(he);if(he.version!==be.__version||ye===!0){t.activeTexture(s.TEXTURE0+Y);let Ee=lt.getPrimaries(lt.workingColorSpace),ee=T.colorSpace===hi?null:lt.getPrimaries(T.colorSpace),ie=T.colorSpace===hi||Ee===ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,X=[];for(let Ie=0;Ie<6;Ie++)!Te&&!z?X[Ie]=v(T.image[Ie],!0,i.maxCubemapSize):X[Ie]=z?T.image[Ie].image:T.image[Ie],X[Ie]=Ge(T,X[Ie]);let O=X[0],pe=r.convert(T.format,T.colorSpace),fe=r.convert(T.type),re=b(T.internalFormat,pe,fe,T.normalized,T.colorSpace),ke=T.isVideoTexture!==!0,$e=be.__version===void 0||ye===!0,_e=he.dataReady,Ke=S(T,O);Se(s.TEXTURE_CUBE_MAP,T);let Qe;if(T.isDepthTexture){if(re=y(T.format===ci,T.type),$e)if(ke)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,re,O.width,O.height);else for(let Ie=0;Ie<6;Ie++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,re,O.width,O.height,0,pe,fe,null)}else if(Te){ke&&$e&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,re,O.width,O.height);for(let Ie=0;Ie<6;Ie++){Qe=X[Ie].mipmaps;for(let ct=0;ct<Qe.length;ct++){let qt=Qe[ct];T.format!==Dn?pe!==null?ke?_e&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,qt.width,qt.height,pe,qt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,re,qt.width,qt.height,0,qt.data):Ze("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,0,0,qt.width,qt.height,pe,fe,qt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct,re,qt.width,qt.height,0,pe,fe,qt.data)}}}else{if(Qe=T.mipmaps,ke&&$e){Qe.length>0&&Ke++;let Ie=je(X[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ke,re,Ie.width,Ie.height)}for(let Ie=0;Ie<6;Ie++)if(z){ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,X[Ie].width,X[Ie].height,pe,fe,X[Ie].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,re,X[Ie].width,X[Ie].height,0,pe,fe,X[Ie].data);for(let ct=0;ct<Qe.length;ct++){let ei=Qe[ct].image[Ie].image;ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,ei.width,ei.height,pe,fe,ei.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,re,ei.width,ei.height,0,pe,fe,ei.data)}}else{ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,0,0,pe,fe,X[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,0,re,pe,fe,X[Ie]);for(let ct=0;ct<Qe.length;ct++){let qt=Qe[ct];ke?_e&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,0,0,pe,fe,qt.image[Ie]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ie,ct+1,re,pe,fe,qt.image[Ie])}}}M(T)&&T.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),be.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function xe(I,T,Y,ye,he,be){let Ee=r.convert(Y.format,Y.colorSpace),ee=r.convert(Y.type),ie=b(Y.internalFormat,Ee,ee,Y.normalized,Y.colorSpace),Te=n.get(T),z=n.get(Y);if(z.__renderTarget=T,!Te.__hasExternalTextures){let X=Math.max(1,T.width>>be),O=Math.max(1,T.height>>be);he===s.TEXTURE_3D||he===s.TEXTURE_2D_ARRAY?t.texImage3D(he,be,ie,X,O,T.depth,0,Ee,ee,null):t.texImage2D(he,be,ie,X,O,0,Ee,ee,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),me(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ye,he,z.__webglTexture,0,it(T)):(he===s.TEXTURE_2D||he>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ye,he,z.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ze(I,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let ye=T.depthTexture,he=ye&&ye.isDepthTexture?ye.type:null,be=y(T.stencilBuffer,he),Ee=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;me(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it(T),be,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,it(T),be,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,be,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,I)}else{let ye=T.textures;for(let he=0;he<ye.length;he++){let be=ye[he],Ee=r.convert(be.format,be.colorSpace),ee=r.convert(be.type),ie=b(be.internalFormat,Ee,ee,be.normalized,be.colorSpace);me(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it(T),ie,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,it(T),ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Q(I,T,Y){let ye=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let he=n.get(T.depthTexture);he.__renderTarget=T;let be=ye?T.depthTexture.image[0]:T.depthTexture.image;(!he.__webglTexture||be.width!==T.width||be.height!==T.height)&&(be.width=T.width,be.height=T.height,T.depthTexture.needsUpdate=!0),ye?ne(T.depthTexture,0):oe(T.depthTexture,0);let Ee=he.__webglTexture,ee=it(T),ie=ye?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,Te=T.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gi)me(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,ie,Ee,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,Te,ie,Ee,0);else if(T.depthTexture.format===ci)me(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,ie,Ee,0,ee):s.framebufferTexture2D(s.FRAMEBUFFER,Te,ie,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(I){let T=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ye=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ye){let he=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ye.removeEventListener("dispose",he)};ye.addEventListener("dispose",he),T.__depthDisposeCallback=he}T.__boundDepthTexture=ye}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ye=0;ye<6;ye++)Q(T.__webglFramebuffer[ye],I,ye);else I.texture.mipmaps.length>0?Q(T.__webglFramebuffer[0],I,0):Q(T.__webglFramebuffer,I,0);else if(Y){T.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ye]),T.__webglDepthbuffer[ye]===void 0)T.__webglDepthbuffer[ye]=s.createRenderbuffer(),ze(T.__webglDepthbuffer[ye],I,!1);else{let he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer[ye];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,be)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ze(T.__webglDepthbuffer,I,!1);else{let he=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Re(I,T,Y){let ye=n.get(I);T!==void 0&&xe(ye.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ae(I)}function De(I){let T=I.texture,Y=n.get(I),ye=n.get(T);I.addEventListener("dispose",N),A(I);let he=I.textures,be=I.isWebGLCubeRenderTarget===!0,Ee=he.length>1;if(Ee||(ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture()),ye.__version=T.version,a.memory.textures++),be){Y.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0){Y.__webglFramebuffer[ee]=[];for(let ie=0;ie<T.mipmaps.length;ie++)Y.__webglFramebuffer[ee][ie]=s.createFramebuffer()}else Y.__webglFramebuffer[ee]=s.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ee=0;ee<T.mipmaps.length;ee++)Y.__webglFramebuffer[ee]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let ee=0,ie=he.length;ee<ie;ee++){let Te=n.get(he[ee]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&me(I)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ee=0;ee<he.length;ee++){let ie=he[ee];Y.__webglColorRenderbuffer[ee]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[ee]);let Te=r.convert(ie.format,ie.colorSpace),z=r.convert(ie.type),X=b(ie.internalFormat,Te,z,ie.normalized,ie.colorSpace,I.isXRRenderTarget===!0),O=it(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,O,X,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ee,s.RENDERBUFFER,Y.__webglColorRenderbuffer[ee])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ze(Y.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,ye.__webglTexture),Se(s.TEXTURE_CUBE_MAP,T);for(let ee=0;ee<6;ee++)if(T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)xe(Y.__webglFramebuffer[ee][ie],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ie);else xe(Y.__webglFramebuffer[ee],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(T)?_(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let ee=0,ie=he.length;ee<ie;ee++){let Te=he[ee],z=n.get(Te),X=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(X,z.__webglTexture),Se(X,Te),xe(Y.__webglFramebuffer,I,Te,s.COLOR_ATTACHMENT0+ee,X,0),M(Te)&&_(X)}t.unbindTexture()}else{let ee=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ee,ye.__webglTexture),Se(ee,T),T.mipmaps.length>0)for(let ie=0;ie<T.mipmaps.length;ie++)xe(Y.__webglFramebuffer[ie],I,T,s.COLOR_ATTACHMENT0,ee,ie);else xe(Y.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,ee,0);M(T)?_(ee):T.mipmaps.length>0&&s.texParameteri(ee,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ae(I)}function U(I){let T=I.textures;for(let Y=0,ye=T.length;Y<ye;Y++){let he=T[Y];if(M(he)&&he.mipmapsAutoUpdate===!0){let be=w(I),Ee=n.get(he).__webglTexture;t.bindTexture(be,Ee),_(be),t.unbindTexture()}}}let et=[];function Ye(I){if(I.samples>0){if(me(I)===!1){let T=I.textures,Y=I.width,ye=I.height,he=s.COLOR_BUFFER_BIT,be=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(I),ee=T.length>1;if(ee)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(he|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(he|=s.STENCIL_BUFFER_BIT)),ee){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let z=n.get(T[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,Y,ye,0,0,Y,ye,he,s.NEAREST),l===!0&&(et.length=0,et.push(s.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&et.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ee)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Te]);let z=n.get(T[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,z,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function it(I){return Math.min(i.maxSamples,I.samples)}function me(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ge(I,T){let Y=I.colorSpace,ye=I.format,he=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Qt&&Y!==hi&&(lt.getTransfer(Y)===wt?(ye!==Dn||he!==_n)&&Ze("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Y)),T}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=ve,this.setTexture2D=oe,this.setTexture2DArray=ae,this.setTexture3D=ce,this.setTextureCube=ne,this.rebindTextures=Re,this.setupRenderTarget=De,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ye,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=me,this.dispose=P}function m1(s,e){function t(n,i=hi){let r,a=lt.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===od)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ld)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===rd)return s.BYTE;if(n===ad)return s.SHORT;if(n===jr)return s.UNSIGNED_SHORT;if(n===bc)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===Vt)return s.HALF_FLOAT;if(n===cd)return s.ALPHA;if(n===hd)return s.RGB;if(n===Dn)return s.RGBA;if(n===Gi)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===Ec)return s.RED;if(n===Ac)return s.RED_INTEGER;if(n===xs)return s.RG;if(n===Rc)return s.RG_INTEGER;if(n===Cc)return s.RGBA_INTEGER;if(n===Ao||n===Ro||n===Co||n===Po)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Ic||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Fc||n===Uc||n===Oc||n===Bc||n===Io||n===zc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Fc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Uc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Io)return r.COMPRESSED_RG11_EAC;if(n===zc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===$c||n===Jc||n===jc||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eh||n===th||n===nh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eh)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ih||n===sh||n===Lo||n===rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ih)return r.COMPRESSED_RED_RGTC1_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var g1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new to(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:g1,fragmentShader:x1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new we(new Zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kd=class extends Mi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new zd,g={},v=t.getContextAttributes(),M=null,_=null,w=[],b=[],y=new le,S=null,A=null,R=new Jt;R.viewport=new Et;let L=new Jt;L.viewport=new Et;let N=[R,L],H=new gc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let oe=w[G];return oe===void 0&&(oe=new kr,w[G]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(G){let oe=w[G];return oe===void 0&&(oe=new kr,w[G]=oe),oe.getGripSpace()},this.getHand=function(G){let oe=w[G];return oe===void 0&&(oe=new kr,w[G]=oe),oe.getHandSpace()};function D(G){let oe=b.indexOf(G.inputSource);if(oe===-1)return;let ae=w[oe];ae!==void 0&&(ae.update(G.inputSource,G.frame,c||a),ae.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",q);for(let G=0;G<w.length;G++){let oe=b[G];oe!==null&&(b[G]=null,w[G].disconnect(oe))}C=null,P=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(M),f=null,d=null,u=null,i=null,_=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),A!==null){let G=A.camera;G.fov=A.fov,G.zoom=A.zoom,G.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&Ze("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&Ze("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",k),i.addEventListener("inputsourceschange",q),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ce=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=v.stencil?ci:Gi,ce=v.stencil?ji:li);let Me={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new zt(d.textureWidth,d.textureHeight,{format:Dn,type:_n,depthTexture:new oi(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ae),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new zt(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function q(G){for(let oe=0;oe<G.removed.length;oe++){let ae=G.removed[oe],ce=b.indexOf(ae);ce>=0&&(b[ce]=null,w[ce].disconnect(ae))}for(let oe=0;oe<G.added.length;oe++){let ae=G.added[oe],ce=b.indexOf(ae);if(ce===-1){for(let Me=0;Me<w.length;Me++)if(Me>=b.length){b.push(ae),ce=Me;break}else if(b[Me]===null){b[Me]=ae,ce=Me;break}if(ce===-1)break}let ne=w[ce];ne&&ne.connect(ae)}}function B(G,oe){oe===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(oe.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let oe=G.near,ae=G.far;m.texture!==null&&(m.depthNear>0&&(oe=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),H.near=L.near=R.near=oe,H.far=L.far=R.far=ae,(C!==H.near||P!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),C=H.near,P=H.far),H.layers.mask=G.layers.mask|6,R.layers.mask=H.layers.mask&-5,L.layers.mask=H.layers.mask&-3;let ce=G.parent,ne=H.cameras;B(H,ce);for(let Me=0;Me<ne.length;Me++)B(ne[Me],ce);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&G.isPerspectiveCamera&&(A={camera:G,fov:G.fov,zoom:G.zoom}),W(G,H,ce)};function W(G,oe,ae){ae===null?G.matrix.copy(oe.matrixWorld):(G.matrix.copy(ae.matrixWorld),G.matrix.invert(),G.matrix.multiply(oe.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(oe.projectionMatrix),G.projectionMatrixInverse.copy(oe.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Os*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(G){return g[G]};let $=null;function ve(G,oe){if(h=oe.getViewerPose(c||a),p=oe,h!==null){let ae=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ce=!1;ae.length!==H.cameras.length&&(H.cameras.length=0,ce=!0);for(let ue=0;ue<ae.length;ue++){let Se=ae[ue],qe=null;if(f!==null)qe=f.getViewport(Se);else{let ge=u.getViewSubImage(d,Se);qe=ge.viewport,ue===0&&(e.setRenderTargetTextures(_,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(_))}let J=N[ue];J===void 0&&(J=new Jt,J.layers.enable(ue),J.viewport=new Et,N[ue]=J),J.matrix.fromArray(Se.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Se.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(qe.x,qe.y,qe.width,qe.height),ue===0&&(H.matrix.copy(J.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),ce===!0&&H.cameras.push(J)}let ne=i.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ue=u.getDepthInformation(ae[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,i.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<ae.length;ue++){let Se=ae[ue].camera;if(Se){let qe=g[Se];qe||(qe=new to,g[Se]=qe);let J=u.getCameraImage(Se);qe.sourceTexture=J}}}}for(let ae=0;ae<w.length;ae++){let ce=b[ae],ne=w[ae];ce!==null&&ne!==void 0&&ne.update(ce,oe,c||a)}$&&$(G,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),p=null}let te=new Gm;te.setAnimationLoop(ve),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}},v1=new Je,jm=new rt;jm.set(-1,0,0,0,1,0,0,0,1);function _1(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Sd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===tn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===tn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(v1.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(jm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===tn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function y1(s,e,t,n){let i={},r={};function a(v,M){let _=M.program;n.uniformBlockBinding(v,_,i[v.id])}function o(v,M){let _=i[v.id];_===void 0&&(p(v),_=l(v),i[v.id]=_,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),_=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],_=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,y=_.length;b<y;b++){let S=_[b];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)h(S[A],b,A,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,w){if(d(v,M,_,w)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let A=0;A<y.length;A++){let R=y[A],L=x(R,!0);u(R,v.__data,S),S+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,w){let b=v.value,y=M+"_"+_;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],A=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(A=!0);return A}return f(b,w,y)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let w=M[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,w=16;for(let y=0,S=M.length;y<S;y++){let A=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,L=A.length;R<L;R++){let N=A[R],H=Array.isArray(N.value)?N.value:[N.value],C=Array.isArray(M[y])||Array.isArray(N.value),P=_;for(let k=0,q=H.length;k<q;k++){let B=H[k],W=x(B,C),$=_%w,ve=$%W.boundary,te=$+ve;_+=ve,te!==0&&w-te<W.storage&&(_+=w-te),k===0&&(P=_),_+=W.storage}let D=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new D((_-P)/Float32Array.BYTES_PER_ELEMENT),N.__offset=P}}let b=_%w;return b>0&&(_+=w-b),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?Ze("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):Ze("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var M1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function S1(){return Ai===null&&(Ai=new bi(M1,16,16,xs,Vt),Ai.name="DFG_LUT",Ai.minFilter=jt,Ai.magFilter=jt,Ai.wrapS=cn,Ai.wrapT=cn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var ch=class{constructor(e={}){let{canvas:t=cm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Cc,Rc,Ac]),g=new Set([_n,li,jr,ji,wc,Tc]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,y=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,N=null,H=null,C=null,P=null;this._outputColorSpace=Lt;let D=0,k=0,q=null,B=-1,W=null,$=new Et,ve=new Et,te=null,G=new Ne(0),oe=0,ae=t.width,ce=t.height,ne=1,Me=null,Fe=null,ue=new Et(0,0,ae,ce),Se=new Et(0,0,ae,ce),qe=!1,J=new us,ge=new $l,de=!1,se=!1,xe=new Je,ze=new F,Q=new Et,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function De(){return q===null?ne:1}let U=n;function et(E,V){return t.getContext(E,V)}let Ye,it,me,ot,Ge,je,I,T,Y,ye,he,be,Ee,ee,ie,Te,z,X,O,pe,fe,re,ke;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",Qe,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),U===null){let V="webgl2";if(U=et(V,E),U===null)throw et(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$e()}catch(E){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),tt("WebGLRenderer: "+E.message),E}function $e(){Ye=new Dy(U),Ye.init(),fe=new m1(U,Ye),it=new Sy(U,Ye,e,fe),me=new f1(U,Ye),it.reversedDepthBuffer&&d&&me.buffers.depth.setReversed(!0),H=U.createFramebuffer(),C=U.createFramebuffer(),P=U.createFramebuffer(),ot=new Uy(U),Ge=new QM,je=new p1(U,Ye,me,Ge,it,fe,ot),I=new Ly(R),T=new Bx(U),re=new yy(U,T),Y=new Ny(U,T,ot,re),ye=new By(U,Y,T,re,ot),X=new Oy(U,it,je),ie=new by(Ge),he=new jM(R,I,Ye,it,re,ie),be=new _1(R,Ge),Ee=new t1,ee=new o1(Ye),z=new _y(R,I,me,ye,p,l),Te=new d1(R,ye,it),ke=new y1(U,ot,it,me),O=new My(U,Ye,ot),pe=new Fy(U,Ye,ot),ot.programs=he.programs,R.capabilities=it,R.extensions=Ye,R.properties=Ge,R.renderLists=Ee,R.shadowMap=Te,R.state=me,R.info=ot}x!==_n&&(A=new ky(x,t.width,t.height,o,i,r));let _e=new kd(R,U);this.xr=_e,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=Ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(ae,ce,!1))},this.getSize=function(E){return E.set(ae,ce)},this.setSize=function(E,V,j=!0){if(_e.isPresenting){Ze("WebGLRenderer: Can't change size while VR device is presenting.");return}ae=E,ce=V,t.width=Math.floor(E*ne),t.height=Math.floor(V*ne),j===!0&&(t.style.width=E+"px",t.style.height=V+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,V)},this.getDrawingBufferSize=function(E){return E.set(ae*ne,ce*ne).floor()},this.setDrawingBufferSize=function(E,V,j){ae=E,ce=V,ne=j,t.width=Math.floor(E*j),t.height=Math.floor(V*j),this.setViewport(0,0,E,V)},this.setEffects=function(E){if(x===_n){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let V=0;V<E.length;V++)if(E[V].isOutputPass===!0){Ze("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,V,j,K){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,V,j,K),me.viewport($.copy(ue).multiplyScalar(De()).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,V,j,K){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,V,j,K),me.scissor(ve.copy(Se).multiplyScalar(De()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(E){me.setScissorTest(qe=E)},this.setOpaqueSort=function(E){Me=E},this.setTransparentSort=function(E){Fe=E},this.getClearColor=function(E){return E.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(E=!0,V=!0,j=!0){let K=0;if(E){let Z=!1;if(q!==null){let Pe=q.texture.format;Z=m.has(Pe)}if(Z){let Pe=q.texture.type,He=g.has(Pe),Ce=z.getClearColor(),Ue=z.getClearAlpha(),Xe=Ce.r,nt=Ce.g,xt=Ce.b;He?(v[0]=Xe,v[1]=nt,v[2]=xt,v[3]=Ue,U.clearBufferuiv(U.COLOR,0,v)):(M[0]=Xe,M[1]=nt,M[2]=xt,M[3]=Ue,U.clearBufferiv(U.COLOR,0,M))}else K|=U.COLOR_BUFFER_BIT}V&&(K|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(K|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&U.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),N=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",Qe,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),z.dispose(),Ee.dispose(),ee.dispose(),je.dispose(),Ge.dispose(),I.dispose(),ye.dispose(),Y.dispose(),re.dispose(),ke.dispose(),he.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",hr),_e.removeEventListener("sessionend",rl),xi.stop()};function Ke(E){E.preventDefault(),Va("WebGLRenderer: Context Lost."),L=!0}function Qe(){Va("WebGLRenderer: Context Restored."),L=!1;let E=ot.autoReset,V=Te.enabled,j=Te.autoUpdate,K=Te.needsUpdate,Z=Te.type;$e(),ot.autoReset=E,Te.enabled=V,Te.autoUpdate=j,Te.needsUpdate=K,Te.type=Z}function Ie(E){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ct(E){let V=E.target;V.removeEventListener("dispose",ct),qt(V)}function qt(E){ei(E),Ge.remove(E)}function ei(E){let V=Ge.get(E).programs;V!==void 0&&(V.forEach(function(j){he.releaseProgram(j)}),E.isShaderMaterial&&he.releaseShaderCache(E))}this.renderBufferDirect=function(E,V,j,K,Z,Pe){V===null&&(V=Ae);let He=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ce=eu(E,V,j,K,Z);me.setMaterial(K,He);let Ue=j.index,Xe=1;if(K.wireframe===!0){if(Ue=Y.getWireframeAttribute(j),Ue===void 0)return;Xe=2}let nt=j.drawRange,xt=j.attributes.position,Ve=nt.start*Xe,vt=(nt.start+nt.count)*Xe;Pe!==null&&(Ve=Math.max(Ve,Pe.start*Xe),vt=Math.min(vt,(Pe.start+Pe.count)*Xe)),Ue!==null?(Ve=Math.max(Ve,0),vt=Math.min(vt,Ue.count)):xt!=null&&(Ve=Math.max(Ve,0),vt=Math.min(vt,xt.count));let Yt=vt-Ve;if(Yt<0||Yt===1/0)return;re.setup(Z,K,Ce,j,Ue);let Nt,Pt=O;if(Ue!==null&&(Nt=T.get(Ue),Pt=pe,Pt.setIndex(Nt)),Z.isMesh)K.wireframe===!0?(me.setLineWidth(K.wireframeLinewidth*De()),Pt.setMode(U.LINES)):Pt.setMode(U.TRIANGLES);else if(Z.isLine){let dn=K.linewidth;dn===void 0&&(dn=1),me.setLineWidth(dn*De()),Z.isLineSegments?Pt.setMode(U.LINES):Z.isLineLoop?Pt.setMode(U.LINE_LOOP):Pt.setMode(U.LINE_STRIP)}else Z.isPoints?Pt.setMode(U.POINTS):Z.isSprite&&Pt.setMode(U.TRIANGLES);if(Z.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))Pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let dn=Z._multiDrawStarts,We=Z._multiDrawCounts,Sn=Z._multiDrawCount,bt=Ue?T.get(Ue).bytesPerElement:1,As=Ge.get(K).currentProgram.getUniforms();for(let fn=0;fn<Sn;fn++)As.setValue(U,"_gl_DrawID",fn),Pt.render(dn[fn]/bt,We[fn])}else if(Z.isInstancedMesh)Pt.renderInstances(Ve,Yt,Z.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,We=Math.min(j.instanceCount,dn);Pt.renderInstances(Ve,Yt,We)}else Pt.render(Ve,Yt)};function sl(E,V,j,K){N!==null&&E.isNodeMaterial&&N.setObject(K,E),de===!0&&ie.setState(E,j,!1),E.transparent===!0&&E.side===kt&&E.forceSinglePass===!1?(E.side=tn,E.needsUpdate=!0,Cn(E,V,K),E.side=Ei,E.needsUpdate=!0,Cn(E,V,K),E.side=kt):Cn(E,V,K)}this.compile=function(E,V,j=null){j===null&&(j=E),N!==null&&N.renderStart(E,V,j),b=ee.get(j),b.init(V),S.push(b),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),E!==j&&E.traverseVisible(function(Z){Z.isLight&&Z.layers.test(V.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),N!==null&&N.updateLights(b.state.lightsArray),se=this.localClippingEnabled,de=ie.init(this.clippingPlanes,se),de===!0&&ie.setGlobalState(this.clippingPlanes,V),N!==null&&Te.render(b.state.shadowsArray,j,V);let K=new Set;return E.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pe=Z.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Ce=Pe[He];sl(Ce,j,V,Z),K.add(Ce)}else sl(Pe,j,V,Z),K.add(Pe)}),b=S.pop(),N!==null&&N.renderEnd(),K},this.compileAsync=function(E,V,j=null){let K=this.compile(E,V,j);return new Promise(Z=>{function Pe(){if(K.forEach(function(He){let Ue=Ge.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&K.delete(He)}),K.size===0){Z(E);return}setTimeout(Pe,10)}Ye.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Ma=null;function Qh(E){Ma&&Ma(E)}function hr(){xi.stop()}function rl(){xi.start()}let xi=new Gm;xi.setAnimationLoop(Qh),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(E){Ma=E,_e.setAnimationLoop(E),E===null?xi.stop():xi.start()},_e.addEventListener("sessionstart",hr),_e.addEventListener("sessionend",rl),this.render=function(E,V){if(V!==void 0&&V.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(E,V);let j=_e.enabled===!0&&_e.isPresenting===!0,K=A!==null&&(q===null||j)&&A.begin(R,q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(V),V=_e.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,V,q),b=ee.get(E,S.length),b.init(V),b.state.textureUnits=je.getTextureUnits(),S.push(b),xe.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ge.setFromArrayCamera(V):J.setFromProjectionMatrix(xe,qn,V.reversedDepth),se=this.localClippingEnabled,de=ie.init(this.clippingPlanes,se),w=Ee.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&Es(He,V,-1/0,R.sortObjects)}Es(E,V,0,R.sortObjects),w.finish(),N!==null&&N.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(Me,Fe),Re=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Re&&z.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),de===!0&&ie.beginShadows();let Z=b.state.shadowsArray;if(Te.render(Z,E,V),de===!0&&ie.endShadows(),(K&&A.hasRenderPass())===!1){let He=w.opaque,Ce=w.transmissive;if(b.setupLights(),V.isArrayCamera){let Ue=V.cameras;if(Ce.length>0)for(let Xe=0,nt=Ue.length;Xe<nt;Xe++){let xt=Ue[Xe];ur(He,Ce,E,xt)}Re&&z.render(E);for(let Xe=0,nt=Ue.length;Xe<nt;Xe++){let xt=Ue[Xe];Sa(w,E,xt,xt.viewport)}}else Ce.length>0&&ur(He,Ce,E,V),Re&&z.render(E),Sa(w,E,V)}q!==null&&k===0&&(je.updateMultisampleRenderTarget(q),je.updateRenderTargetMipmap(q)),K&&A.end(R),E.isScene===!0&&E.onAfterRender(R,E,V),re.resetDefaultState(),B=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],je.setTextureUnits(b.state.textureUnits),de===!0&&ie.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,N!==null&&N.renderEnd()};function Es(E,V,j,K){if(E.visible===!1)return;if(E.layers.test(V.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(V);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let He=V.isArrayCamera?ge:J;if(!E.frustumCulled||E.intersectsFrustum(He)){K&&Q.setFromMatrixPosition(E.matrixWorld).applyMatrix4(xe);let Ce=ye.update(E),Ue=E.material;Ue.visible&&w.push(E,Ce,Ue,j,Q.z,null,V)}}else if(E.isMesh||E.isLine||E.isPoints){let He=V.isArrayCamera?ge:J;if(!E.frustumCulled||E.intersectsFrustum(He)){let Ce=ye.update(E),Ue=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Q.copy(E.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Q.copy(Ce.boundingSphere.center)),Q.applyMatrix4(E.matrixWorld).applyMatrix4(xe)),Array.isArray(Ue)){let Xe=Ce.groups;for(let nt=0,xt=Xe.length;nt<xt;nt++){let Ve=Xe[nt],vt=Ue[Ve.materialIndex];vt&&vt.visible&&w.push(E,Ce,vt,j,Q.z,Ve,V)}}else Ue.visible&&w.push(E,Ce,Ue,j,Q.z,null,V)}}}let Pe=E.children;for(let He=0,Ce=Pe.length;He<Ce;He++)Es(Pe[He],V,j,K)}function Sa(E,V,j,K){let{opaque:Z,transmissive:Pe,transparent:He}=E;b.setupLightsView(j),de===!0&&ie.setGlobalState(R.clippingPlanes,j),K&&me.viewport($.copy(K)),Z.length>0&&dr(Z,V,j),Pe.length>0&&dr(Pe,V,j),He.length>0&&dr(He,V,j),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function ur(E,V,j,K){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let Ve=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new zt(1,1,{generateMipmaps:!0,type:Ve?Vt:_n,minFilter:Ln,samples:Math.max(4,it.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let Pe=b.state.transmissionRenderTarget[K.id],He=K.viewport||$;Pe.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Ce=R.getRenderTarget(),Ue=R.getActiveCubeFace(),Xe=R.getActiveMipmapLevel();R.setRenderTarget(Pe),R.getClearColor(G),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),Re&&z.render(j);let nt=R.toneMapping;R.toneMapping=$n;let xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),de===!0&&ie.setGlobalState(R.clippingPlanes,K),dr(E,j,K),je.updateMultisampleRenderTarget(Pe),je.updateRenderTargetMipmap(Pe),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let vt=0,Yt=V.length;vt<Yt;vt++){let Nt=V[vt],{object:Pt,geometry:dn,material:We,group:Sn}=Nt;if(We.side===kt&&Pt.layers.test(K.layers)){let bt=We.side;We.side=tn,We.needsUpdate=!0,Li(Pt,j,K,dn,We,Sn),We.side=bt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(je.updateMultisampleRenderTarget(Pe),je.updateRenderTargetMipmap(Pe))}R.setRenderTarget(Ce,Ue,Xe),R.setClearColor(G,oe),xt!==void 0&&(K.viewport=xt),R.toneMapping=nt}function dr(E,V,j){let K=V.isScene===!0?V.overrideMaterial:null;for(let Z=0,Pe=E.length;Z<Pe;Z++){let He=E[Z],{object:Ce,geometry:Ue,group:Xe}=He,nt=He.material;nt.allowOverride===!0&&K!==null&&(nt=K),Ce.layers.test(j.layers)&&Li(Ce,V,j,Ue,nt,Xe)}}function Li(E,V,j,K,Z,Pe){N!==null&&Z.isNodeMaterial&&N.setObject(E,Z),E.onBeforeRender(R,V,j,K,Z,Pe),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Z.onBeforeRender(R,V,j,K,E,Pe),Z.transparent===!0&&Z.side===kt&&Z.forceSinglePass===!1?(Z.side=tn,Z.needsUpdate=!0,R.renderBufferDirect(j,V,K,Z,E,Pe),Z.side=Ei,Z.needsUpdate=!0,R.renderBufferDirect(j,V,K,Z,E,Pe),Z.side=kt):R.renderBufferDirect(j,V,K,Z,E,Pe),E.onAfterRender(R,V,j,K,Z,Pe)}function vi(E){let V=0;for(let j of E)j.texture!==null&&V++;return V}function Cn(E,V,j){V.isScene!==!0&&(V=Ae);let K=Ge.get(E),Z=b.state.lights,Pe=b.state.shadowsArray,He=Z.state.version,Ce=he.getParameters(E,Z.state,Pe,V,j,b.state.lightProbeGridArray),Ue=he.getProgramCacheKey(Ce),Xe=K.programs;K.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?V.environment:null,K.fog=V.fog;let nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;K.envMap=I.get(E.envMap||K.environment,nt),K.envMapRotation=K.environment!==null&&E.envMap===null?V.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",ct),Xe=new Map,K.programs=Xe,K.programVariants=new Map);let xt=Xe.get(Ue);if(xt!==void 0){if(K.currentProgram===xt&&K.lightsStateVersion===He)return pr(E,Ce),xt}else Ce.uniforms=he.getUniforms(E),N!==null&&E.isNodeMaterial&&N.build(E,j,Ce),E.onBeforeCompile(Ce,R),xt=he.acquireProgram(Ce,Ue),Xe.set(Ue,xt),K.uniforms=Ce.uniforms;let Ve=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=ie.uniform),pr(E,Ce),K.needsLights=ba(E),K.lightsStateVersion=He,K.needsLights&&(Ve.ambientLightColor.value=Z.state.ambient,Ve.lightProbe.value=Z.state.probe,Ve.sunLights.value=Z.state.sun,Ve.sunLightShadows.value=Z.state.sunShadow,Ve.directionalLights.value=Z.state.directional,Ve.directionalLightShadows.value=Z.state.directionalShadow,Ve.spotLights.value=Z.state.spot,Ve.spotLightShadows.value=Z.state.spotShadow,Ve.rectAreaLights.value=Z.state.rectArea,Ve.ltc_1.value=Z.state.rectAreaLTC1,Ve.ltc_2.value=Z.state.rectAreaLTC2,Ve.pointLights.value=Z.state.point,Ve.pointLightShadows.value=Z.state.pointShadow,Ve.hemisphereLights.value=Z.state.hemi,Ve.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ve.sunShadowCascade.value=Z.state.sunShadowCascade,Ve.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ve.spotLightMatrix.value=Z.state.spotLightMatrix,Ve.spotLightMap.value=Z.state.spotLightMap,Ve.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=vi(b.state.lightProbeGridArray),K.currentProgram=xt,K.uniformsList=null,xt}function al(E,V,j,K,Z){let Pe=Ge.get(E),He=Pe.currentProgram.id+","+K+","+Z,Ce=Pe.programVariants.get(He);return Ce===void 0?(Ce=Cn(E,V,j),Pe.programVariants.set(He,Ce)):(Pe.currentProgram=Ce,Pe.uniformsList=null,Pe.outputColorSpace=K,Pe.toneMapping=Z),Ce}function fr(E){if(E.uniformsList===null){let V=E.currentProgram.getUniforms();E.uniformsList=ea.seqWithValue(V.seq,E.uniforms)}return E.uniformsList}function pr(E,V){let j=Ge.get(E);j.outputColorSpace=V.outputColorSpace,j.batching=V.batching,j.batchingColor=V.batchingColor,j.instancing=V.instancing,j.instancingColor=V.instancingColor,j.instancingMorph=V.instancingMorph,j.skinning=V.skinning,j.morphTargets=V.morphTargets,j.morphNormals=V.morphNormals,j.morphColors=V.morphColors,j.morphTargetsCount=V.morphTargetsCount,j.numClippingPlanes=V.numClippingPlanes,j.numIntersection=V.numClipIntersection,j.vertexAlphas=V.vertexAlphas,j.vertexTangents=V.vertexTangents,j.toneMapping=V.toneMapping}function eu(E,V,j,K,Z){V.isScene!==!0&&(V=Ae),je.resetTextureUnits();let Pe=V.fog,He=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?V.environment:null,Ce=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:lt.workingColorSpace,Ue=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Xe=I.get(K.envMap||He,Ue),nt=K.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,xt=!!j.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ve=!!j.morphAttributes.position,vt=!!j.morphAttributes.normal,Yt=!!j.morphAttributes.color,Nt=$n;K.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Nt=R.toneMapping);let Pt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Pt!==void 0?Pt.length:0,We=Ge.get(K),Sn=b.state.lights;if(de===!0&&(se===!0||E!==W)){let Ht=E===W&&K.id===B;ie.setState(K,E,Ht)}let bt=!1,As=!1;K.version===We.__version?We.needsLights&&We.lightsStateVersion!==Sn.state.version||Z.isBatchedMesh&&We.batching===!1||!Z.isBatchedMesh&&We.batching===!0||Z.isBatchedMesh&&We.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&We.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&We.instancing===!1||!Z.isInstancedMesh&&We.instancing===!0||Z.isSkinnedMesh&&We.skinning===!1||!Z.isSkinnedMesh&&We.skinning===!0||Z.isInstancedMesh&&We.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&We.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&We.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&We.instancingMorph===!1&&Z.morphTexture!==null||We.envMap!==Xe||K.fog===!0&&We.fog!==Pe||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==ie.numPlanes||We.numIntersection!==ie.numIntersection)||We.vertexAlphas!==nt||We.vertexTangents!==xt||We.morphTargets!==Ve||We.morphNormals!==vt||We.morphColors!==Yt||We.morphTargetsCount!==dn||We.numLightProbeGrids!==vi(b.state.lightProbeGridArray)?bt=!0:(We.outputColorSpace!==Ce||We.toneMapping!==Nt)&&(As=!0):(bt=!0,We.__version=K.version);let fn=We.currentProgram;(bt===!0||As===!0)&&(fn=As===!0?al(K,V,Z,Ce,Nt):Cn(K,V,Z),N&&K.isNodeMaterial&&N.onUpdateProgram(K,fn,We));let ol=!1,ss=!1,Rs=!1,St=fn.getUniforms(),ln=We.uniforms;if(me.useProgram(fn.program)&&(ol=!0,ss=!0,Rs=!0),K.id!==B&&(B=K.id,ss=!0),ol||W!==E){me.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(U,"projectionMatrix",E.projectionMatrix),St.setValue(U,"viewMatrix",E.matrixWorldInverse);let rn=St.map.cameraPosition;rn!==void 0&&rn.setValue(U,ze.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&St.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&St.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,ss=!0,Rs=!0)}if(We.needsLights&&(Sn.state.sunShadowMap.length>0&&St.setValue(U,"sunShadowMap",Sn.state.sunShadowMap,je),Sn.state.directionalShadowMap.length>0&&St.setValue(U,"directionalShadowMap",Sn.state.directionalShadowMap,je),Sn.state.spotShadowMap.length>0&&St.setValue(U,"spotShadowMap",Sn.state.spotShadowMap,je),Sn.state.pointShadowMap.length>0&&St.setValue(U,"pointShadowMap",Sn.state.pointShadowMap,je)),Z.isSkinnedMesh){St.setOptional(U,Z,"bindMatrix"),St.setOptional(U,Z,"bindMatrixInverse");let Ht=Z.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),St.setValue(U,"boneTexture",Ht.boneTexture,je))}Z.isBatchedMesh&&(St.setOptional(U,Z,"batchingTexture"),St.setValue(U,"batchingTexture",Z._matricesTexture,je),St.setOptional(U,Z,"batchingIdTexture"),St.setValue(U,"batchingIdTexture",Z._indirectTexture,je),St.setOptional(U,Z,"batchingColorTexture"),Z._colorsTexture!==null&&St.setValue(U,"batchingColorTexture",Z._colorsTexture,je));let ti=j.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&X.update(Z,j,fn),(ss||We.receiveShadow!==Z.receiveShadow)&&(We.receiveShadow=Z.receiveShadow,St.setValue(U,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&V.environment!==null&&(ln.envMapIntensity.value=V.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=S1()),ss){if(St.setValue(U,"toneMappingExposure",R.toneMappingExposure),We.needsLights&&tu(ln,Rs),Pe&&K.fog===!0&&be.refreshFogUniforms(ln,Pe),be.refreshMaterialUniforms(ln,K,ne,ce,b.state.transmissionRenderTarget[E.id]),We.needsLights&&We.numLightProbeGrids>0){let Ht=_,rn=0;for(let Di of b.state.lightProbeGridArray)Di.texture!==null&&(Ht.textures[rn]=Di.texture,Ht.min[rn]=Di.boundingBox.min,Ht.max[rn]=Di.boundingBox.max,Ht.resolution[rn]=Di.resolution,rn++);for(let Di in Ht)Ht[Di].length=rn;ln.probesSH.value=Ht.textures,ln.probesMin.value=Ht.min,ln.probesMax.value=Ht.max,ln.probesResolution.value=Ht.resolution}ea.upload(U,fr(We),ln,je)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ea.upload(U,fr(We),ln,je),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&St.setValue(U,"center",Z.center),St.setValue(U,"modelViewMatrix",Z.modelViewMatrix),St.setValue(U,"normalMatrix",Z.normalMatrix),St.setValue(U,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){let Ht=K.uniformsGroups;for(let rn=0,Di=Ht.length;rn<Di;rn++){let kf=Ht[rn];ke.update(kf,fn),ke.bind(kf,fn)}}return fn}function tu(E,V){E.ambientLightColor.needsUpdate=V,E.lightProbe.needsUpdate=V,E.sunLights.needsUpdate=V,E.sunLightShadows.needsUpdate=V,E.directionalLights.needsUpdate=V,E.directionalLightShadows.needsUpdate=V,E.pointLights.needsUpdate=V,E.pointLightShadows.needsUpdate=V,E.spotLights.needsUpdate=V,E.spotLightShadows.needsUpdate=V,E.rectAreaLights.needsUpdate=V,E.hemisphereLights.needsUpdate=V}function ba(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(E,V,j){let K=Ge.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=V,Ge.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:j,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,V){let j=Ge.get(E);j.__webglFramebuffer=V,j.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(E,V=0,j=0){q=E,D=V,k=j;let K=null,Z=!1,Pe=!1;if(E){let Ce=Ge.get(E);if(Ce.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(U.FRAMEBUFFER,Ce.__webglFramebuffer),$.copy(E.viewport),ve.copy(E.scissor),te=E.scissorTest,me.viewport($),me.scissor(ve),me.setScissorTest(te),B=-1;return}else if(Ce.__webglFramebuffer===void 0)je.setupRenderTarget(E);else if(Ce.__hasExternalTextures)je.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let nt=E.depthTexture;if(Ce.__boundDepthTexture!==nt){if(nt!==null&&Ge.has(nt)&&(E.width!==nt.image.width||E.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Pe=!0);let Xe=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xe[V])?K=Xe[V][j]:K=Xe[V],Z=!0):E.samples>0&&je.useMultisampledRTT(E)===!1?K=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(Xe)?K=Xe[j]:K=Xe,$.copy(E.viewport),ve.copy(E.scissor),te=E.scissorTest}else $.copy(ue).multiplyScalar(ne).floor(),ve.copy(Se).multiplyScalar(ne).floor(),te=qe;if(j!==0&&(K=H),me.bindFramebuffer(U.FRAMEBUFFER,K)&&me.drawBuffers(E,K),me.viewport($),me.scissor(ve),me.setScissorTest(te),Z){let Ce=Ge.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ce.__webglTexture,j)}else if(Pe){let Ce=V;for(let Ue=0;Ue<E.textures.length;Ue++){let Xe=Ge.get(E.textures[Ue]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ue,Xe.__webglTexture,j,Ce)}}else if(E!==null&&j!==0){let Ce=Ge.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ce.__webglTexture,j)}B=-1};function wa(E){let V=Ge.get(E);return(V.__readFormat!==E.format||V.__readType!==E.type)&&(V.__readFormat=E.format,V.__readType=E.type,V.__formatReadable=it.textureFormatReadable(E.format),V.__typeReadable=it.textureTypeReadable(E.type)),V}this.readRenderTargetPixels=function(E,V,j,K,Z,Pe,He,Ce=0){if(!(E&&E.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){me.bindFramebuffer(U.FRAMEBUFFER,Ue);try{let Xe=E.textures[Ce],nt=Xe.format,xt=Xe.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let Ve=wa(Xe);if(Ve.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=E.width-K&&j>=0&&j<=E.height-Z&&U.readPixels(V,j,K,Z,fe.convert(nt),fe.convert(xt),Pe)}finally{let Xe=q!==null?Ge.get(q).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(E,V,j,K,Z,Pe,He,Ce=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(V>=0&&V<=E.width-K&&j>=0&&j<=E.height-Z){me.bindFramebuffer(U.FRAMEBUFFER,Ue);let Xe=E.textures[Ce],nt=Xe.format,xt=Xe.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Ce);let Ve=wa(Xe);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,Pe.byteLength,U.STREAM_READ),U.readPixels(V,j,K,Z,fe.convert(nt),fe.convert(xt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let Yt=q!==null?Ge.get(q).__webglFramebuffer:null;me.bindFramebuffer(U.FRAMEBUFFER,Yt);let Nt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await um(U,Nt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Pe),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(vt),U.deleteSync(Nt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,V=null,j=0){let K=Math.pow(2,-j),Z=Math.floor(E.image.width*K),Pe=Math.floor(E.image.height*K),He=V!==null?V.x:0,Ce=V!==null?V.y:0;je.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,j,0,0,He,Ce,Z,Pe),me.unbindTexture()},this.copyTextureToTexture=function(E,V,j=null,K=null,Z=0,Pe=0){let He,Ce,Ue,Xe,nt,xt,Ve,vt,Yt,Nt=E.isCompressedTexture?E.mipmaps[Pe]:E.image;if(j!==null)He=j.max.x-j.min.x,Ce=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,Xe=j.min.x,nt=j.min.y,xt=j.isBox3?j.min.z:0;else{let St=Math.pow(2,-Z);He=Math.floor(Nt.width*St),Ce=Math.floor(Nt.height*St),E.isDataArrayTexture?Ue=Nt.depth:E.isData3DTexture?Ue=Math.floor(Nt.depth*St):Ue=1,Xe=0,nt=0,xt=0}K!==null?(Ve=K.x,vt=K.y,Yt=K.z):(Ve=0,vt=0,Yt=0);let Pt=fe.convert(V.format),dn=fe.convert(V.type),We;V.isData3DTexture?(je.setTexture3D(V,0),We=U.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(je.setTexture2DArray(V,0),We=U.TEXTURE_2D_ARRAY):(je.setTexture2D(V,0),We=U.TEXTURE_2D),me.activeTexture(U.TEXTURE0),me.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,V.flipY),me.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),me.pixelStorei(U.UNPACK_ALIGNMENT,V.unpackAlignment);let Sn=me.getParameter(U.UNPACK_ROW_LENGTH),bt=me.getParameter(U.UNPACK_IMAGE_HEIGHT),As=me.getParameter(U.UNPACK_SKIP_PIXELS),fn=me.getParameter(U.UNPACK_SKIP_ROWS),ol=me.getParameter(U.UNPACK_SKIP_IMAGES);me.pixelStorei(U.UNPACK_ROW_LENGTH,Nt.width),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt.height),me.pixelStorei(U.UNPACK_SKIP_PIXELS,Xe),me.pixelStorei(U.UNPACK_SKIP_ROWS,nt),me.pixelStorei(U.UNPACK_SKIP_IMAGES,xt);let ss=E.isDataArrayTexture||E.isData3DTexture,Rs=V.isDataArrayTexture||V.isData3DTexture;if(E.isDepthTexture){let St=Ge.get(E),ln=Ge.get(V),ti=Ge.get(St.__renderTarget),Ht=Ge.get(ln.__renderTarget);me.bindFramebuffer(U.READ_FRAMEBUFFER,ti.__webglFramebuffer),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let rn=0;rn<Ue;rn++)ss&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,Z,xt+rn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ge.get(V).__webglTexture,Pe,Yt+rn)),U.blitFramebuffer(Xe,nt,Xe+He,nt+Ce,Ve,vt,Ve+He,vt+Ce,U.DEPTH_BUFFER_BIT,U.NEAREST);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(Z!==0||E.isRenderTargetTexture||Ge.has(E)){let St=Ge.get(E),ln=Ge.get(V);me.bindFramebuffer(U.READ_FRAMEBUFFER,C),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,P);for(let ti=0;ti<Ue;ti++)ss?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,St.__webglTexture,Z,xt+ti):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,St.__webglTexture,Z),Rs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ln.__webglTexture,Pe,Yt+ti):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ln.__webglTexture,Pe),Z!==0?U.blitFramebuffer(Xe,nt,Xe+He,nt+Ce,Ve,vt,Ve+He,vt+Ce,U.COLOR_BUFFER_BIT,U.NEAREST):Rs?U.copyTexSubImage3D(We,Pe,Ve,vt,Yt+ti,Xe,nt,He,Ce):U.copyTexSubImage2D(We,Pe,Ve,vt,Xe,nt,He,Ce);me.bindFramebuffer(U.READ_FRAMEBUFFER,null),me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Rs?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(We,Pe,Ve,vt,Yt,He,Ce,Ue,Pt,dn,Nt.data):V.isCompressedArrayTexture?U.compressedTexSubImage3D(We,Pe,Ve,vt,Yt,He,Ce,Ue,Pt,Nt.data):U.texSubImage3D(We,Pe,Ve,vt,Yt,He,Ce,Ue,Pt,dn,Nt):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Pe,Ve,vt,He,Ce,Pt,dn,Nt.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Pe,Ve,vt,Nt.width,Nt.height,Pt,Nt.data):U.texSubImage2D(U.TEXTURE_2D,Pe,Ve,vt,He,Ce,Pt,dn,Nt);me.pixelStorei(U.UNPACK_ROW_LENGTH,Sn),me.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt),me.pixelStorei(U.UNPACK_SKIP_PIXELS,As),me.pixelStorei(U.UNPACK_SKIP_ROWS,fn),me.pixelStorei(U.UNPACK_SKIP_IMAGES,ol),Pe===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&U.generateMipmap(We),me.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?je.setTextureCube(E,0):E.isData3DTexture?je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?je.setTexture2DArray(E,0):je.setTexture2D(E,0),me.unbindTexture()},this.resetState=function(){D=0,k=0,q=null,me.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var er=[{id:"apex",name:"APEX R",class:"GT3",style:"gt",number:7,tagline:"Mid-engine GT racer. Balanced, communicative, built for long stints.",drivetrain:"RWD",layout:"Mid-engine",powerKw:405,mass:1290,cgHeight:.43,wheelbase:2.63,trackF:1.67,trackR:1.63,frontWeight:.45,yawRadius:1.18,wheelRadius:.335,wheelInertia:1.5,gripScale:1,engine:{type:"ice",cylinders:8,idle:1200,redline:8600,limiter:8900,inertia:.2,brake:55,torque:[[1e3,330],[2500,420],[4e3,505],[5500,560],[6800,575],[7800,548],[8900,470]],fuelRate:.046},gears:[3.1,2.3,1.82,1.49,1.25,1.07],finalDrive:3.6,shiftTime:.075,efficiency:.9,aero:{cd0:.8,clF0:.55,clR0:.55,kF:.085,kR:.11,kdF:.006,kdR:.016,floor:.55,hOpt:.055,drsDrag:.1},brakeTorque:13200,brakeBias:.57,fuelCapacity:110,fuelDefault:45,springs:[120,130],susp:{unsprung:42,rcF:.05,rcR:.06,antiDive:.25,antiSquat:.3,camberGain:.55,bumpTravel:.045,droop:.07},dims:{length:4.62,width:2.02,height:1.19},color:"#e8ecef",accent:"#ff3b2f"},{id:"proto",name:"PROTO LM",class:"LMP",style:"proto",number:11,tagline:"Closed-cockpit prototype. Huge downforce, ruthless on the brakes.",drivetrain:"RWD",layout:"Mid-engine",powerKw:500,mass:960,cgHeight:.33,wheelbase:3.01,trackF:1.62,trackR:1.58,frontWeight:.44,yawRadius:1.25,wheelRadius:.34,wheelInertia:1.3,gripScale:1.04,engine:{type:"ice",cylinders:6,idle:2e3,redline:9600,limiter:9800,inertia:.14,brake:50,torque:[[2e3,360],[4e3,470],[5500,540],[7e3,560],[8500,540],[9800,470]],fuelRate:.05},gears:[2.95,2.25,1.82,1.53,1.32,1.16,1.04],finalDrive:3.55,shiftTime:.04,efficiency:.92,aero:{cd0:.82,clF0:1.15,clR0:1.05,kF:.13,kR:.16,kdF:.008,kdR:.02,floor:1.45,hOpt:.045,drsDrag:.12},brakeTorque:12500,brakeBias:.56,fuelCapacity:75,fuelDefault:35,springs:[170,180],susp:{unsprung:36,rcF:.03,rcR:.045,antiDive:.3,antiSquat:.35,camberGain:.65,bumpTravel:.035,droop:.06},dims:{length:4.75,width:1.98,height:1.05},color:"#121417",accent:"#2ee6c5"},{id:"nightfall",name:"NIGHTFALL V12",class:"HYPER",style:"super",number:12,tagline:"Road-legal hypercar. Low drag, enormous top end, handles with respect.",drivetrain:"RWD",layout:"Mid-engine V12",powerKw:560,mass:1495,cgHeight:.46,wheelbase:2.7,trackF:1.7,trackR:1.66,frontWeight:.42,yawRadius:1.25,wheelRadius:.345,wheelInertia:1.7,gripScale:.93,engine:{type:"ice",cylinders:12,idle:1e3,redline:8900,limiter:9200,inertia:.26,brake:60,torque:[[1e3,420],[2500,560],[4e3,650],[5500,700],[7e3,690],[8200,640],[9200,560]],fuelRate:.06},gears:[3.3,2.4,1.86,1.5,1.24,1.04,.88],finalDrive:3.35,shiftTime:.09,efficiency:.88,aero:{cd0:.7,clF0:.3,clR0:.35,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.35,hOpt:.07,drsDrag:.06},brakeTorque:13e3,brakeBias:.6,fuelCapacity:90,fuelDefault:45,springs:[95,105],susp:{unsprung:45,rcF:.06,rcR:.075,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.055,droop:.08},dims:{length:4.7,width:2.04,height:1.14},color:"#6a2bd6",accent:"#ffb020"},{id:"rally",name:"RALLY XR",class:"TCR",style:"rally",number:33,tagline:"All-wheel-drive hot hatch. Short gears, forgiving, loves kerbs.",drivetrain:"AWD",layout:"Front-engine",powerKw:290,awdFront:.42,mass:1230,cgHeight:.5,wheelbase:2.58,trackF:1.6,trackR:1.58,frontWeight:.58,yawRadius:1.12,wheelRadius:.33,wheelInertia:1.3,gripScale:.97,engine:{type:"ice",cylinders:4,idle:1e3,redline:7400,limiter:7600,inertia:.17,brake:40,torque:[[1e3,260],[2200,420],[3500,470],[5e3,470],[6200,430],[7600,360]],fuelRate:.035},gears:[3.4,2.42,1.85,1.48,1.2,1],finalDrive:4.1,shiftTime:.07,efficiency:.86,aero:{cd0:.74,clF0:.35,clR0:.4,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.25,hOpt:.08,drsDrag:.07},brakeTorque:10500,brakeBias:.64,fuelCapacity:70,fuelDefault:35,springs:[80,70],susp:{unsprung:40,rcF:.09,rcR:.1,antiDive:.15,antiSquat:.15,camberGain:.35,bumpTravel:.07,droop:.1},dims:{length:4.3,width:1.9,height:1.4},color:"#ff6a1a",accent:"#111418"},{id:"volt",name:"VOLT GT-E",class:"E-GT",style:"ev",number:1,tagline:"Twin-motor electric grand tourer. Instant torque, heavy, single speed.",drivetrain:"AWD",layout:"Twin motor",powerKw:520,awdFront:.4,mass:1840,cgHeight:.4,wheelbase:2.9,trackF:1.68,trackR:1.66,frontWeight:.49,yawRadius:1.32,wheelRadius:.345,wheelInertia:1.8,gripScale:.95,engine:{type:"ev",idle:0,redline:16e3,limiter:16500,inertia:.08,brake:45,maxTorque:1050,fuelRate:0},gears:[1],finalDrive:8.6,shiftTime:0,efficiency:.94,aero:{cd0:.64,clF0:.25,clR0:.3,kF:.045,kR:.07,kdF:.004,kdR:.011,floor:.3,hOpt:.07,drsDrag:.05},brakeTorque:14500,brakeBias:.6,fuelCapacity:0,fuelDefault:0,springs:[110,115],susp:{unsprung:48,rcF:.06,rcR:.07,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.05,droop:.08},dims:{length:4.95,width:2,height:1.28},color:"#1fb7c7",accent:"#e8ecef"},{id:"formula",name:"VORTEX FR",class:"FORMULA",style:"formula",number:4,tagline:"Open-wheel single-seater. Featherweight, savage downforce, punishes every mistake.",drivetrain:"RWD",layout:"Mid-engine V6 hybrid",powerKw:740,mass:800,cgHeight:.28,wheelbase:3.6,trackF:1.6,trackR:1.55,frontWeight:.45,yawRadius:1.3,wheelRadius:.36,wheelInertia:1.2,gripScale:1.1,engine:{type:"ice",cylinders:6,idle:4e3,redline:12e3,limiter:12500,inertia:.08,brake:45,torque:[[4e3,430],[6e3,540],[8e3,620],[1e4,630],[11500,600],[12500,540]],fuelRate:.05},gears:[3,2.35,1.95,1.66,1.45,1.29,1.16,1.05],finalDrive:4.55,shiftTime:.03,efficiency:.93,aero:{cd0:.95,clF0:1.4,clR0:1.3,kF:.15,kR:.17,kdF:.009,kdR:.022,floor:1.9,hOpt:.04,drsDrag:.16},brakeTorque:10500,brakeBias:.56,fuelCapacity:100,fuelDefault:40,springs:[200,190],susp:{unsprung:30,rcF:.04,rcR:.06,antiDive:.35,antiSquat:.4,camberGain:.7,bumpTravel:.03,droop:.05},dims:{length:5.5,width:2,height:.97},color:"#0d1b2a",accent:"#ffcf3a"}],dh=s=>er.find(e=>e.id===s)||er[0],Jn={soft:{id:"soft",name:"Soft",color:"#ff3b3b",mu:1.78,wetMu:.82,tOpt:92,window:14,wear:1.7,heat:1.15},medium:{id:"medium",name:"Medium",color:"#ffd23f",mu:1.7,wetMu:.8,tOpt:98,window:16,wear:1,heat:1},hard:{id:"hard",name:"Hard",color:"#f2f2f2",mu:1.62,wetMu:.76,tOpt:106,window:18,wear:.6,heat:.88},wet:{id:"wet",name:"Wet",color:"#3aa0ff",mu:1.42,wetMu:1.36,tOpt:62,window:16,wear:2.4,heat:1.25}},Hd={asphalt:{mu:1,crr:.013,drag:0,bump:0},kerb:{mu:.9,crr:.018,drag:0,bump:1},runoff:{mu:.94,crr:.016,drag:0,bump:0},grass:{mu:.58,crr:.045,drag:.0034,bump:.35},gravel:{mu:.48,crr:.16,drag:.016,bump:.7}};function b1(s){let e=[],t=s.length;for(let n=0;n<t;n++){let i=s[(n-1+t)%t],r=s[n],a=s[(n+1)%t],o=r[3]||25,l=Qm(r[0]-i[0],r[1]-i[1]),c=Qm(a[0]-r[0],a[1]-r[1]),h=[r[0]-l[0]*o,r[1]-l[1]*o],u=[r[0]+c[0]*o,r[1]+c[1]*o];for(let d of[0,.5,1]){let f=1-d;e.push([f*f*h[0]+2*f*d*r[0]+d*d*u[0],f*f*h[1]+2*f*d*r[1]+d*d*u[1],r[2]||0])}}return e}function Qm(s,e){let t=Math.hypot(s,e)||1;return[s/t,e/t]}var Bo=[{id:"suncoast",name:"Suncoast Ring",country:"Pacific Coast",theme:"coast",description:"A fast coastal circuit: a 650 m main straight, a technical clifftop complex and a long sweeping back section where aero balance decides the lap.",width:14,barrier:16,hills:.7,defaultTime:"golden",laps:5,startIndex:0,points:[[0,-150,0],[0,100,0],[0,330,.5],[-10,430,1],[-55,495,2],[-130,512,3],[-230,497,4],[-300,522,6],[-360,590,8],[-440,620,10],[-520,592,11],[-560,520,11],[-552,430,10],[-600,362,9],[-680,332,8],[-740,262,7],[-748,150,6],[-702,60,5],[-690,-60,4],[-722,-170,3],[-692,-262,2],[-612,-302,2],[-522,-272,1],[-452,-322,1],[-352,-382,.5],[-222,-402,0],[-112,-420,0],[-32,-392,0],[0,-310,0]]},{id:"ironwood",name:"Ironwood Park",country:"Northern Highlands",theme:"forest",description:"Old-school parkland circuit carved through pine forest. Big elevation change, blind crests and a plunging downhill section that punishes cold brakes.",width:12.5,barrier:13,hills:1.8,defaultTime:"morning",laps:5,startIndex:0,points:[[0,0,10],[0,200,11],[0,400,13],[25,490,15],[100,535,17],[195,520,19],[255,465,22],[275,380,24],[340,305,26],[445,290,27],[540,325,29],[615,400,31],[640,500,33],[605,590,35],[520,635,36],[430,640,37],[370,705,38],[260,760,38],[120,770,36],[-20,720,33],[-120,630,30],[-160,500,26],[-140,380,22],[-190,250,18],[-260,150,15],[-270,30,12],[-210,-80,10],[-120,-140,9],[-40,-120,9],[0,-60,10]]},{id:"harbour",name:"Neon Harbour",country:"Port District",theme:"city",description:"A night street race between dockside warehouses. Ninety-degree corners, walls on every exit and a 700 m blast along the waterfront.",width:11.5,barrier:3.2,hills:0,defaultTime:"night",laps:6,startIndex:0,street:!0,points:b1([[0,420,0,32],[-180,420,0,24],[-180,560,0,24],[-420,560,0,30],[-420,300,0,22],[-300,300,0,22],[-300,120,0,30],[-520,120,0,34],[-520,-180,0,40],[-250,-260,0,30],[-120,-180,0,20],[0,-260,0,28]])}],Gd=s=>Bo.find(e=>e.id===s)||Bo[0],_s={morning:{id:"morning",name:"Morning",sunElevation:18,sunAzimuth:110,exposure:.76},noon:{id:"noon",name:"Midday",sunElevation:58,sunAzimuth:165,exposure:.56},golden:{id:"golden",name:"Golden hour",sunElevation:11,sunAzimuth:250,exposure:.85},night:{id:"night",name:"Night",sunElevation:-12,sunAzimuth:250,exposure:.85}},En={dry:{id:"dry",name:"Dry",wet:0,cloud:.1,ambient:24},overcast:{id:"overcast",name:"Overcast",wet:0,cloud:.8,ambient:17},rain:{id:"rain",name:"Rain",wet:1,cloud:1,ambient:13}},fh={grandprix:{id:"grandprix",name:"Grand Prix",blurb:"Standing start, full field, flags, penalties and DRS.",ai:!0},sprint:{id:"sprint",name:"Sprint",blurb:"Three-lap dash. Grid order reversed, no DRS for the first lap.",ai:!0},endurance:{id:"endurance",name:"Endurance",blurb:"Long race with tyre wear, fuel load and one mandatory pit stop.",ai:!0},timetrial:{id:"timetrial",name:"Time Trial",blurb:"Solo running against the clock and your ghost. Track limits delete laps.",ai:!1},championship:{id:"championship",name:"Championship",blurb:"Three rounds, one per circuit. 25-18-15-12-10-8-6-4 points plus fastest lap.",ai:!0}},e0=[25,18,15,12,10,8,6,4,2,1],t0=[{name:"L. Moreau",code:"MOR",skill:.985,aggression:.7},{name:"K. Tanaka",code:"TAN",skill:.975,aggression:.5},{name:"A. Okafor",code:"OKA",skill:.97,aggression:.65},{name:"S. Lindqvist",code:"LIN",skill:.962,aggression:.45},{name:"R. Duarte",code:"DUA",skill:.955,aggression:.8},{name:"M. Petrova",code:"PET",skill:.95,aggression:.55},{name:"J. Whitlock",code:"WHI",skill:.945,aggression:.6},{name:"D. Castell",code:"CAS",skill:.94,aggression:.5},{name:"E. Novak",code:"NOV",skill:.935,aggression:.4}],zo=["#e8ecef","#121417","#ff3b2f","#ff6a1a","#ffd23f","#38e07b","#1fb7c7","#2f6bff","#6a2bd6","#ff4fa3","#8a96a3","#c9fb61"],Vd={simulation:{id:"simulation",name:"Simulation",grip:1},sport:{id:"sport",name:"Sport",grip:1.12},arcade:{id:"arcade",name:"Arcade",grip:1.26}},ko={rookie:{id:"rookie",name:"Rookie",pace:.78},club:{id:"club",name:"Club",pace:.85},pro:{id:"pro",name:"Pro",pace:.93},alien:{id:"alien",name:"Alien",pace:1}};var n0="horizon-run-save-v2";function i0(s){return{frontWing:5,rearWing:6,rideF:Math.round(s.aero.hOpt*1e3+5),rideR:Math.round(s.aero.hOpt*1e3+15),springF:s.springs[0],springR:s.springs[1],arbF:6,arbR:5,bumpF:6,bumpR:6,reboundF:7,reboundR:7,brakeBias:Math.round(s.brakeBias*100),brakePressure:100,diffPower:55,diffCoast:35,preload:80,finalDrive:0,compound:"medium",pressureF:24.5,pressureR:24,camberF:-3,camberR:-2,fuel:s.fuelDefault}}function s0(){let s={};for(let t of er)s[t.id]=i0(t);let e={};for(let t of er)e[t.id]={body:t.color,accent:t.accent};return{version:2,profile:{name:"Driver",code:"YOU",number:17,created:Date.now(),races:0,wins:0,podiums:0,poles:0,fastestLaps:0,distance:0,penalties:0,records:{},history:[]},garage:{carId:"apex",colors:e},setups:s,event:{mode:"grandprix",trackId:"suncoast",laps:5,opponents:7,difficulty:"club",aiPace:0,catchup:"light",weather:"dry",time:"golden",startPos:"back",rules:{damage:!0,tyreWear:!0,fuel:!0,penalties:!0,flags:!0,drs:!0,ghost:!0}},championship:null,settings:{quality:"auto",gpu:"auto",ao:!0,gfxRev:2,dynamicRes:!0,resolution:1,shadows:!0,bloom:!0,motionBlur:!1,particles:!0,camera:"chase",fov:62,shake:.6,units:"kmh",physics:"simple",handling:"sport",abs:!0,tc:!0,stability:!0,steeringAid:!0,autoGears:!0,racingLine:"braking",autoDrs:!1,volume:.8,engineVolume:.9,sfxVolume:.8,showFps:!1,sensitivity:1,deadzone:.08,steerCurve:1.5,rumble:!0,bindings:{}},lastResult:null,ghosts:{}}}function r0(s,e){if(!e||typeof e!="object"||Array.isArray(e))return e===void 0?s:e;let t={...s};for(let n of Object.keys(e))t[n]=s&&typeof s[n]=="object"&&!Array.isArray(s[n])&&s[n]!==null?r0(s[n],e[n]):e[n];return t}function w1(s){let e=s0(),t=s.event,n=(a,o)=>Object.prototype.hasOwnProperty.call(o,a);n(t.mode,fh)||(t.mode=e.event.mode),Bo.some(a=>a.id===t.trackId)||(t.trackId=e.event.trackId),n(t.weather,En)||(t.weather=e.event.weather),t.time!=="auto"&&!n(t.time,_s)&&(t.time=e.event.time),n(t.difficulty,ko)||(t.difficulty=e.event.difficulty),["pole","middle","back","random"].includes(t.startPos)||(t.startPos=e.event.startPos),["off","light","strong"].includes(t.catchup)||(t.catchup=e.event.catchup),t.aiPace=Math.min(10,Math.max(-10,Math.round(+t.aiPace)||0)),t.laps=Math.min(30,Math.max(1,Math.round(+t.laps)||e.event.laps)),t.opponents=Math.min(9,Math.max(1,Math.round(+t.opponents)||e.event.opponents)),er.some(a=>a.id===s.garage.carId)||(s.garage.carId=e.garage.carId);for(let a of er)(!s.setups[a.id]||typeof s.setups[a.id]!="object")&&(s.setups[a.id]=e.setups[a.id]),s.garage.colors[a.id]||(s.garage.colors[a.id]=e.garage.colors[a.id]);let i=s.settings;i.gfxRev>=2||(i.quality="auto",i.gfxRev=2),["auto","low","medium","high","ultra"].includes(i.quality)||(i.quality="auto"),["auto","integrated","dedicated"].includes(i.gpu)||(i.gpu="auto"),["simulation","sport","arcade"].includes(i.handling)||(i.handling="sport"),["simple","real"].includes(i.physics)||(i.physics="simple");let r=s.championship;return r&&(!Array.isArray(r.tracks)||!r.tracks.every(a=>Bo.some(o=>o.id===a))||typeof r.standings!="object")&&(s.championship=null),s}var ia=null;function sa(){if(ia)return ia;let s=null;try{s=JSON.parse(localStorage.getItem(n0)||"null")}catch{s=null}return ia=w1(r0(s0(),s||{})),ia}function Wd(s=ia){ia=s;try{localStorage.setItem(n0,JSON.stringify(s))}catch{}}var T1=()=>dh(sa().garage.carId),a0=()=>{let s=sa(),e=T1();return{...i0(e),...s.setups[e.id]||{}}};function Xd(s,e){return`${s}|${e}`}function Gn(s,e=!1){if(s==null||!isFinite(s))return"--:--.---";let t=s<0?"-":e?"+":"";s=Math.abs(s);let n=Math.floor(s/60),i=s-n*60;return n>0?`${t}${n}:${i.toFixed(3).padStart(6,"0")}`:`${t}${i.toFixed(3)}`}function o0(s,e){return e==="mph"?s*2.23694:s*3.6}var Mt={ASPHALT:0,KERB:1,GRASS:2,GRAVEL:3,RUNOFF:4},qd=["asphalt","kerb","grass","gravel","runoff"],E1=2,l0=4;function A1(s,e,t,n,i,r){let a=(d,f)=>Math.pow(Math.hypot(f[0]-d[0],f[1]-d[1],(f[2]-d[2])*2)||1e-4,.5),l=0+a(s,e),c=l+a(e,t),h=c+a(t,n),u=l+(c-l)*i;for(let d=0;d<3;d++){let f=(l-u)/(l-0)*s[d]+(u-0)/(l-0)*e[d],p=(c-u)/(c-l)*e[d]+(u-l)/(c-l)*t[d],x=(h-u)/(h-c)*t[d]+(u-c)/(h-c)*n[d],m=(c-u)/(c-0)*f+(u-0)/(c-0)*p,g=(h-u)/(h-l)*p+(u-l)/(h-l)*x;r[d]=(c-u)/(c-l)*m+(u-l)/(c-l)*g}return r}var ph=class{constructor(e){this.def=e,this.width=e.width,this.halfW=e.width/2,this.street=!!e.street,this.build()}build(){let e=this.def.points,t=e.length,n=[],i=[0,0,0];for(let _=0;_<t;_++){let w=e[(_-1+t)%t],b=e[_],y=e[(_+1)%t],S=e[(_+2)%t],A=Math.max(8,Math.ceil(Math.hypot(y[0]-b[0],y[1]-b[1])/1));for(let R=0;R<A;R++)A1(w,b,y,S,R/A,i),n.push([i[0],i[1],i[2]])}let r=[0];for(let _=1;_<=n.length;_++){let w=n[_-1],b=n[_%n.length];r.push(r[_-1]+Math.hypot(b[0]-w[0],b[1]-w[1]))}let a=r[r.length-1],o=Math.round(a/E1);this.N=o,this.length=a,this.ds=a/o;let l=this.px=new Float32Array(o),c=this.pz=new Float32Array(o),h=this.py=new Float32Array(o),u=0;for(let _=0;_<o;_++){let w=_*this.ds;for(;r[u+1]<w;)u++;let b=(w-r[u])/(r[u+1]-r[u]||1),y=n[u],S=n[(u+1)%n.length];l[_]=y[0]+(S[0]-y[0])*b,c[_]=y[1]+(S[1]-y[1])*b,h[_]=y[2]+(S[2]-y[2])*b}for(let _=0;_<6;_++){let w=h.slice();for(let b=0;b<o;b++){let y=0;for(let S=-6;S<=6;S++)y+=w[(b+S+o)%o];h[b]=y/13}}let d=this.tx=new Float32Array(o),f=this.tz=new Float32Array(o),p=this.nx=new Float32Array(o),x=this.nz=new Float32Array(o),m=this.heading=new Float32Array(o),g=this.grade=new Float32Array(o);for(let _=0;_<o;_++){let w=(_-1+o)%o,b=(_+1)%o,y=l[b]-l[w],S=c[b]-c[w],A=Math.hypot(y,S)||1;y/=A,S/=A,d[_]=y,f[_]=S,p[_]=S,x[_]=-y,m[_]=Math.atan2(y,S),g[_]=(h[b]-h[w])/(2*this.ds)}let v=this.curv=new Float32Array(o);for(let _=0;_<o;_++){let w=(_-2+o)%o,b=(_+2)%o,y=m[b]-m[w];for(;y>Math.PI;)y-=2*Math.PI;for(;y<-Math.PI;)y+=2*Math.PI;v[_]=y/(4*this.ds)}Ho(v,4,3);let M=this.vcurv=new Float32Array(o);for(let _=0;_<o;_++){let w=(_-3+o)%o,b=(_+3)%o;M[_]=(h[b]-2*h[_]+h[w])/(9*this.ds*this.ds)}Ho(M,4,3),this.buildHash(),this.buildSides(),this.buildSectorsAndZones(),this.buildRacingLine(),this.buildCorners(),this.buildPit()}buildHash(){this.cell=40,this.hash=new Map;for(let r=0;r<this.N;r++){let a=this.key(Math.floor(this.px[r]/this.cell),Math.floor(this.pz[r]/this.cell)),o=this.hash.get(a);o||this.hash.set(a,o=[]),o.push(r)}let e=1/0,t=-1/0,n=1/0,i=-1/0;for(let r=0;r<this.N;r++)e=Math.min(e,this.px[r]),t=Math.max(t,this.px[r]),n=Math.min(n,this.pz[r]),i=Math.max(i,this.pz[r]);this.bounds={minX:e,maxX:t,minZ:n,maxZ:i,cx:(e+t)/2,cz:(n+i)/2,size:Math.max(t-e,i-n)}}key(e,t){return e*73856093^t*19349663}globalNearest(e,t,n=1,i=null){let r=Math.floor(e/this.cell),a=Math.floor(t/this.cell),o=-1,l=1/0;for(let c=n;c<=40;c=c*2+1){for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++){let d=this.hash.get(this.key(r+h,a+u));if(d)for(let f of d){if(i&&i(f))continue;let p=(this.px[f]-e)**2+(this.pz[f]-t)**2;p<l&&(l=p,o=f)}}if(o>=0)break}return{i:o,d:Math.sqrt(l)}}buildSides(){let e=this.N,t=this.halfW;this.kerbL=new Uint8Array(e),this.kerbR=new Uint8Array(e),this.runL=new Uint8Array(e),this.runR=new Uint8Array(e),this.barL=new Float32Array(e),this.barR=new Float32Array(e);let n=[];for(let l=0;l<e;l++)Math.abs(this.curv[l])>.0075&&n.push(l);let i=Math.round(22/this.ds);for(let l of n)for(let c=-i;c<=i;c++){let h=(l+c+e)%e;this.kerbL[h]=1,this.kerbR[h]=1}let r=Math.round(70/this.ds);for(let l=0;l<e;l++)this.runL[l]=this.street?Mt.RUNOFF:Mt.GRASS,this.runR[l]=this.runL[l];if(!this.street)for(let l=0;l<e;l++){let c=this.curv[l];if(!(Math.abs(c)<.011))for(let h=-r/3;h<=r;h++){let u=(l+Math.round(h)+e)%e;c>0?this.runR[u]=Mt.GRAVEL:this.runL[u]=Mt.GRAVEL}}let a=this.def.barrier;for(let l=0;l<e;l++){let c=t+a,h=t+a;this.runL[l]===Mt.GRAVEL&&(c+=14),this.runR[l]===Mt.GRAVEL&&(h+=14),this.street&&Math.abs(this.curv[l])>.01&&(this.curv[l]>0?h+=7:c+=7),this.barL[l]=c,this.barR[l]=h}let o=Math.round(160/this.ds);for(let l=0;l<e;l++)for(let c of[1,-1]){let h=c>0?this.barL:this.barR,u=h[l];for(let d=t+2;d<=u+t+4;d+=3){let f=this.px[l]+this.nx[l]*d*c,p=this.pz[l]+this.nz[l]*d*c,x=this.globalNearest(f,p,1,m=>{let g=Math.abs(m-l);return g=Math.min(g,e-g),g<o});if(x.i>=0&&x.d<t+3){h[l]=Math.max(t+2,Math.min(u,(d+(t-x.d))/2+t*.5));break}}}Ho(this.barL,3,2,Math.min),Ho(this.barR,3,2,Math.min);for(let l=0;l<40;l++){let c=!1;for(let h of[1,-1]){let u=h>0?this.barL:this.barR;for(let d=0;d<e;d++){let f=(d+1)%e,p=u[d]*h,x=u[f]*h,m=this.px[f]+this.nx[f]*x-(this.px[d]+this.nx[d]*p),g=this.pz[f]+this.nz[f]*x-(this.pz[d]+this.nz[d]*p);if(m*this.tx[d]+g*this.tz[d]<.4*this.ds)for(let v of[d,f,(d-1+e)%e,(f+1)%e])u[v]>t+1.6&&(u[v]=Math.max(t+1.6,u[v]-.25),c=!0)}}if(!c)break}}buildSectorsAndZones(){let e=this.length;this.sectors=[0,e/3,2*e/3];let t=this.N,n=new Uint8Array(t);for(let l=0;l<t;l++)n[l]=Math.abs(this.curv[l])<.0028?1:0;let i=0;for(;n[i]&&i<t-1;)i++;let r=[],a=i,o=0;for(let l=0;l<=t;l++){let c=(i+l)%t;n[c]&&l<t?(o||(a=c),o++):o&&(r.push({from:a,len:o}),o=0)}r.sort((l,c)=>c.len-l.len),this.drsZones=[];for(let l of r.slice(0,2)){let c=l.len*this.ds;if(c<380)continue;let h=(l.from*this.ds+70)%e,u=(l.from*this.ds+c-110)%e;this.drsZones.push({detect:(h-130+e)%e,start:h,end:u,length:c-180})}this.straights=r.filter(l=>l.len*this.ds>160).map(l=>({from:l.from*this.ds,len:l.len*this.ds}))}buildRacingLine(){let e=this.N,t=this.halfW-1.3,n=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e);(()=>{for(let c=0;c<e;c++)i[c]=this.px[c]+this.nx[c]*n[c],r[c]=this.pz[c]+this.nz[c]*n[c]})();for(let c of[24,12,6,3])for(let h=0;h<70;h++)for(let u=0;u<e;u++){let d=(u-c+e)%e,f=(u+c)%e,p=(i[d]+i[f])/2,x=(r[d]+r[f])/2,m=(p-this.px[u])*this.nx[u]+(x-this.pz[u])*this.nz[u];m=n[u]+(m-n[u])*.6,n[u]=Math.max(-t,Math.min(t,m)),i[u]=this.px[u]+this.nx[u]*n[u],r[u]=this.pz[u]+this.nz[u]*n[u]}this.lineOff=n,this.lineX=i,this.lineZ=r;let o=this.lineCurv=new Float32Array(e),l=this.lineDs=new Float32Array(e);for(let c=0;c<e;c++){let h=(c-3+e)%e,u=(c+3)%e,d=i[c]-i[h],f=r[c]-r[h],p=i[u]-i[c],x=r[u]-r[c],m=d*x-f*p,g=Math.hypot(d,f),v=Math.hypot(p,x),M=Math.hypot(i[u]-i[h],r[u]-r[h]);o[c]=-2*m/(g*v*M||1);let _=(c+1)%e;l[c]=Math.hypot(i[_]-i[c],r[_]-r[c])}Ho(o,3,2)}buildCorners(){let e=this.N,t=this.curv,n=[],i=Math.round(30/this.ds);for(let a=0;a<e;a++){let o=Math.abs(t[a]);if(o<.009)continue;let l=!0;for(let c=-i;c<=i&&l;c++)Math.abs(t[(a+c+e)%e])>o&&(l=!1);l&&n.push(a)}let r=[];for(let a of n){let o=r[r.length-1];if(o&&(a-o.i)*this.ds<70&&Math.sign(t[a])===Math.sign(t[o.i])){Math.abs(t[a])>Math.abs(t[o.i])&&(o.i=a);continue}r.push({i:a})}this.corners=r.map((a,o)=>{let l=a.i;for(let h=0;h<120;h++){let u=(a.i-h+e)%e;if(Math.abs(t[u])<.003){l=u;break}}let c=0;for(let h=1;h<300;h++){let u=(l-h+e)%e;if(Math.abs(t[u])>.004)break;c++}return{number:o+1,i:a.i,s:a.i*this.ds,entry:l,entryS:l*this.ds,dir:t[a.i]>0?"L":"R",radius:1/Math.abs(t[a.i]),straightBefore:c*this.ds}})}buildPit(){let e=this.halfW,t=this.pit={entry:-170,exit:230,offset:-(e+10),boxStart:10,boxGap:9,limit:80/3.6,wallFrom:-100,wallTo:160,wallLat:-(e+l0)};this.pitWall=new Uint8Array(this.N);for(let n=t.entry-20;n<=t.exit+20;n+=this.ds){let i=this.wrap(Math.round(this.wrapS(n)/this.ds));this.barR[i]=Math.max(this.barR[i],e+16),this.runR[i]=Mt.RUNOFF,this.kerbR[i]=0,n>=t.wallFrom&&n<=t.wallTo&&(this.pitWall[i]=1)}}wrap(e){let t=this.N;return(e%t+t)%t}wrapS(e){let t=this.length;return(e%t+t)%t}project(e,t,n,i){let r=this.N,a=n,o=1/0;if(n<0)a=this.globalNearest(e,t).i;else{for(let m=-24;m<=24;m++){let g=(n+m+r)%r,v=(this.px[g]-e)**2+(this.pz[g]-t)**2;v<o&&(o=v,a=g)}o>3600&&(a=this.globalNearest(e,t).i)}let l=a,c=((e-this.px[l])*this.tx[l]+(t-this.pz[l])*this.tz[l])/this.ds,h=l;c<0&&(h=(a-1+r)%r,c=1+c),c=Math.max(0,Math.min(1,c));let u=(h+1)%r,d=this.px[h]+(this.px[u]-this.px[h])*c,f=this.pz[h]+(this.pz[u]-this.pz[h])*c,p=this.nx[h]+(this.nx[u]-this.nx[h])*c,x=this.nz[h]+(this.nz[u]-this.nz[h])*c;return i.i=h,i.t=c,i.s=(h+c)*this.ds,i.lat=(e-d)*p+(t-f)*x,i.y=this.py[h]+(this.py[u]-this.py[h])*c,i.grade=this.grade[h],i}pointAt(e,t=0,n={}){let i=this.wrapS(e)/this.ds,r=Math.floor(i)%this.N,a=(r+1)%this.N,o=i-Math.floor(i),l=this.nx[r]+(this.nx[a]-this.nx[r])*o,c=this.nz[r]+(this.nz[a]-this.nz[r])*o;n.x=this.px[r]+(this.px[a]-this.px[r])*o+l*t,n.z=this.pz[r]+(this.pz[a]-this.pz[r])*o+c*t,n.y=this.py[r]+(this.py[a]-this.py[r])*o;let h=this.heading[a]-this.heading[r];return h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),n.heading=this.heading[r]+h*o,n.i=r,n}surfaceAt(e,t){let n=this.halfW,i=Math.abs(t);if(i<=n)return Mt.ASPHALT;let r=t>0;return(r?this.kerbL[e]:this.kerbR[e])&&i<=n+1.3?Mt.KERB:i<=n+1.8?(this.street,Mt.RUNOFF):r?this.runL[e]:this.runR[e]}barrierAt(e,t,n=!1){return t>0?this.barL[e]:this.pitWall[e]&&!n?Math.min(this.barR[e],this.halfW+l0):this.barR[e]}barrierFace(e,t,n=!1){return t>0?this.barL[e]:-this.barrierAt(e,-1,n)}barrierKind(e,t){return t<0&&this.pitWall[e]||this.street?"concrete":(t>0?this.runL[e]:this.runR[e])===Mt.GRAVEL?"tyres":"armco"}vcurvAt(e){let t=this.wrapS(e)/this.ds,n=Math.floor(t)%this.N,i=(n+1)%this.N,r=t-Math.floor(t);return this.vcurv[n]+(this.vcurv[i]-this.vcurv[n])*r}surfaceHeight(e,t,n){let i=Math.abs(n);switch(e){case Mt.KERB:{let r=Math.min(1,Math.max(0,(i-this.halfW)/1.3));return .004+Math.sin(r*Math.PI*.9)*.05+.005*Math.sin(t*3.2)}case Mt.ASPHALT:return 7e-4*Math.sin(t*.83+n*.61)+2e-4*Math.sin(t*2.1+1.3)+.0014*Math.sin(t*.21-n*.5);case Mt.GRASS:return-.008+.003*Math.sin(t*.52+n*.9)+.0015*Math.sin(t*1.13-n*.6);case Mt.GRAVEL:return-.03+.004*Math.sin(t*.71+n*1.3)+.0025*Math.sin(t*1.6-n*.9);default:return 0}}terrainHeight(e,t){let n=this.globalNearest(e,t,2),i=n.i>=0?this.py[n.i]:0,r=n.i>=0?n.d:500,a=R1(this.halfW+30,this.halfW+180,r),o=(Math.sin(e*.0061)*Math.cos(t*.0047)*18+Math.sin(e*.017+t*.011)*5+Math.sin(t*.0023+1)*10)*(this.def.hills??1),l=r<this.halfW+2?-.06:-.12;return i+l+a*o}};function R1(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function Ho(s,e,t,n=null){let i=s.length;for(let r=0;r<t;r++){let a=s.slice();for(let o=0;o<i;o++)if(n){let l=a[o];for(let c=-e;c<=e;c++)l=n(l,a[(o+c+i)%i]);s[o]=l}else{let l=0;for(let c=-e;c<=e;c++)l+=a[(o+c+i)%i];s[o]=l/(2*e+1)}}}var mh=1.45,Yd=Math.tan(Math.PI/(2*mh)),es=.11,C1=Math.tan(.12),P1=Math.tan(.095),c0=.74,dt=(s,e,t)=>s<e?e:s>t?t:s,tr=(s,e,t)=>s+(e-s)*t,I1=1.2;function u0(s){return Math.sin(mh*Math.atan(Yd*s))}function L1(s,e){if(e<=s[0][0])return s[0][1]*Math.max(.3,e/s[0][0]);for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=s[t-1],i=s[t];return n[1]+(i[1]-n[1])*(e-n[0])/(i[0]-n[0])}return s[s.length-1][1]}function h0(s,e){if(s<e*.45)return dt(.55+s/(e*.45)*.35,.45,.9);let t=(s-e)/e;return t<0?1-t*t*.6:Math.exp(-t*t*.55)}function D1(s,e){let t={};t.car=s,t.massDry=s.mass,t.wb=s.wheelbase,t.fw=s.frontWeight,t.a=t.wb*(1-t.fw),t.b=t.wb*t.fw,t.trackF=s.trackF,t.trackR=s.trackR,t.R=s.wheelRadius,t.Iw=s.wheelInertia,t.yawRadius=s.yawRadius;let n=(e.rideF+e.rideR)/2e3;t.cgH=s.cgHeight+(n-s.aero.hOpt)*.9,t.rideF=e.rideF/1e3,t.rideR=e.rideR/1e3,t.springF=e.springF,t.springR=e.springR;let i=(e.arbF*9+e.springF*.5)*s.trackF**2,r=(e.arbR*7.5+e.springR*.5)*s.trackR**2;t.rsdF=dt(i/(i+r),.3,.75);let a=s.aero;t.aero=a,t.frontWing=e.frontWing,t.rearWing=e.rearWing,t.clF=a.clF0+a.kF*e.frontWing,t.clRwing=a.kR*e.rearWing,t.clR=a.clR0+t.clRwing,t.cdA=a.cd0+a.kdF*e.frontWing+a.kdR*e.rearWing,t.floor=a.floor,t.hOpt=a.hOpt,t.engine=s.engine,t.ev=s.engine.type==="ev",t.final=s.finalDrive*(1+(e.finalDrive||0)/100),t.gears=s.gears.slice(),t.shiftTime=s.shiftTime,t.eff=s.efficiency,t.drive=s.drivetrain,t.frontSplit=s.drivetrain==="AWD"?s.awdFront:s.drivetrain==="FWD"?1:0,t.diffPower=e.diffPower/100,t.diffCoast=e.diffCoast/100,t.preload=e.preload,t.powerW=s.powerKw*1e3,t.brakeTorque=s.brakeTorque*e.brakePressure/100,t.bias=e.brakeBias/100,t.compound=Jn[e.compound]||Jn.medium,t.gripScale=s.gripScale;let o=x=>dt(1-.011*(x-24.5)**2,.85,1);t.pressF=o(e.pressureF),t.pressR=o(e.pressureR),t.pressHeatF=1+(24.5-e.pressureF)*.03,t.pressHeatR=1+(24.5-e.pressureR)*.03;let l=x=>.965+.022*Math.min(Math.abs(x),3.5)-.045*Math.max(0,Math.abs(x)-3.5),c=x=>1.02-.012*Math.abs(x);t.camLatF=l(e.camberF),t.camLatR=l(e.camberR),t.camLongF=c(e.camberF),t.camLongR=c(e.camberR),t.camWearF=1+.07*(Math.abs(e.camberF)-2),t.camWearR=1+.07*(Math.abs(e.camberR)-2),t.camF=Math.abs(e.camberF),t.camR=Math.abs(e.camberR);let h=s.susp||{};t.mu=h.unsprung??42,t.kF=e.springF*1e3,t.kR=e.springR*1e3,t.karbF=e.arbF*9e3,t.karbR=e.arbR*7500,t.kt=32e4,t.ct=400,t.rcF=h.rcF??.05,t.rcR=h.rcR??.08,t.antiDive=h.antiDive??.25,t.antiSquat=h.antiSquat??.3,t.camberGain=h.camberGain??.55,t.bumpTravel=h.bumpTravel??.045,t.droop=h.droop??.07;let u=s.mass+(e.fuel||0)*c0-4*t.mu,d=u*t.fw/2,f=u*(1-t.fw)/2,p=(x,m)=>2*Math.sqrt(x*m);return t.cbF=p(t.kF,d)*.055*(e.bumpF??6),t.cbR=p(t.kR,f)*.055*(e.bumpR??6),t.crF=p(t.kF,d)*.09*(e.reboundF??7),t.crR=p(t.kR,f)*.09*(e.reboundR??7),t.fuel0=(e.fuel||0)*c0,t.steerLock=.42,t.rearGrip=s.rearGrip||(s.drivetrain==="AWD"&&s.frontWeight>.5?1.02:1.07),t}var N1=["FL","FR","RL","RR"],F1=[1,1,1,-1,-1,1,-1,-1,1,0,-1,0,.45,1,.45,-1,-.45,1,-.45,-1],gh=class{constructor(e,t,n={}){this.car=e,this.setup=t,this.p=D1(e,t),this.opts={abs:!0,tc:!0,esc:!1,wet:0,ambient:22,damage:!0,tyreWear:!0,fuel:!0,...n};let i=this.p;this.x=0,this.z=0,this.y=0,this.yaw=0,this.vx=0,this.vz=0,this.r=0,this.u=0,this.v=0,this.speed=0,this.axF=0,this.ayL=0,this.gLong=0,this.gLat=0,this.controls={throttle:0,brake:0,steer:0,handbrake:0},this.steerAngle=0,this.gear=1,this.targetGear=1,this.shiftTimer=0,this.rpm=i.ev?0:i.engine.idle,this.limiter=0,this.engineTorque=0,this.power=0,this.powerBoost=1,this.fuel=(this.opts.fuel,i.fuel0),this.damage={front:0,rear:0,engine:0,susp:0},this.damagePull=0,this.tow=0,this.drsOpen=!1,this.drsAvailable=!1,this.downforceF=0,this.downforceR=0,this.drag=0,this.cdA=i.cdA,this.clA=0,this.rideHF=i.rideF,this.rideHR=i.rideR,this.bottoming=0,this.brakeTemp=[this.opts.ambient+200,this.opts.ambient+200],this.absActive=!1,this.tcActive=!1,this.escActive=!1,this.wheels=[0,1,2,3].map(r=>({name:N1[r],front:r<2,left:r%2===0,pF:r<2?i.a:-i.b,pL:(r%2===0?1:-1)*(r<2?i.trackF:i.trackR)/2,omega:0,angle:0,steer:0,fz:0,fx:0,fy:0,kappa:0,alpha:0,slip:0,slipPower:0,temp:82,core:82,wear:0,surface:Mt.ASPHALT,absScale:1,rot:0,lat:0,offTrack:!1,zRel:0,travel:0,camber:0,roadRate:0})),this.tcScale=1,this.q={i:-1,t:0,s:0,lat:0,y:0,grade:0},this.trackIdx=-1,this.susp={pitch:0,roll:0,heave:0,bump:0},this.vs={h:0,vh:0,th:0,vth:0,ph:0,vph:0,zw:[0,0,0,0],vzw:[0,0,0,0],road:[0,0,0,0],curve:[0,0,0,0],ft:[0,0,0,0],fs:[0,0,0,0],xs:[0,0,0,0],init:!1},this.plankDrag=0,this.events=[],this.lastImpact=0,this.time=0,this.ghost=!1,this.retired=!1,this.reverseHold=0}get mass(){return this.p.massDry+this.fuel}ratioOf(e){let t=this.p;return e===0?0:e<0?-(t.ev?1:3.1)*t.final:t.gears[e-1]*t.final}get gearRatio(){return this.ratioOf(this.gear)}place(e,t,n,i=0){this.x=e,this.z=t,this.yaw=n,this.y=i,this.vx=this.vz=this.r=0;for(let a of this.wheels)a.omega=0;this.trackIdx=-1;let r=this.vs;r.h=r.vh=r.th=r.vth=r.ph=r.vph=0;for(let a=0;a<4;a++)r.zw[a]=r.vzw[a]=0,r.road[a]=0;r.init=!1,this.aySm=this.axSm=0}shift(e){let t=this.p;if(t.ev){e<0&&this.speed<1?this.gear=this.gear===1?-1:this.gear:e>0&&this.gear===-1&&(this.gear=1);return}let n=this.shiftTimer>0?this.targetGear:this.gear,i=dt(n+e,-1,t.gears.length);if(i!==n&&!(i===-1&&this.u>1)){if(e<0&&i>0){let r=t.gears[i-1]*t.final;if(Math.abs(this.avgDrivenOmega())*r*60/(2*Math.PI)>t.engine.limiter*1.02){this.events.push({type:"shiftDenied"});return}}this.targetGear=i,this.shiftTimer=i===0||n===0?.02:t.shiftTime,this.events.push({type:"shift",dir:e})}}avgDrivenOmega(){let e=this.wheels,t=this.p.frontSplit,n=(e[0].omega+e[1].omega)/2,i=(e[2].omega+e[3].omega)/2;return t>=1?n:t<=0?i:n*t+i*(1-t)}autoGearbox(e){let t=this.p,n=this.controls;if(t.ev||this.shiftTimer>0)return;let i=t.engine.redline;if(this.gear>0){let r=this.p.frontSplit>0?.25:.12,a=this.wheels.some((o,l)=>(t.frontSplit>0||l>1)&&o.kappa>r*2.4);if(this.rpm>i*.975&&this.gear<t.gears.length&&!a)this.shift(1);else if(this.gear>1){let o=Math.abs(this.u)/t.R*t.gears[this.gear-1]*t.final*60/(2*Math.PI),l=Math.max(this.rpm,o)*t.gears[this.gear-2]/t.gears[this.gear-1];(l<i*.82&&Math.max(this.rpm,o)<i*.5||n.brake>.2&&l<i*.9)&&this.shift(-1)}}this.gear===0&&this.shift(1)}step(e,t){let n=this.p,i=this.controls,r=this.opts;this.time+=e;let a=t.project(this.x,this.z,this.trackIdx,this.q);this.trackIdx=a.i;let o=this.mass,l=o*n.yawRadius*n.yawRadius,c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=c,d=h,f=h,p=-c,x=this.vx*u+this.vz*d,m=this.vx*f+this.vz*p,g=Math.hypot(this.vx,this.vz);this.u=x,this.v=m,this.speed=g;let v=dt(i.steer,-1,1)*n.steerLock+this.damage.susp*.005*this.damagePull,M=3.2*e;this.steerAngle+=dt(v-this.steerAngle,-M,M);let _=this.steerAngle,w=.1*Math.abs(_);this.wheels[0].steer=_>0?_+w:_+w*.6,this.wheels[1].steer=_<0?_-w:_-w*.6,this.wheels[2].steer=0,this.wheels[3].steer=0;let b=.5*1.225*g*g,y=n.aero,S=this.rideHF,A=this.rideHR,R=h0(S,n.hOpt),L=h0(A,n.hOpt),H=.42+dt((A-S)*3.5,-.08,.1),C=this.drsOpen?1:0,P=n.clF+n.floor*H*R,D=n.clR-C*(n.clRwing*.8)+n.floor*(1-H)*L,k=n.cdA-C*(y.kdR*n.rearWing*.75+y.drsDrag);P*=1-.45*this.damage.front,D*=1-.3*this.damage.rear,k*=1+.12*(this.damage.front+this.damage.rear);let q=this.tow;k*=1-.3*q,P*=1-.28*q,D*=1-.12*q,g>1&&(k*=1+1.4*(m/g)**2),k*=1+this.bottoming*.05,this.cdA=k,this.clA=P+D,this.downforceF=tr(this.downforceF,b*P,.5),this.downforceR=tr(this.downforceR,b*D,.5),this.drag=b*k;let B=this.wheels,W=this.vs,$=t.nx[a.i],ve=t.nz[a.i],te=t.tx[a.i],G=t.tz[a.i],oe=t.vcurvAt(a.s),ae=0;for(let X=0;X<4;X++){let O=B[X],pe=u*O.pF+f*O.pL,fe=d*O.pF+p*O.pL,re=a.lat+pe*$+fe*ve,ke=pe*te+fe*G;O.lat=re,O.surface=t.surfaceAt(a.i,re),O.offTrack=Math.abs(re)>t.halfW+.1;let $e=.5*oe*ke*ke,_e=$e+t.surfaceHeight(O.surface,a.s+ke,re);O.roadRate=W.init?dt((_e-W.road[X])/e,-2.5,2.5):0,W.road[X]=_e,W.curve[X]=$e,O.surface!==Mt.ASPHALT&&(ae+=Math.abs(O.roadRate))}W.init=!0,this.susp.bump=Math.min(1.5,ae*.25);let ce=this.vx*te+this.vz*G;this.suspend(e,o,ce*ce*oe);let ne=o*9.81/4;this.shiftTimer>0&&(this.shiftTimer-=e,this.shiftTimer<=0&&(this.gear=this.targetGear,this.shiftTimer=0));let Me=this.gearRatio,Fe=this.avgDrivenOmega(),ue=dt(i.throttle,0,1);(this.retired||r.fuel&&n.fuel0>0&&this.fuel<=0)&&(ue=0);let Se=0,qe=-1,J=1,ge=0;if(this.escActive=!1,r.esc&&x>6&&!this.arcadeDrift){let X=n.compound.mu*n.gripScale*9.81*(1+this.clA*.5*1.225*x*x/(o*9.81)),O=X/x;J=1-.45*dt((Math.abs(x*this.r)/X-.25)/.6,0,1);let pe=dt(x*this.steerAngle/n.wb,-O*1.1,O*1.1),fe=this.r-pe,re=Math.atan2(m,Math.abs(x)),ke=(re-(this._betaPrev??re))/e;this._betaPrev=re,this._betaRate=(this._betaRate??0)+(ke-(this._betaRate??0))*dt(e/.05,0,1);let $e=(this.wheels[0].slip+this.wheels[1].slip)/2,_e=(this.wheels[2].slip+this.wheels[3].slip)/2,Ke=_e>1.02&&_e>$e+.06,Qe=Math.sign(this._betaRate)===Math.sign(re)&&Math.abs(this._betaRate)>.06,Ie=Math.abs(re)>.07||Math.abs(this.r)>O*1.25||Ke&&Qe&&Math.abs(re)>.03;if(r.escDrift){this._hbRecent=i.handbrake>.3?.8:Math.max(0,(this._hbRecent||0)-e),this._hbRecent>0&&x>8&&(this._drift=!0),this._drift&&(Math.abs(re)<.05?this._driftEnd=(this._driftEnd||0)+e:this._driftEnd=0,(this._driftEnd>.35||x<5||!i.counter&&i.throttle<.2&&this._hbRecent<=0&&Math.abs(re)>.35)&&(this._drift=!1));let ct=this._drift;this._drift&&Math.abs(re)>.4&&(Qe||Math.abs(re)>.6)&&(ge=-Math.sign(this.r)*l*8*dt((Math.abs(re)-.4)/.25,0,1),this.escActive=!0),ct||this._hbRecent>0?Ie=Math.abs(re)>n.steerLock*.9||Math.abs(re)>n.steerLock*.62&&Qe:Ie=Math.abs(re)>.07||Math.abs(this.r)>O*1.35&&Qe&&Math.abs(re)>.03||Ke&&Qe&&Math.abs(re)>.035}if(Ie&&Math.abs(fe)>.04&&Math.sign(fe)===Math.sign(this.r)){let ct=dt((Math.abs(fe)-.04)*3+Math.max(0,Math.abs(re)-.04)*4+(Ke?(_e-1)*1.2:0),0,1);qe=fe>0?1:0,Se=ct*n.brakeTorque*(r.escDrift&&Math.abs(re)>n.steerLock*.62?.5:.35),J*=1-.85*ct,ue*=1-.7*ct,this.escActive=ct>.05}}let de=0,se=n.engine;if(n.ev){let X=Math.abs(Fe*Me);this.rpm=X*60/(2*Math.PI);let O=Math.min(se.maxTorque,n.powerW/Math.max(X,1)),pe=ue*O*(1-this.damage.engine*.4)*this.powerBoost;ue<.05&&this.u>3&&this.gear>0&&(pe=-Math.min(se.maxTorque*.22,n.powerW*.18/Math.max(X,1))),this.rpm>se.limiter&&(pe=Math.min(pe,0)),this.engineTorque=pe,de=pe*Me*n.eff,this.power=Math.max(0,pe*X)}else{let X=Math.abs(Fe*Me)*60/(2*Math.PI),O,pe=!1;if(this.gear===0||this.shiftTimer>0){let re=se.idle+ue*(se.redline-se.idle),ke=this.ratioOf(this.targetGear),$e=this.shiftTimer>0&&ke>0?Math.abs(Fe*ke)*60/(2*Math.PI):re;O=tr(this.rpm,$e,dt(e*(this.shiftTimer>0?28:6),0,1))}else{let re=se.idle+2600+ue*1500;X<se.idle*1.15+ue*2600?(pe=!0,O=Math.max(X,tr(this.rpm,se.idle+ue*(re-se.idle),dt(e*8,0,1)))):O=X}O>=se.limiter&&(this.limiter=.07),this.limiter>0&&(this.limiter-=e),this.rpm=dt(O,se.idle*.8,se.limiter+150);let fe=L1(se.torque,this.rpm)*ue*(1-this.damage.engine*.45)*this.powerBoost;fe-=(1-ue)*se.brake*(this.rpm/se.redline),this.limiter>0&&(fe=-se.brake*.6),(this.gear===0||this.shiftTimer>0)&&(fe=0),pe&&ue<.05&&(fe=Math.max(fe,0)+(this.gear>0?18:0)),this.engineTorque=fe,de=fe*Me*n.eff,this.power=Math.max(0,fe*this.rpm*2*Math.PI/60),r.fuel&&n.fuel0>0&&(this.fuel=Math.max(0,this.fuel-se.fuelRate*(.08+ue*this.rpm/se.redline)*e))}if(this.tcActive=!1,r.tc&&de>0){let X=0;for(let re=0;re<4;re++)(n.frontSplit>0||re>1)&&(X=Math.max(X,B[re].kappa));let O=0;for(let re=0;re<4;re++)(n.frontSplit>0||re>1)&&B[re].kappa>.03&&(O=Math.max(O,B[re].slip));let pe=r.escDrift&&this._drift,fe=pe?es*(i.counter?2.2:1.5):es*1.15;X>fe||!pe&&O>1.12?(this.tcScale=Math.max(.15,this.tcScale-e*9),this.tcActive=!0):this.tcScale=Math.min(1,this.tcScale+e*3),de*=this.tcScale}else this.tcScale=1;if(i.handbrake>.3&&(de*=1-dt(i.handbrake,0,1)*(1-n.frontSplit)),de<0&&(r.tc||r.esc)){let X=0;for(let O=0;O<4;O++)(n.frontSplit>0||O>1)&&(X=Math.min(X,B[O].kappa));X<-es*.8&&(de*=dt(1-(-X-es*.8)/(es*.6),0,1))}let xe=[0,0,0,0],ze=n.frontSplit,Q=(X,O,pe)=>{let fe=n.preload+(X>=0?n.diffPower:n.diffCoast)*Math.abs(X),re=dt(160*(B[O].omega-B[pe].omega),-fe,fe);xe[O]+=X/2-re/2,xe[pe]+=X/2+re/2};ze>0&&Q(de*ze,0,1),ze<1&&Q(de*(1-ze),2,3);let Ae=this.gear!==0&&this.shiftTimer<=0?(se.inertia||.1)*Me*Me:0,Re=dt(i.brake,0,1),De=this.brakeTemp,U=De[0]>780?Math.max(.6,1-(De[0]-780)*.0011):De[0]<120?.92:1,et=De[1]>780?Math.max(.6,1-(De[1]-780)*.0011):De[1]<120?.92:1,Ye=[Re*n.brakeTorque*n.bias/2*U,Re*n.brakeTorque*n.bias/2*U,Re*n.brakeTorque*(1-n.bias)/2*et*J,Re*n.brakeTorque*(1-n.bias)/2*et*J],it=dt(i.handbrake,0,1)*4200;qe>=0&&(Ye[qe]+=Se);let me=n.compound,ot=r.wet,Ge=tr(me.mu,me.wetMu,ot)*n.gripScale,je=0,I=0,T=0,Y=0;this.absActive=!1;for(let X=0;X<4;X++){let O=B[X],pe=Math.cos(O.steer),fe=Math.sin(O.steer),re=x-this.r*O.pL,ke=m+this.r*O.pF,$e=re*pe+ke*fe,_e=-re*fe+ke*pe,Ke=Math.max(Math.abs($e),3),Qe=(O.omega*n.R-$e)/Ke,Ie=_e/Math.max(Math.abs($e),.8),ct=Hd[qd[O.surface]],qt=Math.abs(O.temp-me.tOpt),ei=qt<=me.window?1:Math.max(.74,1-(qt-me.window)*.0055);O.temp<45&&(ei*=.94);let sl=1-.32*Math.pow(O.wear,1.6),Ma=dt(1-.11*(O.fz/ne-1),.72,1.12),Qh=O.front?n.pressF:n.pressR*n.rearGrip,hr=Ge*ct.mu*ei*sl*Ma*Qh*(O.surface===Mt.KERB?tr(1,.8,ot):1)*(1-ot*.04),rl=O.front?n.camLongF:n.camLongR,xi=Qe/es,Es=Ie/(O.front?C1:P1),Sa=(O.left?-1:1)*(O.front?n.camF:n.camR)-W.ph*57.2958*(1-n.camberGain);O.camber=Sa;let ur=Sa*dt(-Es*3,-1,1),dr=ur>=0?Math.max(.9,1.04-.0028*(ur-3.2)**2):Math.max(.9,1.0113+.006*ur),Li=Math.hypot(xi,Es),vi=0,Cn=0;if(Li>1e-6&&O.fz>0){let nt=hr*O.fz*u0(Li);vi=nt*(xi/Li)*rl,Cn=-nt*(Es/Li)*dr}let al=o/4*Math.abs(_e)/e*.9;Math.abs(Cn)>al&&(Cn=Math.sign(Cn)*al);let fr=0;Math.abs($e)>.05&&(fr=Math.sign($e)*Math.min((ct.crr+ct.drag*Math.abs($e))*Math.max(O.fz,ne*.6),o/4*Math.abs($e)/e*.5)),O.kappa=Qe,O.alpha=Math.atan(Ie),O.fx=vi,O.fy=Cn,O.slip=Li;let pr=Math.abs(Qe)>1e-4?Math.abs(vi/Qe):hr*O.fz*mh*Yd/es;pr=Math.min(pr,hr*O.fz*mh*Yd/es);let eu=pr*n.R/Ke,tu=X<2&&ze>0||X>=2&&ze<1,ba=n.Iw+(tu?Ae*(X<2?ze:1-ze)/2:0),wa=1+e*eu*n.R/ba;O.omega+=e*(xe[X]-vi*n.R)/ba/wa;let E=Ye[X],V=X>1?it:0;r.abs&&E>0&&g>3?(Qe<-es*1.05||Li>1.08&&Qe<-.025?(O.absScale=Math.max(O.fz<ne*.25?0:.15,O.absScale-e*16),this.absActive=!0):O.absScale=Math.min(1,O.absScale+e*7),E*=O.absScale):O.absScale=1,E+=V;let j=E*e/(ba*wa);Math.abs(O.omega)<=j?O.omega=0:O.omega-=Math.sign(O.omega)*j,O.rot+=O.omega*e;let K=(vi-fr)*pe-Cn*fe,Z=(vi-fr)*fe+Cn*pe;je+=K,I+=Z,T+=O.pF*Z-O.pL*K;let Pe=Math.hypot(O.omega*n.R-$e,_e),He=Math.abs(vi)*Math.abs(O.omega*n.R-$e)+Math.abs(Cn)*Math.abs(_e);O.slipPower=He,O.slipV=Pe,Y+=He;let Ce=me.heat*(O.front?n.pressHeatF:n.pressHeatR),Ue=He*1e-4*Ce+O.fz*Math.abs($e)*23e-7*Ce,Xe=(O.temp-r.ambient)*(.006+34e-5*g)*(1+ot*1.8);O.temp+=(Ue-Xe)*e,O.temp+=(De[X<2?0:1]-O.temp)*.0018*e,r.tyreWear&&(O.wear=Math.min(1,O.wear+He*1e-7*me.wear*(O.front?n.camWearF:n.camWearR)*(O.surface===Mt.GRAVEL?3:1)*e))}this.slipEnergy=Y;for(let X=0;X<2;X++){let O=X*2,pe=(Ye[O]*B[O].absScale*Math.abs(B[O].omega)+Ye[O+1]*B[O+1].absScale*Math.abs(B[O+1].omega))/2;De[X]+=(pe*46e-5*(X===0?1:1.25)-(De[X]-r.ambient)*(.01+.0012*g))*e}let ye=je*u+I*f,he=je*d+I*p;if(g>.01){let X=this.drag+this.plankDrag;ye-=X*this.vx/g,he-=X*this.vz/g}ye-=o*9.81*a.grade*t.tx[a.i],he-=o*9.81*a.grade*t.tz[a.i];let be=ye/o,Ee=he/o;this.vx+=be*e,this.vz+=Ee*e,this.r+=(T+ge)/l*e,g<.4&&Re>.2&&ue<.05&&(this.vx*=.8,this.vz*=.8,this.r*=.8),r.arcade&&this.arcade(e,o),this.x+=this.vx*e,this.z+=this.vz*e,this.yaw+=this.r*e,this.y=tr(this.y,a.y,dt(e*20,0,1));let ee=be*u+Ee*d,ie=be*f+Ee*p,Te=dt(e/.015,0,1);this.axF+=(dt(ee,-60,60)-this.axF)*Te,this.ayL+=(dt(ie,-60,60)-this.ayL)*Te,this.gLong=this.axF/9.81,this.gLat=this.ayL/9.81;let z=this.susp;z.pitch=-W.th,z.roll=-W.ph,z.heave=W.h;for(let X=0;X<4;X++)B[X].zRel=W.zw[X],B[X].travel=W.xs[X];this.collideBarriers(t,a)}arcadeGrip(e){let t=this.p,n=this.wheels,i=0;for(let a=0;a<4;a++)i+=Hd[qd[n[a].surface]].mu;i=Math.min(1,i/4);let r=1+.5*1.225*(t.clF+t.clR+t.floor*.6)*e*e/(this.mass*9.81);return I1*t.compound.mu*t.gripScale*9.81*r*i*(1-this.opts.wet*.25)}arcade(e,t){let n=this.p,i=this.controls,r=Math.sin(this.yaw),a=Math.cos(this.yaw),o=this.vx*r+this.vz*a,l=this.vx*a-this.vz*r,c=Math.hypot(o,l);if(c<1.5){this.arcadeDrift=0;return}let h=this.arcadeGrip(c),u=dt(i.steerInput??i.steer,-1,1);if(!this.arcadeDrift&&i.handbrake>.5&&o>12&&(Math.abs(u)>.15||Math.abs(this.r)>.15)&&(this.arcadeDrift=Math.sign(u||this.r),this.arcadeHold=0),this.arcadeDrift&&i.handbrake>.5&&Math.abs(u)>.3&&(this.arcadeDrift=Math.sign(u)),this.arcadeDrift){let g=this.arcadeDrift,v=dt(u*g*1.25,-1,1);this.arcadeHold=v<-.45&&i.handbrake<.5?this.arcadeHold+e:0,this.arcadeLift=i.throttle<.15&&i.handbrake<.5?(this.arcadeLift||0)+e:0,(this.arcadeHold>.6||this.arcadeLift>1||o<8||i.brake>.6)&&(this.arcadeDrift=0,this.arcadeExit=.45)}if(this.arcadeDrift){let g=this.arcadeDrift,v=dt(u*g*1.25,-1,1),M=g*h/c*(.6+(v>0?.4:.45)*v),_=Math.atan2(this.vx,this.vz)+M*e,w=1.2+2.5*(1-i.throttle)+6*i.handbrake+10*i.brake,b=Math.max(0,c+(i.throttle*1.5-w)*e);this.vx=Math.sin(_)*b,this.vz=Math.cos(_)*b;let y=.32+.14*v,S=_+g*y-this.yaw;S=Math.atan2(Math.sin(S),Math.cos(S)),this.r+=(M+S*5-this.r)*Math.min(1,e*12);return}let d=o*Math.tan(this.steerAngle)/n.wb,f=h/Math.max(c,3),p=dt(d,-f,f);if(this.arcadeExit>0){this.arcadeExit-=e;let g=Math.atan2(this.vx,this.vz)-this.yaw;g=Math.atan2(Math.sin(g),Math.cos(g));let v=dt(this.arcadeExit/.45,0,1);p=p*(1-v)+dt(g*6,-f*1.5,f*1.5)*v}this.r+=(p-this.r)*Math.min(1,e*10);let x=l*Math.exp(-e*(Math.abs(o)>3?7:3)),m=Math.sign(o||1)*Math.sqrt(o*o+.9*(l*l-x*x));this.vx=m*r+x*a,this.vz=m*a-x*r}suspend(e,t,n){let i=this.p,r=this.vs,a=this.wheels,o=i.mu,l=t-4*o,c=9.81+n,h=(t*i.cgH-4*o*i.R)/l,u=(i.trackF+i.trackR)/2,d=l*(.36*u)**2,f=l*(.5*i.wb)**2,p=this.axF,x=this.ayL;this.aySm=(this.aySm??0)+(x-(this.aySm??0))*dt(e/.03,0,1),this.axSm=(this.axSm??0)+(p-(this.axSm??0))*dt(e/.03,0,1);let m=p<0?i.antiDive:i.antiSquat,g=(i.rcF*i.b+i.rcR*i.a)/i.wb,v=l*x*(h-g),M=(1-m)*l*p*h,_=l*9.81*i.fw/2,w=l*9.81*(1-i.fw)/2,b=this.downforceF,y=this.downforceR,S=r.fs,A=r.xs,R=r.ft,L=this._tyreF||(this._tyreF=[0,0,0,0]);L[0]=L[1]=L[2]=L[3]=0;let N=0,H=2,C=e/H;for(let ve=0;ve<H;ve++){for(let Se=0;Se<4;Se++){let qe=a[Se],J=Se<2,ge=r.h+r.th*qe.pF+r.ph*qe.pL,de=r.vh+r.vth*qe.pF+r.vph*qe.pL,se=r.zw[Se]-ge,xe=r.vzw[Se]-de,ze=Math.max(0,(J?_:w)+(J?i.kF:i.kR)*se),Q=se-i.bumpTravel;Q>0&&(ze+=4e5*Q+3e7*Q*Q),se<-i.droop&&(ze+=3e5*(se+i.droop));let Ae=xe>0?J?i.cbF:i.cbR:J?i.crF:i.crR,Re=Math.abs(xe);ze+=Math.sign(xe)*(Re<.1?Ae*Re:Ae*.1+Ae*.45*(Re-.1)),S[Se]=ze,A[Se]=se}let te=i.karbF*(A[0]-A[1]),G=i.karbR*(A[2]-A[3]);S[0]+=te,S[1]-=te,S[2]+=G,S[3]-=G;let oe=0,ae=0,ce=0;for(let Se=0;Se<4;Se++){let qe=a[Se],J=((Se<2?_:w)+o*9.81)/i.kt,ge=r.road[Se]-r.zw[Se]+J,de=0;ge>0&&(de=Math.max(0,i.kt*ge+i.ct*(qe.roadRate-r.vzw[Se]))),R[Se]=de,L[Se]+=de/H,r.vzw[Se]+=((de-S[Se])/o-c)*C,r.zw[Se]+=r.vzw[Se]*C,oe+=S[Se],ae+=S[Se]*qe.pF,ce+=S[Se]*qe.pL}let ne=i.rideF+r.h+r.th*i.a-(r.curve[0]+r.curve[1])/2,Me=i.rideR+r.h-r.th*i.b-(r.curve[2]+r.curve[3])/2,Fe=0,ue=0;ne<.004&&(Fe=6e5*(.004-ne)+Math.max(0,-(r.vh+r.vth*i.a))*4e3),Me<.004&&(ue=6e5*(.004-Me)+Math.max(0,-(r.vh-r.vth*i.b))*4e3),oe+=Fe+ue,ae+=Fe*i.a-ue*i.b,N+=(Fe+ue)/H,r.vh+=((oe-b-y)/l-c)*C,r.vth+=(ae-b*i.a+y*i.b+M)/f*C,r.vph+=(ce+v)/d*C,r.h+=r.vh*C,r.th+=r.vth*C,r.ph+=r.vph*C}r.h=dt(r.h,-.2,1.2),r.th=dt(r.th,-.35,.35),r.ph=dt(r.ph,-.35,.35),this.plankDrag=N*.35,this.rideHF=i.rideF+r.h+r.th*i.a-(r.curve[0]+r.curve[1])/2,this.rideHR=i.rideR+r.h-r.th*i.b-(r.curve[2]+r.curve[3])/2,this.bottoming=Math.max(0,.012-Math.min(this.rideHF,this.rideHR))/.012;let P=(m*l*h+4*o*i.R)*this.axSm/i.wb,D=(l*i.fw*i.rcF+2*o*i.R)*this.aySm/i.trackF,k=(l*(1-i.fw)*i.rcR+2*o*i.R)*this.aySm/i.trackR,q=-P/2-D,B=-P/2+D,W=P/2-k,$=P/2+k;a[0].fz=L[0]>0?Math.max(0,L[0]+q):0,a[1].fz=L[1]>0?Math.max(0,L[1]+B):0,a[2].fz=L[2]>0?Math.max(0,L[2]+W):0,a[3].fz=L[3]>0?Math.max(0,L[3]+$):0}collideBarriers(e,t){if(t.i<0||!e.barrierFace)return;let n=this.p,i=this.car,r=i.dims.length/2,a=i.dims.width/2,o=Math.sin(this.yaw),l=Math.cos(this.yaw),c=o,h=l,u=l,d=-o,f=this.x,p=this.z,x=e.N,m=this._contacts||(this._contacts=[]);m.length=0;let g=this._barPts||(this._barPts={x:new Float64Array(12),z:new Float64Array(12),i:new Int32Array(12)}),v=F1;for(let P of[1,-1]){for(let q=0;q<12;q++){let B=(t.i-5+q+x)%x,W=e.barrierFace(B,P,this.inPit);g.x[q]=e.px[B]+e.nx[B]*W,g.z[q]=e.pz[B]+e.nz[B]*W,g.i[q]=B}let k=this._segOk||(this._segOk=new Uint8Array(12));for(let q=0;q<11;q++){let B=g.i[q];k[q]=(g.x[q+1]-g.x[q])*e.tx[B]+(g.z[q+1]-g.z[q])*e.tz[B]>.05?1:0}for(let q=0;q<v.length;q+=2){let B=v[q]*r,W=v[q+1]*a,$=f+c*B+u*W,ve=p+h*B+d*W,te=1/0,G=-1,oe=0,ae=0,ce=0;for(let se=0;se<11;se++){if(!k[se])continue;let xe=g.x[se],ze=g.z[se],Q=g.x[se+1]-xe,Ae=g.z[se+1]-ze,Re=Q*Q+Ae*Ae||1e-9,De=(($-xe)*Q+(ve-ze)*Ae)/Re;De=De<0?0:De>1?1:De;let U=xe+Q*De,et=ze+Ae*De,Ye=($-U)**2+(ve-et)**2;Ye<te&&(te=Ye,G=se,oe=De,ae=U,ce=et)}if(G<0)continue;let ne=0,Me=0,Fe=se=>{let xe=g.x[se+1]-g.x[se],ze=g.z[se+1]-g.z[se],Q=Math.hypot(xe,ze)||1;return P>0?[-ze/Q,xe/Q]:[ze/Q,-xe/Q]},ue=Fe(G);if(ne=ue[0],Me=ue[1],oe<=0&&G>0&&k[G-1]){let se=Fe(G-1);ne+=se[0],Me+=se[1]}else if(oe>=1&&G<10&&k[G+1]){let se=Fe(G+1);ne+=se[0],Me+=se[1]}let Se=Math.hypot(ne,Me)||1;if(ne/=Se,Me/=Se,($-ae)*ne+(ve-ce)*Me>=0)continue;let J=Math.sqrt(te);if(J>2.5)continue;let ge=ne,de=Me;J>1e-4&&(ge=(ae-$)/J,de=(ce-ve)/J),m.push({x:$,z:ve,nx:ge,nz:de,depth:J,i:g.i[G],side:P})}for(let q=1;q<11;q++){if(!k[q-1]&&!k[q])continue;let B=g.x[q]-f,W=g.z[q]-p,$=B*c+W*h,ve=B*u+W*d;if(Math.abs($)>=r||Math.abs(ve)>=a)continue;let te=[r-$,r+$,a-ve,a+ve],G=0;for(let ae=1;ae<4;ae++)te[ae]<te[G]&&(G=ae);let oe=G===0?[-c,-h]:G===1?[c,h]:G===2?[-u,-d]:[u,d];m.push({x:g.x[q],z:g.z[q],nx:oe[0],nz:oe[1],depth:te[G],i:g.i[q],side:P})}}if(!m.length)return;let M=0,_=0;for(let P=0;P<3;P++)for(let D of m){let k=D.depth-(M*D.nx+_*D.nz);k>0&&(M+=D.nx*k,_+=D.nz*k)}this.x+=M,this.z+=_;let w=this.mass,b=w*n.yawRadius*n.yawRadius,y=0,S=0,A=m[0],R=0,L=0;for(let P of m){P.rx=P.x-f,P.rz=P.z-p,P.tx=-P.nz,P.tz=P.nx;let D=P.rz*P.nx-P.rx*P.nz,k=P.rz*P.tx-P.rx*P.tz;P.kn=1/w+D*D/b,P.kt=1/w+k*k/b;let q=(this.vx+this.r*P.rz)*P.nx+(this.vz-this.r*P.rx)*P.nz,B=e.barrierKind(P.i,P.side),W=Math.max(0,-q);P.e=B==="tyres"?.06+.2*Math.exp(-W/4):B==="armco"?.12+.33*Math.exp(-W/6):.1+.3*Math.exp(-W/5),P.mu=B==="tyres"?.7:B==="armco"?.35:.5,P.target=W>.5?P.e*W:0,P.jn=0,P.jt=0,W>y&&(y=W,A=P)}for(let P=0;P<6;P++)for(let D of m){let k=(this.vx+this.r*D.rz)*D.nx+(this.vz-this.r*D.rx)*D.nz,q=(D.target-k)/D.kn,B=Math.max(0,D.jn+q);q=B-D.jn,D.jn=B,this.applyImpulse(D,D.nx*q,D.nz*q,w,b),R+=D.nx*q,L+=D.nz*q;let W=(this.vx+this.r*D.rz)*D.tx+(this.vz-this.r*D.rx)*D.tz,$=-W/D.kt,ve=dt(D.jt+$,-D.mu*D.jn,D.mu*D.jn);$=ve-D.jt,D.jt=ve,this.applyImpulse(D,D.tx*$,D.tz*$,w,b),R+=D.tx*$,L+=D.tz*$,P===0&&(S=Math.max(S,Math.abs(W)))}let N=R*c+L*h,H=R*u+L*d,C=w-4*n.mu;if(this.vs.vph+=H*.06/(C*(.36*(n.trackF+n.trackR)/2)**2),this.vs.vth+=N*.05/(C*(.5*n.wb)**2),y>1.5){let P=A.rx*u+A.rz*d;this.applyDamage(y,A.rx*c+A.rz*h>0,Math.sign(P)||1)}this.events.push({type:"wall",speed:y,scrape:S,kind:e.barrierKind(A.i,A.side),x:A.x,z:A.z})}applyImpulse(e,t,n,i,r){this.vx+=t/i,this.vz+=n/i,this.r+=(e.rz*t-e.rx*n)/r}applyDamage(e,t,n=0){if(!this.opts.damage)return;let i=Math.max(0,e-6),r=Math.min(.35,i*i*.0012);r<=0||(t?this.damage.front=Math.min(1,this.damage.front+r):this.damage.rear=Math.min(1,this.damage.rear+r),this.damage.susp=Math.min(1,this.damage.susp+r*.35),n&&(this.damagePull=n),e>20&&(this.damage.engine=Math.min(.6,this.damage.engine+r*.4)))}totalDamage(){let e=this.damage;return Math.min(1,(e.front+e.rear+e.engine+e.susp)/2.2)}recover(e,t,n=0){let i=e.pointAt(t,n);this.place(i.x,i.z,i.heading,i.y),this.steerAngle=0,this.axF=this.ayL=0,this.p.ev||(this.gear=1)}};var Nn=(s,e,t)=>s<e?e:s>t?t:s;function xh(s,e,t=1){let n=e.p,i=s.N,r=e.mass,a=n.compound.mu*n.gripScale*.9*t*(1-e.opts.wet*.3),o=n.clF+n.clR+n.floor*.85,l=n.cdA,c=.5*1.225,h=n.ev?n.final:n.gears[n.gears.length-1]*n.final,u=n.engine.limiter*.98*2*Math.PI/60/h*n.R,d=Math.cbrt(n.powerW*n.eff/(c*l)),f=Math.min(u,d),p=new Float32Array(i);for(let g=0;g<i;g++){let v=Math.abs(s.lineCurv[g]);if(v<1e-4){p[g]=f;continue}let M=r*v-a*c*o;p[g]=M<=0?f:Math.min(f,Math.sqrt(a*r*9.81/M))}let x=g=>a*(9.81+c*o*g*g/r),m=(g,v)=>{let M=g*g*Math.abs(s.lineCurv[v]),_=Math.min(1,M/x(g));return Math.sqrt(Math.max(.05,1-_*_))};for(let g=0;g<2;g++){for(let v=0;v<i;v++){let M=v%i,_=(v+1)%i,w=Math.max(p[M],3),b=a*9.81*(n.frontSplit>0?1:1-n.fw+.08),y=n.powerW*n.eff*.92/(r*w),S=Math.min(y,b*m(w,M))-c*l*w*w/r-.015*9.81,A=s.lineDs[M];p[_]=Math.min(p[_],Math.sqrt(Math.max(0,p[M]*p[M]+2*S*A)))}for(let v=i*2;v>0;v--){let M=v%i,_=(v+1)%i,w=p[_],b=x(w)*.92*m(w,_)+c*l*w*w/r,y=s.lineDs[M];p[M]=Math.min(p[M],Math.sqrt(w*w+2*b*y))}}return p.vTop=f,p}var d0={off:{power:0,corner:0,ease:0,easeCorner:0},light:{power:.05,corner:.004,ease:.06,easeCorner:.02},strong:{power:.12,corner:.01,ease:.1,easeCorner:.035}},Vo=class{constructor(e,t,n,i,r={}){this.vehicle=e,this.track=t,this.info=n,this.pace=n.skill*i*(1+(r.paceBias||0)),this.catchup=d0[r.catchup]||d0.off,this.band=0,this.grip=1,this.profile=xh(t,e,this.pace),this.offset=0,this.offsetTarget=0,this.mistake=0,this.stuck=0,this.wantPit=!1}latCap(e){let t=e.p,n=.5*1.225;return t.compound.mu*t.gripScale*.95*(1+n*(t.clF+t.clR+t.floor*.85)*e.speed*e.speed/(e.mass*9.81))}refreshProfile(){this.profile=xh(this.track,this.vehicle,this.pace)}drive(e,t,n,i){let r=this.vehicle,a=this.track,o=r.controls,l=a.N,c=r.trackIdx<0?0:r.trackIdx,h=r.speed,u=a.halfW-1.4,d=1/0;this.offsetTarget*=Math.pow(.4,e);for(let ue of n){if(ue===t||ue.finished&&ue.vehicle.speed<1||ue.inPit)continue;let Se=ue.dist-t.dist;if(Math.abs(Se)>40)continue;let qe=r.q.lat,J=ue.vehicle.q.lat,ge=J-qe;if(Se>0&&Se<32&&Math.abs(ge)<2.6){if(h-ue.vehicle.speed>-1){let se=u-J,xe=J+u,ze=se>xe?1:-1;this.offsetTarget=Nn(J+ze*3-a.lineOff[c],-u*2,u*2)}Se<14&&Math.abs(ge)<2.1&&(d=Math.min(d,ue.vehicle.speed+(Se-7)*.8))}else Math.abs(Se)<6&&Math.abs(ge)<2.6&&(this.offsetTarget+=-Math.sign(ge||1)*(2.6-Math.abs(ge))*1.5);Se<0&&Se>-40&&ue.lap>t.lap&&i.rules.flags&&(this.offsetTarget=Nn(this.offsetTarget-3*Math.sign(a.lineOff[c]||1),-u*2,u*2),d=Math.min(d,h-1.5))}this.offset+=Nn(this.offsetTarget-this.offset,-2.6*e,2.6*e);let f=null,p=1/0;if(t.pitState){let ue=i.pitTarget(t);f=ue.lat,p=ue.speed}let x=Nn(5+h*.42,7,38),m=(c+Math.round(x/a.ds))%l,g=f!=null?i.pitLatAt(t,m*a.ds):Nn(a.lineOff[m]+this.offset,-u,u),v=a.px[m]+a.nx[m]*g,M=a.pz[m]+a.nz[m]*g,_=Math.sin(r.yaw),w=Math.cos(r.yaw),b=v-r.x,y=M-r.z,S=b*_+y*w,A=b*w-y*_,R=2*A/(S*S+A*A+.001),L=Math.atan(r.p.wb*R),N=h>5?Math.atan2(r.v,Math.abs(r.u)):0;L+=N*.6,o.steer=Nn(L/r.p.steerLock,-1,1);let H=this.catchup,C=i.player,P=0;if(H.power>0&&C&&C!==t&&i.phase==="green"&&!C.finished&&!t.pitState){let ue=C.dist-t.dist;P=ue>0?Nn((ue-25)/200,0,1):-Nn((-ue-60)/260,0,1)}this.band+=(P-this.band)*Math.min(1,e*.8);let D=this.band;r.powerBoost=D>=0?1+D*H.power:1+D*H.ease;let k=r.p.compound,q=ue=>{let Se=Math.abs(ue.temp-k.tOpt);return(Se<=k.window?1:Math.max(.74,1-(Se-k.window)*.0055))*(1-.32*Math.pow(ue.wear,1.6))},B=r.wheels,W=Math.min((q(B[0])+q(B[1]))/2,(q(B[2])+q(B[3]))/2);this.grip+=(Math.min(1,W/.97)-this.grip)*Math.min(1,e*.5);let $=(D>=0?1+D*H.corner:1+D*H.easeCorner)*Math.sqrt(this.grip),ve=Math.round((h*.3+4)/a.ds),te=this.profile,G=te.vTop||90,oe=ue=>te[ue]>=G*.985?G*1.3:te[ue]*$,ae=Math.min(oe((c+ve)%l),oe((c+ve*2)%l)*1.05);this.mistake>0?(this.mistake-=e,ae*=.9):Math.random()<e*.004*(1.02-this.pace)&&(this.mistake=.6+Math.random()),ae=Math.min(ae,d,p),Math.abs(this.offset)>1.5&&(ae*=.985),i.phase!=="green"&&(ae=i.phase==="grid"||i.phase==="lights"?0:ae);let ce=ae-h,ne=Nn(Math.abs(r.gLat)/(this.latCap(r)||1.5),0,1),Me=Math.sqrt(Math.max(.08,1-ne*ne));if(ce>0){o.throttle=Nn(.55+ce*.6,0,1)*Nn(Me*1.25,.25,1)*(1-Math.min(.7,Math.abs(N)*5));let ue=(r.wheels[2].slip+r.wheels[3].slip)/2;ue>.95&&(o.throttle*=Nn(1-(ue-.95)*2.5,.3,1)),o.brake=0}else{o.throttle=ce>-.6?.2:0;let ue=ce<-.6?Math.min(-ce*3.2,45)*Me:0;o.brake=Nn(ue*r.mass*r.p.R/r.p.brakeTorque,0,1),Math.abs(N)>.06&&(o.brake*=Nn(1-(Math.abs(N)-.06)*6,.2,1))}(i.phase==="grid"||i.phase==="lights")&&(o.throttle=0,o.brake=1),(t.pitState==="stopped"||t.finishedStop)&&(o.throttle=0,o.brake=1),o.handbrake=0,r.autoGearbox(e);let Fe=Math.cos(r.yaw-a.heading[c])<-.2;i.phase==="green"&&!t.pitState&&!t.finished&&(h<2||Fe)?this.stuck+=e:this.stuck=Math.max(0,this.stuck-e),this.stuck>3.5&&(this.stuck=0,i.recoverCar(t))}};var ra=(s,e,t)=>s<e?e:s>t?t:s,vh=1/240,Kd=5,_h=class{constructor(e,t){this.track=e,this.cfg=t,this.mode=t.mode,this.timeTrial=t.mode==="timetrial",this.laps=t.laps,this.rules={...t.rules};let n=En[t.weather]||En.dry;this.weather=n,this.wet=n.wet,this.ambient=n.ambient+(t.time==="night"?-6:t.time==="noon"?4:0),this.phase="grid",this.phaseTime=0,this.time=0,this.wallTime=0,this.lights=0,this.lightsOutAt=0,this.messages=[],this.events=[],this.sectorYellow=[0,0,0],this.bestLap=null,this.bestSectors=[1/0,1/0,1/0],this.drsEnabled=!1,this.chequered=!1,this.leaderFinished=!1,this.finishOrder=[],this.acc=0,this.entries=[],this.buildGrid()}buildGrid(){let e=this.track,t=this.cfg,n={abs:t.assists.abs,tc:t.assists.tc,esc:t.assists.esc,wet:this.wet,ambient:this.ambient,damage:this.rules.damage,tyreWear:this.rules.tyreWear,fuel:this.rules.fuel},i={id:"player",isPlayer:!0,name:t.profile.name,code:t.profile.code||"YOU",number:t.profile.number,car:t.car,setup:t.setup,color:t.colors.body,accent:t.colors.accent},r=[];this.timeTrial||t0.slice().sort((u,d)=>d.skill-u.skill).slice(0,t.opponents).forEach((u,d)=>{let f=zo[(d*5+3)%zo.length],p=zo[(d*7+8)%zo.length];r.push({id:"ai"+d,isPlayer:!1,name:u.name,code:u.code,number:2+(d*7+3)%90,driver:u,car:t.car,setup:{...t.setup,compound:this.wet?"wet":t.setup.compound==="wet"?"medium":t.setup.compound},color:f===t.colors.body?"#8a96a3":f,accent:p===f?"#111418":p})});let a=r.slice(),o=t.startPos,l=o==="pole"?0:o==="middle"?Math.floor(a.length/2):o==="random"?Math.floor(Math.random()*(a.length+1)):a.length;this.mode==="sprint"&&a.reverse(),a.splice(l,0,i);let c=Math.ceil(((this.laps+2)*e.length+600)/Kd);a.forEach((h,u)=>{let d=new gh(h.car,h.setup,{...n,abs:h.isPlayer?n.abs:!0,tc:h.isPlayer?n.tc:!0,esc:h.isPlayer?n.esc:!0,escDrift:!!h.isPlayer,arcade:!!h.isPlayer&&t.physics==="simple"}),f={...h,vehicle:d,grid:u,dist:0,lastS:0,lap:0,nextLine:this.timeTrial?0:e.length,lapStart:0,sectorStart:0,sector:0,sectorTimes:[null,null,null],lastLap:null,bestLap:null,laps:[],bestSectors:[1/0,1/0,1/0],lapValid:!0,warnings:0,offExcursion:!1,offTime:0,penalties:0,penaltyLog:[],finished:!1,finishTime:null,retired:!1,pitState:null,pitRequested:!1,pitStops:0,pitTimer:0,compound:h.setup.compound,drsEligible:!1,inDrs:!1,hist:new Float32Array(c).fill(-1),histBase:-600,position:u+1,startPos:u+1,topSpeed:0,maxG:0,ghostTimer:0,blueTime:0,yellowCheck:null,telemetry:[],bestTelemetry:null,currentTrace:[]};h.isPlayer&&(d.p.gripScale*=(Vd[t.handling]||Vd.simulation).grip),h.isPlayer||(f.ai=new Vo(d,e,h.driver,(ko[t.difficulty]||ko.club).pace,{paceBias:(t.aiPace||0)/100,catchup:t.catchup||"off"}));let p,x;if(this.timeTrial?(p=-260,x=e.lineOff[e.wrap(Math.round(e.wrapS(-260)/e.ds))]):(p=-10-u*8,x=(u%2===0?1:-1)*e.halfW*.38),d.recover(e,p,x),f.dist=p,f.lastS=e.wrapS(p),f.gridDist=p,this.timeTrial){let m=e.pointAt(p);d.vx=Math.sin(m.heading)*32,d.vz=Math.cos(m.heading)*32;for(let g of d.wheels)g.omega=32/d.p.R;d.gear=Math.min(3,d.p.gears.length)}for(let m of d.wheels)m.temp=this.rules.tyreWear?75:Jn[h.setup.compound]?.tOpt||90;this.entries.push(f)}),this.player=this.entries.find(h=>h.isPlayer),this.timeTrial&&(this.phase="green",this.time=0,this.message("Time trial \u2014 flying lap starts at the line","info"))}message(e,t="info",n=null){n&&!n.isPlayer&&t!=="flag"&&t!=="record"||(this.messages.push({text:e,type:t,t:this.wallTime}),this.messages.length>30&&this.messages.shift())}update(e,t){this.acc=Math.min(this.acc+e,.1);let n=0;for(;this.acc>=vh;)this.acc-=vh,this.fixedStep(vh,t),n++;return n}get alpha(){return this.acc/vh}fixedStep(e,t){for(let n of this.entries){let i=n.vehicle,r=n.prev||(n.prev={});r.x=i.x,r.y=i.y,r.z=i.z,r.yaw=i.yaw}if(this.wallTime+=e,this.phaseTime+=e,this.phase==="grid"&&this.phaseTime>2.2&&(this.phase="lights",this.phaseTime=0,this.lights=0,this.lightsOutAt=4.6+.3+Math.random()*2.2),this.phase==="lights"){let n=Math.min(5,Math.floor(this.phaseTime/.9)+1);if(n!==this.lights&&(this.lights=n,this.events.push({type:"light",n})),this.phaseTime>=this.lightsOutAt){this.phase="green",this.phaseTime=0,this.lights=0,this.time=0,this.events.push({type:"go"}),this.message("LIGHTS OUT \u2014 GO!","flag");let i=this.player;i&&Math.abs(i.dist-i.gridDist)>.8&&this.rules.penalties&&this.penalize(i,5,"Jump start")}}(this.phase==="green"||this.phase==="chequered")&&(this.time+=e);for(let n of this.entries){let i=n.vehicle;n.ai?n.ai.drive(e,n,this.entries,this):n.pitState?this.autopilot(n,e):n.finished?(i.controls.throttle=0,i.controls.brake=.35,i.controls.steer=0):t(i,e,this),this.phase==="grid"&&!n.isPlayer&&(i.controls.throttle=0,i.controls.brake=1)}this.aeroInteraction();for(let n of this.entries)n.vehicle.step(e,this.track);this.collisions();for(let n of this.entries)this.score(n,e),this.pitLogic(n,e),n.vehicle.inPit=!!n.pitState;this.updateFlags(e),this.updatePositions()}aeroInteraction(){let e=this.track,t=e.length;for(let n of this.entries){let i=n.vehicle,r=0;for(let u of this.entries){if(u===n||u.pitState)continue;let d=u.dist-n.dist;if(d<=2||d>55)continue;let f=Math.abs(u.vehicle.q.lat-i.q.lat);f>2.4||(r=Math.max(r,Math.pow(1-d/55,1.15)*(1-f/2.4)))}r*=ra((i.speed-12)/25,0,1),i.tow+=(r-i.tow)*.05;let a=e.wrapS(n.dist),o=!1,l=null;for(let u of e.drsZones)Zd(a,u.start,u.end,t)&&(o=!0),Zd(a,u.detect,(u.detect+6)%t,t)&&(l=u);let c=this.sectorYellow[this.sectorOf(a)]>0,h=this.rules.drs&&!this.wet&&!n.pitState&&(this.timeTrial||this.drsEnabled&&this.phase==="green");if(l&&!this.timeTrial){let u=this.carAhead(n);n.drsEligible=!!u&&this.gapBetween(u,n)<1}this.timeTrial&&(n.drsEligible=!0),i.drsAvailable=h&&o&&n.drsEligible&&!c,!i.drsAvailable||i.controls.brake>.05?i.drsOpen=!1:n.ai&&i.controls.brake===0&&(i.drsOpen=!0),!o&&!this.timeTrial&&(l||(n._leftZone=!0)),!o&&n._wasInZone&&(n.drsEligible=this.timeTrial),n._wasInZone=o,n.inDrs=o}}carAhead(e){let t=null,n=1/0;for(let i of this.entries){if(i===e||i.pitState||i.finished)continue;let r=i.dist-e.dist;r>0&&r<n&&(n=r,t=i)}return t}sectorOf(e){return e<this.track.sectors[1]?0:e<this.track.sectors[2]?1:2}gapBetween(e,t){let n=Math.floor((t.dist-e.histBase)/Kd);return n<0||n>=e.hist.length||e.hist[n]<0?Math.max(0,(e.dist-t.dist)/Math.max(t.vehicle.speed,10)):Math.max(0,this.time-e.hist[n])}collisions(){let e=this.entries;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let i=e[t].vehicle,r=e[n].vehicle;if(i.ghost||r.ghost)continue;let a=r.x-i.x,o=r.z-i.z;if(a*a+o*o>49)continue;let l=U1(i,r);if(!l)continue;O1(i,r,l),i.collideBarriers(this.track,i.q),r.collideBarriers(this.track,r.q);let c=l.impact;if(c>.8){this.events.push({type:"contact",speed:c,x:l.cx,z:l.cz,player:e[t].isPlayer||e[n].isPlayer}),c>2&&(i.applyDamage(c*.8,l.frontA),r.applyDamage(c*.8,l.frontB));for(let[h,u,d,f]of[[e[t],e[n],l.frontA,l.frontB],[e[n],e[t],l.frontB,l.frontA]])h.isPlayer&&d&&!f&&c>6&&this.rules.penalties&&this.phase==="green"&&this.wallTime-(h.lastCollisionPen||-99)>8&&(h.lastCollisionPen=this.wallTime,this.penalize(h,5,`Causing a collision with #${u.number}`))}}}score(e,t){let n=this.track,i=n.length,r=e.vehicle,a=r.q.s-e.lastS;if(a>i/2?a-=i:a<-i/2&&(a+=i),e.lastS=r.q.s,this.phase==="grid"||this.phase==="lights"){e.dist+=a;return}e.dist+=a;let o=Math.floor((e.dist-e.histBase)/Kd);if(o>=0&&o<e.hist.length&&e.hist[o]<0&&(e.hist[o]=this.time),e.topSpeed=Math.max(e.topSpeed,r.speed),e.maxG=Math.max(e.maxG,Math.hypot(r.gLat,r.gLong)),e.finished)return;let l=e.dist-(e.nextLine-i);if(e.nextLine>0||this.timeTrial){let c=ra(Math.floor(l/(i/3)),0,2);if(c>e.sector&&l>=0){let h=this.time-e.sectorStart;this.closeSector(e,e.sector,h),e.sector=c,e.sectorStart=this.time}}if(e.isPlayer&&l>=0){let c=e.currentTrace;(!c.length||l-c[c.length-1][0]>=10)&&c.push([Math.round(l),Math.round(r.speed*36)/10,Math.round(r.controls.throttle*100),Math.round(r.controls.brake*100),+(this.time-e.lapStart).toFixed(3),r.gear,Math.round(r.x*10)/10,Math.round(r.z*10)/10,+r.yaw.toFixed(3)])}if(!e.pitState){let c=r.wheels.every(h=>h.offTrack);c&&r.speed>4?(e.offTime+=t,e.offTime>.15&&!e.offExcursion&&(e.offExcursion=!0,e.lapValid=!1)):c||(e.offExcursion&&(e.offExcursion=!1,e.warnings++,this.rules.penalties&&!this.timeTrial?e.warnings===3?(this.message("BLACK & WHITE FLAG \u2014 Track limits, final warning","warn",e),e.bwFlag=this.wallTime):e.warnings>3?this.penalize(e,5,"Track limits"):this.message(`Track limits warning ${e.warnings}/3 \u2014 lap time deleted`,"warn",e):e.isPlayer&&this.message("Track limits \u2014 lap invalidated","warn",e)),e.offTime=0)}if(e.pitRequested&&!e.pitState&&this.phase==="green"){let c=n.wrapS(e.dist);Zd(c,n.wrapS(n.pit.entry-25),n.wrapS(n.pit.entry),i)&&(e.pitState="entering",e.pitRequested=!1,e.vehicle.ghost=!1,e.pitLapBase=e.dist-n.wrapS(e.dist-n.pit.entry),this.message("Pit entry \u2014 limiter on, 80 km/h","info",e))}e.dist>=e.nextLine&&(this.timeTrial&&e.nextLine===0?(e.lapStart=this.time,e.sector=0,e.sectorStart=this.time,e.lapValid=!0,e.currentTrace=[]):this.completeLap(e),e.nextLine+=i)}closeSector(e,t,n){e.sectorTimes[t]=n;let i="yellow";e.lapValid&&n<e.bestSectors[t]&&(e.bestSectors[t]=n,i="green"),e.lapValid&&n<this.bestSectors[t]&&(this.bestSectors[t]=n,i="purple"),e.sectorColors=e.sectorColors||[],e.sectorColors[t]=i}completeLap(e){let t=this.time-e.lapStart;this.closeSector(e,2,this.time-e.sectorStart),e.lap++;let n={n:e.lap,time:t,sectors:e.sectorTimes.slice(),valid:e.lapValid,compound:e.compound,pit:!!e.pitLap};if(e.laps.push(n),e.lastLap=t,e.lapValid&&(!e.bestLap||t<e.bestLap)&&(e.bestLap=t,e.isPlayer&&(e.bestTelemetry=e.currentTrace.slice(),this.events.push({type:"bestLap",time:t})),!this.bestLap||t<this.bestLap.time)){let i=!this.bestLap;this.bestLap={time:t,entry:e},(!i||this.timeTrial)&&this.message(`Fastest lap: #${e.number} ${e.code} ${f0(t)}`,"record",e)}if(e.isPlayer&&this.message(`Lap ${e.lap}: ${f0(t)}${e.lapValid?"":" (deleted)"}`,e.lapValid?"lap":"warn"),e.lastTrace=e.currentTrace,e.currentTrace=[],e.lapStart=this.time,e.sectorStart=this.time,e.sector=0,e.sectorTimes=[null,null,null],e.lapValid=!0,e.pitLap=!1,!this.drsEnabled&&e.position===1&&e.lap>=2&&this.rules.drs&&!this.wet&&this.mode!=="timetrial"&&(this.drsEnabled=!0,this.message("DRS ENABLED","flag")),this.timeTrial?e.lap>=this.laps&&this.finishEntry(e):(!this.chequered&&e.lap>=this.laps&&(this.chequered=!0,this.phase="chequered",this.message("CHEQUERED FLAG","flag")),this.chequered&&this.finishEntry(e)),e.ai&&this.rules.tyreWear){let i=Math.max(...e.vehicle.wheels.map(a=>a.wear)),r=this.mode==="endurance"&&e.pitStops===0&&e.lap>=Math.floor(this.laps/2);(i>.62||r)&&e.lap<this.laps-1&&(e.pitRequested=!0)}}finishEntry(e){e.finished||(e.finished=!0,e.finishTime=this.time,this.mode==="endurance"&&e.pitStops===0&&this.rules.penalties&&!e.retired&&this.penalize(e,30,"Mandatory pit stop not served"),this.finishOrder.push(e),e.isPlayer&&(this.events.push({type:"finish"}),this.playerFinishedAt=this.wallTime))}penalize(e,t,n){e.penalties+=t,e.penaltyLog.push({seconds:t,reason:n,lap:e.lap+1,t:this.time}),this.message(`${t}s TIME PENALTY \u2014 ${n}`,"penalty",e),e.isPlayer&&this.events.push({type:"penalty"})}updateFlags(e){for(let a=0;a<3;a++)this.sectorYellow[a]=Math.max(0,this.sectorYellow[a]-e);if(!this.rules.flags)return;let t=this.track;for(let a of this.entries){if(this.phase!=="green"&&this.phase!=="chequered")break;if(a.pitState||a.finished||this.time<5)continue;let o=a.vehicle,l=Math.abs(o.q.lat)>t.halfW+3;if(o.speed<12&&l||o.speed<4){let c=this.sectorOf(t.wrapS(a.dist));this.sectorYellow[c]<=0&&this.message(`YELLOW FLAG \u2014 Sector ${c+1}`,"flag"),this.sectorYellow[c]=5}}let n=this.player;if(!n||n.finished)return;let i=this.sectorOf(t.wrapS(n.dist));if(n.yellow=this.sectorYellow[i]>0,n.yellow&&this.rules.penalties&&this.phase==="green"){n.yellowCheck||(n.yellowCheck=new Set(this.entries.filter(a=>a!==n&&a.dist>n.dist&&!a.pitState).map(a=>a.id)));for(let a of this.entries)n.yellowCheck.has(a.id)&&a.dist<n.dist-3&&a.vehicle.speed>20&&(n.yellowCheck.delete(a.id),this.penalize(n,5,`Overtaking under yellow (#${a.number})`))}else n.yellowCheck=null;let r=!1;for(let a of this.entries)a===n||a.pitState||a.lap>n.lap&&a.dist<n.dist&&n.dist-a.dist<50&&(r=!0);r&&this.rules.flags?(n.blue||this.message("BLUE FLAG \u2014 let the faster car through","flag"),n.blueTime+=e,n.blueTime>10&&this.rules.penalties&&(n.blueTime=0,this.penalize(n,5,"Ignoring blue flags"))):n.blueTime=Math.max(0,n.blueTime-e),n.blue=r}updatePositions(){let e=this.entries.slice().sort((t,n)=>{if(t.retired!==n.retired)return t.retired?1:-1;if(t.finished&&n.finished)return this.finishOrder.indexOf(t)-this.finishOrder.indexOf(n);if(t.finished!==n.finished){let i=t.finished?t:n;return(t.finished?n:t).lap>=i.lap?t.finished?1:-1:t.finished?-1:1}return n.dist-t.dist});e.forEach((t,n)=>{t.position=n+1}),this.order=e}pitBoxRel(e){let t=this.track;return t.pit.boxStart+e.grid*t.pit.boxGap-t.pit.entry}pitLatAt(e,t){let n=this.track,i=n.pit,r=n.length,a=n.wrapS(t-i.entry),o=i.exit-i.entry,l=-(n.halfW-1.2),c=h=>h*h*(3-2*h);return a>o+80?l:a<70?l+(i.offset-l)*c(ra(a/70,0,1)):a<o-70?i.offset:i.offset+(l-i.offset)*c(ra((a-(o-70))/70,0,1))}pitTarget(e){let t=this.track,n=t.pit,i=t.wrapS(e.dist-n.entry),r=this.pitBoxRel(e),a=n.limit;return i<60&&(a=Math.max(n.limit,60-i*.6)),(e.pitState==="entering"||e.pitState==="lane")&&(a=Math.min(a,Math.sqrt(Math.max(0,14*(r-i)))+.3)),{lat:this.pitLatAt(e,e.dist),speed:a}}autopilot(e,t){e._pilot||(e._pilot=new Vo(e.vehicle,this.track,{skill:.95},1)),e._pilot.drive(t,e,this.entries,this)}service(e){let t=e.vehicle,n=2.4,i=e.isPlayer?this.cfg.pitCompound||(this.wet?"wet":e.compound):this.wet?"wet":e.compound==="soft"?"medium":"hard";t.p.compound=Jn[i],e.compound=i;for(let r of t.wheels)r.wear=0,r.temp=70;if(this.rules.fuel&&t.p.fuel0>0){let r=Math.max(0,t.p.fuel0-t.fuel);n+=r*.2,t.fuel+=r}return(t.damage.front>.15||t.damage.rear>.15)&&(n+=6,t.damage.front=0,t.damage.rear=0),e.ai&&e.ai.refreshProfile(),n}pitLogic(e,t){if(!e.pitState)return;let n=this.track,i=n.pit,r=n.wrapS(e.dist-i.entry),a=i.exit-i.entry,o=this.pitBoxRel(e),l=e.vehicle;e.pitState==="entering"&&r>70&&(e.pitState="lane"),e.pitState==="lane"&&r>=o-1.2&&l.speed<1.2&&(e.pitState="stopped",e.pitTimer=this.service(e),e.pitLap=!0,this.message(`Pit stop \u2014 ${Jn[e.compound].name} tyres`,"info",e)),e.pitState==="lane"&&r>o+4&&(e.pitState="stopped",e.pitTimer=this.service(e)),e.pitState==="stopped"&&(e.pitTimer-=t,e.pitTimer<=0&&(e.pitState="exiting",e.pitStops++,this.message("Released \u2014 go go go!","info",e))),e.pitState==="exiting"&&r>a+60&&r<a+400&&(e.pitState=null,e._pilot&&(e._pilot=null))}recoverCar(e){let t=this.track,n=e.vehicle,i=t.wrapS(e.dist),r=ra(n.q.lat,-t.halfW+2,t.halfW-2);n.recover(t,i,r),n.ghost=!0,e.ghostTimer=3,e.lapValid=!1,e.isPlayer&&this.message("Car recovered to the track \u2014 lap invalidated","warn",e)}frame(e){for(let t of this.entries)t.ghostTimer>0&&(t.ghostTimer-=e,t.ghostTimer<=0&&(t.vehicle.ghost=!1)),t.pitState?t.vehicle.ghost=!0:t.ghostTimer<=0&&(t.vehicle.ghost=!1);if(this.playerFinishedAt!=null&&!this.done){let t=this.entries.filter(n=>!n.finished&&!n.retired);if(!t.length||this.wallTime-this.playerFinishedAt>40){for(let n of t)n.finished=!0,n.dnfTime=!0,n.finishTime=null,this.finishOrder.push(n);this.done=!0}}}classification(){let e=this.track.length,t=this.entries.map(i=>{let r=i.finishTime!=null?i.finishTime+i.penalties:null;return{e:i,laps:i.lap,total:r,dist:i.dist}});t.sort((i,r)=>i.e.retired!==r.e.retired?i.e.retired?1:-1:i.laps!==r.laps?r.laps-i.laps:i.total!=null&&r.total!=null?i.total-r.total:i.total!=null?-1:r.total!=null?1:r.dist-i.dist);let n=t[0];return t.map((i,r)=>({pos:r+1,id:i.e.id,name:i.e.name,code:i.e.code,number:i.e.number,isPlayer:i.e.isPlayer,color:i.e.color,laps:i.laps,total:i.total,gap:r===0?null:i.laps<n.laps?`+${n.laps-i.laps} LAP${n.laps-i.laps>1?"S":""}`:i.total!=null&&n.total!=null?i.total-n.total:null,bestLap:i.e.bestLap,penalties:i.e.penalties,penaltyLog:i.e.penaltyLog,pitStops:i.e.pitStops,startPos:i.e.startPos,retired:i.e.retired,fastest:this.bestLap&&this.bestLap.entry===i.e}))}};function Zd(s,e,t,n){return e<=t?s>=e&&s<=t:s>=e||s<=t}function f0(s){let e=Math.floor(s/60),t=s-e*60;return`${e}:${t.toFixed(3).padStart(6,"0")}`}function U1(s,e){let t=[s,e].map(p=>{let x=Math.sin(p.yaw),m=Math.cos(p.yaw);return{x:p.x,z:p.z,f:[x,m],l:[m,-x],hl:p.car.dims.length/2-.05,hw:p.car.dims.width/2-.08}}),[n,i]=t,r=[n.f,n.l,i.f,i.l],a=[i.x-n.x,i.z-n.z],o=1/0,l=null;for(let p of r){let x=n.hl*Math.abs(n.f[0]*p[0]+n.f[1]*p[1])+n.hw*Math.abs(n.l[0]*p[0]+n.l[1]*p[1]),m=i.hl*Math.abs(i.f[0]*p[0]+i.f[1]*p[1])+i.hw*Math.abs(i.l[0]*p[0]+i.l[1]*p[1]),g=a[0]*p[0]+a[1]*p[1],v=x+m-Math.abs(g);if(v<=0)return null;v<o&&(o=v,l=g<0?[-p[0],-p[1]]:[p[0],p[1]])}let c=p=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,m])=>[p.x+p.f[0]*p.hl*x+p.l[0]*p.hw*m,p.z+p.f[1]*p.hl*x+p.l[1]*p.hw*m]),h=null,u=1/0;for(let p of c(i)){let x=(p[0]-n.x)*l[0]+(p[1]-n.z)*l[1];x<u&&(u=x,h=p)}let d=(h[0]-n.x)*n.f[0]+(h[1]-n.z)*n.f[1]>n.hl*.45,f=(h[0]-i.x)*i.f[0]+(h[1]-i.z)*i.f[1]>i.hl*.45;return{n:l,pen:o,cx:h[0],cz:h[1],frontA:d,frontB:f,impact:0}}function O1(s,e,t){let n=t.n,i=s.mass,r=e.mass,a=i*s.p.yawRadius**2,o=r*e.p.yawRadius**2,l=i+r;s.x-=n[0]*t.pen*(r/l),s.z-=n[1]*t.pen*(r/l),e.x+=n[0]*t.pen*(i/l),e.z+=n[1]*t.pen*(i/l);let c=[t.cx-s.x,t.cz-s.z],h=[t.cx-e.x,t.cz-e.z],u=[s.vx+s.r*c[1],s.vz-s.r*c[0]],d=[e.vx+e.r*h[1],e.vz-e.r*h[0]],f=[d[0]-u[0],d[1]-u[1]],p=f[0]*n[0]+f[1]*n[1];if(p>=0)return;let x=c[1]*n[0]-c[0]*n[1],m=h[1]*n[0]-h[0]*n[1],g=.15,v=.5,M=a/v,_=o/v,w=-(1+g)*p/(1/i+1/r+x*x/M+m*m/_),b=[-n[1],n[0]],y=f[0]*b[0]+f[1]*b[1],S=c[1]*b[0]-c[0]*b[1],A=h[1]*b[0]-h[0]*b[1],R=-y/(1/i+1/r+S*S/M+A*A/_);R=ra(R,-.2*w,.2*w);let L=n[0]*w+b[0]*R,N=n[1]*w+b[1]*R;s.vx-=L/i,s.vz-=N/i,s.r-=(c[1]*L-c[0]*N)/M,e.vx+=L/r,e.vz+=N/r,e.r+=(h[1]*L-h[0]*N)/_,t.impact=-p}var aa=class s extends we{constructor(){let e=s.SkyShader,t=new At({name:e.name,uniforms:Tn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:tn,depthWrite:!1});super(new yt(1,1,1),t),this.isSky=!0}};aa.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new F},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( vSunDirection.y );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform float cloudScale;
		uniform float cloudSpeed;
		uniform float cloudCoverage;
		uniform float cloudDensity;
		uniform float cloudElevation;
		uniform float showSunDisc;
		uniform float time;

		// gradient at a lattice corner; sinless hash so every GPU produces the same clouds
		vec2 gradient( vec2 i ) {
			vec3 p = fract( i.xyx * vec3( 0.1031, 0.1030, 0.0973 ) );
			p += dot( p, p.yzx + 33.33 );
			return fract( ( p.xx + p.yz ) * p.zy ) * 2.0 - 1.0;
		}

		// 2D gradient noise: isotropic lobes like Perlin at value-noise cost
		float noise( vec2 p ) {
			vec2 i = floor( p );
			vec2 f = fract( p );
			vec2 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 ); // quintic fade
			float a = dot( gradient( i ), f );
			float b = dot( gradient( i + vec2( 1.0, 0.0 ) ), f - vec2( 1.0, 0.0 ) );
			float c = dot( gradient( i + vec2( 0.0, 1.0 ) ), f - vec2( 0.0, 1.0 ) );
			float d = dot( gradient( i + vec2( 1.0, 1.0 ) ), f - vec2( 1.0, 1.0 ) );
			return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y ) * 1.6; // ~[-1,1]
		}

		// fbm; per-octave drift makes clouds billow instead of scrolling as a rigid stamp
		float fbm( vec2 p, float drift ) {
			float result = 0.0;
			float amplitude = 1.0;
			for ( int i = 0; i < 4; i ++ ) {
				result += amplitude * noise( p );
				amplitude *= 0.5;
				p = p * 2.0 + drift;
			}
			return result;
		}

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, direction.y ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - vSunDirection.y, 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisc = clamp( ( cosTheta - sunAngularDiameterCos ) * 50000.0, 0.0, 1.0 ) * showSunDisc;
			vec3 sundiscColor = ( 760.0 * sundisc ) * min( vSunE * Fex, 80.0 );

			vec3 texColor = ( Lin + L0 ) * 0.04 + sundiscColor + vec3( 0.0, 0.0003, 0.00075 );

			// Clouds
			if ( direction.y > 0.0 && cloudCoverage > 0.0 ) {

				// Project to cloud plane (higher elevation = clouds appear lower/closer)
				float elevation = mix( 1.0, 0.1, cloudElevation );
				vec2 cloudUV = direction.xz / ( direction.y * elevation );
				cloudUV *= cloudScale;
				cloudUV += time * cloudSpeed;

				// Cloud density field
				float evolve = time * cloudSpeed * 300.0;
				float cloudNoise = clamp( fbm( cloudUV * 1000.0, evolve ) * 0.7 + 0.5, 0.0, 1.0 );

				// Large-scale coverage variation: clear gaps next to dense banks
				float region = noise( cloudUV * 300.0 ) * 0.37 + 0.5;
				float cov = clamp( cloudCoverage + ( region - 0.5 ) * 0.6, 0.0, 1.0 );

				// Carve clouds where noise rises above the coverage level
				float threshold = 1.0 - cov;
				float cloudMask = smoothstep( threshold, threshold + 0.3, cloudNoise );

				// Fade clouds near horizon (adjusted by elevation)
				float horizonFade = smoothstep( 0.0, 0.03 + 0.06 * cloudElevation, direction.y );
				cloudMask *= horizonFade;

				// Cloud lighting from the sky's own radiance
				float dayFactor = smoothstep( -0.08, 0.3, vSunDirection.y );
				vec3 sunColor = vSunE * Fex * 0.22 * 0.04; // 0.22 ~ albedo/pi, 0.04 = exposure; the aerial composite adds the eye-leg extinction
				vec3 skyAmbient = Lin * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

				// Beer-powder self-shadow from the sampled density
				float depth = max( 0.0, cloudNoise - threshold );
				float beer = exp( depth * -4.0 );
				float powder = 1.0 - beer * beer; // beer*beer == exp(-8*depth)
				float shade = mix( 0.45, 1.0, clamp( beer * powder * 2.6, 0.0, 1.0 ) ); // 2.6 = 1/0.385, normalizes beer*powder peak to 1

				// Henyey-Greenstein forward lobe ( g = 0.7 ): silver lining on rims toward the sun
				float silver = clamp( 0.51 / pow( 1.49 - cosTheta * 1.4, 1.5 ), 0.0, 3.0 ); // 0.51=1-g^2, 1.49=1+g^2, 1.4=2g
				float edge = cloudMask * ( 1.0 - cloudMask ) * 4.0;

				vec3 cloudColor = skyAmbient + sunColor * shade;
				cloudColor += sunColor * silver * edge * 0.6;
				cloudColor *= max( dayFactor, 0.03 );

				// Cloud opacity via Beer's law: density sets how solid the clouds get
				float alpha = ( 1.0 - exp( depth * cloudDensity * -12.0 ) ) * horizonFade;

				// Occlude the sun disc/glow behind opaque cloud
				texColor -= L0 * 0.04 * alpha;

				// Composite through the atmosphere so distant clouds dissolve into haze
				vec3 cloudAerial = mix( texColor, cloudColor, Fex );
				texColor = mix( texColor, cloudAerial, alpha );

			}

			gl_FragColor = vec4( texColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Ci={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Vn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},B1=new Ji(-1,1,1,-1,0,1),$d=class extends pt{constructor(){super(),this.setAttribute("position",new st([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new st([0,2,0,0,2,0],2))}},z1=new $d,ys=class{constructor(e){this._mesh=new we(z1,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,B1)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var oa=class extends Vn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tn.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ys(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wo=class extends Vn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},yh=class extends Vn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Mh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new oa(Ci),this.copyPass.material.blending=on,this.timer=new bo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Wo!==void 0&&(a instanceof Wo?n=!0:a instanceof yh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sh=class extends Vn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ne}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var p0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ne(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var la=class s extends Vn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new Ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,a,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new zt(r,a,{type:Vt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new zt(r,a,{type:Vt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=p0;this.highPassUniforms=Tn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tn.clone(Ci.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Ci.vertexShader,fragmentShader:Ci.fragmentShader,premultipliedAlpha:!0,blending:Kn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ne,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new ys(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new At({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new At({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};la.BlurDirectionX=new le(1,0);la.BlurDirectionY=new le(0,1);var Xo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Je},cameraProjectionMatrixInverse:{value:new Je},cameraWorldMatrix:{value:new Je},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new F(-1,-1,-1)},sceneBoxMax:{value:new F(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},qo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},bh={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function m0(s=5){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=k1(e),n=t.length,i=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new F(Math.cos(l),Math.sin(l),0).normalize();i[a*4]=(c.x*.5+.5)*255,i[a*4+1]=(c.y*.5+.5)*255,i[a*4+2]=127,i[a*4+3]=255}let r=new bi(i,e,e);return r.wrapS=gn,r.wrapT=gn,r.needsUpdate=!0,r}function k1(s){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(i===-1&&r===e?(r=e-2,i=0):(r===e&&(r=0),i<0&&(i=e-1)),n[i*e+r]!==0){r-=2,i++;continue}else n[i*e+r]=a++;r++,i--}return n}var Yo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Jd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraProjectionMatrixInverse:{value:new Je},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Jd(s,e,t){let n=H1(s,e,t),i="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=n[r];i+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return i}function H1(s,e,t){let n=[];for(let i=0;i<s;i++){let r=2*Math.PI*e*i/s,a=Math.pow(i/(s-1),t);n.push(new F(Math.cos(r),Math.sin(r),a))}return n}var wh=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,x=t-f,m,g;p>x?(m=1,g=0):(m=0,g=1);let v=p-m+h,M=x-g+h,_=p-1+2*h,w=x-1+2*h,b=l&255,y=c&255,S=this.perm[b+this.perm[y]]%12,A=this.perm[b+m+this.perm[y+g]]%12,R=this.perm[b+1+this.perm[y+1]]%12,L=.5-p*p-x*x;L<0?n=0:(L*=L,n=L*L*this._dot(this.grad3[S],p,x));let N=.5-v*v-M*M;N<0?i=0:(N*=N,i=N*N*this._dot(this.grad3[A],v,M));let H=.5-_*_-w*w;return H<0?r=0:(H*=H,r=H*H*this._dot(this.grad3[R],_,w)),70*(n+i+r)}noise3d(e,t,n){let i,r,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,x=h-p,m=u-p,g=d-p,v=e-x,M=t-m,_=n-g,w,b,y,S,A,R;v>=M?M>=_?(w=1,b=0,y=0,S=1,A=1,R=0):v>=_?(w=1,b=0,y=0,S=1,A=0,R=1):(w=0,b=0,y=1,S=1,A=0,R=1):M<_?(w=0,b=0,y=1,S=0,A=1,R=1):v<_?(w=0,b=1,y=0,S=0,A=1,R=1):(w=0,b=1,y=0,S=1,A=1,R=0);let L=v-w+f,N=M-b+f,H=_-y+f,C=v-S+2*f,P=M-A+2*f,D=_-R+2*f,k=v-1+3*f,q=M-1+3*f,B=_-1+3*f,W=h&255,$=u&255,ve=d&255,te=this.perm[W+this.perm[$+this.perm[ve]]]%12,G=this.perm[W+w+this.perm[$+b+this.perm[ve+y]]]%12,oe=this.perm[W+S+this.perm[$+A+this.perm[ve+R]]]%12,ae=this.perm[W+1+this.perm[$+1+this.perm[ve+1]]]%12,ce=.6-v*v-M*M-_*_;ce<0?i=0:(ce*=ce,i=ce*ce*this._dot3(this.grad3[te],v,M,_));let ne=.6-L*L-N*N-H*H;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[G],L,N,H));let Me=.6-C*C-P*P-D*D;Me<0?a=0:(Me*=Me,a=Me*Me*this._dot3(this.grad3[oe],C,P,D));let Fe=.6-k*k-q*q-B*B;return Fe<0?o=0:(Fe*=Fe,o=Fe*Fe*this._dot3(this.grad3[ae],k,q,B)),32*(i+r+a+o)}noise4d(e,t,n,i){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(e+t+n+i)*l,m=Math.floor(e+x),g=Math.floor(t+x),v=Math.floor(n+x),M=Math.floor(i+x),_=(m+g+v+M)*c,w=m-_,b=g-_,y=v-_,S=M-_,A=e-w,R=t-b,L=n-y,N=i-S,H=A>R?32:0,C=A>L?16:0,P=R>L?8:0,D=A>N?4:0,k=R>N?2:0,q=L>N?1:0,B=H+C+P+D+k+q,W=a[B][0]>=3?1:0,$=a[B][1]>=3?1:0,ve=a[B][2]>=3?1:0,te=a[B][3]>=3?1:0,G=a[B][0]>=2?1:0,oe=a[B][1]>=2?1:0,ae=a[B][2]>=2?1:0,ce=a[B][3]>=2?1:0,ne=a[B][0]>=1?1:0,Me=a[B][1]>=1?1:0,Fe=a[B][2]>=1?1:0,ue=a[B][3]>=1?1:0,Se=A-W+c,qe=R-$+c,J=L-ve+c,ge=N-te+c,de=A-G+2*c,se=R-oe+2*c,xe=L-ae+2*c,ze=N-ce+2*c,Q=A-ne+3*c,Ae=R-Me+3*c,Re=L-Fe+3*c,De=N-ue+3*c,U=A-1+4*c,et=R-1+4*c,Ye=L-1+4*c,it=N-1+4*c,me=m&255,ot=g&255,Ge=v&255,je=M&255,I=o[me+o[ot+o[Ge+o[je]]]]%32,T=o[me+W+o[ot+$+o[Ge+ve+o[je+te]]]]%32,Y=o[me+G+o[ot+oe+o[Ge+ae+o[je+ce]]]]%32,ye=o[me+ne+o[ot+Me+o[Ge+Fe+o[je+ue]]]]%32,he=o[me+1+o[ot+1+o[Ge+1+o[je+1]]]]%32,be=.6-A*A-R*R-L*L-N*N;be<0?h=0:(be*=be,h=be*be*this._dot4(r[I],A,R,L,N));let Ee=.6-Se*Se-qe*qe-J*J-ge*ge;Ee<0?u=0:(Ee*=Ee,u=Ee*Ee*this._dot4(r[T],Se,qe,J,ge));let ee=.6-de*de-se*se-xe*xe-ze*ze;ee<0?d=0:(ee*=ee,d=ee*ee*this._dot4(r[Y],de,se,xe,ze));let ie=.6-Q*Q-Ae*Ae-Re*Re-De*De;ie<0?f=0:(ie*=ie,f=ie*ie*this._dot4(r[ye],Q,Ae,Re,De));let Te=.6-U*U-et*et-Ye*Ye-it*it;return Te<0?p=0:(Te*=Te,p=Te*Te*this._dot4(r[he],U,et,Ye,it)),27*(h+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}};var Ko=class s extends Vn{constructor(e,t,n=512,i=512,r,a,o){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=m0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new zt(this.width,this.height,{type:Vt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},Xo.defines),uniforms:Tn.clone(Xo.uniforms),vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new go,this.normalMaterial.blending=on,this.pdMaterial=new At({defines:Object.assign({},Yo.defines),uniforms:Tn.clone(Yo.uniforms),vertexShader:Yo.vertexShader,fragmentShader:Yo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},qo.defines),uniforms:Tn.clone(qo.uniforms),vertexShader:qo.vertexShader,fragmentShader:qo.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Tn.clone(Ci.uniforms),vertexShader:Ci.vertexShader,fragmentShader:Ci.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:To,blendDst:Zs,blendEquation:Zn,blendSrcAlpha:wo,blendDstAlpha:Zs,blendEquationAlpha:Zn}),this.blendMaterial=new At({uniforms:Tn.clone(bh.uniforms),vertexShader:bh.vertexShader,fragmentShader:bh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:_c,blendSrc:To,blendDst:Zs,blendEquation:Zn,blendSrcAlpha:wo,blendDstAlpha:Zs,blendEquationAlpha:Zn}),this._fsQuad=new ys(null),this._originalClearColor=new Ne,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let i=new oi;i.format=ci,i.type=ji,this.normalRenderTarget=new zt(this.width,this.height,{minFilter:Ft,magFilter:Ft,type:Vt,depthTexture:i})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Jd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,i,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new wh,n=e*e*4,i=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;i[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,i[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new bi(i,e,e,Dn,_n);return r.wrapS=gn,r.wrapT=gn,r.needsUpdate=!0,r}};Ko.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var G1=["low","medium","high","ultra"],Th=null;function Eh(){if(Th)return Th;let s="Unknown graphics";try{let i=document.createElement("canvas").getContext("webgl2");if(i){let r=i.getExtension("WEBGL_debug_renderer_info");s=String(r?i.getParameter(r.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)),i.getExtension("WEBGL_lose_context")?.loseContext()}else s="No WebGL 2"}catch{}let e=s.replace(/^ANGLE \([^,]*,\s*/,"");e=e.split(/ \(0x| Direct3D| OpenGL| Vulkan| Metal|, /)[0].replace(/\)$/,"").replace(/\s+/g," ").trim();let t="dedicated";/swiftshader|llvmpipe|software|basic render|no webgl/i.test(s)?t="software":/intel|uhd|iris|hd graphics|mali|adreno|powervr|videocore|apple gpu|radeon\(tm\) graphics|vega \d+ graphics/i.test(s)&&(t="integrated");let n=/rtx|radeon rx [6-9]\d{3}|apple m\d (pro|max|ultra)|arc a7/i.test(s);return Th={name:e,kind:t,highEnd:n},Th}function g0(s,e="auto"){if(G1.includes(s))return s;let t=Eh(),n=e==="integrated"||e==="dedicated"?e:t.kind;return n==="software"?"low":n==="integrated"?"medium":e==="dedicated"||t.highEnd?"ultra":"high"}var Tt=new Map;function Mn(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function Zo(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Ah(s,e,t=5){let n=Zo(e),i=[];for(let a=0;a<t;a++){let o=4<<a,l=new Float32Array(o*o);for(let c=0;c<l.length;c++)l[c]=n();i.push({n:o,g:l})}let r=new Float32Array(s*s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=0,c=.5,h=0;for(let{n:u,g:d}of i){let f=o/s*u,p=a/s*u,x=Math.floor(f),m=Math.floor(p),g=f-x,v=p-m,M=g*g*(3-2*g),_=v*v*(3-2*v),w=d[m%u*u+x%u],b=d[m%u*u+(x+1)%u],y=d[(m+1)%u*u+x%u],S=d[(m+1)%u*u+(x+1)%u];l+=c*(w+(b-w)*M+(y-w)*_+(w-b-y+S)*M*_),h+=c,c*=.5}r[a*s+o]=l/h}return r}function hn(s,{repeat:e=1,srgb:t=!0,aniso:n=8}={}){let i=new Qa(s);return i.wrapS=i.wrapT=gn,i.repeat.set(e,e),i.anisotropy=n,i.colorSpace=t?Lt:hi,i.generateMipmaps=!0,i.minFilter=Ln,i}function x0(s,e,t){let n=Mn(e),i=n.getContext("2d"),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=(f,p)=>s[(p+e)%e*e+(f+e)%e],c=(l(o+1,a)-l(o-1,a))*t,h=(l(o,a+1)-l(o,a-1))*t,u=Math.hypot(c,h,1),d=(a*e+o)*4;r.data[d]=(-c/u*.5+.5)*255,r.data[d+1]=(h/u*.5+.5)*255,r.data[d+2]=(1/u*.5+.5)*255,r.data[d+3]=255}return i.putImageData(r,0,0),n}function Ch(s,e,t,n,{heightScale:i=2,roughFn:r=null,grain:a=0}={}){if(Tt.has(s))return Tt.get(s);let o=Ah(e,t,6),l=Ah(e,t+7,3),c=Zo(t+99),h=new Float32Array(e*e),u=Mn(e),d=u.getContext("2d"),f=d.createImageData(e,e),p=Mn(e),x=p.getContext("2d"),m=x.createImageData(e,e);for(let v=0;v<e*e;v++){let M=a?(c()-.5)*a:0,[_,w,b,y,S]=n(o[v],l[v],M,c);f.data[v*4]=_,f.data[v*4+1]=w,f.data[v*4+2]=b,f.data[v*4+3]=255,h[v]=y;let A=r?r(o[v],l[v],M):S??.8;m.data[v*4]=m.data[v*4+1]=m.data[v*4+2]=A*255,m.data[v*4+3]=255}d.putImageData(f,0,0),x.putImageData(m,0,0);let g={map:hn(u),normalMap:hn(x0(h,e,i),{srgb:!1}),roughnessMap:hn(p,{srgb:!1})};return Tt.set(s,g),g}function v0(){return Ch("asphalt",512,11,(s,e,t,n)=>{let i=n(),r=58+(s-.5)*26+(e-.5)*18+t,a=s*.4+t*.02;return i>.985?(r+=40,a+=.6):i<.02&&(r-=18,a-=.4),[r,r+1,r+3,a,.78+(s-.5)*.25]},{heightScale:3,grain:22})}function _0(){return Ch("grass",512,23,(s,e,t,n)=>{let i=n(),r=.75+(s-.5)*.5+(i-.5)*.25,a=Math.max(0,e-.55)*1.4;return[(52+a*70)*r,(92+a*30)*r,(38+a*10)*r,s+i*.4,.95]},{heightScale:4})}function y0(){return Ch("gravel",512,37,(s,e,t,n)=>{let i=n(),r=150+(s-.5)*60+(i-.5)*70;return[r*1.02,r*.95,r*.82,i*.9+s*.3,.95]},{heightScale:6})}function Ph(){return Ch("concrete",256,41,(s,e,t)=>{let n=150+(s-.5)*40+t;return[n,n,n*.98,s*.3,.9]},{heightScale:1.5,grain:14})}function M0(){if(Tt.has("kerb"))return Tt.get("kerb");let s=Mn(64,256),e=s.getContext("2d");for(let i=0;i<2;i++)e.fillStyle=i?"#f2f2f0":"#d42a1f",e.fillRect(0,i*128,64,128);for(let i=0;i<256;i+=8)e.fillStyle="rgba(0,0,0,0.10)",e.fillRect(0,i,64,2);let t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"rgba(0,0,0,0.25)"),t.addColorStop(.2,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,0.15)"),e.fillStyle=t,e.fillRect(0,0,64,256);let n=hn(s);return Tt.set("kerb",n),n}function S0(){let s=Mn(128,32),e=s.getContext("2d");for(let n=0;n<16;n++)for(let i=0;i<4;i++)e.fillStyle=(n+i)%2?"#111":"#f4f4f4",e.fillRect(n*8,i*8,8,8);let t=hn(s);return t.magFilter=Ft,t}function ts(s="rgba(0,0,0,0.75)",e="rgba(0,0,0,0)",t=128){let n="radial"+s+e+t;if(Tt.has(n))return Tt.get(n);let i=Mn(t),r=i.getContext("2d"),a=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);a.addColorStop(0,s),a.addColorStop(1,e),r.fillStyle=a,r.fillRect(0,0,t,t);let o=hn(i);return o.wrapS=o.wrapT=cn,Tt.set(n,o),o}function b0(){if(Tt.has("smoke"))return Tt.get("smoke");let s=128,e=Mn(s),t=e.getContext("2d"),n=Ah(s,77,4),i=t.createImageData(s,s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=Math.hypot(o-s/2,a-s/2)/(s/2),c=Math.max(0,1-l)**1.6*(.55+n[a*s+o]*.9),h=(a*s+o)*4;i.data[h]=i.data[h+1]=i.data[h+2]=255,i.data[h+3]=Math.min(255,c*255)}t.putImageData(i,0,0);let r=hn(e);return r.wrapS=r.wrapT=cn,Tt.set("smoke",r),r}function w0(){if(Tt.has("carbon"))return Tt.get("carbon");let s=Mn(64),e=s.getContext("2d");for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=e.createLinearGradient(i*8,n*8,i*8+8,n*8+8),a=(i+n)%2;r.addColorStop(0,a?"#2a2d31":"#16181b"),r.addColorStop(1,a?"#141619":"#25282c"),e.fillStyle=r,e.fillRect(i*8,n*8,8,8)}let t=hn(s,{repeat:8});return Tt.set("carbon",t),t}var Rh=[["VELOCE","#ff3b2f","#ffffff"],["ORBIT FUEL","#ffd23f","#111418"],["NORDTYRE","#111418","#ffffff"],["HELIX","#2f6bff","#ffffff"],["APEX TIMING","#ffffff","#111418"],["KESTREL","#38e07b","#0b1410"],["LUMEN","#6a2bd6","#ffffff"]];function Ih(s){let e="ad"+s;if(Tt.has(e))return Tt.get(e);let[t,n,i]=Rh[s%Rh.length],r=Mn(512,64),a=r.getContext("2d");a.fillStyle=n,a.fillRect(0,0,512,64),a.fillStyle=i,a.font="900 44px Bahnschrift, Arial Narrow, Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,34,230),a.fillText(t,384,34,230);let o=hn(r);return Tt.set(e,o),o}function T0(s=3){let e="windows"+s;if(Tt.has(e))return Tt.get(e);let t=Mn(256,512),n=t.getContext("2d"),i=Zo(s);n.fillStyle="#0d1116",n.fillRect(0,0,256,512);for(let a=8;a<512;a+=20)for(let o=8;o<256;o+=16){let l=i();n.fillStyle=l>.62?`hsl(${35+i()*20},${60+i()*30}%,${55+i()*25}%)`:l>.5?"#2d3b4f":"#161c24",n.fillRect(o,a,10,12)}let r=hn(t);return Tt.set(e,r),r}function E0(s){let e=Mn(128,160),t=e.getContext("2d");return t.fillStyle="#f4f4f0",t.fillRect(0,0,128,160),t.strokeStyle="#111",t.lineWidth=8,t.strokeRect(4,4,120,152),t.fillStyle="#111",t.font="900 64px Bahnschrift, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,64,84,110),hn(e)}function A0(){if(Tt.has("crowd"))return Tt.get("crowd");let s=Mn(512,128),e=s.getContext("2d"),t=Zo(5);e.fillStyle="#1b1f26",e.fillRect(0,0,512,128);for(let i=0;i<128;i+=9)for(let r=0;r<512;r+=6)e.fillStyle=`hsl(${Math.floor(t()*360)},${30+t()*50}%,${35+t()*40}%)`,e.fillRect(r+t()*2,i+t()*2,4,5),e.fillStyle=`hsl(25,${30+t()*30}%,${55+t()*25}%)`,e.fillRect(r+1+t()*2,i-2+t(),2.5,2.5);let n=hn(s);return Tt.set("crowd",n),n}function R0(){if(Tt.has("waterN"))return Tt.get("waterN");let s=256,e=Ah(s,91,5),t=hn(x0(e,s,6),{srgb:!1});return Tt.set("waterN",t),t}function C0(){if(Tt.has("fence"))return Tt.get("fence");let s=Mn(64),e=s.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(200,205,210,0.9)",e.lineWidth=1.5,e.beginPath();for(let n=-64;n<128;n+=16)e.moveTo(n,0),e.lineTo(n+64,64),e.moveTo(n+64,0),e.lineTo(n,64);e.stroke();let t=hn(s,{repeat:1});return Tt.set("fence",t),t}function jd(s,e,t,n,{roundels:i=!0}={}){let o=Mn(1024,512),l=o.getContext("2d");l.fillStyle=s,l.fillRect(0,0,1024,512),l.fillStyle=e;let c=512*.5;l.fillRect(0,c-34,1024,22),l.fillRect(0,c+12,1024,22);let h=(p,x)=>{l.beginPath(),l.moveTo(1024*.12,p),l.lineTo(1024*.78,p),l.lineTo(1024*.9,p+x*46),l.lineTo(1024*.2,p+x*46),l.closePath(),l.fill()};h(512*.86,-1),h(512*.14,1);let u=(p,x,m)=>{l.save(),l.translate(1024*.47,p),l.scale(x?-1:1,m?-1:1),l.fillStyle="#f7f7f4",l.beginPath(),l.ellipse(0,0,70,58,0,0,Math.PI*2),l.fill(),l.lineWidth=6,l.strokeStyle=e,l.stroke(),l.fillStyle="#111418",l.font="900 84px Bahnschrift, Arial Narrow, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(t),0,6,120),l.restore(),l.save(),l.translate(1024*.25,p),l.scale(x?-1:1,m?-1:1),l.fillStyle=e==="#ffffff"||e==="#e8ecef"?"#111418":"#ffffff",l.font="800 34px Bahnschrift, Arial Narrow, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.globalAlpha=.9,l.fillText("ORBIT FUEL",0,0,180),l.restore()};i&&(u(512*.72,!0,!1),u(512*.28,!1,!0));let d=l.createLinearGradient(0,0,1024*.25,0);d.addColorStop(0,"rgba(0,0,0,0.22)"),d.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=d,l.fillRect(0,0,1024*.25,512);let f=hn(o,{repeat:1});return f.wrapS=f.wrapT=cn,f}function P0(s,e){let t=Mn(256,256),n=t.getContext("2d");n.fillStyle="#f6f6f2",n.beginPath(),n.roundRect(10,22,236,212,36),n.fill(),n.lineWidth=10,n.strokeStyle=e,n.stroke(),n.fillStyle="#111418",n.font="900 150px Bahnschrift, Arial Narrow, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s),128,136,200);let i=hn(t,{repeat:1});return i.wrapS=i.wrapT=cn,i}function I0(){let s=Mn(1024,512),e=s.getContext("2d"),t=Zo(8);e.fillStyle="#000",e.fillRect(0,0,1024,512);for(let n=0;n<1600;n++){let i=t()**3;e.fillStyle=`rgba(255,255,255,${.2+i*.8})`,e.fillRect(t()*1024,t()*512,1+(i>.9?1:0),1)}return hn(s)}var W1={low:{shadow:0,pr:.85,msaa:0,bloom:!1,bloomDiv:4,fxaa:!0,ao:!1,soft:!1},medium:{shadow:1024,pr:1,msaa:0,bloom:!0,bloomDiv:4,fxaa:!0,ao:!1,soft:!1},high:{shadow:2048,pr:1,msaa:4,bloom:!0,bloomDiv:2,fxaa:!1,ao:!1,soft:!1},ultra:{shadow:4096,pr:1.5,msaa:4,bloom:!0,bloomDiv:2,fxaa:!1,ao:!0,soft:!0}},X1={uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uVignette:{value:.22},uTime:{value:0},uTint:{value:new F(1,1,1)},uBlur:{value:1},uFlash:{value:0},uFlashColor:{value:new F(1,.2,.1)},uExposure:{value:1},uContrast:{value:1.1},uSaturation:{value:1.17},uSharpen:{value:.25},uAA:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uSpeed; uniform float uVignette; uniform float uTime; uniform vec3 uTint; uniform float uBlur;
    uniform float uFlash; uniform vec3 uFlashColor; uniform float uExposure; uniform float uContrast; uniform float uSaturation; uniform float uSharpen; uniform float uAA;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    // ACES fitted (Stephen Hill), as used by three.js
    vec3 RRTAndODTFit(vec3 v){ vec3 a = v * (v + 0.0245786) - 0.000090537; vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081; return a / b; }
    vec3 aces(vec3 color){
      const mat3 i = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 o = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      color *= uExposure / 0.6;
      color = i * color; color = RRTAndODTFit(color); color = o * color;
      return clamp(color, 0.0, 1.0);
    }
    // luma of an HDR colour squeezed into 0..1, so edge tests behave on highlights too
    float lumaOf(vec3 c){ float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
    // FXAA (console variant): 4 diagonal taps find the edge, 4 more blend along it.
    // Done here rather than in a pass of its own, which saves a full-screen
    // write and read: on integrated graphics that pass cost as much as bloom.
    vec3 fxaa(vec3 rgbM, vec2 px){
      float lM = lumaOf(rgbM);
      float lNW = lumaOf(texture2D(tDiffuse, vUv + vec2(-0.5, -0.5) * px).rgb);
      float lNE = lumaOf(texture2D(tDiffuse, vUv + vec2(0.5, -0.5) * px).rgb);
      float lSW = lumaOf(texture2D(tDiffuse, vUv + vec2(-0.5, 0.5) * px).rgb);
      float lSE = lumaOf(texture2D(tDiffuse, vUv + vec2(0.5, 0.5) * px).rgb);
      float lMin = min(lM, min(min(lNW, lNE), min(lSW, lSE)));
      float lMax = max(lM, max(max(lNW, lNE), max(lSW, lSE)));
      if (lMax - lMin < max(0.0312, lMax * 0.125)) return rgbM;
      vec2 dir = vec2(-((lNW + lNE) - (lSW + lSE)), (lNW + lSW) - (lNE + lSE));
      float reduce = max((lNW + lNE + lSW + lSE) * 0.03125, 1.0 / 128.0);
      float rcpMin = 1.0 / (min(abs(dir.x), abs(dir.y)) + reduce);
      dir = clamp(dir * rcpMin, -8.0, 8.0) * px;
      vec3 a = 0.5 * (texture2D(tDiffuse, vUv - dir * (1.0 / 6.0)).rgb + texture2D(tDiffuse, vUv + dir * (1.0 / 6.0)).rgb);
      vec3 b = a * 0.5 + 0.25 * (texture2D(tDiffuse, vUv - dir * 0.5).rgb + texture2D(tDiffuse, vUv + dir * 0.5).rgb);
      float lB = lumaOf(b);
      return (lB < lMin || lB > lMax) ? a : b;
    }
    vec3 toSRGB(vec3 c){ return mix(c * 12.92, 1.055 * pow(c, vec3(1.0/2.4)) - 0.055, step(0.0031308, c)); }
    void main(){
      vec2 c = vec2(0.5, 0.52);
      vec2 d = vUv - c;
      float r = length(d);
      vec4 col = texture2D(tDiffuse, vUv);
      float amt = uSpeed * uBlur * smoothstep(0.18, 0.75, r) * 0.035;
      if (amt > 0.0005) {
        vec4 acc = col;
        for (int i = 1; i < 6; i++) { acc += texture2D(tDiffuse, vUv - d * amt * float(i)); }
        col = acc / 6.0;
      } else if (uAA > 0.5) {
        col.rgb = fxaa(col.rgb, 1.0 / vec2(textureSize(tDiffuse, 0)));
      } else if (uSharpen > 0.0) {
        // light sharpening (contrast-adaptive) to win back detail lost to FXAA / lower render scale
        vec2 px = 1.0 / vec2(textureSize(tDiffuse, 0));
        vec3 n = texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb, s = texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
        vec3 e = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb, w = texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb;
        vec3 mn = min(min(min(n, s), min(e, w)), col.rgb), mx = max(max(max(n, s), max(e, w)), col.rgb);
        float k = uSharpen * clamp(1.0 - max(max(mx.r, mx.g), mx.b) / 4.0, 0.0, 1.0); // leave HDR highlights alone
        col.rgb = clamp(col.rgb + (col.rgb * 4.0 - n - s - e - w) * k * 0.25, mn, mx);
      }
      vec3 rgb = col.rgb * uTint;
      rgb = mix(rgb, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
      rgb = aces(rgb);
      float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
      rgb = max(mix(vec3(l), rgb, uSaturation), 0.0);
      // contrast is applied in display space, where mid grey sits at 0.5
      rgb = toSRGB(rgb);
      rgb = clamp((rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
      rgb *= 1.0 - uVignette * smoothstep(0.45, 1.0, r);
      rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * (1.5 / 255.0);
      gl_FragColor = vec4(rgb, 1.0);
    }`},Lh=class s{constructor(e,t){this.cfg=t,this.qualityName=g0(t.quality,t.gpu);let n=this.q=W1[this.qualityName],i=this.renderer=new ch({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});this.basePR=Math.min(window.devicePixelRatio||1,n.pr)*(t.resolution||1),this.scale=1,this.integrated=t.gpu==="integrated"||t.gpu!=="dedicated"&&Eh().kind!=="dedicated",this.dyn={ema:16.7,gpu:0,slow:0,fast:0,cool:1.5,floor:this.integrated?.6:.7,before:0,check:0,shed:[]},this.shadowSkip=0,this.frameNo=0,this.guardKey=`${this.qualityName}|${Eh().name}|${t.resolution||1}`;let r=s.guardMemo()[this.guardKey];r&&(this.scale=Math.min(1,Math.max(this.dyn.floor,r.scale||1)),this.dyn.shed=(r.shed||[]).slice(),this.dyn.cool=2);let a=A=>this.dyn.shed.includes(A);i.setPixelRatio(this.basePR*this.scale),i.outputColorSpace=Lt,i.toneMapping=Eo;let o=_s[t.time]||_s.golden,l=En[t.weather]||En.dry;this.time=o,this.weather=l,this.night=o.id==="night",this.exposure=o.exposure*(l.cloud>.7?1.15:1),i.toneMappingExposure=this.exposure,i.shadowMap.enabled=n.shadow>0&&t.shadows!==!1,i.shadowMap.type=n.soft?vc:Ks;let c=this.scene=new Bs,h=new F,u=di.degToRad(90-o.sunElevation),d=di.degToRad(o.sunAzimuth);h.setFromSphericalCoords(1,u,d),this.sunDir=h;let f=l.cloud,p;if(this.night){p=new Ne(725024),c.background=new Ne(329745);let A=new we(new Yr(9e3,32,16),new Ut({map:I0(),side:tn,fog:!1,color:f>.7?2236962:16777215}));c.add(A);let R=new we(new Yr(120,24,16),new Ut({color:15265013,fog:!1}));R.position.set(-3e3,2600,4200),c.add(R)}else{let A=new aa;A.scale.setScalar(2e4);let R=A.material.uniforms;R.turbidity.value=2.2+f*12,R.rayleigh.value=f>.7?.6:o.id==="golden"?2.4:1.4,R.mieCoefficient.value=.0022+f*.02,R.mieDirectionalG.value=.93-f*.15,R.sunPosition.value.copy(h),R.cloudCoverage&&(R.cloudCoverage.value=.2+f*.75,R.cloudDensity&&(R.cloudDensity.value=.4+f*.5));let L=A.material.clone();L.uniforms={...R,uSkyGain:{value:o.id==="golden"?.6:.38}},L.fragmentShader=`uniform float uSkyGain;
`+L.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( texColor * uSkyGain, 1.0 );"),A.material=L,this.sky=A;let N=new Qs(512,{type:Vt}),H=new Bs;H.add(A);let C=new ms(1,3e4,N);this.bakeSky=()=>C.update(i,H),this.bakeSky(),c.background=N.texture,p=f>.7?new Ne(9213340):o.id==="golden"?new Ne(14070927):o.id==="morning"?new Ne(12832211):new Ne(12110552)}this.fogColor=p;let x=f>.9?.0019:f>.7?.0011:this.night?9e-4:45e-5;c.fog=new qa(p,x);let m=o.id==="golden"?16761994:o.id==="morning"?16769732:16774374,g={noon:{ibl:.45,hemi:.45,sun:1.85},morning:{ibl:1,hemi:1,sun:1.15},golden:{ibl:1,hemi:1,sun:1.4}}[o.id]||{ibl:.35,hemi:.35,sun:1},v=f>.7,M=v?1.25:g.sun,_=this.sun=new Ys(this.night?10466559:m,this.night?.35:(o.id==="noon"?3.2:3)*(1-f*.6)*M);if(_.position.copy(h.y>.05?h:new F(-.4,.8,.45)).multiplyScalar(400),_.castShadow=i.shadowMap.enabled&&!this.night,_.castShadow){_.shadow.mapSize.set(n.shadow,n.shadow),a("shadow detail")&&(this.shadowSkip=1,i.shadowMap.autoUpdate=!1,_.shadow.mapSize.set(Math.min(n.shadow,1024),Math.min(n.shadow,1024)));let A=n.shadow>=4096?110:85;Object.assign(_.shadow.camera,{left:-A,right:A,top:A,bottom:-A,near:10,far:900}),_.shadow.bias=-25e-5,_.shadow.normalBias=.035,_.shadow.radius=3}c.add(_,_.target);let w=this.hemi=new yo(this.night?1713216:f>.7?12108492:o.id==="golden"?13227248:12375807,this.night?658448:4871224,this.night?.35:g.hemi+f*.6);c.add(w);let b=new ta(i),y=new Bs;if(this.sky){let A=new aa;A.scale.setScalar(1e3),A.material.uniforms=this.sky.material.uniforms,y.add(A);let R=new we(new wi(900,32),new Ut({color:3949622}));R.rotation.x=-Math.PI/2,R.position.y=-5,y.add(R)}else{y.background=new Ne(659228);for(let A=0;A<10;A++){let R=new we(new Zt(60,12),new Ut({color:16767392,side:kt})),L=A/10*Math.PI*2;R.position.set(Math.cos(L)*200,60,Math.sin(L)*200),R.lookAt(0,0,0),y.add(R)}}if(this.envMap=b.fromScene(y,.02).texture,b.dispose(),this.iblRough=this.night?.35:v?Math.max(.85,g.ibl):g.ibl,this.iblGloss=this.night?.35:1,this.envSeen=new WeakSet,this.envSweep=0,this.lampLights=[],this.night)for(let A=0;A<(n.shadow>=2048?6:4);A++){let R=new qs(16766624,this.night?320:0,40,1.7);c.add(R),this.lampLights.push(R)}if(this.composer=null,t.post!==!1){let A=i.getDrawingBufferSize(new le),R=new zt(A.x,A.y,{type:Vt,samples:a("MSAA")?0:n.msaa}),L=this.composer=new Mh(i,R);if(this.renderPass=new Sh(c,null),L.addPass(this.renderPass),i.toneMapping=$n,n.bloom&&t.bloom!==!1){let H=this.bloom=new la(new le(A.x/n.bloomDiv,A.y/n.bloomDiv),this.night?.42:.1,this.night?.45:.3,this.night?.82:5),C=H.materialHighPassFilter;C.fragmentShader=C.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv ); float mx = max(max(texel.r, texel.g), texel.b); if (!(mx < 65000.0)) texel.rgb = vec3(0.0); else if (mx > 12.0) texel.rgb *= 12.0 / mx;"),C.needsUpdate=!0;let P=n.bloomDiv/2,D=H.setSize.bind(H);H.setSize=(k,q)=>D(Math.max(64,Math.round(k/P)),Math.max(64,Math.round(q/P))),L.addPass(H),a("bloom")&&(H.enabled=!1)}this.grade=new oa(X1),this.grade.uniforms.uBlur.value=t.motionBlur?1:0,this.grade.uniforms.uExposure.value=this.exposure;let N=o.id==="golden"?[1.05,.98,.9]:this.night?[.92,.96,1.08]:f>.7?[.96,.99,1.02]:[1,1,1];this.grade.uniforms.uTint.value.set(...N),this.grade.uniforms.uAA.value=n.fxaa||!n.msaa||a("MSAA")?1:0,L.addPass(this.grade),i.outputColorSpace=Qt}let S=i.getContext();this.timer=S.getExtension("EXT_disjoint_timer_query_webgl2")?{gl:S,ext:S.getExtension("EXT_disjoint_timer_query_webgl2"),pending:[],free:[]}:null}beginGpuTimer(){let e=this.timer;if(!e||e.active)return;let t=e.free.pop()||e.gl.createQuery();e.gl.beginQuery(e.ext.TIME_ELAPSED_EXT,t),e.active=t}endGpuTimer(){let e=this.timer;if(!e||!e.active)return;let t=e.gl;for(t.endQuery(e.ext.TIME_ELAPSED_EXT),e.pending.push(e.active),e.active=null;e.pending.length;){let n=e.pending[0];if(!t.getQueryParameter(n,t.QUERY_RESULT_AVAILABLE))break;if(e.pending.shift(),!t.getParameter(e.ext.GPU_DISJOINT_EXT)){let i=t.getQueryParameter(n,t.QUERY_RESULT)/1e6;this.dyn.gpu=this.dyn.gpu?this.dyn.gpu+(i-this.dyn.gpu)*.1:i}e.free.push(n)}e.pending.length>4&&e.free.push(e.pending.shift())}setScale(e){this.scale=e;let t=this.basePR*e;this.renderer.setPixelRatio(t),this.composer?(this.composer.setPixelRatio(t),this.composer.setSize(this.w,this.h)):this.renderer.setSize(this.w,this.h,!1)}adapt(e,t=!0){let n=this.dyn;if(!t||!(e>0)||e>250||(n.fresh?(n.ema=e,n.fresh=!1):n.ema+=(e-n.ema)*.08,n.saveT=(n.saveT||0)+e/1e3,n.saveT>5&&(n.saveT=0,this.saveGuard()),n.cool-=e/1e3,n.cool>0))return;let i=1e3/60,r=Math.max(n.ema,(n.gpu||0)*1.15);if(r>i+1.5?n.slow+=e/1e3:n.slow=0,(this.timer&&n.gpu?n.gpu<i*.62&&n.ema<i+1:n.ema<i*.85)?n.fast+=e/1e3:n.fast=0,n.check){let o=n.check;if(n.check=0,n.ema>n.before*.95&&n.ema>i+1.5&&!(n.gpu>i)){n.floor=Math.max(n.floor,o),this.setScale(o),n.cool=1.5;return}}if(n.slow>(r>i*1.6?.25:.5)){n.slow=0,n.cool=r>i*1.6?.5:1.2;let o=r>i*2.2?2:1,l=!1;for(let c=0;c<o;c++){let h=this.nextShed();if(!h||(h(),l=!0,n.check))break}if(l){n.gpu=0,n.fresh=!0;return}}else n.fast>2.5&&this.scale<1&&(this.setScale(Math.min(1,this.scale*1.06)),n.fast=0,n.cool=1.5)}static guardMemo(){try{return JSON.parse(localStorage.getItem("horizon-run-gfx-guard")||"{}")||{}}catch{return{}}}saveGuard(){let e=s.guardMemo(),t=this.guardKey,n={scale:Math.round(this.scale*100)/100,shed:this.dyn.shed};if(!(e[t]&&e[t].scale===n.scale&&e[t].shed.join()===n.shed.join())){e[t]=n;try{localStorage.setItem("horizon-run-gfx-guard",JSON.stringify(e))}catch{}}}nextShed(){let e=this.dyn,t=(r,a)=>()=>{a(),e.shed.push(r),this.downgraded=r},n=r=>()=>{let a=this.scale;this.setScale(Math.max(r,this.scale*(Math.max(e.ema,e.gpu||0)>28?.82:.9))),e.before=e.ema,e.check=a};if(this.ao&&this.ao.enabled)return t("ambient occlusion",()=>{this.ao.enabled=!1});if(this.composer&&this.composer.renderTarget1.samples>0)return t("MSAA",()=>{for(let r of[this.composer.renderTarget1,this.composer.renderTarget2])r.samples=0,r.dispose();this.grade.uniforms.uAA.value=1});let i=Math.max(e.floor,.8);return this.scale>i+.01?n(i):this.sun.castShadow&&!this.shadowSkip?t("shadow detail",()=>{this.shadowSkip=1,this.renderer.shadowMap.autoUpdate=!1,this.sun.shadow.mapSize.x>1024&&(this.sun.shadow.mapSize.set(1024,1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null)}):this.scale>e.floor+.01?n(e.floor):this.bloom&&this.bloom.enabled?t("bloom",()=>{this.bloom.enabled=!1}):null}resize(e,t,n){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.composer&&this.composer.setSize(e,t),n.aspect=e/t,n.updateProjectionMatrix()}followShadow(e){if(!this.sun.castShadow)return;let t=this.sunDir.y>.05?this.sunDir:new F(-.4,.8,.45),n=this.sun.shadow.camera.right*2,i=n/this.sun.shadow.mapSize.x,r=Math.round(e.x/i)*i,a=Math.round(e.z/i)*i;this.sun.target.position.set(r,e.y,a),this.sun.position.set(r+t.x*400,e.y+t.y*400,a+t.z*400),this.sun.target.updateMatrixWorld()}placeLamps(e,t){if(!this.lampLights.length||!e||!e.length)return;let n=e.map(i=>[i.distanceToSquared(t),i]).sort((i,r)=>i[0]-r[0]);this.lampLights.forEach((i,r)=>{n[r]&&i.position.copy(n[r][1])})}ensureAO(e){if(!this.q.ao||this.ao||!this.composer||this.cfg.ao===!1||this.dyn.shed.includes("ambient occlusion"))return;let t=this.renderer.getDrawingBufferSize(new le),n=this.ao=new Ko(this.scene,e,t.x,t.y,void 0,{radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12,distanceFallOff:1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});n.blendIntensity=.85,this.composer.insertPass(n,1),this.composer.setSize(this.w,this.h)}applyEnv(e=this.scene){e.traverse(t=>{if(!(!t.isMesh&&!t.isInstancedMesh))for(let n of Array.isArray(t.material)?t.material:[t.material]){if(!n||this.envSeen.has(n)||!(n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)||(this.envSeen.add(n),n.envMap&&n.envMap!==this.envMap))continue;let i=n.userData.envBase??(n.userData.envBase=n.envMapIntensity??1),r=n.roughness??1,a=Math.max(n.clearcoat>.3?1:0,Math.min(1,Math.max(0,(.65-r)/.4)));n.envMap=this.envMap,n.envMapIntensity=i*(this.iblRough+(this.iblGloss-this.iblRough)*a),n.needsUpdate=!0}})}render(e,t={}){if(--this.envSweep<=0&&(this.applyEnv(),this.envSweep=90),this.frameNo++,this.shadowSkip&&(this.renderer.shadowMap.needsUpdate=this.frameNo%2===0),this.beginGpuTimer(),this.composer){this.ensureAO(e),this.renderPass.camera=e,this.ao&&(this.ao.camera=e);let n=this.grade.uniforms;n.uSpeed.value=t.speed||0,n.uTime.value=(n.uTime.value+.37)%100,n.uFlash.value=t.flash||0,this.composer.render()}else this.renderer.render(this.scene,e);this.endGpuTimer()}};function D0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=L0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=L0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function L0(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new gt(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Qd(s,e){if(e===ud)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Qr||e===Do){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===Qr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function $o(s,e=new Set,{minCount:t=2}={}){s.updateMatrixWorld(!0);let n=new Je().copy(s.matrixWorld).invert(),i=new Map,r=l=>{if(!e.has(l)){if(l!==s&&l.isMesh&&!l.isInstancedMesh&&!l.isSkinnedMesh&&!Array.isArray(l.material)&&l.visible&&l.geometry&&!l.morphTargetInfluences){let c=l.geometry,h=Object.keys(c.attributes).sort().join(","),u=`${l.material.uuid}|${l.castShadow}|${l.receiveShadow}|${l.renderOrder}|${h}`;i.has(u)||i.set(u,[]),i.get(u).push(l)}for(let c of l.children.slice())r(c)}};r(s);let a=0;for(let l of i.values()){if(l.length<t)continue;let c=l.map(f=>{let p=f.geometry.clone();if(!p.index){let x=p.attributes.position.count;p.setIndex(Array.from({length:x},(m,g)=>g))}for(let x of Object.keys(p.attributes))p.attributes[x].isInterleavedBufferAttribute&&p.setAttribute(x,p.attributes[x].clone());return p.applyMatrix4(new Je().multiplyMatrices(n,f.matrixWorld)),p.morphAttributes={},p}),h=D0(c,!1);if(c.forEach(f=>f.dispose()),!h)continue;let u=l[0],d=new we(h,u.material);d.castShadow=u.castShadow,d.receiveShadow=u.receiveShadow,d.renderOrder=u.renderOrder,d.name="merged",s.add(d);for(let f of l)f.parent.remove(f);a+=l.length}let o=l=>{for(let c of l.children.slice())o(c),c.type==="Group"&&c.children.length===0&&!e.has(c)&&l.remove(c)};return o(s),a}var ef=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function N0(s,e){let t=[],n=-1,i=0;for(;i<s&&e(i);)i++;if(i===s)return[[0,s]];for(let r=1;r<=s;r++){let a=(i+r)%s,o=r<s&&e(a);o&&n<0&&(n=r),!o&&n>=0&&(t.push([(i+n)%s,r-n]),n=-1)}return t}function ca(s,e,t,n,i,{vScale:r=4,closed:a=!1}={}){let o=s.N,l=t+1,c=new Float32Array(l*(n+1)*3),h=new Float32Array(l*(n+1)*2),u=new Float32Array(l*(n+1)*3),d=0;for(let m=0;m<l;m++){let g=(e+m)%o;for(let v=0;v<=n;v++){let M=i(g,v/n,m);c[d*3]=s.px[g]+s.nx[g]*M.lat,c[d*3+1]=s.py[g]+(M.dy||0),c[d*3+2]=s.pz[g]+s.nz[g]*M.lat,h[d*2]=M.u??v/n,h[d*2+1]=(e+m)*s.ds/r;let _=M.shade??1;u[d*3]=u[d*3+1]=u[d*3+2]=_,d++}}let f=[];for(let m=0;m<t;m++)for(let g=0;g<n;g++){let v=m*(n+1)+g,M=v+1,_=v+n+1,w=_+1;f.push(v,M,_,M,w,_)}if(i.flat&&f.length){let m=v=>[c[v*3],c[v*3+1],c[v*3+2]],g=0;for(let v=0;v<f.length;v+=3*Math.max(1,Math.floor(f.length/300))){let M=m(f[v]),_=m(f[v+1]),w=m(f[v+2]),b=_[0]-M[0],y=_[2]-M[2],S=w[0]-M[0],A=w[2]-M[2];g+=y*S-b*A}if(g<0)for(let v=0;v<f.length;v+=3){let M=f[v+1];f[v+1]=f[v+2],f[v+2]=M}}let p=new pt;p.setAttribute("position",new gt(c,3)),p.setAttribute("uv",new gt(h,2)),p.setAttribute("color",new gt(u,3)),p.setIndex(f),p.computeVertexNormals();let x=p.getAttribute("normal");if(i.flat)for(let m=0;m<x.count;m++)x.getY(m)<0&&x.setXYZ(m,-x.getX(m),-x.getY(m),-x.getZ(m));return p}function Ms(s,e,t,n,i,r){return i.flat=!0,ca(s,e,t,n,i,r)}async function F0(s,e,t){let{theme:n,night:i,wet:r,quality:a}=t,o=t.pause||(()=>Promise.resolve()),l=a==="high"||a==="ultra",c=a==="ultra",h=e.N,u=e.halfW,d=e.ds,f=new mt;s.add(f);let p={root:f,marshals:[],lamps:[],startLights:null,update:null},x=e.bounds,m=n==="coast",g=n==="city",v=n==="forest",M=x.minX-140,_=(Q,Ae)=>{let Re=e.terrainHeight(Q,Ae);if(m&&(Re-=ef(M+80,M-160,Q)*14),g){let De=e.globalNearest(Q,Ae,2);Re=(De.i>=0?e.py[De.i]:0)-.08,Ae<x.minZ-90&&(Re-=ef(x.minZ-90,x.minZ-140,Ae)*6)}return Re},w=x.size+1600,b=c?360:l?280:180,y=new Zt(w,w,b,b);y.rotateX(-Math.PI/2),y.translate(x.cx,0,x.cz);let S=y.getAttribute("position"),A=new Float32Array(S.count*3);for(let Q=0;Q<S.count;Q++){let Ae=S.getX(Q),Re=S.getZ(Q),De=_(Ae,Re);S.setY(Q,De);let U=.82+Math.sin(Ae*.013+Math.cos(Re*.011)*2)*.1+Math.sin(Ae*.051-Re*.043)*.05,et=U,Ye=U,it=U;if(m&&De<.6&&Ae<x.minX){let me=ef(.6,-1.2,De);et=U+me*.9,Ye=U+me*.55,it=U+me*.2}v&&(et*=.85,it*=.9),A[Q*3]=et,A[Q*3+1]=Ye,A[Q*3+2]=it,(Q&1023)===1023&&await o()}y.setAttribute("color",new gt(A,3)),y.computeVertexNormals(),await o("terrain mesh");let R=g?Ph():_0(),L=w/(g?10:7),N=new Oe({map:R.map.clone(),normalMap:R.normalMap.clone(),roughnessMap:R.roughnessMap.clone(),vertexColors:!0,roughness:r?.7:1,color:g?7106678:16777215,normalScale:new le(.8,.8)});for(let Q of[N.map,N.normalMap,N.roughnessMap])Q.repeat.set(L,L),Q.needsUpdate=!0;let H=new we(y,N);if(H.receiveShadow=!0,f.add(H),m||g){let Q=R0();Q.repeat.set(60,60);let Ae=new Ot({color:g?727586:1922915,roughness:.06,metalness:.1,normalMap:Q,normalScale:new le(.35,.35),envMapIntensity:1.2,clearcoat:.5}),Re=new we(new Zt(w*2,w*2),Ae);Re.rotation.x=-Math.PI/2,Re.position.set(x.cx,m?-2.2:-3.5,x.cz),f.add(Re),p.water=Q}await o("terrain");let C=v0(),P=new Oe({map:C.map,normalMap:C.normalMap,roughnessMap:C.roughnessMap,vertexColors:!0,roughness:r?.32:1,metalness:0,envMapIntensity:r?1.6:.28,normalScale:new le(.45,.45),polygonOffset:!0,polygonOffsetFactor:-1});P.color.setScalar(r?1.25:1.8);let D=new Float32Array(h);if(e.corners)for(let Q of e.corners)for(let Ae=0;Ae<60;Ae++)D[e.wrap(Q.entry-Ae)]=Math.max(D[e.wrap(Q.entry-Ae)],1-Ae/60);let q=Ms(e,0,h,10,(Q,Ae)=>{let Re=-u+Ae*2*u,De=Re-e.lineOff[Q],U=Math.exp(-(De*De)/1.6)*(.22+D[Q]*.18)+Math.exp(-((Math.abs(Re)-u)**2)/.3)*.08;return{lat:Re,u:Re/4,shade:1-U}}),B=new we(q,P);B.receiveShadow=!0,f.add(B);let W=new Oe({color:15329764,roughness:r?.35:.65,polygonOffset:!0,polygonOffsetFactor:-3});for(let Q of[1,-1]){let Ae=Ms(e,0,h,1,(De,U)=>({lat:Q*(u-.05-U*.22),dy:.003})),Re=new we(Ae,W);Re.receiveShadow=!0,f.add(Re)}await o("road");let $=M0(),ve=new Oe({map:$,roughness:r?.3:.55,polygonOffset:!0,polygonOffsetFactor:-2});for(let Q of[1,-1]){let Ae=Q>0?e.kerbL:e.kerbR;for(let[Re,De]of N0(h,U=>Ae[U])){let U=Ms(e,Re,De,4,(Ye,it,me)=>{let ot=Math.min(1,Math.min(me,De-me)/2);return{lat:Q*(u+it*1.3),dy:.004+Math.sin(it*Math.PI*.9)*.05*ot,u:it}},{vScale:4}),et=new we(U,ve);et.receiveShadow=!0,et.castShadow=!1,f.add(et)}}let te=new Oe({map:C.map,normalMap:C.normalMap,color:12171700,roughness:r?.4:.95,envMapIntensity:r?1:.4,polygonOffset:!0,polygonOffsetFactor:-1});for(let Q of[1,-1]){let Ae=Q>0?e.kerbL:e.kerbR,Re=Q>0?e.runL:e.runR,De=Q>0?e.barL:e.barR,U=Ms(e,0,h,2,(Ye,it)=>{let me=u+(Ae[Ye]?1.3:0),ot=Re[Ye]===Mt.RUNOFF?Math.max(me+.4,De[Ye]-.2):u+1.8;return{lat:Q*(me+it*(ot-me)),dy:-.004,u:it*(ot-me)/4}}),et=new we(U,te);et.receiveShadow=!0,f.add(et)}await o("kerbs");let G=y0(),oe=new Oe({map:G.map,normalMap:G.normalMap,roughness:1,color:14273974,polygonOffset:!0,polygonOffsetFactor:-1});for(let Q of[1,-1]){let Ae=Q>0?e.runL:e.runR,Re=Q>0?e.barL:e.barR;for(let[De,U]of N0(h,et=>Ae[et]===Mt.GRAVEL)){let et=Ms(e,De,U,3,(it,me)=>{let ot=u+1.8,Ge=Math.max(ot+1,Re[it]-1.2);return{lat:Q*(ot+me*(Ge-ot)),dy:-.02,u:me*(Ge-ot)/4}}),Ye=new we(et,oe);Ye.receiveShadow=!0,f.add(Ye)}}await o("gravel");let ae=S0(),ce=new Zt(e.width,1.2);ce.rotateX(-Math.PI/2),ae.repeat.set(1,1);let ne=new we(ce,new Oe({map:ae,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4})),Me=e.pointAt(0);ne.position.set(Me.x,Me.y+.006,Me.z),ne.rotation.y=Me.heading,ne.receiveShadow=!0,f.add(ne);for(let Q=0;Q<12;Q++){let Ae=-10-Q*8,Re=(Q%2===0?1:-1)*u*.38,De=Ms(e,e.wrap(Math.round(e.wrapS(Ae+2.5)/d)),1,1,(U,et)=>({lat:Re-1.1+et*2.2,dy:.005}));f.add(new we(De,W))}let Fe=e.pit,ue=e.wrap(Math.round(e.wrapS(Fe.entry)/d)),Se=Math.round((Fe.exit-Fe.entry)/d),qe=Ms(e,ue,Se,3,(Q,Ae,Re)=>{let De=Fe.entry+Re*d,U=Math.min(1,Math.min(De-Fe.entry,Fe.exit-De)/70),et=u+1.8+(Math.abs(Fe.offset)+3.5-u-1.8)*U;return{lat:-(u+1.8+Ae*(et-u-1.8)),dy:-.003,u:Ae*3}});f.add(new we(qe,te));let J=new Oe({map:Ph().map,color:14146012,roughness:.85}),ge=e.wrap(Math.round(e.wrapS(Fe.wallFrom)/d)),de=Math.round((Fe.wallTo-Fe.wallFrom)/d),se=ca(e,ge,de,3,(Q,Ae)=>{let De=[[Fe.wallLat,-.1],[Fe.wallLat,1.05],[Fe.wallLat-.45,1.05],[Fe.wallLat-.45,-.1]][Math.round(Ae*3)];return{lat:De[0],dy:De[1],u:Ae}}),xe=new we(se,J);xe.castShadow=!0,xe.receiveShadow=!0,f.add(xe);let ze=new Oe({color:16765503,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3});for(let Q=0;Q<12;Q++){let Ae=Fe.boxStart+Q*Fe.boxGap,Re=Ms(e,e.wrap(Math.round(e.wrapS(Ae-2.5)/d)),3,1,(De,U)=>({lat:Fe.offset-1.4+U*.15,dy:.004}));f.add(new we(Re,ze))}return await o("pit lane"),Y1(f,e,i),await o("pit building"),K1(f,e,n,l),await o("barriers"),p.startLights=Z1(f,e),$1(f,e),await o("grandstands"),p.marshals=J1(f,e),j1(f,e),await o("boards"),g?eS(f,e,_,l,i):Q1(f,e,_,v,a),await o("scenery"),(i||g)&&(p.lamps=tS(f,e,i)),g||nS(f,e,v),await o("ridges"),p.update=Q=>{p.water&&(p.water.offset.x=Q*.004,p.water.offset.y=Q*.0025)},p.heightFn=_,$o(f),p}function q1(s,e,t,n=0){let i=s.pointAt(e,t);return{x:i.x,y:i.y+n,z:i.z,heading:i.heading}}function nr(s,e,t,n,i=0,r=0){let a=q1(e,t,n,i);return s.position.set(a.x,a.y,a.z),s.rotation.y=a.heading+r,s}function Y1(s,e,t){let n=e.halfW,i=e.pit,r=300,a=16,o=9,l=new mt,c=new Oe({color:13619926,roughness:.6,metalness:.1}),h=new Ot({color:989732,roughness:.05,metalness:.3,envMapIntensity:1.5}),u=new Oe({color:1777444,emissive:16773852,emissiveIntensity:t?.9:.25,roughness:.8}),d=new we(new yt(a,o,r),c);d.position.set(-a/2,o/2,0),d.castShadow=!0,d.receiveShadow=!0,l.add(d);let f=new we(new yt(a*.9,3,r),h);f.position.set(-a*.45+.3,o+1.5,0),l.add(f);let p=new we(new yt(a+4,.4,r+4),c);p.position.set(-a/2+1,o+3.2,0),p.castShadow=!0,l.add(p);for(let x=0;x<16;x++){let m=new we(new Zt(14,5.5),u);m.position.set(.02,2.75,-r/2+10+x*18.5),m.rotation.y=Math.PI/2,l.add(m)}nr(l,e,(i.entry+i.exit)/2+10,-(n+16.5),-.05,0),s.add(l)}function K1(s,e,t,n){let i=e.N,r=e.halfW,a=Ph(),o=new Oe({color:11844031,metalness:.6,roughness:.55}),l=new Oe({map:a.map,normalMap:a.normalMap,color:t==="city"?14935008:13619924,roughness:.9}),c=C0();c.repeat.set(1,1);let h=new Oe({map:c,alphaTest:.4,transparent:!1,side:kt,metalness:.6,roughness:.5});for(let u of[1,-1]){let d=u>0?e.barL:e.barR,f=u>0?e.runL:e.runR,p=g=>e.barrierFace(g,u,!0),x=g=>p(g)+u*(t!=="city"&&f[g]===Mt.GRAVEL?.72:.06);if(t==="city"){let g=ca(e,0,i,3,(_,w)=>{let b=p(_),S=[[b,-.2],[b,1.1],[b+u*.45,1.1],[b+u*.45,-.2]][Math.round(w*3)];return{lat:S[0],dy:S[1],u:w}},{vScale:6}),v=new we(g,l);v.castShadow=!0,v.receiveShadow=!0,s.add(v);let M=ca(e,0,i,1,(_,w)=>({lat:p(_)+u*.2,dy:1.1+w*3.2,u:w*3.2/1.2}),{vScale:1.2});s.add(new we(M,h))}else{for(let N of[.45,.75]){let H=ca(e,0,i,1,(P,D)=>({lat:x(P),dy:N-.15+D*.3,u:D}),{vScale:4}),C=new we(H,o);C.castShadow=!0,C.receiveShadow=!0,C.material.side=kt,s.add(C)}let g=new ai(new yt(.12,1,.12),o,Math.ceil(i/2)),v=new Je,M=0;for(let N=0;N<i;N+=2){let H=x(N)+u*.15;v.makeTranslation(e.px[N]+e.nx[N]*H,e.py[N]+.4,e.pz[N]+e.nz[N]*H),g.setMatrixAt(M++,v)}g.count=M,g.castShadow=n,s.add(g);let _=new Bn(.33,.33,.26,12),w=new Oe({color:1579291,roughness:.9}),b=new Oe({color:15921904,roughness:.6}),y=i*3,S=new ai(_,w,y),A=0;for(let N=0;N<i;N++)if(!(f[N]!==Mt.GRAVEL||N%1))for(let H=0;H<3&&A<y;H++){let C=p(N)+u*.34;v.makeTranslation(e.px[N]+e.nx[N]*C,e.py[N]+.13+H*.26,e.pz[N]+e.nz[N]*C),S.setMatrixAt(A++,v)}S.count=A,S.castShadow=n,S.receiveShadow=!0,s.add(S);let R=ca(e,0,i,1,(N,H)=>({lat:p(N)+u*.015,dy:f[N]===Mt.GRAVEL?.05+H*.75:0+H*.001,u:H}),{vScale:4}),L=new we(R,b);L.material.side=kt,s.add(L)}let m=new Zt(7.6,.95);for(let g of e.straights||[])for(let v=g.from+30;v<g.from+g.len-30;v+=9){let M=e.wrap(Math.round(e.wrapS(v)/e.ds));if(u<0&&e.pitWall[M])continue;let _=Math.floor(v/9)%Rh.length,w=new we(m,new Oe({map:Ih(_),roughness:.55,emissive:16777215,emissiveMap:Ih(_),emissiveIntensity:.06})),b=p(M)+u*.03;nr(w,e,v,b,t==="city"?.55:.6,u>0?-Math.PI/2:Math.PI/2),s.add(w)}}}function Z1(s,e){let t=e.halfW,n=new mt,i=new Oe({color:2764598,metalness:.7,roughness:.4}),r=e.width+6;for(let h of[r/2,-r/2]){let u=new we(new yt(.6,8,.6),i);u.position.set(h,4,0),u.castShadow=!0,n.add(u)}let a=new we(new yt(r,1.4,.8),i);a.position.set(0,7.6,0),a.castShadow=!0,n.add(a);let o=new we(new Zt(r-1,1.1),new Oe({map:Ih(4),roughness:.5}));o.position.set(0,7.6,-.42),o.rotation.y=Math.PI,n.add(o);let l=[],c=new Oe({color:723982,roughness:.6});for(let h=0;h<5;h++){let u=new we(new yt(.7,1.6,.4),c),d=(h-2)*1;u.position.set(d,6.1,-.2),n.add(u);let f=new Oe({color:2228224,emissive:16718346,emissiveIntensity:0,roughness:.3});for(let p of[6.5,5.8]){let x=new we(new wi(.22,20),f);x.position.set(d,p,-.41),x.rotation.y=Math.PI,n.add(x)}l.push(f)}return nr(n,e,0,0,0,0),s.add(n),l}function $1(s,e){let t=A0(),n=new Oe({map:t,roughness:.9}),i=new Oe({color:10134445,metalness:.4,roughness:.6}),r=new Oe({color:13882840,roughness:.5,metalness:.2});for(let a of[-130,-45,40,125]){let o=e.wrap(Math.round(e.wrapS(a)/e.ds)),l=e.barL[o]+5,c=new mt,h=70,u=10;for(let p=0;p<u;p++){let x=new we(new yt(1.4,.7,h),n);x.position.set(p*1.2+.7,.35+p*.7,0),x.castShadow=!0,x.receiveShadow=!0,c.add(x)}let d=new we(new yt(.4,u*.7+4,h),i);d.position.set(u*1.2+1,(u*.7+4)/2,0),d.castShadow=!0,c.add(d);let f=new we(new yt(u*1.2+4,.25,h+2),r);f.position.set(u*1.2/2,u*.7+4,0),f.rotation.z=-.08,f.castShadow=!0,c.add(f);for(let p of[-h/2,0,h/2]){let x=new we(new yt(.3,u*.7+4,.3),i);x.position.set(.2,(u*.7+4)/2,p),c.add(x)}nr(c,e,a,l,0,0),s.add(c)}}function J1(s,e){let t=[],n=new Oe({color:13816526,roughness:.8}),i=e.length;for(let r=140;r<i-60;r+=260){let a=e.wrap(Math.round(r/e.ds)),o=e.curv[a]>0?-1:1,l=o>0?e.barL[a]:e.barR[a],c=new mt,h=new we(new yt(1.6,2.2,1.6),n);h.position.y=1.1,h.castShadow=!0,c.add(h);let u=new Oe({color:1118481,emissive:65382,emissiveIntensity:0,roughness:.4}),d=new we(new Zt(1.1,.7),u);d.position.set(-o*.81,1.6,0),d.rotation.y=-o*Math.PI/2,c.add(d),nr(c,e,r,o*(l+2.2),0,0),s.add(c),t.push({s:r,mat:u})}return t}function j1(s,e){let t=new Oe({color:7830400,metalness:.6,roughness:.5});for(let n of e.corners||[]){if(n.straightBefore<200)continue;let i=n.dir==="L"?-1:1;for(let r of[150,100,50]){let a=n.entryS-r,o=e.wrap(Math.round(e.wrapS(a)/e.ds)),l=i>0?e.barL[o]:e.barR[o],c=new mt,h=new we(new Zt(.9,1.1),new Oe({map:E0(String(r)),roughness:.6}));h.position.y=1.25,h.rotation.y=Math.PI,c.add(h);let u=new we(new yt(.08,.7,.08),t);u.position.y=.35,c.add(u),nr(c,e,a,i*Math.min(l-.6,e.halfW+4),0,0),s.add(c)}}}function Q1(s,e,t,n,i){let r=i==="ultra"?n?4200:1600:i==="high"?n?2800:1100:n?1300:500,a=e.bounds,o=new Bn(.16,.26,1,6);o.translate(0,.5,0);let l=n?new no(1,1,9,3):new fo(1,1);n&&l.translate(0,.5,0);let c=l.getAttribute("position");for(let S=0;S<c.count;S++){let A=1+Math.sin(S*12.9898)*.12;c.setXYZ(S,c.getX(S)*A,c.getY(S),c.getZ(S)*A)}l.computeVertexNormals();let h=new Oe({color:4863526,roughness:.95}),u=new Oe({color:16777215,roughness:.9,flatShading:!1}),d=new ai(o,h,r),f=new ai(l,u,r),p=new Je,x=new xn,m=new F,g=new F,v=new Ne,M=0,_=0,w=1234,b=()=>(w=w*16807%2147483647)/2147483647,y=a.size+900;for(;M<r&&_<r*8;){_++;let S=a.cx+(b()-.5)*y,A=a.cz+(b()-.5)*y,R=e.globalNearest(S,A,2),L=e.halfW+Math.max(e.barL[R.i]||20,e.barR[R.i]||20)+6;if(R.d<L||R.d<L+40&&b()<.3)continue;let N=t(S,A);if(N<.3&&S<a.minX)continue;let H=n?9+b()*12:5+b()*6,C=n?H*(.2+b()*.07):2+b()*1.6;x.setFromAxisAngle(new F(0,1,0),b()*6.28),g.set(S,N-.2,A),m.set(1,n?H*.35:H*.45,1),p.compose(g,x,m),d.setMatrixAt(M,p),n?(g.set(S,N+H*.2,A),m.set(C,H*.85,C)):(g.set(S,N+H*.45+C*.5,A),m.set(C,C*.85,C)),p.compose(g,x,m),f.setMatrixAt(M,p),v.setHSL(n?.3+b()*.05:.25+b()*.07,n?.35+b()*.2:.38+b()*.2,n?.12+b()*.06:.13+b()*.07),f.setColorAt(M,v),M++}d.count=f.count=M,d.castShadow=f.castShadow=i!=="low",f.receiveShadow=!0,s.add(d,f)}function eS(s,e,t,n,i){let r=e.bounds,a=new yt(1,1,1);a.translate(0,.5,0);let o=[0,1,2].map(v=>{let M=T0(v+3);return new Oe({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:i?1.3:.15,roughness:.6,metalness:.2})}),l=n?420:220,c=o.map(v=>new ai(a,v,l)),h=[0,0,0],u=new Je,d=new xn,f=new F,p=new F,x=99,m=()=>(x=x*16807%2147483647)/2147483647;for(let v=r.minX-500;v<r.maxX+500;v+=46)for(let M=r.minZ-400;M<r.maxZ+500;M+=46){if(M<r.minZ-110)continue;let _=v+(m()-.5)*12,w=M+(m()-.5)*12,b=e.globalNearest(_,w,2),y=e.halfW+Math.max(e.barL[b.i],e.barR[b.i])+22;if(b.d<y)continue;let S=Math.floor(m()*3);if(h[S]>=l)continue;let A=Math.min(1,b.d/300),R=10+m()*(20+A*70),L=18+m()*16,N=18+m()*16;d.setFromAxisAngle(new F(0,1,0),0),p.set(_,t(_,w)-.5,w),f.set(L,R,N),u.compose(p,d,f),c[S].setMatrixAt(h[S]++,u)}c.forEach((v,M)=>{v.count=h[M],v.castShadow=!0,v.receiveShadow=!0,s.add(v)});let g=new Oe({color:14240298,metalness:.5,roughness:.5});for(let v=r.minX;v<r.maxX;v+=160){let M=new mt;for(let w of[-5,5])for(let b of[-4,4]){let y=new we(new yt(.8,30,.8),g);y.position.set(w,15,b),M.add(y)}let _=new we(new yt(2,2,60),g);_.position.set(0,31,-14),M.add(_),M.position.set(v,-.5,r.minZ-125),s.add(M)}}function tS(s,e,t){let n=[],i=new Oe({color:3817286,metalness:.7,roughness:.4}),r=new Oe({color:16777215,emissive:16769712,emissiveIntensity:t?6:.3}),a=new Ut({map:ts("rgba(255,214,150,0.55)","rgba(255,214,150,0)",128),transparent:!0,blending:Kn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6}),o=new Bn(.1,.14,9,8);o.translate(0,4.5,0);let l=new yt(2.6,.12,.12),c=new yt(.9,.12,.4),h=new Zt(16,16);h.rotateX(-Math.PI/2);let u=e.length,d=0;for(let f=0;f<u;f+=42){let p=d++%2?1:-1,x=e.wrap(Math.round(f/e.ds)),m=p>0?e.barL[x]:e.barR[x],g=p*(Math.min(m,e.halfW+12)+.8),v=new mt;v.add(new we(o,i));let M=new we(l,i);M.position.set(-p*1.2,9,0),v.add(M);let _=new we(c,r);_.position.set(-p*2.4,8.9,0),v.add(_),nr(v,e,f,g,0,0),s.add(v);let w=e.pointAt(f,g-p*3.5);if(t){let b=new we(h,a);b.position.set(w.x,w.y+.03,w.z),b.renderOrder=2,s.add(b)}n.push(new F(w.x,w.y+8.5,w.z))}return n}function nS(s,e,t){let n=e.bounds,i=new Oe({color:t?3097652:5925468,roughness:1,flatShading:!0}),r=n.size/2+1300,a=96,o=[];for(let h=0;h<a;h++){let u=h/a*Math.PI*2,d=(h+1)/a*Math.PI*2,f=60+Math.sin(u*5)*40+Math.sin(u*13+1)*25+(t?80:0),p=60+Math.sin(d*5)*40+Math.sin(d*13+1)*25+(t?80:0),x=[n.cx+Math.cos(u)*r,-20,n.cz+Math.sin(u)*r],m=[n.cx+Math.cos(d)*r,-20,n.cz+Math.sin(d)*r],g=[n.cx+Math.cos(u)*(r+300),f,n.cz+Math.sin(u)*(r+300)],v=[n.cx+Math.cos(d)*(r+300),p,n.cz+Math.sin(d)*(r+300)];o.push(...x,...g,...m,...m,...g,...v)}let l=new pt;l.setAttribute("position",new st(o,3)),l.computeVertexNormals();let c=new we(l,i);c.material.side=kt,s.add(c)}function U0(s){let e=new Map,t=new Map,n=s.clone();return O0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function O0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)O0(s.children[n],e.children[n],t)}var Dh=class extends Yn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new _f(t)}),this.register(function(t){return new yf(t)}),this.register(function(t){return new Mf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new vf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new Nh(t,ft.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Nh(t,ft.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=kn.extractUrlBase(e);a=kn.resolveURL(c,this.path)}else a=kn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new $i(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===G0){try{a[ft.KHR_BINARY_GLTF]=new bf(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Pf(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ft.KHR_MATERIALS_UNLIT:a[u]=new af;break;case ft.KHR_DRACO_MESH_COMPRESSION:a[u]=new wf(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:a[u]=new Tf;break;case ft.KHR_MESH_QUANTIZATION:a[u]=new Ef;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function iS(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Wt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},rf=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ne(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Qt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ys(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new qs(h),c.distance=u;break;case"spot":c=new ps(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},af=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){let i=[];e.color=new Ne(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Qt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Lt))}return Promise.all(i)}},of=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},lf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(r,r)}return Promise.all(i)}},cf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},hf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},uf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},df=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new Ne(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Qt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Lt)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},pf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ne().setRGB(r[0],r[1],r[2],Qt),Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},gf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ne().setRGB(r[0],r[1],r[2],Qt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Lt)),Promise.all(i)}},xf=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},vf=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ot:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},_f=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},yf=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Mf=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Nh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},Sf=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==jn.TRIANGLES&&c.mode!==jn.TRIANGLE_STRIP&&c.mode!==jn.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new Je,m=new F,g=new xn,v=new F(1,1,1),M=new ai(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),M.setMatrixAt(w,x.compose(m,g,v));let _=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];M.instanceColor=new Xi(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(_===null){let y=M.geometry;_=new pt,_.name=y.name;for(let S in y.attributes)_.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)_.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&_.setIndex(y.index),_.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)_.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(_.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(_.boundingSphere=y.boundingSphere.clone()),_.drawRange.start=y.drawRange.start,_.drawRange.count=y.drawRange.count,_.userData=Object.assign({},y.userData),M.geometry=_}let b=l[w];_.setAttribute(w,new Xi(b.array,b.itemSize,b.normalized))}Bt.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},G0="glTF",Jo=12,B0={JSON:1313821514,BIN:5130562},bf=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Jo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==G0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Jo,r=new DataView(e,Jo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===B0.JSON){let c=new Uint8Array(e,Jo+a,o);this.content=n.decode(c)}else if(l===B0.BIN){let c=Jo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},wf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=Rf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=Rf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=ha[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},o,c,Qt,d)})})}},Tf=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Ef=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},Fh=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,v=1-m,M=g-d+u;for(let _=0;_!==o;_++){let w=a[x+_+o],b=a[x+_+l]*h,y=a[p+_+o],S=a[p+_]*h;r[_]=v*w+M*b+m*y+g*S}return r}},sS=new xn,Af=class extends Fh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return sS.fromArray(r).normalize().toArray(r),r}},jn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ha={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},z0={9728:Ft,9729:jt,9984:Sc,9985:Jr,9986:Js,9987:Ln},k0={33071:cn,33648:Fr,10497:gn},tf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Rf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ss={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rS={CUBICSPLINE:void 0,LINEAR:Us,STEP:Fs},nf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function aS(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Oe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),s.DefaultMaterial}function ir(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function oS(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function lS(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function cS(s){let e,t=s.extensions&&s.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+sf(t.attributes):e=s.indices+":"+sf(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+sf(s.targets[n]);return e}function sf(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Cf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hS(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var uS=new Je,Pf=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new _o(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new So(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $i(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ir(r,o,i),Pi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(kn.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=tf[i.type],o=ha[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new gt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=tf[i.type],c=ha[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,M=t.cache.get(v);M||(x=new c(o,g*f,i.count*f/h),M=new Wi(x,f/h),t.cache.add(v,M)),m=new Si(M,l,d%f/h,p)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new gt(x,l,p);if(i.sparse!==void 0){let g=tf.SCALAR,v=ha[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new v(a[1],M,i.sparse.count*g),b=new c(a[2],_,i.sparse.count*l);o!==null&&(m=new gt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let y=0,S=w.length;y<S;y++){let A=w[y];if(m.setX(A,b[y*l]),l>=2&&m.setY(A,b[y*l+1]),l>=3&&m.setZ(A,b[y*l+2]),l>=4&&m.setW(A,b[y*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=z0[d.magFilter]||jt,h.minFilter=z0[d.minFilter]||Ln,h.wrapS=k0[d.wrapS]||gn,h.wrapT=k0[d.wrapT]||gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ft&&h.minFilter!==jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new en(m);g.needsUpdate=!0,f(g)}),t.load(kn.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Pi(d,a),d.userData.mimeType=a.mimeType||hS(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Vr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new ds,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Oe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let u=i[ft.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new Ne(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Qt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,Lt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let h=r.alphaMode||nf.OPAQUE;if(h===nf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===nf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ut&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ut){let u=r.emissiveFactor;o.emissive=new Ne().setRGB(u[0],u[1],u[2],Qt)}return r.emissiveTexture!==void 0&&a!==Ut&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Lt)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ir(i,u,r),u})}createUniqueName(e){let t=It.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return H0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=cS(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=H0(new pt,c,t),c.mode===jn.TRIANGLE_STRIP?d=d.then(f=>Qd(f,Do)):c.mode===jn.TRIANGLE_FAN&&(d=d.then(f=>Qd(f,Qr))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?aS(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=a[f],g,v=c[f];if(m.mode===jn.TRIANGLES||m.mode===jn.TRIANGLE_STRIP||m.mode===jn.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,_=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&_===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&_?new Za(x,v):new we(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===jn.LINES)g=new Gs(x,v);else if(m.mode===jn.LINE_STRIP)g=new Hs(x,v);else if(m.mode===jn.LINE_LOOP)g=new Ja(x,v);else if(m.mode===jn.POINTS)g=new Vs(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&lS(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Pi(g,r),m.extensions&&ir(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ir(i,u[0],r),u[0];let d=new mt;r.extensions&&ir(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(di.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ji(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new Je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $a(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let M=0,_=d.length;M<_;M++){let w=d[M],b=f[M],y=p[M],S=x[M],A=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,b,y,S,A);if(R)for(let L=0;L<R.length;L++)g.push(R[L])}let v=new vo(r,void 0,g);return Pi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,uS)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Gr:c.length>1?h=new mt:c.length===1?h=c[0]:h=new Bt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Pi(h,r),r.extensions&&ir(n,h,r),r.matrix!==void 0){let u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new mt;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&ir(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(U0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof vn||d instanceof en)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Ss[r.path]===Ss.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Ss[r.path]){case Ss.weights:h=Yi;break;case Ss.rotation:h=Ki;break;case Ss.translation:case Ss.scale:h=fs;break;default:n.itemSize===1?h=Yi:h=fs;break}let u=i.interpolation!==void 0?rS[i.interpolation]:Us,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+Ss[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Cf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Ki?Af:Fh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function dS(s,e,t){let n=e.attributes,i=new wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),o.normalized){let h=Cf(ha[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Cf(ha[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Pn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function H0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=Rf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return lt.workingColorSpace!==Qt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${lt.workingColorSpace}" not supported.`),Pi(s,e),dS(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?oS(s,e.targets,t):s})}var If=new WeakMap,fS=new URL("../libs/draco/draco_decoder.wasm",location.href).toString(),pS=new URL("../libs/draco/draco_wasm_wrapper.js",location.href).toString(),mS=new URL("../libs/draco/draco_decoder.js",location.href).toString(),JE={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",location.href).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",location.href).toString()},Uh=class extends Yn{constructor(e){super(e),this.decoderPaths={js:pS,wasm:fS,dep_js:mS},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=kn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=kn.resolveURL("draco_decoder.wasm",e),t.dep_js=kn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new $i(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Lt,n).catch(n)}decodeDracoFile(e,t,n,i,r=Qt,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(If.has(e)){let l=If.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[r]={resolve:c,reject:h},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),If.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new pt;e.index&&t.setIndex(new gt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new gt(r,a);else{let h=new Wi(r,o);c=new Si(h,a,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==Lt)return;let n=new Ne;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),lt.colorSpaceToWorking(n,Lt),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new $i(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let a=gS.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let a=r.data;switch(a.type){case"decode":i._callbacks[a.id].resolve(a);break;case"error":i._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function gS(){let s,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":s=o.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(l),c),p=f.attributes.map(x=>x.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,l,c){let h=c.attributeIDs,u=c.attributeTypes,d,f,p=o.GetEncodedGeometryType(l);if(p===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(p===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let m in h){let g=self[u[m]],v,M;if(c.useUniqueIDs)M=h[m],v=o.GetAttributeByUniqueId(d,M);else{if(M=o.GetAttributeId(d,a[h[m]]),M===-1)continue;v=o.GetAttribute(d,M)}let _=i(a,o,d,m,g,v);m==="color"&&(_.vertexColorSpace=c.vertexColorSpace),x.attributes.push(_)}return p===a.TRIANGULAR_MESH&&(x.index=n(a,o,d)),a.destroy(d),x}function n(a,o,l){let h=l.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(l,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function i(a,o,l,c,h,u){let d=l.num_points(),f=u.num_components(),p=r(a,h),x=f*h.BYTES_PER_ELEMENT,m=Math.ceil(x/4)*4,g=m/h.BYTES_PER_ELEMENT,v=d*x,M=d*m,_=a._malloc(v);o.GetAttributeDataArrayForAllPoints(l,u,p,v,_);let w=new h(a.HEAPF32.buffer,_,v/h.BYTES_PER_ELEMENT),b;if(x===m)b=w.slice();else{b=new h(M/h.BYTES_PER_ELEMENT);let y=0;for(let S=0;S<d;S++){for(let A=0;A<f;A++)b[y+A]=w[S*f+A];y+=g}}return a._free(_),{name:c,count:d,itemSize:f,array:b,stride:g}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var xS=new Set(["interior","suit","glove","grille","chrome","caliper"]),vS=new Set(["paint","carbon","black","dark"]),V0={gt:[[0,.86,.34,.74,.76,.8,0,0],[.04,.95,.22,.84,.87,.85,0,0],[.15,1,.13,.9,.93,.86,0,0],[.3,.99,.12,.9,.99,.62,0,0],[.4,.97,.12,.85,1.14,.55,1,0],[.52,.96,.12,.8,1.19,.55,1,1],[.6,.96,.12,.78,1.16,.56,1,1],[.73,.97,.12,.74,.86,.66,1,0],[.84,.98,.13,.7,.73,.8,0,0],[.95,.93,.15,.58,.6,.8,0,0],[1,.78,.2,.44,.46,.7,0,0]],proto:[[0,.9,.3,.8,.82,.85,0,0],[.05,.98,.16,.84,.86,.9,0,0],[.2,1,.1,.8,.84,.72,0,0],[.33,.88,.08,.66,.86,.34,0,0],[.44,.84,.08,.62,1,.3,1,0],[.54,.84,.08,.6,1.05,.32,1,1],[.63,.88,.08,.6,.99,.33,1,0],[.73,.96,.08,.62,.72,.36,1,0],[.84,1,.08,.64,.66,.82,0,0],[.95,.95,.1,.42,.44,.85,0,0],[1,.85,.12,.26,.27,.8,0,0]],super:[[0,.9,.3,.72,.74,.85,0,0],[.08,.98,.18,.82,.86,.88,0,0],[.22,1,.12,.84,.88,.84,0,0],[.35,.98,.12,.82,1,.58,1,0],[.47,.96,.12,.78,1.13,.54,1,1],[.58,.96,.12,.74,1.12,.55,1,1],[.7,.97,.12,.7,.82,.64,1,0],[.82,.98,.12,.64,.66,.8,0,0],[.93,.93,.13,.5,.52,.82,0,0],[1,.8,.16,.36,.37,.75,0,0]],rally:[[0,.92,.3,.9,.94,.85,0,0],[.04,.98,.22,.98,1.2,.8,1,0],[.12,1,.16,1,1.38,.78,1,1],[.5,1,.16,.98,1.4,.78,1,1],[.62,1,.16,.96,1.32,.78,1,0],[.73,1,.16,.93,.98,.8,1,0],[.86,1,.18,.9,.92,.84,0,0],[.96,.96,.2,.78,.8,.85,0,0],[1,.86,.24,.66,.68,.8,0,0]],ev:[[0,.9,.3,.86,.88,.85,0,0],[.06,.98,.2,.94,.98,.84,0,0],[.18,1,.16,.96,1.06,.74,1,0],[.38,1,.16,.92,1.25,.66,1,1],[.55,1,.16,.88,1.27,.66,1,1],[.66,1,.16,.85,1.18,.68,1,0],[.77,1,.16,.82,.86,.76,1,0],[.88,.99,.17,.78,.8,.84,0,0],[1,.86,.22,.58,.6,.78,0,0]]};function _S(s,e){let t=0;for(;t<s.length-2&&s[t+1][0]<e;)t++;let n=s[t],i=s[t+1],r=Math.min(1,Math.max(0,(e-n[0])/(i[0]-n[0]))),a=r*r*(3-2*r),o=l=>n[l]+(i[l]-n[l])*a;return{w:o(1),ybC:o(2),belt:o(3),roof:o(4),cw:o(5),glass:n[6]&&i[6]&&r<1?1:r<.5?n[6]:i[6],roofPaint:r<.5?n[7]:i[7]}}function yS(s,e,t,n,i){let r=i*i,a=r*i;return[0,1].map(o=>.5*(2*e[o]+(-s[o]+t[o])*i+(2*s[o]-5*e[o]+4*t[o]-n[o])*r+(-s[o]+3*e[o]-3*t[o]+n[o])*a))}var Df=3;function MS(s,e){let t=s.w*e/2,n=t*.56,i=Math.max(s.ybO,s.ybC+.005),r=Math.max(i+.08,s.ybO+(s.belt-s.ybO)*.5),a=[[0,s.ybC],[n,s.ybC],[n,i],[t*.965,i]],o=[[t,i+.05],[t,r],[t*.975,s.belt-.04],[t*.9,s.belt],[s.cw*e/2,s.belt+(s.roof-s.belt)*.45],[s.cw*e/2*.78,s.roof-.015],[0,s.roof]],l=a.slice();for(let c=0;c<o.length-1;c++){let h=o[Math.max(0,c-1)],u=o[c],d=o[c+1],f=o[Math.min(o.length-1,c+2)];for(let p=0;p<Df;p++)l.push(yS(h,u,d,f,p/Df))}return l.push(o[o.length-1]),l}function SS(s,e,t){if(s<=2)return 2;if(s===3)return 0;let n=Math.floor((s-4)/Df),i=e.glass&&t.glass;return n>=3&&i?n===5&&e.roofPaint&&t.roofPaint?0:1:0}function bS(s,e){let t=V0[s.style]||V0.gt,n=s.dims.length,i=s.dims.width,r=s.dims.height,a=Math.max(...t.map(C=>C[4])),o=r/a,l=s.wheelbase*(1-s.frontWeight),c=s.wheelbase*s.frontWeight,h=(n-s.wheelbase)*.47,u=l+h,d=u-n,f=s.wheelRadius,p=f+.075,x=84,m=[];for(let C=0;C<=x;C++){let P=C/x,D=_S(t,P);D.ybC*=1,D.belt*=o,D.roof*=o,D.z=d+P*n;let k=0;for(let q of[l,-c]){let B=D.z-q;Math.abs(B)<p&&(k=Math.max(k,f+Math.sqrt(p*p-B*B)))}D.ybO=Math.max(D.ybC,k),D.belt<D.ybO+.12&&(D.belt=D.ybO+.12),D.roof<D.belt+.015&&(D.roof=D.belt+.015),D.t=P,m.push(D)}let g=m.map(C=>MS(C,i)),v=g[0].length,M=v*2-1,_=[],w=[];for(let C=0;C<=x;C++){let P=g[C],D=m[C].z;for(let k=0;k<M;k++){let q=k<v?P[k]:P[M-1-k],B=k<v?q[0]:-q[0];_.push(B,q[1],D),w.push(m[C].t,k/(M-1))}}let b=[[],[],[]];for(let C=0;C<x;C++)for(let P=0;P<M-1;P++){let D=P<v-1?P:M-2-P,k=SS(D,m[C],m[C+1]),q=C*M+P,B=q+1,W=q+M,$=W+1;b[k].push(q,B,W,B,$,W)}let y=C=>{let P=m[C];return _.push(0,(P.ybC+P.roof)/2,P.z),w.push(P.t,.5),_.length/3-1},S=y(0),A=y(x);for(let C=0;C<M-1;C++){b[0].push(S,C+1,C);let P=x*M;b[0].push(A,P+C,P+C+1)}let R=new pt;R.setAttribute("position",new st(_,3)),R.setAttribute("uv",new st(w,2));let L=[],N=0;b.forEach((C,P)=>{L.push(...C),R.addGroup(N,C.length,P),N+=C.length}),R.setIndex(L),R.computeVertexNormals();let H=new we(R,[e.paint,e.glass,e.dark]);return H.castShadow=!0,H.receiveShadow=!0,{mesh:H,sections:m,zF:u,zR:d,a:l,b:c,ys:o,sampleAt:C=>m[Math.round(Math.min(1,Math.max(0,C))*x)]}}function Qn(s,e,t,n,i,r,a,o,l=0){let c=new we(new yt(s,e,t),n);return c.position.set(i,r,a),c.rotation.x=l,c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function Lf(s,e,t,n){let i=new Xr;i.moveTo(0,0),i.bezierCurveTo(e*.1,t*1.2,e*.45,t*1.1,e,t*.15),i.lineTo(e,0),i.bezierCurveTo(e*.5,-t*.15,e*.15,-t*.5,0,0);let r=new uo(i,{depth:s,bevelEnabled:!1,curveSegments:10});r.translate(-e*.5,0,-s/2),r.rotateY(-Math.PI/2),r.rotateY(Math.PI);let a=new we(r,n);return a.castShadow=!0,a}function wS(s,e,t,n,i){let r=new mt,a=new mt;r.add(a);let o=s*.68,l=e/2,c=[],h=.05;c.push(new le(o,-l*.92));for(let y=0;y<=6;y++){let S=-Math.PI/2+y/6*(Math.PI/2);c.push(new le(s-h+Math.cos(S)*h,-l+h+Math.sin(S)*h))}for(let y=0;y<=6;y++){let S=y/6*(Math.PI/2);c.push(new le(s-h+Math.cos(S)*h,l-h+Math.sin(S)*h))}c.push(new le(o,l*.92));let u=new po(c,48);u.rotateZ(Math.PI/2);let d=new we(u,n.tyre);d.castShadow=!0,d.receiveShadow=!0,a.add(d);let f=new we(new Bn(o,o,e*.88,36,1,!0),n.rimInner);f.rotation.z=Math.PI/2,a.add(f);let p=t*l*.62,x=new mt;for(let y=0;y<10;y++){let S=new we(new yt(.03,o*.92,.045),n.rim),A=y/10*Math.PI*2+(y%2?.12:-.12);S.position.set(p,Math.cos(A)*o*.48,Math.sin(A)*o*.48),S.rotation.x=-A,S.castShadow=!0,x.add(S)}a.add(x);let m=new we(new mo(o*.97,.018,8,40),n.rim);m.rotation.y=Math.PI/2,m.position.x=p+t*.02,a.add(m);let g=new we(new Bn(o*.18,o*.2,.08,6),n.hub);g.rotation.z=Math.PI/2,g.position.x=p+t*.02,a.add(g);let v=new Oe({map:ts("rgba(120,124,130,0.9)","rgba(60,62,66,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),M=new we(new wi(o*.97,32),v);M.rotation.y=t*Math.PI/2,M.position.x=p+t*.035,r.add(M);let _=new Oe({color:5593180,metalness:.9,roughness:.35,emissive:new Ne(16724736),emissiveIntensity:0}),w=new we(new Bn(o*.82,o*.82,.032,32),_);w.rotation.z=Math.PI/2,w.position.x=-t*.02,a.add(w);let b=new we(new yt(.07,.16,.12),n.caliper);return b.position.set(t*.03,o*.62,-o*.25),b.rotation.x=.4,r.add(b),{pivot:r,spin:a,spokes:x,blur:M,discMat:_,tyre:d}}function TS(s,e,t,n={}){let i=new mt,r=new mt,a=new mt;i.add(r),r.add(a);let o=s.cgHeight;r.position.y=o,a.position.y=-o;let l=jd(e.body,e.accent,t,s.style),c={paint:new Ot({map:l,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25}),glass:new Ot({color:658962,metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.8}),dark:new Oe({color:921618,roughness:.75,metalness:.15}),carbon:new Ot({map:w0(),roughness:.35,metalness:.35,clearcoat:.9,clearcoatRoughness:.1}),tyre:new Oe({color:1381911,roughness:.92,metalness:0}),rim:new Oe({color:s.style==="rally"?15263976:2763824,metalness:1,roughness:.28}),rimInner:new Oe({color:1710877,metalness:.8,roughness:.5,side:kt}),hub:new Oe({color:13214247,metalness:1,roughness:.3}),caliper:new Oe({color:new Ne(e.accent).getHex()===1119256?16765503:e.accent,metalness:.3,roughness:.4}),head:new Oe({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new Oe({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new Oe({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),chrome:new Oe({color:12567753,metalness:1,roughness:.15})},h=bS(s,c);a.add(h.mesh);let u=s.dims.width,d=P=>h.sampleAt(P);Qn(u*.62,.02,s.dims.length*.86,c.dark,0,.09,(h.zF+h.zR)/2,a);let f=d(.985);Qn(u*.86,.025,.32,c.carbon,0,.075,h.zF-.14,a);for(let P of[-.45,-.15,.15,.45])Qn(.012,.16,.5,c.carbon,P*u*.9,.16,h.zR+.26,a,-.25);let p=d(.7);for(let P of[1,-1])Qn(.03,.03,.12,c.dark,P*(p.w*u/2+.02),p.belt+.05,p.z,a),Qn(.16,.07,.1,c.paint,P*(p.w*u/2+.11),p.belt+.09,p.z-.02,a);let x=d(s.style==="proto"?.94:.92),m={head:[],tail:[],rain:null};for(let P of[1,-1]){let D=Qn(s.style==="proto"?.2:.32,s.style==="proto"?.045:.06,.2,c.head,P*x.w*u/2*.66,x.belt-.02,x.z,a);D.rotation.x=-.35,D.castShadow=!1,m.head.push(D)}let g=d(.02),v=Qn(g.w*u*.92,.05,.04,c.tail,0,g.belt-.06,h.zR+.035,a);if(v.castShadow=!1,m.tail.push(v),s.style==="ev"){let P=Qn(x.w*u*.8,.025,.04,c.head,0,x.belt+.02,x.z+.08,a);P.castShadow=!1,m.head.push(P)}(s.style==="gt"||s.style==="proto")&&(m.rain=Qn(.08,.08,.03,c.rain,0,.32,h.zR+.02,a));let M=null,_=null,w=.05+(n.rearWing??6)*.022;if(s.style==="gt"||s.style==="proto"){let P=s.style==="proto"?u*.96:u*.86,D=s.style==="proto"?1.02:1.24,k=h.zR+(s.style==="proto"?.32:.28);M=new mt,M.position.set(0,D,k);let q=Lf(P,.34,.05,c.carbon);q.rotation.x=w,M.add(q),_=new mt,_.position.set(0,.06,-.16);let B=Lf(P,.16,.025,c.carbon);_.add(B),_.rotation.x=w+.35,M.add(_);for(let W of[1,-1]){let $=new we(new yt(.012,.34,.5),c.paint);$.position.set(W*P/2,-.02,-.02),$.castShadow=!0,M.add($);let ve=new we(new yt(.02,D-d(.08).belt,.12),c.carbon);ve.position.set(W*P*.22,-(D-d(.08).belt)/2,.06),ve.castShadow=!0,M.add(ve)}if(a.add(M),s.style==="proto"){let W=new we(new yt(.02,.3,1.5),c.paint);W.position.set(0,d(.25).roof+.1,h.zR+1.15),W.castShadow=!0,a.add(W)}}else if(s.style==="super"){M=new mt;let P=d(.06);M.position.set(0,P.belt+.05,P.z);let D=Lf(u*.78,.26,.03,c.carbon);D.rotation.x=w*.6,M.add(D),a.add(M),_=M}else if(s.style==="rally"){let P=d(.06);Qn(u*.8,.04,.34,c.paint,0,P.roof+.05,P.z+.08,a,-.15);for(let D of[1,-1])for(let k of[h.a-.5,-h.b-.5])Qn(.3,.22,.01,c.dark,D*(s.trackR/2),.17,k,a)}else if(s.style==="ev"){let P=d(.03);Qn(u*.8,.02,.1,c.carbon,0,P.belt+.03,P.z+.06,a,-.2)}let b=[];if(s.engine.type!=="ev")for(let P of s.engine.cylinders>6?[1,-1]:[0]){let D=new we(new Bn(.045,.05,.2,14,1,!0),c.chrome);D.rotation.x=Math.PI/2,D.position.set(P*.24,.3,h.zR+.02),a.add(D);let k=new Hr(new zs({map:ts("rgba(255,220,140,1)","rgba(255,80,0,0)",64),color:16756832,blending:Kn,transparent:!0,depthWrite:!1,opacity:0}));k.position.set(P*.24,.3,h.zR-.18),k.scale.set(.35,.35,1),a.add(k),b.push(k)}let y=[],S=h.a,A=h.b,R=s.wheelRadius,L=[[s.trackF/2,S,!0],[-s.trackF/2,S,!0],[s.trackR/2,-A,!1],[-s.trackR/2,-A,!1]];for(let[P,D,k]of L){let B=wS(R,k?.29:.33,Math.sign(P),c,k);B.pivot.position.set(P,R,D),i.add(B.pivot),y.push(B)}let N=new we(new Zt(u*1.35,s.dims.length*1.18),new Ut({map:ts("rgba(0,0,0,0.78)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));N.rotation.x=-Math.PI/2,N.position.y=.025,N.position.z=(h.zF+h.zR)/2,N.renderOrder=1,i.add(N);let H=null;n.headlight&&(H=new ps(16054015,0,140,.45,.55,1.4),H.position.set(0,.7,h.zF-.3),H.target.position.set(0,0,h.zF+25),i.add(H,H.target)),$o(a,new Set([_].filter(Boolean)));for(let P of y)$o(P.spokes);return{root:i,body:r,wheels:y,mats:c,lights:m,exhaust:b,wing:M,flap:_,headlight:H,bounds:{zF:h.zF,zR:h.zR},flame:0,wingAngle:w,update(P,D={}){r.rotation.x=P.susp.pitch,r.rotation.z=-P.susp.roll,r.position.y=o+P.susp.heave;for(let q=0;q<4;q++){let B=P.wheels[q],W=y[q];W.pivot.rotation.y=B.steer,W.pivot.position.y=R+(B.zRel||0),W.spin.rotation.x=B.rot;let $=Math.abs(B.omega),ve=Math.min(1,Math.max(0,($-25)/40));W.blur.material.opacity=ve*.85,W.spokes.visible=this.lod===0&&ve<.95;let te=P.brakeTemp[q<2?0:1];W.discMat.emissiveIntensity=Math.max(0,(te-420)/320)*2.5}let k=P.controls.brake>.05;c.tail.emissiveIntensity=k?7:D.night?2.2:1.1,c.head.emissiveIntensity=D.night||D.wet?5:.5,m.rain&&(c.rain.emissiveIntensity=D.wet?Math.sin(performance.now()*.025)>0?8:.2:0),H&&(H.intensity=D.night?260:D.wet?60:0),_&&_!==M&&(_.rotation.x+=((P.drsOpen?w-.05:w+.35)-_.rotation.x)*.25),D.flame&&(this.flame=Math.max(this.flame,D.flame)),this.flame*=.86;for(let q of b){q.material.opacity=Math.min(1,this.flame);let B=.25+this.flame*.45+Math.random()*.08;q.scale.set(B,B,1)}},lod:0,setDetail(P){if(P!==this.lod){this.lod=P;for(let D of y){for(let k of D.spin.children)k!==D.tyre&&(k.visible=P===0);D.blur.visible=P===0,D.pivot.traverse(k=>{k.isMesh&&(k.castShadow=P<2&&k===D.tyre)})}a.traverse(D=>{D.isMesh&&(D.castShadow=P<2)})}},dispose(){i.traverse(P=>{P.geometry&&P.geometry.dispose()}),l.dispose()}}}var ua=new Map,Oh=null;function ES(){let s=document.currentScript?.src||[...document.scripts].map(e=>e.src).find(e=>/\/dist\/[^/]+\.js/.test(e))||location.href;return new URL("../assets/",s.replace(/\/dist\/[^/]*$/,"/dist/x")).href}function Nf(s){if(location.protocol==="file:")return Promise.resolve(!1);let e=ES();if(!Oh){let n=new Uh;n.setDecoderPath(e+"draco/"),n.setDecoderConfig({type:"wasm"}),Oh=new Dh,Oh.setDRACOLoader(n)}let t=[...new Set(s)].filter(n=>!ua.has(n)).map(n=>{let i=Oh.loadAsync(`${e}cars/${n}.glb`).then(r=>{let a={};r.scene.traverse(o=>{o.isMesh&&(o.geometry.userData.shared=!0)});for(let o of r.scene.children)a[o.name]=o;return ua.set(n,a),!0}).catch(r=>(console.warn("car model",n,"not loaded:",r?.message||r),ua.set(n,null),!1));return ua.set(n,i),i});return Promise.all([...t,...[...new Set(s)].map(n=>ua.get(n)).filter(n=>n&&n.then)]).then(()=>!0)}function Bh(s,e,t,n={}){let i=ua.get(s.id);return i&&!i.then&&i.body?AS(s,i,e,t,n):TS(s,e,t,n)}function W0(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function AS(s,e,t,n,i){let r=new mt,a=new mt,o=new mt;r.add(a),a.add(o);let l=s.cgHeight;a.position.y=l,o.position.y=-l;let c=s.style==="formula",h=new wn().setFromObject(e.body),u=h.max.z,d=h.min.z,f=u-d,p=c?.38:s.dims.height*.46,x=jd(t.body,t.accent,n,s.style,{roundels:!1}),m=new Ne(t.accent).getHex(),g=new Ne(t.body).multiplyScalar(.8),v={paint:new Ot({map:x,metalness:.4,roughness:.28,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.35}),glass:new Ot({color:725272,metalness:.1,roughness:.02,clearcoat:1,envMapIntensity:2,transparent:!0,opacity:.55,depthWrite:!1}),dark:new Oe({color:789775,roughness:.8,metalness:.1}),black:new Oe({color:1513756,roughness:.5,metalness:.2}),interior:new Oe({color:1316120,roughness:.9,side:kt}),grille:new Oe({color:723982,roughness:.55,metalness:.5}),carbon:new Ot({color:1316377,roughness:.5,metalness:.15,clearcoat:.45,clearcoatRoughness:.2,envMapIntensity:.55}),tyre:new Oe({color:1579290,roughness:.9,metalness:0}),tyreband:new Oe({color:15909424,roughness:.55}),rim:new Oe({color:s.style==="rally"?14211805:2303530,metalness:1,roughness:.3}),caliper:new Oe({color:m===1119256?16765503:m,metalness:.3,roughness:.4}),chrome:new Oe({color:12896461,metalness:1,roughness:.14}),steel:new Oe({color:7172471,metalness:1,roughness:.35}),suit:new Oe({color:g,roughness:.75}),helmet:new Ot({color:m,metalness:.2,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),visor:new Oe({color:723984,metalness:.9,roughness:.06,envMapIntensity:1.6}),glove:new Oe({color:1776671,roughness:.8}),head:new Oe({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new Oe({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new Oe({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),number:new Oe({map:P0(n,t.accent),roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2})};v.accent=v.paint,v.disc=new Oe({color:5922145,metalness:.85,roughness:.4,emissive:new Ne(16724736),emissiveIntensity:0});let M=[x,v.number.map],_=te=>{if(te.userData.paintUV)return te.userData.paintUV;let G=te.clone(),oe=G.attributes.position,ae=new Float32Array(oe.count*2);for(let ce=0;ce<oe.count;ce++){let ne=oe.getX(ce),Me=oe.getY(ce),Fe=oe.getZ(ce);ae[ce*2]=(Fe-d)/f,ae[ce*2+1]=.5+Math.atan2(-ne,Me-p)/(Math.PI*2)}return G.setAttribute("uv",new gt(ae,2)),G.userData.shared=!0,te.userData.paintUV=G,G},w=te=>{if(te.userData.fixedUV)return te.userData.fixedUV;let G=te.clone(),oe=G.attributes.normal,ae=G.attributes.uv;for(let ce=0;ce<ae.count;ce++)(oe.getX(ce)>.5||oe.getY(ce)>.5)&&ae.setX(ce,1-ae.getX(ce)),ae.setY(ce,1-ae.getY(ce));return G.userData.shared=!0,te.userData.fixedUV=G,G},b=(te,G,{shadow:oe=!0}={})=>{let ae=new mt;ae.name=te.name,ae.position.copy(te.position),ae.quaternion.copy(te.quaternion),ae.scale.copy(te.scale);for(let ce of W0(te)){let ne=(ce.material.name||"").replace(/\.\d+$/,""),Me=v[ne]||v.black,Fe=ne==="paint"?_(ce.geometry):ne==="number"?w(ce.geometry):ce.geometry,ue=new we(Fe,Me);ce!==te&&(ue.position.copy(ce.position),ue.quaternion.copy(ce.quaternion),ue.scale.copy(ce.scale)),ue.name=ne;let Se=ne==="head"||ne==="tail"||ne==="number"||ne==="glass";ue.castShadow=oe&&!Se,ue.receiveShadow=!Se,ne==="glass"&&(ue.renderOrder=2),ae.add(ue)}return G.add(ae),ae};b(e.body,o),e.glass&&b(e.glass,o);let y={head:[],tail:[],rain:null};e.lights_head&&y.head.push(b(e.lights_head,o,{shadow:!1})),e.lights_tail&&y.tail.push(b(e.lights_tail,o,{shadow:!1})),e.number&&b(e.number,o,{shadow:!1});let S=e.steer?b(e.steer,o):null,A=e.flap?b(e.flap,o):null,R=.05+(i.rearWing??6)*.022,L=((i.rearWing??6)-6)*.03;A&&(A.rotation.x=L);let N=[];if(s.engine.type!=="ev")for(let te of s.engine.cylinders>6&&!c?[1,-1]:[0]){let G=new Hr(new zs({map:ts("rgba(255,220,140,1)","rgba(255,80,0,0)",64),color:16756832,blending:Kn,transparent:!0,depthWrite:!1,opacity:0}));G.position.set(te*.24,c?.42:.3,d-.15),G.scale.set(.35,.35,1),o.add(G),N.push(G)}let H=[],C=s.wheelbase*(1-s.frontWeight),P=s.wheelbase*s.frontWeight,D=s.wheelRadius,k=[[s.trackF/2,C,!0],[-s.trackF/2,C,!0],[s.trackR/2,-P,!1],[-s.trackR/2,-P,!1]];for(let[te,G,oe]of k){let ae=Math.sign(te),ce=new mt,ne=new mt;ce.add(ne),ce.position.set(te,D,G),ae<0&&(ce.scale.x=-1);let Me=v.disc.clone();M.push(Me);let Fe=null,ue=new mt;for(let ge of W0(e[oe?"wheel_F":"wheel_R"])){let de=(ge.material.name||"").replace(/\.\d+$/,""),se=new we(ge.geometry,de==="disc"?Me:v[de]||v.rim);se.castShadow=de==="tyre",se.receiveShadow=!0,de==="tyre"&&(Fe=se),de==="rim"&&(ue=se),ne.add(se)}e[oe?"caliper_F":"caliper_R"]&&b(e[oe?"caliper_F":"caliper_R"],ce,{shadow:!1});let Se=D*(c?.72:.7),qe=new Oe({map:ts("rgba(120,124,130,0.9)","rgba(50,52,56,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),J=new we(new wi(Se*.97,32),qe);J.rotation.y=Math.PI/2,J.position.x=(oe?.3:c?.4:.33)*.5*.55+.06,ce.add(J),r.add(ce),H.push({pivot:ce,spin:ne,spokes:ue,blur:J,discMat:Me,tyre:Fe||ne})}let q=s.dims.width,B=new we(new Zt(q*1.3,f*1.12),new Ut({map:ts("rgba(0,0,0,0.8)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));B.rotation.x=-Math.PI/2,B.position.y=.025,B.position.z=(u+d)/2,B.renderOrder=1,r.add(B);let W=null;i.headlight&&(W=new ps(16054015,0,140,.45,.55,1.4),W.position.set(0,.7,u-.3),W.target.position.set(0,0,u+25),r.add(W,W.target));let $=c?4.2:6;return{root:r,body:a,wheels:H,mats:v,lights:y,exhaust:N,wing:A,flap:A,headlight:W,bounds:{zF:u,zR:d},flame:0,wingAngle:R,steerNode:S,detailed:!0,update(te,G={}){a.rotation.x=te.susp.pitch,a.rotation.z=-te.susp.roll,a.position.y=l+te.susp.heave;for(let ae=0;ae<4;ae++){let ce=te.wheels[ae],ne=H[ae];ne.pivot.rotation.y=ce.steer,ne.pivot.position.y=D+(ce.zRel||0),ne.spin.rotation.x=ce.rot;let Me=Math.min(1,Math.max(0,(Math.abs(ce.omega||0)-25)/40));ne.blur.material.opacity=Me*.85,ne.spokes.visible=this.lod===0&&Me<.95;let Fe=te.brakeTemp[ae<2?0:1];ne.discMat.emissiveIntensity=Math.max(0,(Fe-420)/320)*2.5}if(S){let ae=(te.wheels[0].steer+te.wheels[1].steer)/2;S.rotation.z=-ae*$}let oe=te.controls.brake>.05;v.tail.emissiveIntensity=oe?7:G.night?2.2:1.1,v.head.emissiveIntensity=G.night||G.wet?5:.6,W&&(W.intensity=G.night?260:G.wet?60:0),A&&(A.rotation.x+=((te.drsOpen?L-.5:L)-A.rotation.x)*.25),G.flame&&(this.flame=Math.max(this.flame,G.flame)),this.flame*=.86;for(let ae of N){ae.material.opacity=Math.min(1,this.flame);let ce=.25+this.flame*.45+Math.random()*.08;ae.scale.set(ce,ce,1)}},lod:0,setDetail(te){if(te!==this.lod){this.lod=te;for(let G of H){for(let oe of G.spin.children)oe!==G.tyre&&(oe.visible=te===0);G.blur.visible=te===0,G.tyre.castShadow=te<2}S&&(S.visible=te<2),r.traverse(G=>{G.isMesh&&(G.userData.cast0===void 0&&(G.userData.cast0=G.castShadow),xS.has(G.name)?G.visible=te===0:(G.name==="helmet"||G.name==="visor")&&(G.visible=te<2),!(G.parent&&G.parent.parent===r&&H.some(oe=>oe.pivot===G.parent))&&(G.castShadow=G.userData.cast0&&(te===0||te===1&&vS.has(G.name)||te===1&&H.some(oe=>oe.tyre===G))))})}},dispose(){r.traverse(te=>{te.geometry&&!te.geometry.userData.shared&&te.geometry.dispose()});for(let te of M)te.dispose();for(let te of Object.values(v))te.dispose()}}}var zh=class{constructor(e,t=4e3){this.max=t,this.pos=new Float32Array(t*4*3),this.col=new Float32Array(t*4*4);let n=new Uint32Array(t*6);for(let r=0;r<t;r++){let a=r*4;n.set([a,a+2,a+1,a+1,a+2,a+3],r*6)}let i=new pt;i.setAttribute("position",new gt(this.pos,3).setUsage(Qi)),i.setAttribute("color",new gt(this.col,4).setUsage(Qi)),i.setIndex(new gt(n,1)),this.geo=i,this.mesh=new we(i,new Ut({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,e.add(this.mesh),this.head=0,this.last=new Map}add(e,t,n,i,r,a,o,l=.3,c=[.03,.03,.035]){let h=this.last.get(e);if(o<.05){this.last.delete(e);return}let u=-a*l/2,d=r*l/2,f={x:t,y:n+.02,z:i,nx:u,nz:d,a:Math.min(.85,o)};if(h&&(t-h.x)**2+(i-h.z)**2>.16){if((t-h.x)**2+(i-h.z)**2<9){let p=this.head%this.max,x=p*4,m=this.pos,g=this.col,v=(M,_,w,b,y)=>{m[(x+M)*3]=_,m[(x+M)*3+1]=w,m[(x+M)*3+2]=b,g.set([c[0],c[1],c[2],y],(x+M)*4)};v(0,h.x-h.nx,h.y,h.z-h.nz,h.a),v(1,h.x+h.nx,h.y,h.z+h.nz,h.a),v(2,f.x-u,f.y,f.z-d,f.a),v(3,f.x+u,f.y,f.z+d,f.a),this.head++,this.dirty=!0}this.last.set(e,f)}else h||this.last.set(e,f)}flush(){this.dirty&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.dirty=!1)}},RS=`
  attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
  varying float vAlpha; varying vec3 vColor; uniform float uScale;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    float dist = -mv.z;
    // fade puffs that drift into the lens instead of letting one sprite fill the screen
    vAlpha = aAlpha * smoothstep(1.2, 5.0, dist); vColor = aColor;
    gl_PointSize = min(aSize * uScale / max(0.1, dist), 700.0);
    gl_Position = projectionMatrix * mv; }`,CS=`
  uniform sampler2D uMap; varying float vAlpha; varying vec3 vColor;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vColor, t.a * vAlpha); if (gl_FragColor.a < 0.01) discard; }`,PS=`
  varying float vAlpha; varying vec3 vColor;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vColor * (1.0 + a), a * vAlpha); }`,da=class{constructor(e,t,n=!1){this.max=t,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.color=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let i=new pt;i.setAttribute("position",new gt(this.p,3).setUsage(Qi)),i.setAttribute("aSize",new gt(this.size,1).setUsage(Qi)),i.setAttribute("aAlpha",new gt(this.alpha,1).setUsage(Qi)),i.setAttribute("aColor",new gt(this.color,3).setUsage(Qi)),this.geo=i;let r=new At({uniforms:{uMap:{value:b0()},uScale:{value:600}},vertexShader:RS,fragmentShader:n?PS:CS,transparent:!0,depthWrite:!1,blending:n?Kn:gs});this.points=new Vs(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points),this.head=0,this.drag=n?.6:1.6,this.gravity=n?-9.8:.6}emit(e,t,n,i,r,a,o,l,c,h,u,d,f=2){let p=this.head++%this.max;this.p.set([e,t,n],p*3),this.v.set([i,r,a],p*3),this.size[p]=o,this.life[p]=l,this.maxLife[p]=l,this.alpha[p]=c,this.a0[p]=c,this.grow[p]=f,this.color.set([h,u,d],p*3)}update(e,t){this.points.material.uniforms.uScale.value=t;let n=Math.exp(-this.drag*e);for(let r=0;r<this.max;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=e;let a=Math.max(0,this.life[r]/this.maxLife[r]);this.v[r*3]*=n,this.v[r*3+1]=this.v[r*3+1]*n+this.gravity*e,this.v[r*3+2]*=n,this.p[r*3]+=this.v[r*3]*e,this.p[r*3+1]+=this.v[r*3+1]*e,this.p[r*3+2]+=this.v[r*3+2]*e,this.size[r]+=this.grow[r]*e,this.alpha[r]=this.a0[r]*a*Math.min(1,(1-a)*8)}let i=this.geo.attributes;i.position.needsUpdate=i.aSize.needsUpdate=i.aAlpha.needsUpdate=i.aColor.needsUpdate=!0}},kh=class{constructor(e,t=6e3){this.count=t;let n=new Float32Array(t*6);this.seed=new Float32Array(t*3);for(let r=0;r<t;r++)this.seed[r*3]=Math.random(),this.seed[r*3+1]=Math.random(),this.seed[r*3+2]=Math.random();let i=new pt;i.setAttribute("position",new gt(n,3).setUsage(Qi)),this.geo=i,this.pos=n,this.lines=new Gs(i,new ds({color:11188164,transparent:!0,opacity:.45,depthWrite:!1})),this.lines.frustumCulled=!1,e.add(this.lines),this.t=0}update(e,t,n){this.t+=e;let i=60,r=40,a=this.pos,o=this.seed;for(let l=0;l<this.count;l++){let c=(o[l*3+1]*r+this.t*(22+o[l*3+2]*6))%r,h=t.x+(((o[l*3]*997+0)*i*2-t.x)%(i*2)+i*2)%(i*2)-i,u=t.z+((o[l*3+2]*991*i*2-t.z)%(i*2)+i*2)%(i*2)-i,d=t.y+r/2-c,f=-n.x*.025,p=-n.z*.025;a[l*6]=h,a[l*6+1]=d,a[l*6+2]=u,a[l*6+3]=h+f,a[l*6+4]=d-.7,a[l*6+5]=u+p}this.geo.attributes.position.needsUpdate=!0}};var An=(s,e,t)=>s<e?e:s>t?t:s,jo=(s,e,t,n,i)=>e>s?Math.min(e,s+t*i):Math.max(e,s-n*i),Hh=class{constructor(e){this.settings=e,this.keys=new Set,this.raw={throttle:0,brake:0,steer:0,handbrake:0},this.analog=!1,this.handlers={},this.padPrev=[],this.lookBack=!1,this.pad=null,this.axisMoved=new Set,this.rumbleUntil=0,window.addEventListener("keydown",t=>{let n=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(n)&&t.preventDefault(),t.repeat||this.action(n),this.keys.add(n),this.analog=!1}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.keys.clear())}on(e,t){this.handlers[e]=t}emit(e){this.handlers[e]&&this.handlers[e]()}action(e){let t={KeyE:"shiftUp",ShiftRight:"shiftUp",KeyQ:"shiftDown",ControlRight:"shiftDown",ShiftLeft:"shiftUp",ControlLeft:"shiftDown",KeyC:"camera",Escape:"pause",KeyP:"pit",KeyR:"reset",KeyF:"drs",KeyM:"mute",Tab:"tower",KeyH:"help",KeyV:"camera"};t[e]&&this.emit(t[e])}has(...e){return e.some(t=>this.keys.has(t))}pedal(e,t,n){if(t&&t.kind==="axis"){let r=e.axes[t.index];if(r==null||(r!==0&&this.axisMoved.add(t.index),!this.axisMoved.has(t.index)))return 0;let a=(r-t.rest)/(t.full-t.rest||1);return An((a-.03)/.95,0,1)}let i=t&&t.kind==="button"?t.index:n;return e.buttons[i]?e.buttons[i].value:0}rumble(e,t,n){let i=this.pad&&this.pad.vibrationActuator;if(!i||!i.playEffect||this.settings.rumble===!1)return;let r=performance.now();r<this.rumbleUntil&&e<.6||(this.rumbleUntil=r+n*.8,i.playEffect("dual-rumble",{duration:n,strongMagnitude:An(e,0,1),weakMagnitude:An(t,0,1)}).catch(()=>{}))}update(e,t){let n=this.settings,i=navigator.getGamepads?navigator.getGamepads():[],r=i&&Array.from(i).find(h=>h&&h.connected),a=0,o=0,l=0,c=0;if(this.pad=r||null,r){let h=n.bindings||{},u=n.deadzone??.08,d=h.steer||{index:0,invert:!1},f=r.axes[d.index]||0;d.invert&&(f=-f),f=Math.abs(f)<u?0:Math.sign(f)*(Math.abs(f)-u)/(1-u);let p=this.pedal(r,h.throttle,7),x=this.pedal(r,h.brake,6);(Math.abs(f)>0||p>.02||x>.02)&&(this.analog=!0),this.analog&&(l=-Math.sign(f)*Math.pow(Math.abs(f),n.steerCurve??1.5)*(n.sensitivity||1),a=p,o=x,c=r.buttons[1]?.pressed?1:0);let m=(g,v)=>{let M=!!r.buttons[g]?.pressed;M&&!this.padPrev[g]&&this.emit(v),this.padPrev[g]=M};m(5,"shiftUp"),m(4,"shiftDown"),m(3,"camera"),m(9,"pause"),m(8,"reset"),m(2,"drs"),m(0,"pit"),this.lookBack=!!r.buttons[10]?.pressed}if(!this.analog){let h=this.has("KeyW","ArrowUp"),u=this.has("KeyS","ArrowDown"),d=this.has("KeyA","ArrowLeft"),f=this.has("KeyD","ArrowRight"),p=this.raw;a=jo(p.throttle,h?1:0,4.5,9,e),o=jo(p.brake,u?1:0,6,10,e);let x=(d?1:0)-(f?1:0),m=An((t-8)/40,0,1),g=n.sensitivity||1,v=this.kbSteer||0,M=1-.68*m,_=7*g,w=(7-6.1*m)*g,b=10-3*m;x===0?this.kbSteer=jo(v,0,b,b,e):v!==0&&Math.sign(x)!==Math.sign(v)?this.kbSteer=jo(v,0,b+_,b+_,e):this.kbSteer=Math.sign(x)*jo(Math.abs(v),1,Math.abs(v)<M?_:w,_,e),l=this.kbSteer,c=this.has("Space")?1:0,this.lookBack=this.has("KeyB")}return this.raw={throttle:a,brake:o,steer:l,handbrake:c},this.raw}};function X0(s,e,t,n,i){let r=s.controls,a=s.p,o=s.speed,l=e.steer;if(n.steeringAid){let h=a.steerLock,u=Math.max(Math.abs(s.u),1),d=Math.atan2(s.v+a.a*s.r,u);i.thF=(i.thF??d)+(d-(i.thF??d))*Math.min(1,t*25);let f=.5*1.225,p=s.opts.arcade?s.arcadeGrip(o):a.compound.mu*a.gripScale*9.81*(1+f*s.clA*o*o/(s.mass*9.81)),x=An(Math.abs(s.gLong)*9.81/p,0,.8),m=p*Math.sqrt(1-x*x),g=Math.atan(a.wb*m*1.05/Math.max(o*o,1)),v=An(g+.069,.12*h,h),M=.05,_=An((o-6)/4,0,1),w=Math.min(h,Math.max(v,i.thF+M))*_+h*(1-_),b=Math.max(-h,Math.min(-v,i.thF-M))*_-h*(1-_),y=l>=0?l*w:-l*b,S=Math.atan2(s.v,u);if(i.hb=e.handbrake>.5?1.2:Math.max(0,(i.hb||0)-t),o>8&&i.hb<=0&&!s._drift&&!s.opts.arcade){let N=m/Math.max(o,1),H=An(l,-1,1)*N,C=1*An(1-(Math.abs(S)-.12)/.15,0,1)*An((o-8)/8,0,1);y+=An(C*(H-s.r)*a.wb/u,-.35*h,.35*h),y=An(y,b,w)}let A=Math.atan2(s.v,u),R=1-An(Math.abs(e.steer)/.3,0,1),L=o>6&&Math.abs(A)>.05?An(i.thF*.75,-h*.6,h*.6):0;i.cs=(i.cs||0)+(L*R-(i.cs||0))*Math.min(1,t*12),y+=i.cs,l=y/h,r.counter=o>6&&Math.abs(A)>.05&&Math.abs(e.steer)>.25&&Math.sign(e.steer)===Math.sign(A)}else{let h=Math.atan2(s.v,Math.max(Math.abs(s.u),1));r.counter=o>6&&Math.abs(e.steer)>.25&&Math.sign(e.steer)===Math.sign(h)}r.steer=An(l,-1,1),r.steerInput=e.steer;let c=n.autoGears;s.gear===-1?(r.throttle=e.brake,r.brake=e.throttle,e.throttle>.3&&o<1.5&&(s.gear=1)):(r.throttle=e.throttle,r.brake=e.brake,c&&o<.8&&e.brake>.6&&e.throttle<.05?(i.reverseHold=(i.reverseHold||0)+t,i.reverseHold>.6&&(s.gear=-1,s.shiftTimer=0,i.reverseHold=0)):i.reverseHold=0),r.handbrake=e.handbrake,c&&s.gear!==-1&&s.autoGearbox(t),!s.drsAvailable||r.brake>.05?s.drsOpen=!1:n.autoDrs&&r.throttle>.8&&(s.drsOpen=!0)}var Gh=["chase","far","bonnet","cockpit","tv"],IS={chase:"Chase",far:"Far chase",bonnet:"Bonnet",cockpit:"Cockpit",tv:"TV"},ns=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function q0(s,e,t,n){let i=e-s;for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return s+i*(1-Math.exp(-t*n))}var Vh=class{constructor(e,t){this.track=e,this.settings=t,this.camera=new Jt(t.fov||62,1,.08,24e3),this.mode=Gh.includes(t.camera)?t.camera:"chase",this.pos=new F,this.look=new F,this.yaw=0,this.init=!1,this.shakeT=0,this.tv=[];for(let n=0;n<e.length;n+=170){let i=e.wrap(Math.round(n/e.ds)),r=e.curv[i]>0?-1:1,a=r>0?e.barL[i]:e.barR[i],o=e.pointAt(n,r*(a+6));this.tv.push({s:n,pos:new F(o.x,o.y+4.5+Math.random()*3,o.z)})}}get name(){return IS[this.mode]}next(){return this.mode=Gh[(Gh.indexOf(this.mode)+1)%Gh.length],this.init=!1,this.mode}update(e,t,n,i,r={}){let a=this.camera,o=Math.sin(n.yaw),l=Math.cos(n.yaw),c=t.speed,h=r.lookBack?Math.PI:0,u=this.settings.fov||62,d=(this.settings.shake??.6)*(Math.min(1,c/80)*.02+Math.abs(t.susp.bump)*.05);this.shakeT+=e*30;let f=p=>Math.sin(this.shakeT*(1.3+p)+p*7)*d;if(this.mode==="chase"||this.mode==="far"){let p=this.mode==="far",x=p?9.5:6.2,m=p?3:2,g=c>3?Math.atan2(t.vx,t.vz):n.yaw,v=q0(n.yaw,g,1,1)*.35+n.yaw*.65;this.init||(this.yaw=n.yaw,this.init=!0,this.pos.set(n.x-o*x,n.y+m,n.z-l*x)),this.yaw=q0(this.yaw,v+h,7.5,e);let M=x+Math.min(1.2,c*.012),_=new F(n.x-Math.sin(this.yaw)*M,n.y+m+t.susp.heave,n.z-Math.cos(this.yaw)*M);this.pos.x=ns(this.pos.x,_.x,18,e),this.pos.z=ns(this.pos.z,_.z,18,e),this.pos.y=ns(this.pos.y,_.y,6,e);let w=(r.groundAt?r.groundAt(this.pos.x,this.pos.z):n.y)+.6;this.pos.y<w&&(this.pos.y=w),this.look.set(n.x+Math.sin(this.yaw)*4,n.y+.9,n.z+Math.cos(this.yaw)*4),a.position.copy(this.pos),a.position.y+=f(1),a.position.x+=f(2)*.5,a.lookAt(this.look),a.fov=ns(a.fov,u+Math.min(14,c*.11),3,e)}else if(this.mode==="bonnet"||this.mode==="cockpit"){let p=this.mode==="cockpit",x=p?new F(.36,1.02*(t.car.dims.height/1.2),-.25):new F(0,t.car.dims.height*.82,i.bounds.zF-1.2);p&&(x.x+=-t.gLat*.035,x.z+=-t.gLong*.03,x.y+=-Math.abs(t.gLong)*.01),i.body.updateMatrixWorld();let m=x.clone().applyMatrix4(i.body.children[0].matrixWorld);a.position.copy(m);let g=new F(x.x*.2,x.y-(p?.25:.4),x.z+30*(h?-1:1)).applyMatrix4(i.body.children[0].matrixWorld);a.lookAt(g),a.position.y+=f(3)*.6,a.fov=ns(a.fov,(p?u+6:u)+Math.min(8,c*.06),3,e)}else{let p=t.q.s,x=this.tv[0],m=1/0;for(let v of this.tv){let M=v.s-p,_=this.track.length;M<-_/2&&(M+=_),M>_/2&&(M-=_);let w=M>-60&&M<120?Math.abs(M-30):1e9;w<m&&(m=w,x=v)}this.tvCam!==x&&(this.tvCam=x,a.position.copy(x.pos)),this.look.set(ns(this.look.x,n.x,10,e),ns(this.look.y,n.y+.6,10,e),ns(this.look.z,n.z,10,e)),this.init||(this.look.set(n.x,n.y,n.z),this.init=!0),a.lookAt(this.look);let g=a.position.distanceTo(this.look);a.fov=ns(a.fov,di.clamp(2*Math.atan(7/g)*180/Math.PI,8,60),4,e)}a.updateProjectionMatrix()}};var Wh=class{constructor(e){this.settings=e,this.ctx=null,this.muted=!1}start(e){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let n=this.ctx=new t;this.master=n.createGain(),this.master.gain.value=this.settings.volume??.8;let i=n.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,this.master.connect(i),i.connect(n.destination),this.noise=this.makeNoise(),this.engine=this.makeEngine(e,this.settings.engineVolume??.9),this.rival=this.makeEngine(e,0),this.squeal=this.noiseVoice("bandpass",950,9,0),this.squeal2=this.noiseVoice("bandpass",1500,12,0),this.wind=this.noiseVoice("lowpass",500,.7,0),this.gravel=this.noiseVoice("lowpass",1400,.8,0);let r=n.createOscillator();r.type="square",r.frequency.value=38;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=160,this.kerbGain=n.createGain(),this.kerbGain.gain.value=0,r.connect(a),a.connect(this.kerbGain),this.kerbGain.connect(this.master),r.start(),this.kerbOsc=r}makeNoise(){let e=this.ctx,t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;return n}noiseVoice(e,t,n,i){let r=this.ctx,a=r.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=r.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let l=r.createGain();return l.gain.value=i,a.connect(o),o.connect(l),l.connect(this.master),a.start(),{src:a,f:o,g:l}}makeEngine(e,t){let n=this.ctx,i=e.engine.type==="ev",r=n.createGain();r.gain.value=0;let a=n.createStereoPanner?n.createStereoPanner():null,o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=1200,o.Q.value=.8;let l=n.createWaveShaper(),c=new Float32Array(1024);for(let x=0;x<1024;x++){let m=x/512-1;c[x]=Math.tanh(m*(i?1.2:2.6))}l.curve=c;let h=[],u=i?[["sine",1,.5],["triangle",2,.18],["sine",3.01,.08]]:[["sawtooth",1,.45],["square",.5,.35],["sawtooth",2.003,.18],["triangle",4.01,.08]];for(let[x,m,g]of u){let v=n.createOscillator();v.type=x;let M=n.createGain();M.gain.value=g,v.connect(M),M.connect(l),v.start(),h.push({o:v,mult:m})}let d=n.createBufferSource();d.buffer=this.noise,d.loop=!0;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=600,f.Q.value=1.2;let p=n.createGain();return p.gain.value=0,d.connect(f),f.connect(p),p.connect(o),d.start(),l.connect(o),o.connect(r),a?(r.connect(a),a.connect(this.master)):r.connect(this.master),{out:r,lp:o,oscs:h,ng:p,nf:f,pan:a,vol:t,ev:i,cyl:e.engine.cylinders||6}}setEngine(e,t,n,i,r){let a=this.ctx.currentTime,o=e.ev?Math.max(20,t/60*3.2):Math.max(25,t/60*(e.cyl/2)*.5);for(let{o:c,mult:h}of e.oscs)c.frequency.setTargetAtTime(o*h,a,.012);e.lp.frequency.setTargetAtTime((e.ev?900:500)+n*(e.ev?2600:4200)+t*.12,a,.04),e.ng.gain.setTargetAtTime(e.ev?.02:.05+n*.25,a,.05),e.nf.frequency.setTargetAtTime(300+t*.18,a,.05);let l=i&&Math.random()<.5?.35:1;e.out.gain.setTargetAtTime(r*(.35+n*.65)*l,a,.03)}update(e,t,n,i){if(!this.ctx||this.ctx.state!=="running")return;let r=t,a=this.ctx.currentTime,o=this.muted?0:1;this.master.gain.setTargetAtTime((this.settings.volume??.8)*o,a,.05),this.setEngine(this.engine,r.rpm,r.controls.throttle,r.limiter>0,(this.settings.engineVolume??.9)*.5);let l=0,c=0,h=0;for(let f of r.wheels){let p=Math.max(0,f.slip-.85)*Math.min(1,f.fz/3e3);l=Math.max(l,p),f.surface===1&&(c+=.25),(f.surface===3||f.surface===2)&&(h+=.25)}let u=this.settings.sfxVolume??.8,d=Math.min(.5,l*.6)*(r.speed>3?1:0)*u;if(this.squeal.g.gain.setTargetAtTime(d,a,.04),this.squeal2.g.gain.setTargetAtTime(d*.35,a,.04),this.squeal.f.frequency.setTargetAtTime(800+l*300,a,.05),this.wind.g.gain.setTargetAtTime(Math.min(.35,r.speed*r.speed*4e-5)*u,a,.1),this.wind.f.frequency.setTargetAtTime(300+r.speed*8,a,.1),this.kerbGain.gain.setTargetAtTime(c*Math.min(1,r.speed/15)*.25*u,a,.03),this.kerbOsc.frequency.setTargetAtTime(20+r.speed*.9,a,.05),this.gravel.g.gain.setTargetAtTime(h*Math.min(1,r.speed/10)*.4*u,a,.05),n){let f=n.x-i.x,p=n.z-i.z,x=Math.hypot(f,p),m=Math.max(0,1-x/90)**2*.35*(this.settings.engineVolume??.9);this.setEngine(this.rival,n.rpm,n.controls.throttle,n.limiter>0,m),this.rival.pan&&this.rival.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,(f*Math.cos(i.yaw)-p*Math.sin(i.yaw))/Math.max(x,1))),a,.05)}else this.rival.out.gain.setTargetAtTime(0,a,.1)}oneShot(e,t=1){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,r=this.settings.sfxVolume??.8;if(e==="beep"||e==="go"){let c=n.createOscillator(),h=n.createGain();c.type="sine",c.frequency.value=e==="go"?1320:880,h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(.25*r,i+.01),h.gain.exponentialRampToValueAtTime(1e-4,i+(e==="go"?.6:.25)),c.connect(h),h.connect(this.master),c.start(i),c.stop(i+.7);return}let a=n.createBufferSource();a.buffer=this.noise;let o=n.createBiquadFilter(),l=n.createGain();e==="impact"?(o.type="lowpass",o.frequency.value=500+t*40,l.gain.setValueAtTime(Math.min(1,.15+t*.05)*r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.35)):e==="pop"?(o.type="bandpass",o.frequency.value=180+Math.random()*120,o.Q.value=2,l.gain.setValueAtTime(.35*r*t,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.08)):e==="shift"&&(o.type="highpass",o.frequency.value=1800,l.gain.setValueAtTime(.05*r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.05)),a.connect(o),o.connect(l),l.connect(this.master),a.start(i,Math.random()),a.stop(i+.5)}toggleMute(){return this.muted=!this.muted,this.muted}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var is=(s,e)=>s.querySelector(e);function _t(s,e){s._t!==e&&(s._t=e,s.textContent=e)}function un(s,e){s._c!==e&&(s._c=e,s.className=e)}function sr(s,e,t){let n="_s"+e;s[n]!==t&&(s[n]=t,s.style[e]=t)}function Y0(s,e){s._h!==e&&(s._h=e,s.innerHTML=e)}function LS(s,e,t){let n=s-e;return n<-t*2?"#3a7bff":n<-t?"#38c6ff":n<=t?"#38e07b":n<=t*2?"#ffb02e":"#ff3b2f"}var Xh=class{constructor(e,t,n){this.root=e,this.race=t,this.track=t.track,this.settings=n,this.t=0,this.slow=0,e.innerHTML=`
      <div class="hud-tower" id="tower"><div class="tower-head"><span id="lapLabel">LAP</span><b id="lapCount">1/5</b></div><div class="tower-sub"><span>POS</span><span>DRIVER</span><span>INTERVAL</span></div><ol id="towerList"></ol></div>
      <div class="hud-top">
        <div class="timing">
          <div class="t-row"><span class="lbl">LAP TIME</span><b id="lapTime">0:00.000</b><span id="delta" class="delta">--</span></div>
          <div class="sectors"><i id="s0"></i><i id="s1"></i><i id="s2"></i></div>
          <div class="t-row small"><span class="lbl">LAST</span><span id="lastLap">--</span><span class="lbl">BEST</span><span id="bestLap">--</span></div>
        </div>
        <div id="flag" class="flag"></div>
      </div>
      <div class="hud-map"><canvas id="minimap" width="220" height="220"></canvas><div id="posBig" class="pos-big"><b>P1</b><span>/8</span></div></div>
      <div class="hud-feed" id="feed"></div>
      <div class="hud-center">
        <div id="startLights" class="start-lights">${'<div class="sl-col"><i></i><i></i></div>'.repeat(5)}</div>
        <div id="banner" class="banner"></div>
        <div id="hint" class="hint"></div>
      </div>
      <div class="hud-left">
        <div class="panel tyres">
          <div class="p-title">TYRES <span id="compound" class="compound">M</span></div>
          <div class="car-outline">
            ${[0,1,2,3].map(o=>`<div class="tyre t${o}"><div class="tyre-fill" id="tf${o}"></div><span id="tt${o}">--</span><em id="tw${o}">100%</em></div>`).join("")}
            <div class="brake bf"><span>BRK</span><b id="bt0">--</b></div>
            <div class="brake br"><span>BRK</span><b id="bt1">--</b></div>
          </div>
        </div>
        <div class="panel aero">
          <div class="p-title">AERO</div>
          <div class="kv"><span>Downforce</span><b id="aDf">0 kg</b></div>
          <div class="bar"><i id="aBal"></i></div>
          <div class="kv small"><span id="aBalT">F 50%</span><span id="aRide">RH 55/65 mm</span></div>
          <div class="kv"><span>Drag</span><b id="aDrag">0 N</b></div>
          <div class="kv"><span>Slipstream</span><b id="aTow">0%</b></div>
        </div>
        <div class="panel gmeter"><canvas id="gcanvas" width="120" height="120"></canvas><div class="kv small"><span id="gLat">0.0</span><span id="gLong">0.0</span></div></div>
      </div>
      <div class="hud-dash">
        <div class="shift-lights" id="shift">${"<i></i>".repeat(12)}</div>
        <div class="dash-main">
          <div class="speed"><b id="speed">0</b><span id="unit">KM/H</span></div>
          <div class="gear" id="gear">N</div>
          <div class="rpm"><div class="rpm-bar"><i id="rpmFill"></i><em id="rpmRed"></em></div><span id="rpm">0</span></div>
        </div>
        <div class="dash-row">
          <span id="drs" class="tag">DRS</span>
          <span id="abs" class="tag">ABS</span>
          <span id="tc" class="tag">TC</span>
          <span id="pitLim" class="tag">PIT</span>
          <span class="kv-inline">FUEL <b id="fuel">--</b></span>
          <span class="kv-inline">BB <b id="bb">57%</b></span>
        </div>
        <div class="dash-row small"><span id="camName">Chase</span><span id="pen" class="pen"></span><span id="dmg"></span></div>
      </div>
      <div id="fps" class="fps"></div>`,this.el={};for(let o of["lapCount","lapLabel","towerList","lapTime","delta","s0","s1","s2","lastLap","bestLap","flag","feed","startLights","banner","hint","compound","aDf","aBal","aBalT","aRide","aDrag","aTow","gLat","gLong","shift","speed","unit","gear","rpmFill","rpmRed","rpm","drs","abs","tc","pitLim","fuel","bb","camName","pen","dmg","fps","posBig"])this.el[o]=is(e,"#"+o);for(let o=0;o<4;o++)this.el["tf"+o]=is(e,"#tf"+o),this.el["tt"+o]=is(e,"#tt"+o),this.el["tw"+o]=is(e,"#tw"+o);this.el.bt0=is(e,"#bt0"),this.el.bt1=is(e,"#bt1"),this.shiftLeds=Array.from(this.el.shift.children),this.lightCols=Array.from(this.el.startLights.children),this.map=is(e,"#minimap"),this.g=is(e,"#gcanvas"),this.gTrail=[],this.msgSeen=0,this.bannerT=0,this.buildMap();let i=t.player.vehicle,r=i.p.engine.redline,a=i.p.engine.limiter;this.el.rpmRed.style.left=r/(a+300)*100+"%",_t(this.el.unit,n.units==="mph"?"MPH":"KM/H"),this.towerRows=[],t.timeTrial&&is(e,"#tower").classList.add("hidden")}buildMap(){let e=this.track,t=this.map,n=t.width,i=e.bounds,r=14,a=(n-r*2)/i.size;this.mx=u=>r+(i.cx-u)*a+(n-r*2)/2,this.mz=u=>r+(i.cz-u)*a+(n-r*2)/2;let o=document.createElement("canvas");o.width=n,o.height=n;let l=o.getContext("2d");l.lineJoin="round",l.lineCap="round";let c=u=>{l.beginPath();for(let d=0;d<=e.N;d+=2){let f=d%e.N,p=e.px[f]+e.nx[f]*u,x=e.pz[f]+e.nz[f]*u;d===0?l.moveTo(this.mx(p),this.mz(x)):l.lineTo(this.mx(p),this.mz(x))}l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=9,c(0),l.stroke(),l.strokeStyle="rgba(235,240,245,0.85)",l.lineWidth=4.5,c(0),l.stroke(),l.strokeStyle="#2ee6c5",l.lineWidth=4.5;for(let u of e.drsZones){l.beginPath();let d=Math.round(u.start/e.ds),f=Math.round((u.end-u.start+e.length)%e.length/e.ds);for(let p=0;p<=f;p+=2){let x=e.wrap(d+p),m=this.mx(e.px[x]),g=this.mz(e.pz[x]);p?l.lineTo(m,g):l.moveTo(m,g)}l.stroke()}let h=0;l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.moveTo(this.mx(e.px[h]+e.nx[h]*14),this.mz(e.pz[h]+e.nz[h]*14)),l.lineTo(this.mx(e.px[h]-e.nx[h]*14),this.mz(e.pz[h]-e.nz[h]*14)),l.stroke(),this.mapBg=o}drawMap(){let e=this.map,t=e.getContext("2d"),n=this.race,i=this.track;t.clearRect(0,0,e.width,e.height),t.drawImage(this.mapBg,0,0);for(let l=0;l<3;l++){if(n.sectorYellow[l]<=0)continue;t.strokeStyle="#ffd23f",t.lineWidth=4.5,t.beginPath();let c=Math.round(i.sectors[l]/i.ds),h=Math.round((l<2?i.sectors[l+1]:i.length)/i.ds);for(let u=c;u<=h;u+=2){let d=i.wrap(u),f=this.mx(i.px[d]),p=this.mz(i.pz[d]);u===c?t.moveTo(f,p):t.lineTo(f,p)}t.stroke()}for(let l of n.entries){if(l.isPlayer)continue;let c=l.vehicle;t.fillStyle=l.color,t.strokeStyle="rgba(0,0,0,0.8)",t.lineWidth=1.5,t.beginPath(),t.arc(this.mx(c.x),this.mz(c.z),3.6,0,Math.PI*2),t.fill(),t.stroke()}let r=n.player.vehicle,a=this.mx(r.x),o=this.mz(r.z);t.save(),t.translate(a,o),t.rotate(-r.yaw),t.fillStyle="#ff3b2f",t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-7),t.lineTo(5,5),t.lineTo(-5,5),t.closePath(),t.fill(),t.stroke(),t.restore()}drawG(e){let t=this.g,n=t.getContext("2d"),i=t.width,r=i/2-6;n.clearRect(0,0,i,i),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=1;for(let l of[1,2,3])n.beginPath(),n.arc(i/2,i/2,r*l/3,0,Math.PI*2),n.stroke();n.beginPath(),n.moveTo(i/2,4),n.lineTo(i/2,i-4),n.moveTo(4,i/2),n.lineTo(i-4,i/2),n.stroke();let a=i/2+Math.max(-3,Math.min(3,e.gLat))/3*r,o=i/2+Math.max(-3,Math.min(3,e.gLong))/3*r;this.gTrail.push([a,o]),this.gTrail.length>40&&this.gTrail.shift(),n.strokeStyle="rgba(46,230,197,0.35)",n.lineWidth=2,n.beginPath(),this.gTrail.forEach(([l,c],h)=>h?n.lineTo(l,c):n.moveTo(l,c)),n.stroke(),n.fillStyle="#2ee6c5",n.beginPath(),n.arc(a,o,5,0,Math.PI*2),n.fill()}delta(e){let t=e.bestTelemetry;if(!t||t.length<3)return null;let n=e.dist-(e.nextLine-this.track.length);if(n<0)return null;let i=Math.min(t.length-2,Math.max(0,Math.floor(n/10)));for(;i>0&&t[i][0]>n;)i--;for(;i<t.length-2&&t[i+1][0]<=n;)i++;let r=t[i],a=t[i+1],o=Math.max(0,Math.min(1,(n-r[0])/Math.max(1,a[0]-r[0]))),l=r[4]+(a[4]-r[4])*o;return this.race.time-e.lapStart-l}showBanner(e,t="",n=2.2){this.el.banner.innerHTML=e,un(this.el.banner,"banner show "+t),this.bannerT=n}update(e,t={}){let n=this.race,i=n.player,r=i.vehicle,a=this.settings;this.t+=e;let o=Math.round(o0(r.speed,a.units));_t(this.el.speed,String(o));let l=r.shiftTimer>0?r.targetGear:r.gear;_t(this.el.gear,l===-1?"R":l===0?"N":String(l));let c=r.p.engine,h=c.limiter+300;sr(this.el.rpmFill,"transform",`scaleX(${Math.min(1,r.rpm/h).toFixed(2)})`);let u=c.redline*(r.p.ev?.9:.8),d=(r.rpm-u)/(c.redline-u),f=r.p.ev?0:Math.round(Math.max(0,Math.min(1,d))*12),p=d>=1&&Math.floor(this.t*14)%2===0;this.shiftLeds.forEach((S,A)=>un(S,p?"on blue":A<f?A<4?"on green":A<8?"on red":"on blue":"")),un(this.el.gear,"gear"+(d>=1&&!r.p.ev?" shift":""));let x=n.phase==="green"||n.phase==="chequered"?Math.max(0,n.time-i.lapStart):0;if(_t(this.el.lapTime,i.finished?Gn(i.lastLap):Gn(x)),this.drawG(r),this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&un(this.el.banner,"banner")),n.phase==="lights"||n.phase==="grid"?(un(this.el.startLights,"start-lights show"),this.lightCols.forEach((S,A)=>un(S,"sl-col"+(A<n.lights?" on":"")))):this.el.startLights._c==="start-lights show"&&(this.lightCols.forEach(S=>un(S,"sl-col")),this.lightsHide=(this.lightsHide||0)+e,this.lightsHide>.9&&(un(this.el.startLights,"start-lights"),this.lightsHide=0)),this.slow-=e,this.slow>0)return;this.slow=1/12,_t(this.el.rpm,String(Math.round(r.rpm/10)*10)),n.timeTrial?(_t(this.el.lapLabel,"LAP"),_t(this.el.lapCount,String(Math.max(1,i.lap+1)))):_t(this.el.lapCount,`${Math.min(n.laps,i.lap+1)}/${n.laps}`);let m=this.delta(i);m==null||n.phase!=="green"?(_t(this.el.delta,"--"),un(this.el.delta,"delta")):(_t(this.el.delta,(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2)),un(this.el.delta,"delta "+(m>=0?"slower":"faster")+(i.lapValid?"":" invalid")));for(let S=0;S<3;S++){let A=i.sectorColors&&(S<i.sector||i.sector===0&&i.lap>0&&n.time-i.lapStart<4);un(this.el["s"+S],A?i.sectorColors[S]||"yellow":S===i.sector?"live":"")}_t(this.el.lastLap,i.lastLap!=null?Gn(i.lastLap):"--"),_t(this.el.bestLap,i.bestLap!=null?Gn(i.bestLap):"--"),n.timeTrial?Y0(this.el.posBig,`<b>${i.lapValid?"VALID":"INVALID"}</b>`):Y0(this.el.posBig,`<b>P${i.position}</b><span>/${n.entries.length}</span>`),n.timeTrial||this.updateTower();let g="",v="flag";n.phase==="chequered"||i.finished?(g="CHEQUERED FLAG",v+=" show chequered"):i.yellow?(g="YELLOW \u2014 NO OVERTAKING",v+=" show yellow"):i.blue?(g="BLUE FLAG",v+=" show blue"):i.bwFlag&&n.wallTime-i.bwFlag<6?(g="TRACK LIMITS \u2014 FINAL WARNING",v+=" show bw"):i.pitState?(g=i.pitState==="stopped"?`PIT STOP ${Math.max(0,i.pitTimer).toFixed(1)}s`:"PIT LANE \u2014 80 KM/H",v+=" show pit"):i.pitRequested?(g="BOX THIS LAP",v+=" show pit"):n.phase==="grid"&&(g="FORMATION COMPLETE",v+=" show info"),_t(this.el.flag,g),un(this.el.flag,v),this.updateFeed();let M=r.p.compound;_t(this.el.compound,M.name[0]),sr(this.el.compound,"background",M.color),r.wheels.forEach((S,A)=>{sr(this.el["tf"+A],"background",LS(S.temp,M.tOpt,M.window)),sr(this.el["tf"+A],"transform",`scaleY(${(1-S.wear*.9).toFixed(2)})`),_t(this.el["tt"+A],Math.round(S.temp)+"\xB0"),_t(this.el["tw"+A],Math.round((1-S.wear)*100)+"%")});for(let S=0;S<2;S++){let A=r.brakeTemp[S];_t(this.el["bt"+S],Math.round(A)+"\xB0"),sr(this.el["bt"+S],"color",A>780?"#ff3b2f":A>600?"#ffb02e":A<150?"#38c6ff":"#e8ecef")}let _=(r.downforceF+r.downforceR)/9.81;_t(this.el.aDf,`${Math.round(_)} kg`);let w=r.downforceF/Math.max(1,r.downforceF+r.downforceR);if(sr(this.el.aBal,"left",(w*100).toFixed(1)+"%"),_t(this.el.aBalT,`F ${(w*100).toFixed(1)}%`),_t(this.el.aRide,`RH ${Math.round(r.rideHF*1e3)}/${Math.round(r.rideHR*1e3)} mm`),_t(this.el.aDrag,`${(r.drag/1e3).toFixed(2)} kN`),_t(this.el.aTow,`${Math.round(r.tow*100)}%`),_t(this.el.gLat,`LAT ${Math.abs(r.gLat).toFixed(2)}g`),_t(this.el.gLong,`LON ${r.gLong.toFixed(2)}g`),un(this.el.drs,"tag"+(r.drsOpen?" active":r.drsAvailable?" ready":i.drsEligible&&n.drsEnabled?" armed":"")),un(this.el.abs,"tag"+(r.opts.abs?r.absActive?" active-y":"":" off")),un(this.el.tc,"tag"+(!r.opts.tc&&!r.opts.esc?" off":r.tcActive||r.escActive?" active-y":"")),un(this.el.pitLim,"tag"+(i.pitState?" active-y":" hidden")),n.rules.fuel&&r.p.fuel0>0){let S=i.lap>0?(r.p.fuel0-r.fuel)/i.lap:null;_t(this.el.fuel,`${(r.fuel/.74).toFixed(1)} L${S>.05?` \xB7 ${(r.fuel/S).toFixed(1)} laps`:""}`)}else _t(this.el.fuel,"OFF");_t(this.el.bb,`${Math.round(r.p.bias*100)}%`),_t(this.el.camName,t.camera||""),_t(this.el.pen,i.penalties?`+${i.penalties}s PEN`:i.warnings?`TL ${Math.min(i.warnings,3)}/3`:"");let b=r.totalDamage();_t(this.el.dmg,b>.03?`DMG ${Math.round(b*100)}%`:""),_t(this.el.fps,a.showFps&&t.fps?`${t.fps} FPS \xB7 ${t.quality||""} ${t.res||100}%`:""),this.drawMap();let y="";n.phase==="grid"||n.phase==="lights"?y="Hold <kbd>S</kbd> brake + <kbd>W</kbd> throttle \xB7 release the brake when the lights go out":i.offExcursion&&(y="Four wheels off \u2014 rejoin safely"),this.el.hint._h!==y&&(this.el.hint._h=y,this.el.hint.innerHTML=y)}updateTower(){let e=this.race,t=this.el.towerList,n=e.order||e.entries;for(;this.towerRows.length<n.length;){let i=document.createElement("li");i.innerHTML='<span class="tw-pos"></span><i class="tw-col"></i><span class="tw-code"></span><span class="tw-tyre"></span><span class="tw-gap"></span>',t.appendChild(i),this.towerRows.push({li:i,p:i.children[0],c:i.children[1],code:i.children[2],tyre:i.children[3],gap:i.children[4]})}n.forEach((i,r)=>{let a=this.towerRows[r];_t(a.p,String(r+1)),sr(a.c,"background",i.color),_t(a.code,i.code);let o=Jn[i.compound];_t(a.tyre,o?o.name[0]:""),a.tyre._col!==i.compound&&(a.tyre._col=i.compound,a.tyre.style.borderColor=o?o.color:"#fff",a.tyre.style.color=o?o.color:"#fff");let l;if(r===0)l=i.finished?"FIN":"LEADER";else if(i.pitState)l="PIT";else{let c=n[r-1];c.lap>i.lap+(c.dist-i.dist>this.track.length?1:0)&&c.dist-i.dist>this.track.length?l="+1 LAP":l="+"+e.gapBetween(c,i).toFixed(1)}i.finished&&r>0&&(l=i.dnfTime?"DNF":"FIN"),_t(a.gap,l),un(a.li,(i.isPlayer?"me":"")+(e.bestLap&&e.bestLap.entry===i?" fl":"")+(i.penalties?" pen":""))})}updateFeed(){let e=this.race.messages,t=this.race.wallTime,i=e.filter(r=>t-r.t<6).slice(-4).map(r=>`<div class="msg ${r.type}">${r.text}</div>`).join("");this.el.feed._h!==i&&(this.el.feed._h=i,this.el.feed.innerHTML=i)}};var DS=typeof location<"u"&&/^https?:$/.test(location.protocol)&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);function Qo(s){return DS?s==="index"?"./":s:`${s}.html`}for(let s of document.querySelectorAll("a[data-page]"))s.setAttribute("href",Qo(s.dataset.page));var Bf=!1,Zh=!1,NS=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),rr=s=>(s&&performance.mark(`world: ${s}`),globalThis.scheduler?.yield?scheduler.yield():new Promise(e=>setTimeout(e,0))),ma=(s,e,t)=>s<e?e:s>t?t:s,FS=document.getElementById("loadBar"),Q0=document.getElementById("loadText");async function bs(s,e){performance.mark(`load: ${s}`),Q0.textContent=s,FS.style.transform=`scaleX(${e})`,await NS()}var ws=sa(),Ct=ws.settings,Rn=ws.event,Fn=Rn.mode,eg=Rn.trackId,el=Fn==="championship"?ws.championship:null;if(Fn==="championship"){if(!el||el.round>=el.tracks.length)throw location.href=Qo("events"),new Error("no championship");eg=el.tracks[el.round]}var fa=Gd(eg),mi=dh(ws.garage.carId),US=ws.garage.colors[mi.id]||{body:mi.color,accent:mi.accent},va=a0(),$h=Rn.time==="auto"||!_s[Rn.time]?fa.defaultTime:Rn.time,gi=En[Rn.weather]?Rn.weather:"dry",Ts=Rn.laps,Jh={...Rn.rules};Fn==="sprint"&&(Ts=Math.min(Ts,3));Fn==="endurance"&&(Ts=Math.max(Ts,10),Jh.tyreWear=!0,Jh.fuel=!0);Fn==="championship"&&(Ts=fa.laps);gi==="rain"&&va.compound!=="wet"&&(va.compound="wet");var tg={mode:Fn==="championship"?"grandprix":Fn,laps:Ts,rules:Jh,weather:gi,time:$h,assists:{abs:Ct.abs,tc:Ct.tc,esc:Ct.stability!==!1},profile:ws.profile,car:mi,setup:va,colors:US,opponents:Fn==="timetrial"?0:Rn.opponents,difficulty:Rn.difficulty,startPos:Fn==="championship"?"back":Rn.startPos,aiPace:Rn.aiPace||0,catchup:Rn.catchup||"off",handling:Ct.handling||"simulation",physics:Ct.physics||"simple",pitCompound:null},Rt,Le,at,ar,Dt,$t,Wn,or,lr=new Map,nl,_a,cr,ya,pa,fi=null,ga=null,pi=!1,Of=!1,Ii=!1,K0=!1,xa=0,OS={};async function BS(){document.getElementById("evTitle").textContent=`${fa.name} \xB7 ${fh[Fn].name}`,document.getElementById("evSub").textContent=`${mi.name} \xB7 ${Ts} lap${Ts>1?"s":""} \xB7 ${En[gi].name} \xB7 ${_s[$h].name}`,await bs("Surveying circuit\u2026",.1),Rt=new ph(fa),await bs("Gridding cars\u2026",.22),Le=new _h(Rt,tg);for(let a of Le.entries)a.posHist=[a.position],a._lapSeen=0;await bs("Lighting the scene\u2026",.35);let s=document.getElementById("scene");at=new Lh(s,{...Ct,time:$h,weather:gi,theme:fa.theme});let e=at.night,t=En[gi].wet>0;await bs("Building terrain, barriers and grandstands\u2026",.5);let n=at.qualityName;ar=await F0(at.scene,Rt,{theme:fa.theme,night:e,wet:t,quality:n,pause:rr}),await bs("Preparing cars\u2026",.7),await Nf(Le.entries.map(a=>a.car.id));for(let a of Le.entries){let o=Bh(a.car,{body:a.color,accent:a.accent},a.number,{rearWing:a.setup.rearWing,headlight:a.isPlayer&&(e||t)});o.root.rotation.order="YXZ",at.scene.add(o.root),lr.set(a,o)}await bs("Particles, skid marks and weather\u2026",.82);let i=Ct.particles!==!1;nl=new zh(at.scene,n==="low"?1500:4e3),_a=new da(at.scene,i?900:120),cr=new da(at.scene,i?400:80,!0),ya=t?new da(at.scene,i?1400:200):null,pa=t?new kh(at.scene,n==="low"?2500:n==="medium"?4e3:6e3):null,pa&&e&&(pa.lines.material.color.setHex(4871526),pa.lines.material.opacity=.35),ng(),Fn==="timetrial"&&Jh.ghost&&kS(),await bs("Calibrating controls\u2026",.94),Dt=new Vh(Rt,Ct),$t=new Hh(Ct),Wn=new Wh(Ct),or=new Xh(document.getElementById("hud"),Le,Ct),GS(),Z0(),window.addEventListener("resize",Z0),Dt.update(.016,Le.player.vehicle,zf(Le.player),lr.get(Le.player),{}),ig(0),at.applyEnv(),await rr("controls"),await zS(),window.__hr={race:Le,track:Rt,env:at,world:ar,rig:Dt,models:lr,hud:or,audio:Wn,input:$t,settings:Ct,fx:{skids:nl,smoke:_a,sparks:cr,spray:ya},buildCar:Bh,loadCarModels:Nf,tick:(a,o=1/60)=>{for(let l=0;l<a;l+=o)og(o)},sim:(a,o=1/60,l)=>{for(let c=0;c<a;c+=o)ag(o),l&&l(c)}},await bs("Ready",1),document.getElementById("loading").classList.add("done");let r=document.getElementById("btnStart");r.disabled=!1,r.innerHTML='Go to the grid <span class="arrow">\u2192</span>',Bf=!0,Zh=!0}async function zS(){let s=[];at.scene.traverse(o=>{o.visible||(s.push(o),o.visible=!0)});let e=[...lr.values()].find(o=>o!==lr.get(Le.player));e&&(e.mats.paint.transparent=!0,e.mats.paint.opacity=.55);let t=at.renderer,n=t.getRenderTarget();at.composer&&t.setRenderTarget(at.composer.readBuffer);let i;try{i=t.compileAsync(at.scene,Dt.camera)}catch{t.compile(at.scene,Dt.camera)}t.setRenderTarget(n);try{await i}catch{}await rr("shaders");let r=new Set;at.scene.traverse(o=>{for(let l of[].concat(o.material||[]))for(let c of["map","normalMap","roughnessMap","emissiveMap","alphaMap","metalnessMap"])l[c]?.isTexture&&r.add(l[c])});let a=0;for(let o of r)at.renderer.initTexture(o),++a%3===0&&await rr();if(await rr("textures"),at.composer){t.setRenderTarget(at.composer.readBuffer);let o=[];at.scene.traverse(u=>{(u.isMesh||u.isPoints||u.isLine)&&u.visible&&o.push(u)});let l=u=>u.geometry?.attributes?.position?.count||1,c=o.reduce((u,d)=>u+l(d),0),h=4;for(let u of o)u.visible=!1;t.render(at.scene,Dt.camera),t.setRenderTarget(n),await rr("render set-up"),t.setRenderTarget(at.composer.readBuffer);for(let u=0,d=0;u<h&&d<o.length;u++){let f=0,p=d;for(;p<o.length&&(f<c/h||u===h-1);)f+=l(o[p++]);for(let x=0;x<o.length;x++)o[x].visible=x>=d&&x<p;t.render(at.scene,Dt.camera),d=p,t.setRenderTarget(n),await rr(`scene slice ${u}`),t.setRenderTarget(at.composer.readBuffer)}for(let u of o)u.visible=!0;t.setRenderTarget(n)}at.render(Dt.camera,{}),e&&(e.mats.paint.transparent=!1,e.mats.paint.opacity=1);for(let o of s)o.visible=!1}function Z0(){Zh=!0;let s=window.innerWidth,e=window.innerHeight;at.resize(s,e,Dt.camera)}function zf(s){let e=s.vehicle,t=s.prev||e,n=Le.alpha,i=e.yaw-t.yaw;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),{x:t.x+(e.x-t.x)*n,y:t.y+(e.y-t.y)*n,z:t.z+(e.z-t.z)*n,yaw:t.yaw+i*n}}function ng(){if(Ct.racingLine==="off")return;let s=Rt.N,e=xh(Rt,Le.player.vehicle,.97),t=[],n=[],i=[],r=.45;for(let o=0;o<=s;o++){let l=o%s,c=(l+1)%s,h=Rt.lineX[c]-Rt.lineX[l],u=Rt.lineZ[c]-Rt.lineZ[l],d=Math.hypot(h,u)||1,f=u/d*r,p=-h/d*r,x=Rt.py[l]+.045;t.push(Rt.lineX[l]+f,x,Rt.lineZ[l]+p,Rt.lineX[l]-f,x,Rt.lineZ[l]-p);let m=e[(l+8)%s],g=e[l],v=m<g-.4,M=Ct.racingLine==="full"&&Math.abs(Rt.lineCurv[l])>.012&&!v,_;if(v?_=[1,.16,.12,.75]:M?_=[1,.78,.15,.6]:_=Ct.racingLine==="full"?[.2,.9,.45,.45]:[.2,.9,.45,0],n.push(..._,..._),o<s){let w=o*2;i.push(w,w+1,w+2,w+1,w+3,w+2)}}let a=new pt;a.setAttribute("position",new st(t,3)),a.setAttribute("color",new st(n,4)),a.setIndex(i),ga=new we(a,new Ut({vertexColors:!0,transparent:!0,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-4})),ga.renderOrder=2,at.scene.add(ga)}function kS(){let s=ws.ghosts[Xd(Rt.def.id,mi.id)];if(!s||!s.trace||s.trace.length<10)return;let e=Bh(mi,{body:"#9fe8ff",accent:"#ffffff"},ws.profile.number,{rearWing:va.rearWing});e.root.traverse(t=>{if(t.isMesh||t.isSprite){t.castShadow=!1;let n=Array.isArray(t.material)?t.material:[t.material];t.material=n.map(i=>{let r=i.clone();return r.transparent=!0,r.opacity=.28,r.depthWrite=!1,r}),t.material.length===1&&(t.material=t.material[0])}}),e.root.rotation.order="YXZ",at.scene.add(e.root),e.root.name="ghost",fi={model:e,trace:s.trace,time:s.time,k:0}}function HS(){if(!fi)return;let s=Le.player,e=Le.time-s.lapStart,t=fi.trace;if(s.lap===0&&s.nextLine===0){fi.model.root.visible=!1;return}e<fi.k&&fi.k>0&&(fi.k=0);let n=fi.k;for(;n<t.length-2&&t[n+1][0]<=e;)n++;if(e<t[0][0]||e>t[t.length-1][0]){fi.model.root.visible=!1;return}fi.k=n;let i=t[n],r=t[n+1],a=ma((e-i[0])/Math.max(.001,r[0]-i[0]),0,1),o=i[1]+(r[1]-i[1])*a,l=i[2]+(r[2]-i[2])*a,c=r[3]-i[3];c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2);let h=Rt.project(o,l,-1,{}),u=fi.model.root;u.visible=!0,u.position.set(o,h.y,l),u.rotation.y=i[3]+c*a}function GS(){let s=()=>Le.player.vehicle;$t.on("shiftUp",()=>{(!Ct.autoGears||s().p.ev)&&s().shift(1)}),$t.on("shiftDown",()=>{(!Ct.autoGears||s().p.ev)&&s().shift(-1)}),$t.on("camera",()=>{Dt.next(),Ct.camera=Dt.mode,tl()}),$t.on("pause",()=>qh()),$t.on("pit",()=>{let a=Le.player;Le.timeTrial||a.pitState||(a.pitRequested=!a.pitRequested,Le.message(a.pitRequested?"Box, box \u2014 pit this lap":"Pit request cancelled","info"))}),$t.on("reset",()=>{let a=Le.player;Le.phase==="green"&&!a.pitState&&!a.finished&&a.vehicle.speed<8&&Le.recoverCar(a)}),$t.on("drs",()=>{let a=s();a.drsAvailable&&(a.drsOpen=!a.drsOpen)}),$t.on("mute",()=>{let a=Wn.toggleMute();Le.message(a?"Audio muted":"Audio on","info")}),$t.on("tower",()=>document.getElementById("hud").classList.toggle("compact")),document.getElementById("btnStart").addEventListener("click",$0),document.addEventListener("keydown",a=>{!Ii&&Bf&&(a.code==="Enter"||a.code==="Space")&&document.getElementById("startCard").classList.contains("show")&&$0()}),document.getElementById("btnResume").addEventListener("click",()=>qh(!1)),document.getElementById("btnRestart").addEventListener("click",()=>location.reload()),document.getElementById("btnRetire").addEventListener("click",()=>{qh(!1),KS()}),document.getElementById("btnQuit").addEventListener("click",()=>{location.href=Qo("index")}),document.getElementById("btnResults").addEventListener("click",()=>{location.href=Qo("results")});let e=document.getElementById("pitCompound");e.innerHTML=Object.values(Jn).map(a=>`<option value="${a.id}">${a.name}</option>`).join(""),e.value=gi==="rain"?"wet":va.compound==="soft"?"medium":va.compound,tg.pitCompound=e.value,e.addEventListener("change",()=>{Le.cfg.pitCompound=e.value});let t=document.getElementById("pausePhysics");t.value=Ct.physics==="real"?"real":"simple",t.addEventListener("change",()=>{Ct.physics=t.value;let a=Le.player.vehicle;a.opts.arcade=t.value==="simple",a.arcadeDrift=0,tl()});let n=document.getElementById("pauseCam");n.value=Dt.mode,n.addEventListener("change",()=>{Dt.mode=n.value,Dt.init=!1,Ct.camera=Dt.mode,tl()});let i=document.getElementById("pauseLine");i.value=Ct.racingLine,i.addEventListener("change",()=>{Ct.racingLine=i.value,tl(),ga&&(at.scene.remove(ga),ga=null),ng()});for(let a of["abs","tc"]){let o=document.getElementById("pause_"+a);o.checked=Ct[a],o.addEventListener("change",()=>{Ct[a]=o.checked,Le.player.vehicle.opts[a]=o.checked,tl()})}document.getElementById("btnPit").addEventListener("click",()=>{let a=Le.player;!Le.timeTrial&&!a.pitState&&(a.pitRequested=!0,Le.message("Box, box \u2014 pit this lap","info")),qh(!1)})}function tl(){let s=sa();s.settings=Ct,Wd(s)}function $0(){Ii||!Bf||(Ii=!0,document.getElementById("hud").classList.add("live"),document.getElementById("startCard").classList.remove("show"),Wn.start(mi),jh=performance.now())}function qh(s){!Ii||Of||(pi=s===void 0?!pi:s,document.getElementById("pause").classList.toggle("show",pi),document.getElementById("pauseInfo").innerHTML=VS(),pi?Wn.suspend():(Wn.resume(),jh=performance.now()))}function VS(){let s=Le.player,e=s.vehicle;return`<div><span>Position</span><b>${Le.timeTrial?"\u2014":"P"+s.position}</b></div>
    <div><span>Lap</span><b>${Math.min(Le.laps,s.lap+1)} / ${Le.laps}</b></div>
    <div><span>Best lap</span><b>${Gn(s.bestLap)}</b></div>
    <div><span>Penalties</span><b>${s.penalties?"+"+s.penalties+"s":"None"}</b></div>
    <div><span>Track limits</span><b>${s.warnings} / 3</b></div>
    <div><span>Tyres</span><b>${Jn[s.compound].name} \xB7 ${Math.round((1-Math.max(...e.wheels.map(t=>t.wear)))*100)}%</b></div>`}var Yh=new F,Ff=0;function ig(s){let e=at.night,t=En[gi].wet>0;for(let n of Le.entries){let i=lr.get(n),r=n.vehicle,a=zf(n);i.root.position.set(a.x,a.y,a.z),i.root.rotation.y=a.yaw;let o=Math.cos(a.yaw-Rt.heading[r.q.i>=0?r.q.i:0]);i.root.rotation.x=-Math.atan(r.q.grade*o),i.root.visible=!0;let l=0;for(let h of r.events){if(h.type==="shift"&&h.dir>0&&!r.p.ev&&(l=1,n.isPlayer&&Wn.oneShot("pop",.6)),h.type==="wall"&&h.speed>2.5)WS(n,h.speed,h.x,h.z),n.isPlayer&&$t.rumble(Math.min(1,h.speed/12),.6,120+Math.min(300,h.speed*25));else if(h.type==="wall"&&h.scrape>5&&h.kind!=="tyres"&&Math.random()<.6){let u=Math.min(6,1+Math.round(h.scrape/8));for(let d=0;d<u;d++)cr.emit(h.x,r.y+.25,h.z,r.vx*.7+(Math.random()-.5)*3,Math.random()*2.5,r.vz*.7+(Math.random()-.5)*3,.14,.2+Math.random()*.3,1,1,.6,.22,0)}h.type==="shiftDenied"&&n.isPlayer&&Le.message("Downshift refused \u2014 over-rev protection","warn")}r.events.length=0,!r.p.ev&&r.limiter>.05&&(l=Math.max(l,.6)),!r.p.ev&&r.controls.throttle<.05&&r.rpm>r.p.engine.redline*.7&&Math.random()<.08&&(l=Math.max(l,.7),n.isPlayer&&Wn.oneShot("pop",.35));let c=il(a.x,a.z);i.setDetail(n.isPlayer||c<35?0:c<140?1:2),i.update(r,{night:e,wet:t,flame:l}),n.vehicle.ghost!==i._ghost&&(i._ghost=n.vehicle.ghost,i.mats.paint.transparent=i._ghost,i.mats.paint.opacity=i._ghost?.55:1)}}function WS(s,e,t,n){let i=s.vehicle.y+.4,r=Math.min(40,Math.round(e*2));for(let a=0;a<r;a++)cr.emit(t,i,n,(Math.random()-.5)*10+s.vehicle.vx*.4,Math.random()*6,(Math.random()-.5)*10+s.vehicle.vz*.4,.22,.25+Math.random()*.4,1,1,.55,.2,0);for(let a=0;a<6;a++)_a.emit(t,i,n,(Math.random()-.5)*2,1,(Math.random()-.5)*2,1.2,1.4,.35,.55,.55,.55,2.5);(s.isPlayer||il(t,n)<60)&&Wn.oneShot("impact",e),s.isPlayer&&(xa=Math.min(.5,e*.03))}function il(s,e){let t=Dt.camera.position;return Math.hypot(t.x-s,t.z-e)}var J0={[Mt.GRASS]:[.36,.34,.22],[Mt.GRAVEL]:[.62,.56,.45],[Mt.RUNOFF]:[.5,.5,.5]};function XS(s){let e=En[gi].wet>0,t=at.night?.2:En[gi].cloud>.7?.62:1;for(let n of Le.entries){let i=n.vehicle,r=il(i.x,i.z);if(r>220){for(let c=0;c<4;c++)nl.add(n.id+c,0,0,0,0,0,0);continue}let a=Math.sin(i.yaw),o=Math.cos(i.yaw),l=i.mass*9.81/4;for(let c=0;c<4;c++){let h=i.wheels[c],u=i.x+a*h.pF+o*h.pL,d=i.z+o*h.pF-a*h.pL,f=Math.sin(i.yaw+h.steer),p=Math.cos(i.yaw+h.steer),x=h.surface===Mt.GRASS||h.surface===Mt.GRAVEL,m=ma((h.slip-.92)*1.6,0,1)*ma(h.fz/l,.3,1.4),g=h.omega===0&&i.speed>3?1:0,v=Math.max(m,g)*(i.speed>2?1:0);x&&i.speed>2&&(v=Math.max(v,.35));let M=x?J0[h.surface]:[.03,.03,.035];if(nl.add(n.id+c,u,i.y,d,f,p,v*(e&&!x?.4:1),.3,M),!x&&!e&&h.slipV>4&&h.slip>1.15&&Math.random()<.55){let w=ma((h.slipV-4)/12,.1,.55);_a.emit(u,i.y+.3,d,i.vx*.25+(Math.random()-.5),.6+Math.random()*.6,i.vz*.25+(Math.random()-.5),1,1.6+Math.random(),w,.86*t,.86*t,.88*t,3.2)}let _=h.surface===Mt.GRAVEL;if(x&&i.speed>6&&Math.random()<(_?.45:.12)){let w=J0[h.surface];_a.emit(u,i.y+.2,d,i.vx*.3+(Math.random()-.5)*2,.6+Math.random()*.8,i.vz*.3+(Math.random()-.5)*2,.8,_?1.4:.9,_?.32:.16,w[0]*t,w[1]*t,w[2]*t,_?2.4:1.6)}if(ya&&!h.front&&i.speed>12&&r<160){let w=Math.min(3,Math.floor(i.speed/18));for(let b=0;b<w;b++)ya.emit(u-a*.4,i.y+.25,d-o*.4,i.vx*.55+(Math.random()-.5)*3,.6+Math.random()*1.6,i.vz*.55+(Math.random()-.5)*3,.9,.7+Math.random()*.5,.1,.82*t,.85*t,.9*t,3.2)}}if(i.bottoming>.5&&i.speed>40&&Math.random()<.5)for(let c=0;c<4;c++)cr.emit(i.x-a*1.2,i.y+.05,i.z-o*1.2,i.vx*.6+(Math.random()-.5)*4,Math.random()*3,i.vz*.6+(Math.random()-.5)*4,.16,.2+Math.random()*.25,1,1,.62,.25,0)}nl.flush()}function qS(){for(let s of Le.events)if(s.type==="light")Wn.oneShot("beep");else if(s.type==="go")Wn.oneShot("go"),or.showBanner("GO GO GO","go",1.4);else if(s.type==="contact"&&s.speed>1.5){(s.player||il(s.x,s.z)<80)&&Wn.oneShot("impact",s.speed);for(let e=0;e<Math.min(20,s.speed*2);e++)cr.emit(s.x,.4+Rt.py[Rt.project(s.x,s.z,-1,{}).i],s.z,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.2,.3,1,1,.6,.2,0);s.player&&(xa=Math.min(.45,s.speed*.03))}else if(s.type==="penalty"){xa=.5;let e=Le.player.penaltyLog.at(-1);or.showBanner(`+${e.seconds}s PENALTY<small>${e.reason}</small>`,"penalty",3)}else s.type==="bestLap"?or.showBanner(`PERSONAL BEST<small>${Gn(s.time)}</small>`,"best",2.5):s.type==="finish"&&YS();Le.events.length=0;for(let s of Le.entries)s.lap!==s._lapSeen&&(s._lapSeen=s.lap,s.posHist.push(s.position))}function YS(){let s=Le.player;or.showBanner(Le.timeTrial?`SESSION COMPLETE<small>Best ${Gn(s.bestLap)}</small>`:`P${s.position} \xB7 CHEQUERED FLAG`,"finish",6),Le.timeTrial&&(Le.done=!0)}function KS(){let s=Le.player;s.retired=!0,s.vehicle.retired=!0,Le.message("Retired from the session","warn");for(let e of Le.entries)e.finished||(e.finished=!0,e.finishTime=null,e.dnfTime=!0,Le.finishOrder.push(e));Le.done=!0}function ZS(){if(Of)return;Of=!0;let s=Le.player,e=Le.classification(),t=e.find(c=>c.isPlayer),n={date:Date.now(),mode:Fn,trackId:Rt.def.id,carId:mi.id,laps:Le.laps,weather:gi,time:$h,difficulty:Rn.difficulty,trackLength:Rt.length,classification:e.map(c=>({...c,penaltyLog:c.penaltyLog})),player:{pos:t.pos,startPos:s.startPos,laps:s.laps,bestLap:s.bestLap,topSpeed:s.topSpeed,maxG:s.maxG,penalties:s.penalties,penaltyLog:s.penaltyLog,warnings:s.warnings,pitStops:s.pitStops,retired:!!s.retired,telemetry:s.bestTelemetry||s.lastTrace||[],damage:s.vehicle.totalDamage(),tyreWear:s.vehicle.wheels.map(c=>c.wear),fuelLeft:s.vehicle.fuel/.74},lapChart:Le.entries.map(c=>({code:c.code,color:c.color,isPlayer:c.isPlayer,positions:c.posHist})),fastest:Le.bestLap?{code:Le.bestLap.entry.code,name:Le.bestLap.entry.name,time:Le.bestLap.time,isPlayer:Le.bestLap.entry.isPlayer}:null},i=sa(),r=i.profile;Le.timeTrial||(r.races++,t.pos===1&&!s.retired&&r.wins++,t.pos<=3&&!s.retired&&r.podiums++,s.startPos===1&&r.poles++,n.fastest&&n.fastest.isPlayer&&r.fastestLaps++),r.distance+=Math.max(0,s.dist)/1e3,r.penalties+=s.penaltyLog.length;let a=Xd(Rt.def.id,mi.id);if(s.bestLap&&(!r.records[a]||s.bestLap<r.records[a].time)&&(r.records[a]={time:s.bestLap,date:Date.now(),weather:gi},n.newRecord=!0),Le.timeTrial&&s.bestTelemetry&&s.bestLap&&(!i.ghosts[a]||s.bestLap<i.ghosts[a].time)&&(i.ghosts[a]={time:s.bestLap,trace:s.bestTelemetry.map(c=>[c[4],c[6],c[7],c[8]])}),r.history.unshift({date:Date.now(),mode:Fn,trackId:Rt.def.id,carId:mi.id,pos:t.pos,field:e.length,bestLap:s.bestLap,penalties:s.penalties,retired:!!s.retired}),r.history=r.history.slice(0,40),Fn==="championship"&&i.championship){let c=i.championship,h=[];e.forEach((u,d)=>{let f=u.retired||u.total==null?0:e0[d]||0;u.fastest&&d<10&&f>0&&(f+=1);let p=c.standings[u.code]||(c.standings[u.code]={name:u.name,code:u.code,color:u.color,isPlayer:u.isPlayer,points:0,wins:0,podiums:0});p.points+=f,d===0&&p.wins++,d<3&&p.podiums++,h.push({code:u.code,pts:f})}),c.results.push({trackId:Rt.def.id,awarded:h,pos:t.pos}),c.round++,n.championship={round:c.round,of:c.tracks.length,awarded:h}}i.lastResult=n,Wd(i);let o=document.getElementById("finish"),l=e.slice(0,10).map(c=>`<tr class="${c.isPlayer?"me":""}"><td>${c.pos}</td><td><i style="background:${c.color}"></i>${c.code}</td><td>${c.retired?"DNF":c.pos===1?Gn(c.total):typeof c.gap=="number"?"+"+c.gap.toFixed(3):c.gap||"DNF"}</td><td>${Gn(c.bestLap)}</td><td>${c.penalties?"+"+c.penalties+"s":""}</td></tr>`).join("");document.getElementById("finishTitle").textContent=s.retired?"RETIRED":Le.timeTrial?"SESSION COMPLETE":`P${t.pos}`,document.getElementById("finishSub").textContent=Le.timeTrial?`Best lap ${Gn(s.bestLap)}${n.newRecord?" \xB7 NEW RECORD":""}`:`${Rt.def.name} \xB7 ${Le.laps} lap${Le.laps>1?"s":""}${n.newRecord?" \xB7 NEW LAP RECORD":""}`,document.getElementById("finishTable").innerHTML=Le.timeTrial?s.laps.map(c=>`<tr><td>${c.n}</td><td>Lap</td><td>${Gn(c.time)}</td><td>${c.valid?"":"DELETED"}</td><td></td></tr>`).join(""):l,o.classList.add("show")}var jh=performance.now(),Kh=0,Uf=0,j0=0,sg=0;function rg(s){if(requestAnimationFrame(rg),!Le)return;let e=(s-jh)/1e3;if(jh=s,!Ii){if(!Zh)return;Zh=!1,e=0}Ii&&!pi&&document.visibilityState==="visible"&&(at.adapt(e*1e3,Ct.dynamicRes!==!1),at.downgraded&&!at._told&&Le.time>8&&at.dyn.shed.length>=2&&(at._told=!0,Le.message(`Holding 60 fps: ${at.dyn.shed.join(", ")} reduced. A lower preset in Settings gives a sharper picture on this graphics card.`,"info"))),og(ma(e,0,.05),s)}function ag(s){let e=Le.player.vehicle;if($t.update(s,e.speed),$t.analog&&$t.pad){let n=0,i=0,r=0;for(let o of e.wheels)o.surface===1?n++:o.surface>=2&&o.surface<=3&&i++,r=Math.max(r,o.slip||0);let a=Math.min(1,e.speed/30);n?$t.rumble(.25*a,.55*a,90):i?$t.rumble(.35*a,.2*a,90):r>1.25&&e.speed>4&&$t.rumble(0,Math.min(.5,(r-1.25)*.8),70)}let t=$t.raw;Le.update(s,(n,i,r)=>{X0(n,t,i,Ct,OS),(r.phase==="grid"||r.phase==="lights")&&t.throttle<.05&&(n.controls.brake=Math.max(n.controls.brake,1))}),Le.frame(s),qS(),sg+=s,Le.done&&!K0&&(K0=!0,setTimeout(ZS,Le.timeTrial?2500:1500))}function og(s,e=performance.now()){Kh+=s,Uf++,Kh>.5&&(j0=Math.round(Uf/Kh),Kh=0,Uf=0);let t=Le.player.vehicle;Ii&&!pi&&ag(s);let n=Le.player;ig(s),HS(),Ii&&!pi&&XS(s);let i=zf(n);Dt.update(s,t,i,lr.get(n),{lookBack:$t.lookBack,groundAt:ar.heightFn});let r=window.innerHeight/(2*Math.tan(di.degToRad(Dt.camera.fov)/2));pi||(_a.update(s,r),cr.update(s,r),ya&&ya.update(s,r)),pa&&!pi&&pa.update(s,Dt.camera.position,{x:t.vx,z:t.vz}),ar.update(sg),Yh.set(i.x,i.y,i.z),at.followShadow(Yh),Ff-=s,Ff<=0&&(Ff=.4,at.placeLamps(ar.lamps,Dt.camera.position));let a=Le.phase==="lights"?Le.lights:0;ar.startLights.forEach((l,c)=>{l.emissiveIntensity=c<a?6:0});for(let l of ar.marshals){let c=Le.sectorOf(l.s),h=Le.sectorYellow[c]>0,u=Le.phase==="green"&&Le.time<12,d=h?16765503:Le.phase==="chequered"?16777215:u?3727483:0;l._c!==d?(l._c=d,l.mat.emissive.setHex(d||0),l.mat.emissiveIntensity=d?Math.sin(e*.012)>0?2.5:1.2:0):d&&(l.mat.emissiveIntensity=Math.sin(e*.012)>0?2.5:1.2)}if(Ii&&!pi){let l=null,c=1/0;for(let d of Le.entries){if(d.isPlayer)continue;let f=il(d.vehicle.x,d.vehicle.z);f<c&&(c=f,l=d.vehicle)}let h=Dt.camera,u=Math.atan2(h.getWorldDirection(Yh).x,Yh.z);Wn.update(s,t,l,{x:h.position.x,z:h.position.z,yaw:u})}Ii&&or.update(pi?0:s,{camera:Dt.name,fps:j0,res:Math.round(at.scale*100),quality:at.qualityName}),xa=Math.max(0,xa-s*1.6);let o=Dt.mode==="chase"||Dt.mode==="far"||Dt.mode==="bonnet"||Dt.mode==="cockpit";at.render(Dt.camera,{speed:o?ma((t.speed-45)/45,0,1):0,flash:xa})}BS().then(()=>requestAnimationFrame(rg)).catch(s=>{console.error(s),Q0.textContent="Could not start the race: "+s.message,document.getElementById("startCard").classList.add("error")});})();
