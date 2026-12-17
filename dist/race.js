(()=>{var Ip=0,Wu=1,Lp=2;var Zs=1,xc=2,Kr=3,Ei=0,en=1,kt=2,on=0,xs=1,qn=2,Xu=3,qu=4,vc=5;var Yn=100,Dp=101,Np=102,Fp=103,Up=104,$s=200,Op=201,Bp=202,zp=203,Yu=204,Ku=205,bo=206,kp=207,wo=208,Hp=209,Gp=210,Vp=211,Wp=212,Xp=213,qp=214,zl=0,kl=1,Hl=2,Dr=3,Gl=4,Vl=5,Wl=6,Xl=7,Zu=0,Yp=1,Kp=2,Kn=0,$u=1,Ju=2,ju=3,To=4,Qu=5,ed=6,td=7,Ru="attached",Zp="detached",nd=300,Js=301,Zr=302,_c=303,yc=304,gn=1e3,cn=1001,Nr=1002,Nt=1003,Mc=1004;var js=1005;var Jt=1006,$r=1007;var Pn=1008;var _n=1009,id=1010,sd=1011,Jr=1012,Sc=1013,li=1014,zn=1015,Vt=1016,bc=1017,wc=1018,Ji=1020,rd=35902,ad=35899,od=1021,ld=1022,In=1023,Hi=1026,ci=1027,Tc=1028,Ec=1029,vs=1030,Ac=1031;var Rc=1033,Eo=33776,Ao=33777,Ro=33778,Co=33779,Cc=35840,Pc=35841,Ic=35842,Lc=35843,Dc=36196,Nc=37492,Fc=37496,Uc=37488,Oc=37489,Po=37490,Bc=37491,zc=37808,kc=37809,Hc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Kc=37817,Zc=37818,$c=37819,Jc=37820,jc=37821,Qc=36492,eh=36494,th=36495,nh=36283,ih=36284,Io=36285,sh=36286;var Us=2300,Os=2301,Ol=2302,Cu=2303,Pu=2400,Iu=2401,Lu=2402,$p=2500;var cd=0,Lo=1,jr=2,Jp=3200;var Do=0,jp=1,hi="",It="srgb",jt="srgb-linear",Ha="linear",wt="srgb";var Bl=7680;var Qp=519,em=512,tm=513,nm=514,hd=515,im=516,sm=517,ud=518,dd=519,fd=35044,ji=35048;var pd="300 es",Wn=2e3,Fr=2001;function ag(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function og(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ur(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rm(){let s=Ur("canvas");return s.style.display="block",s}var Of={},Or=null;function Ga(...s){let e="THREE."+s.shift();Or?Or("log",e,...s):console.log(e,...s)}function am(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ke(...s){s=am(s);let e="THREE."+s.shift();if(Or)Or("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function tt(...s){s=am(s);let e="THREE."+s.shift();if(Or)Or("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Fs(...s){let e=s.join(" ");e in Of||(Of[e]=!0,Ke(...s))}function om(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lm={[zl]:zl,[Hl]:Wl,[Gl]:Gl,[Dr]:Vl,[kl]:kl,[Wl]:Hl,[Xl]:Xl,[Vl]:Dr},Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Bf=1234567,Oa=Math.PI/180,Bs=180/Math.PI;function ui(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[s&255]+pn[s>>8&255]+pn[s>>16&255]+pn[s>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ct(s,e,t){return Math.max(e,Math.min(t,s))}function md(s,e){return(s%e+e)%e}function lg(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function cg(s,e,t){return s!==e?(t-s)/(e-s):0}function Ba(s,e,t){return(1-t)*s+t*e}function hg(s,e,t,n){return Ba(s,e,1-Math.exp(-t*n))}function ug(s,e=1){return e-Math.abs(md(s,e*2)-e)}function dg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function fg(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function pg(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mg(s,e){return s+Math.random()*(e-s)}function gg(s){return s*(.5-Math.random())}function xg(s){s!==void 0&&(Bf=s);let e=Bf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function vg(s){return s*Oa}function _g(s){return s*Bs}function yg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Mg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Sg(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rh(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xd(s,e){if(e.constructor===Float32Array)return s;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function vd(s,e){if(e.constructor===Float32Array)return s;let t=rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var di={DEG2RAD:Oa,RAD2DEG:Bs,generateUUID:ui,clamp:ct,euclideanModulo:md,mapLinear:lg,inverseLerp:cg,lerp:Ba,damp:hg,pingpong:ug,smoothstep:dg,smootherstep:fg,randInt:pg,randFloat:mg,randFloatSpread:gg,seededRandom:xg,degToRad:vg,radToDeg:_g,isPowerOfTwo:yg,ceilPowerOfTwo:Mg,floorPowerOfTwo:gd,setQuaternionFromProperEuler:Sg,normalize:vd,denormalize:xd},wd=class wd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wd.prototype.isVector2=!0;var ie=wd,xn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Td=class Td{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return eu.copy(this).projectOnVector(e),this.sub(eu)}reflect(e){return this.sub(eu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ct(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Td.prototype.isVector3=!0;var U=Td,eu=new U,zf=new xn,Ed=class Ed{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],v=i[1],M=i[4],y=i[7],w=i[2],b=i[5],_=i[8];return r[0]=a*x+o*v+l*w,r[3]=a*m+o*M+l*b,r[6]=a*g+o*y+l*_,r[1]=c*x+h*v+u*w,r[4]=c*m+h*M+u*b,r[7]=c*g+h*y+u*_,r[2]=d*x+f*v+p*w,r[5]=d*m+f*M+p*b,r[8]=d*g+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(o*n-i*a)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-o*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tu.makeScale(e,t)),this}rotate(e){return Fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tu.makeRotation(-e)),this}translate(e,t){return Fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ed.prototype.isMatrix3=!0;var st=Ed,tu=new st,kf=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hf=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bg(){let s={enabled:!0,workingColorSpace:jt,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===wt&&(i.r=ki(i.r),i.g=ki(i.g),i.b=ki(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===wt&&(i.r=Lr(i.r),i.g=Lr(i.g),i.b=Lr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Ha:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[jt]:{primaries:e,whitePoint:n,transfer:Ha,toXYZ:kf,fromXYZ:Hf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:kf,fromXYZ:Hf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),s}var ot=bg();function ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Lr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var pr,ql=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=Ur("canvas")),pr.width=e.width,pr.height=e.height;let i=pr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ki(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ki(t[n]/255)*255):t[n]=ki(t[n]);return{data:t,width:e.width,height:e.height}}else return Ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wg=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ui(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(nu(i[a].image)):r.push(nu(i[a]))}else r=nu(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function nu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ql.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ke("Texture: Unable to serialize Texture."),{})}var Tg=0,iu=new U,Qt=class s extends Mi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=cn,i=cn,r=Jt,a=Pn,o=In,l=_n,c=s.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=ui(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(iu).x}get height(){return this.source.getSize(iu).y}get depth(){return this.source.getSize(iu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==nd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gn:e.x=e.x-Math.floor(e.x);break;case cn:e.x=e.x<0?0:1;break;case Nr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gn:e.y=e.y-Math.floor(e.y);break;case cn:e.y=e.y<0?0:1;break;case Nr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=nd;Qt.DEFAULT_ANISOTROPY=1;var Ad=class Ad{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(f+1)/2,w=(g+1)/2,b=(h+d)/4,_=(u+x)/4,S=(p+m)/4;return M>y&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=_/n):y>w?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=_/r,i=S/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ct(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ad.prototype.isVector4=!0;var Et=Ad,Yl=class extends Mi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Qt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Va=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends Qt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var gc=class gc{constructor(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,m)}set(e,t,n,i,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/mr.setFromMatrixColumn(e,0).length(),r=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Ag)}lookAt(e,t,n){let i=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),as.crossVectors(n,Nn),as.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),as.crossVectors(n,Nn)),as.normalize(),ol.crossVectors(Nn,as),i[0]=as.x,i[4]=ol.x,i[8]=Nn.x,i[1]=as.y,i[5]=ol.y,i[9]=Nn.y,i[2]=as.z,i[6]=ol.z,i[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],v=n[3],M=n[7],y=n[11],w=n[15],b=i[0],_=i[4],S=i[8],A=i[12],R=i[1],D=i[5],F=i[9],G=i[13],C=i[2],P=i[6],N=i[10],k=i[14],X=i[3],B=i[7],W=i[11],$=i[15];return r[0]=a*b+o*R+l*C+c*X,r[4]=a*_+o*D+l*P+c*B,r[8]=a*S+o*F+l*N+c*W,r[12]=a*A+o*G+l*k+c*$,r[1]=h*b+u*R+d*C+f*X,r[5]=h*_+u*D+d*P+f*B,r[9]=h*S+u*F+d*N+f*W,r[13]=h*A+u*G+d*k+f*$,r[2]=p*b+x*R+m*C+g*X,r[6]=p*_+x*D+m*P+g*B,r[10]=p*S+x*F+m*N+g*W,r[14]=p*A+x*G+m*k+g*$,r[3]=v*b+M*R+y*C+w*X,r[7]=v*_+M*D+y*P+w*B,r[11]=v*S+M*F+y*N+w*W,r[15]=v*A+M*G+y*k+w*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*f-c*d,M=o*f-c*u,y=o*d-l*u,w=a*f-c*h,b=a*d-l*h,_=a*u-o*h;return t*(x*v-m*M+g*y)-n*(p*v-m*w+g*b)+i*(p*M-x*w+g*_)-r*(p*y-x*b+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*o-n*a,M=t*l-i*a,y=t*c-r*a,w=n*l-i*o,b=n*c-r*o,_=i*c-r*l,S=h*x-u*p,A=h*m-d*p,R=h*g-f*p,D=u*m-d*x,F=u*g-f*x,G=d*g-f*m,C=v*G-M*F+y*D+w*R-b*A+_*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=(o*G-l*F+c*D)*P,e[1]=(i*F-n*G-r*D)*P,e[2]=(x*_-m*b+g*w)*P,e[3]=(d*b-u*_-f*w)*P,e[4]=(l*R-a*G-c*A)*P,e[5]=(t*G-i*R+r*A)*P,e[6]=(m*y-p*_-g*M)*P,e[7]=(h*_-d*y+f*M)*P,e[8]=(a*F-o*R+c*S)*P,e[9]=(n*R-t*F-r*S)*P,e[10]=(p*b-x*y+g*v)*P,e[11]=(u*y-h*b-f*v)*P,e[12]=(o*A-a*D-l*S)*P,e[13]=(t*D-n*A+i*S)*P,e[14]=(x*M-p*w-m*v)*P,e[15]=(h*w-u*M+d*v)*P,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,y=l*u,w=n.x,b=n.y,_=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+y)*w,i[2]=(p-M)*w,i[3]=0,i[4]=(f-y)*b,i[5]=(1-(d+g))*b,i[6]=(m+v)*b,i[7]=0,i[8]=(p+M)*_,i[9]=(m-v)*_,i[10]=(1-(d+x))*_,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(i[0],i[1],i[2]).length(),o=mr.set(i[4],i[5],i[6]).length(),l=mr.set(i[8],i[9],i[10]).length();r<0&&(a=-a),ni.copy(this);let c=1/a,h=1/o,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Wn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Fr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=Wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Wn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===Fr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};gc.prototype.isMatrix4=!0;var $e=gc,mr=new U,ni=new $e,Eg=new U(0,0,0),Ag=new U(1,1,1),as=new U,ol=new U,Nn=new U,Gf=new $e,Vf=new xn,Gi=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vf.setFromEuler(this),this.setFromQuaternion(Vf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gi.DEFAULT_ORDER="XYZ";var Wa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Rg=0,Wf=new U,gr=new xn,Di=new $e,ll=new U,wa=new U,Cg=new U,Pg=new xn,Xf=new U(1,0,0),qf=new U(0,1,0),Yf=new U(0,0,1),Kf={type:"added"},Ig={type:"removed"},xr={type:"childadded",child:null},su={type:"childremoved",child:null},Ot=class s extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new Gi,n=new xn,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $e},normalMatrix:{value:new st}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.multiply(gr),this}rotateOnWorldAxis(e,t){return gr.setFromAxisAngle(e,t),this.quaternion.premultiply(gr),this}rotateX(e){return this.rotateOnAxis(Xf,e)}rotateY(e){return this.rotateOnAxis(qf,e)}rotateZ(e){return this.rotateOnAxis(Yf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xf,e)}translateY(e){return this.translateOnAxis(qf,e)}translateZ(e){return this.translateOnAxis(Yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ll.copy(e):ll.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(wa,ll,this.up):Di.lookAt(ll,wa,this.up),this.quaternion.setFromRotationMatrix(Di),i&&(Di.extractRotation(i.matrixWorld),gr.setFromRotationMatrix(Di),this.quaternion.premultiply(gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kf),xr.child=e,this.dispatchEvent(xr),xr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ig),su.child=e,this.dispatchEvent(su),su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Cg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Pg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ot.DEFAULT_UP=new U(0,1,0);Ot.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ot.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ft=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ft;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},cl={h:0,s:0,l:0};function ru(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var De=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=md(e,1),t=ct(t,0,1),n=ct(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ru(a,r,e+1/3),this.g=ru(a,r,e),this.b=ru(a,r,e-1/3)}return ot.colorSpaceToWorking(this,i),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&Ke("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ke("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return ot.workingToColorSpace(mn.copy(this),e),Math.round(ct(mn.r*255,0,255))*65536+Math.round(ct(mn.g*255,0,255))*256+Math.round(ct(mn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(mn.copy(this),t);let n=mn.r,i=mn.g,r=mn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(mn.copy(this),t),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=It){ot.workingToColorSpace(mn.copy(this),e);let t=mn.r,n=mn.g,i=mn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(cl);let n=Ba(os.h,cl.h,t),i=Ba(os.s,cl.s,t),r=Ba(os.l,cl.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},mn=new De;De.NAMES=cm;var Xa=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var zs=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gi,this.environmentIntensity=1,this.environmentRotation=new Gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ii=new U,Ni=new U,au=new U,Fi=new U,vr=new U,_r=new U,Zf=new U,ou=new U,lu=new U,cu=new U,hu=new Et,uu=new Et,du=new Et,zi=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),ii.subVectors(e,t),i.cross(ii);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){ii.subVectors(i,t),Ni.subVectors(n,t),au.subVectors(e,t);let a=ii.dot(ii),o=ii.dot(Ni),l=ii.dot(au),c=Ni.dot(Ni),h=Ni.dot(au),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return hu.setScalar(0),uu.setScalar(0),du.setScalar(0),hu.fromBufferAttribute(e,t),uu.fromBufferAttribute(e,n),du.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(hu,r.x),a.addScaledVector(uu,r.y),a.addScaledVector(du,r.z),a}static isFrontFacing(e,t,n,i){return ii.subVectors(n,t),Ni.subVectors(e,t),ii.cross(Ni).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ii.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),ii.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;vr.subVectors(i,n),_r.subVectors(r,n),ou.subVectors(e,n);let l=vr.dot(ou),c=_r.dot(ou);if(l<=0&&c<=0)return t.copy(n);lu.subVectors(e,i);let h=vr.dot(lu),u=_r.dot(lu);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(vr,a);cu.subVectors(e,r);let f=vr.dot(cu),p=_r.dot(cu);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_r,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Zf.subVectors(r,i),o=(u-h)/(u-h+(f-p)),t.copy(i).addScaledVector(Zf,o);let g=1/(m+x+d);return a=x*g,o=d*g,t.copy(n).addScaledVector(vr,a).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,si):si.fromBufferAttribute(r,a),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),hl.copy(n.boundingBox)),hl.applyMatrix4(e.matrixWorld),this.union(hl)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ta),ul.subVectors(this.max,Ta),yr.subVectors(e.a,Ta),Mr.subVectors(e.b,Ta),Sr.subVectors(e.c,Ta),ls.subVectors(Mr,yr),cs.subVectors(Sr,Mr),Ps.subVectors(yr,Sr);let t=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Ps.z,Ps.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Ps.z,0,-Ps.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Ps.y,Ps.x,0];return!fu(t,yr,Mr,Sr,ul)||(t=[1,0,0,0,1,0,0,0,1],!fu(t,yr,Mr,Sr,ul))?!1:(dl.crossVectors(ls,cs),t=[dl.x,dl.y,dl.z],fu(t,yr,Mr,Sr,ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ui[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ui[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ui[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ui[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ui[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ui[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ui[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ui[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ui),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ui=[new U,new U,new U,new U,new U,new U,new U,new U],si=new U,hl=new wn,yr=new U,Mr=new U,Sr=new U,ls=new U,cs=new U,Ps=new U,Ta=new U,ul=new U,dl=new U,Is=new U;function fu(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Is.fromArray(s,r);let o=i.x*Math.abs(Is.x)+i.y*Math.abs(Is.y)+i.z*Math.abs(Is.z),l=e.dot(Is),c=t.dot(Is),h=n.dot(Is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yt=new U,fl=new ie,Dg=0,pt=class extends Mi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)fl.fromBufferAttribute(this,t),fl.applyMatrix3(e),this.setXY(t,fl.x,fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vd(e,this.array)}};var qa=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ya=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var it=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ng=new wn,Ea=new U,pu=new U,Rn=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ng.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ea.subVectors(e,this.center);let t=Ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Ea,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ea.copy(e.center).add(pu)),this.expandByPoint(Ea.copy(e.center).sub(pu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fg=0,Vn=new $e,mu=new Ot,br=new U,Fn=new wn,Aa=new wn,an=new U,dt=class s extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ag(e)?Ya:qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return mu.lookAt(e),mu.updateMatrix(),this.applyMatrix4(mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new it(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Aa.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Fn.min,Aa.min),Fn.expandByPoint(an),an.addVectors(Fn.max,Aa.max),Fn.expandByPoint(an)):(Fn.expandByPoint(Aa.min),Fn.expandByPoint(Aa.max))}Fn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)an.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(an));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)an.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),an.add(br)),i=Math.max(i,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new U,l[A]=new U;let h=new U,u=new U,d=new U,f=new ie,p=new ie,x=new ie,m=new U,g=new U;function v(A,R,D){c[A]=c[R]=c[D]=1,h.fromBufferAttribute(n,A),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[A].add(m),o[R].add(m),o[D].add(m),l[A].add(g),l[R].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,R=M.length;A<R;++A){let D=M[A],F=D.start,G=D.count;for(let C=F,P=F+G;C<P;C+=3)v(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new U,w=new U,b=new U,_=new U;function S(A){b.fromBufferAttribute(i,A),_.copy(b);let R=o[A];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(_,R);let F=w.dot(l[A])<0?-1:1;a.setXYZW(A,y.x,y.y,y.z,F)}for(let A=0,R=n.count;A<R;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new pt(d,h,u)}if(this.index===null)return Ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vi=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=fd,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$f(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $f(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ui()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var bn=new U,Si=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?rh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyMatrix4(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.applyNormalMatrix(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bn.fromBufferAttribute(this,t),bn.transformDirection(e),this.setXYZ(t,bn.x,bn.y,bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ga("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ga("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):xd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vd(e,this.data.array)}},gu=new U,Ug=new U,Og=new st,ri=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=gu.subVectors(n,t).cross(Ug.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(gu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Og.getNormalMatrix(e),i=this.coplanarPoint(gu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Bg=0,vn=class extends Mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=xs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Ku,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bl,this.stencilZFail=Bl,this.stencilZPass=Bl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ke(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){Ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ie().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ks=class extends vn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wr,Ra=new U,Tr=new U,Er=new U,Ar=new ie,Ca=new ie,hm=new $e,pl=new U,Pa=new U,ml=new U,Jf=new ie,xu=new ie,jf=new ie,kr=class extends Ot{constructor(e=new ks){if(super(),this.isSprite=!0,this.type="Sprite",wr===void 0){wr=new dt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vi(t,5);wr.setIndex([0,1,2,0,2,3]),wr.setAttribute("position",new Si(n,3,0,!1)),wr.setAttribute("uv",new Si(n,2,3,!1))}this.geometry=wr,this.material=e,this.center=new ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),hm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Er.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;gl(pl.set(-.5,-.5,0),Er,a,Tr,i,r),gl(Pa.set(.5,-.5,0),Er,a,Tr,i,r),gl(ml.set(.5,.5,0),Er,a,Tr,i,r),Jf.set(0,0),xu.set(1,0),jf.set(1,1);let o=e.ray.intersectTriangle(pl,Pa,ml,!1,Ra);if(o===null&&(gl(Pa.set(-.5,.5,0),Er,a,Tr,i,r),xu.set(0,1),o=e.ray.intersectTriangle(pl,ml,Pa,!1,Ra),o===null))return;let l=e.ray.origin.distanceTo(Ra);l<e.near||l>e.far||t.push({distance:l,point:Ra.clone(),uv:zi.getInterpolation(Ra,pl,Pa,ml,Jf,xu,jf,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function gl(s,e,t,n,i,r){Ar.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Ca.x=r*Ar.x-i*Ar.y,Ca.y=i*Ar.x+r*Ar.y):Ca.copy(Ar),s.copy(e),s.x+=Ca.x,s.y+=Ca.y,s.applyMatrix4(hm)}var Oi=new U,vu=new U,xl=new U,vl=new U,Hs=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){vu.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),vl.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(xl),o=vl.dot(this.direction),l=-vl.dot(xl),c=vl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(vu).addScaledVector(xl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),i=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,x=t.y-a.y,m=t.z-a.z,g=n.x-a.x,v=n.y-a.y,M=n.z-a.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),_,S,A,R,D,F,G,C,P,N,k,X;if(y>=w&&y>=b?(A=l,F=u,P=p,X=g,l>=0?(_=c,S=h,R=d,D=f,G=x,C=m,N=v,k=M):(_=h,S=c,R=f,D=d,G=m,C=x,N=M,k=v)):w>=b?(A=c,F=d,P=x,X=v,c>=0?(_=h,S=l,R=f,D=u,G=m,C=p,N=M,k=g):(_=l,S=h,R=u,D=f,G=p,C=m,N=g,k=M)):(A=h,F=f,P=m,X=M,h>=0?(_=l,S=c,R=u,D=d,G=p,C=x,N=g,k=v):(_=c,S=l,R=d,D=u,G=x,C=p,N=v,k=g)),A===0)return null;let B=_/A,W=S/A,$=1/A,xe=R-B*F,se=D-W*F,V=G-B*P,ce=C-W*P,re=N-B*X,oe=k-W*X,ne=re*ce-oe*V,_e=xe*oe-se*re,Ne=V*se-ce*xe;if(i){if(ne<0||_e<0||Ne<0)return null}else if((ne<0||_e<0||Ne<0)&&(ne>0||_e>0||Ne>0))return null;let ue=ne+_e+Ne;if(ue===0)return null;let Se=$*(ne*F+_e*P+Ne*X);return(ue>0?Se<0:Se>0)?null:this.at(Se/ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class extends vn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new $e,Ls=new Hs,_l=new Rn,ep=new U,yl=new U,Ml=new U,Sl=new U,_u=new U,bl=new U,tp=new U,wl=new U,Ee=class extends Ot{constructor(e=new dt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){bl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(_u.fromBufferAttribute(u,e),a?bl.addScaledVector(_u,h):bl.addScaledVector(_u.sub(t),h))}t.add(bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_l.copy(n.boundingSphere),_l.applyMatrix4(r),Ls.copy(e.ray).recast(e.near),!(_l.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(_l,ep)===null||Ls.origin.distanceToSquared(ep)>(e.far-e.near)**2))&&(Qf.copy(r).invert(),Ls.copy(e.ray).applyMatrix4(Qf),!(n.boundingBox!==null&&Ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ls)))}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);i=Tl(this,g,e,n,c,h,u,b,_,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),y=o.getX(m+2);i=Tl(this,a,e,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,w=M;y<w;y+=3){let b=y,_=y+1,S=y+2;i=Tl(this,g,e,n,c,h,u,b,_,S),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,y=m+2;i=Tl(this,a,e,n,c,h,u,v,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function zg(s,e,t,n,i,r,a,o){let l;if(e.side===en?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,e.side===Ei,o),l===null)return null;wl.copy(o),wl.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(wl);return c<t.near||c>t.far?null:{distance:c,point:wl.clone(),object:s}}function Tl(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,yl),s.getVertexPosition(l,Ml),s.getVertexPosition(c,Sl);let h=zg(s,e,t,n,yl,Ml,Sl,tp);if(h){let u=new U;zi.getBarycoord(tp,yl,Ml,Sl,u),i&&(h.uv=zi.getInterpolatedAttribute(i,o,l,c,u,new ie)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,u,new ie)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};zi.getNormal(yl,Ml,Sl,d.normal),h.face=d,h.barycoord=u}return h}var Ia=new Et,np=new Et,ip=new Et,kg=new Et,sp=new $e,El=new U,yu=new Rn,rp=new $e,Mu=new Hs,Ka=class extends Ee{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingBox.expandByPoint(El)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,El),this.boundingSphere.expandByPoint(El)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yu.copy(this.boundingSphere),yu.applyMatrix4(i),e.ray.intersectsSphere(yu)!==!1&&(rp.copy(i).invert(),Mu.copy(e.ray).applyMatrix4(rp),!(this.boundingBox!==null&&Mu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Mu)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Et,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;np.fromBufferAttribute(i.attributes.skinIndex,e),ip.fromBufferAttribute(i.attributes.skinWeight,e),t.isVector4?(Ia.copy(t),t.set(0,0,0,0)):(Ia.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ia.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=ip.getComponent(r);if(a!==0){let o=np.getComponent(r);sp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(kg.copy(Ia).applyMatrix4(sp),a)}}return t.isVector4&&(t.w=Ia.w),t.applyMatrix4(this.bindMatrixInverse)}},Hr=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},bi=class extends Qt{constructor(e=null,t=1,n=1,i,r,a,o,l,c=Nt,h=Nt,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ap=new $e,Hg=new $e,Za=class s{constructor(e=[],t=[]){this.uuid=ui(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Hg;ap.multiplyMatrices(o,t[r]),ap.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new bi(t,e,e,In,zn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],a=t[r];a===void 0&&(Ke("Skeleton: No bone found with UUID:",r),a=new Hr),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let a=t[i];e.bones.push(a.uuid);let o=n[i];e.boneInverses.push(o.toArray())}return e}},Wi=class extends pt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new $e,op=new $e,Al=[],lp=new wn,Gg=new $e,La=new Ee,Da=new Rn,ai=class extends Ee{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),lp.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(lp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Da.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Da)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(n),e.ray.intersectsSphere(Da)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Rr),op.multiplyMatrices(n,Rr),La.matrixWorld=op,La.raycast(e,Al);for(let a=0,o=Al.length;a<o;a++){let l=Al[a];l.instanceId=r,l.object=this,t.push(l)}Al.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new bi(new Float32Array(i*this.count),i,this.count,Tc,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new Rn,Vg=new ie(.5,.5),Rl=new U,ds=class{constructor(e=new ri,t=new ri,n=new ri,i=new ri,r=new ri,a=new ri){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],y=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,g-p,w-v).normalize(),i[1].setComponents(c+a,f+h,g+p,w+v).normalize(),i[2].setComponents(c+o,f+u,g+x,w+M).normalize(),i[3].setComponents(c-o,f-u,g-x,w-M).normalize(),n)i[4].setComponents(l,d,m,y).normalize(),i[5].setComponents(c-l,f-d,g-m,w-y).normalize();else if(i[4].setComponents(c-l,f-d,g-m,w-y).normalize(),t===Wn)i[5].setComponents(c+l,f+d,g+m,w+y).normalize();else if(t===Fr)i[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(e){Ds.center.set(0,0,0);let t=Vg.distanceTo(e.center);return Ds.radius=.7071067811865476+t,Ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Rl.x=i.normal.x>0?e.max.x:e.min.x,Rl.y=i.normal.y>0?e.max.y:e.min.y,Rl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cp=new $e,Zl=class s{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];cp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ds),n[i].setFromProjectionMatrix(cp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ds),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var fs=class extends vn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},$l=new U,Jl=new U,hp=new $e,Na=new Hs,Cl=new Rn,Su=new U,up=new U,Gs=class extends Ot{constructor(e=new dt,t=new fs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)$l.fromBufferAttribute(t,i-1),Jl.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=$l.distanceTo(Jl);e.setAttribute("lineDistance",new it(n,1))}else Ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cl.copy(n.boundingSphere),Cl.applyMatrix4(i),Cl.radius+=r,e.ray.intersectsSphere(Cl)===!1)return;hp.copy(i).invert(),Na.copy(e.ray).applyMatrix4(hp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=Pl(this,e,Na,l,g,v,x);M&&t.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Pl(this,e,Na,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Pl(this,e,Na,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Pl(this,e,Na,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pl(s,e,t,n,i,r,a){let o=s.geometry.attributes.position;if($l.fromBufferAttribute(o,i),Jl.fromBufferAttribute(o,r),t.distanceSqToSegment($l,Jl,Su,up)>n)return;Su.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Su);if(!(c<e.near||c>e.far))return{distance:c,point:up.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var dp=new U,fp=new U,Vs=class extends Gs{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)dp.fromBufferAttribute(t,i),fp.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dp.distanceTo(fp);e.setAttribute("lineDistance",new it(n,1))}else Ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},$a=class extends Gs{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Gr=class extends vn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pp=new $e,Du=new Hs,Il=new Rn,Ll=new U,Ws=class extends Ot{constructor(e=new dt,t=new Gr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Il.copy(n.boundingSphere),Il.applyMatrix4(i),Il.radius+=r,e.ray.intersectsSphere(Il)===!1)return;pp.copy(i).invert(),Du.copy(e.ray).applyMatrix4(pp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Ll.fromBufferAttribute(u,m),mp(Ll,m,l,i,e,t,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Ll.fromBufferAttribute(u,p),mp(Ll,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mp(s,e,t,n,i,r,a){let o=Du.distanceSqToPoint(s);if(o<t){let l=new U;Du.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ja=class extends Qt{constructor(e=[],t=Js,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ja=class extends Qt{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Qt{constructor(e,t,n=li,i,r,a,o=Nt,l=Nt,c,h=Hi,u=1){if(h!==Hi&&h!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends oi{constructor(e,t=li,n=Js,i,r,a=Nt,o=Nt,l,c=Hi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},eo=class extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vt=class s extends dt{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,i,a,2),p("x","z","y",1,-1,e,n,-t,i,a,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2));function p(x,m,g,v,M,y,w,b,_,S,A){let R=y/_,D=w/S,F=y/2,G=w/2,C=b/2,P=_+1,N=S+1,k=0,X=0,B=new U;for(let W=0;W<N;W++){let $=W*D-G;for(let xe=0;xe<P;xe++){let se=xe*R-F;B[x]=se*v,B[m]=$*M,B[g]=C,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(xe/_),u.push(1-W/S),k+=1}}for(let W=0;W<S;W++)for(let $=0;$<_;$++){let xe=d+$+P*W,se=d+$+P*(W+1),V=d+($+1)+P*(W+1),ce=d+($+1)+P*W;l.push(xe,se,ce),l.push(se,V,ce),X+=6}o.addGroup(f,X,A),f+=X,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var wi=class s extends dt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new U,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("normal",new it(o,3)),this.setAttribute("uv",new it(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Un=class s extends dt{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;v(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new it(u,3)),this.setAttribute("normal",new it(d,3)),this.setAttribute("uv",new it(f,2));function v(){let y=new U,w=new U,b=0,_=(t-e)/n;for(let S=0;S<=r;S++){let A=[],R=S/r,D=R*(t-e)+e;for(let F=0;F<=i;F++){let G=F/i,C=G*l+o,P=Math.sin(C),N=Math.cos(C);w.x=D*P,w.y=-R*n+m,w.z=D*N,u.push(w.x,w.y,w.z),y.set(P,_,N).normalize(),d.push(y.x,y.y,y.z),f.push(G,1-R),A.push(p++)}x.push(A)}for(let S=0;S<i;S++)for(let A=0;A<r;A++){let R=x[A][S],D=x[A+1][S],F=x[A+1][S+1],G=x[A][S+1];(e>0||A!==0)&&(h.push(R,D,G),b+=3),(t>0||A!==r-1)&&(h.push(D,F,G),b+=3)}c.addGroup(g,b,0),g+=b}function M(y){let w=p,b=new ie,_=new U,S=0,A=y===!0?e:t,R=y===!0?1:-1;for(let F=1;F<=i;F++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let F=0;F<=i;F++){let C=F/i*l+o,P=Math.cos(C),N=Math.sin(C);_.x=A*N,_.y=m*R,_.z=A*P,u.push(_.x,_.y,_.z),d.push(0,R,0),b.x=P*.5+.5,b.y=N*.5*R+.5,f.push(b.x,b.y),p++}for(let F=0;F<i;F++){let G=w+F,C=D+F;y===!0?h.push(C,C+1,G):h.push(C+1,C,G),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},to=class s extends Un{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jl=class s extends dt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new it(r,3)),this.setAttribute("normal",new it(r.slice(),3)),this.setAttribute("uv",new it(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new U,y=new U,w=new U;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],y),f(t[b+2],w),l(M,y,w,v)}function l(v,M,y,w){let b=w+1,_=[];for(let S=0;S<=b;S++){_[S]=[];let A=v.clone().lerp(y,S/b),R=M.clone().lerp(y,S/b),D=b-S;for(let F=0;F<=D;F++)F===0&&S===b?_[S][F]=A:_[S][F]=A.clone().lerp(R,F/D)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let R=Math.floor(A/2);A%2===0?(d(_[S][R+1]),d(_[S+1][R]),d(_[S][R])):(d(_[S][R+1]),d(_[S+1][R+1]),d(_[S+1][R]))}}function c(v){let M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new U;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(y,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],y=a[v+2],w=a[v+4],b=Math.max(M,y,w),_=Math.min(M,y,w);b>.9&&_<.1&&(M<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let y=v*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function p(){let v=new U,M=new U,y=new U,w=new U,b=new ie,_=new ie,S=new ie;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),b.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(v).add(M).add(y).divideScalar(3);let D=m(w);x(b,R+0,v,D),x(_,R+2,M,D),x(S,R+4,y,D)}}function x(v,M,y,w){w<0&&v.x===1&&(a[M]=v.x-1),y.x===0&&y.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ke("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new ie:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],a=[],o=new U,l=new $e;for(let f=0;f<=e;f++){let p=f/e;i[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ct(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(ct(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends On{constructor(e=0,t=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ie){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ql=class extends Vr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _d(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var gp=new U,xp=new U,bu=new _d,wu=new _d,Tu=new _d,ec=class extends On{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(xp.subVectors(i[0],i[1]).add(i[0]),c=xp);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(gp.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=gp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),bu.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),wu.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Tu.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),wu.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Tu.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(bu.calc(l),wu.calc(l),Tu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vp(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,l=s*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*s+t}function Wg(s,e){let t=1-s;return t*t*e}function Xg(s,e){return 2*(1-s)*s*e}function qg(s,e){return s*s*e}function za(s,e,t,n){return Wg(s,e)+Xg(s,t)+qg(s,n)}function Yg(s,e){let t=1-s;return t*t*t*e}function Kg(s,e){let t=1-s;return 3*t*t*s*e}function Zg(s,e){return 3*(1-s)*s*s*e}function $g(s,e){return s*s*s*e}function ka(s,e,t,n,i){return Yg(s,e)+Kg(s,t)+Zg(s,n)+$g(s,i)}var no=class extends On{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,i.x,r.x,a.x,o.x),ka(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},tc=class extends On{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ka(e,i.x,r.x,a.x,o.x),ka(e,i.y,r.y,a.y,o.y),ka(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},io=class extends On{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nc=class extends On{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},so=class extends On{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(za(e,i.x,r.x,a.x),za(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends On{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(za(e,i.x,r.x,a.x),za(e,i.y,r.y,a.y),za(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ro=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(vp(o,l.x,c.x,h.x,u.x),vp(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ie().fromArray(i))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:Ql,CatmullRomCurve3:ec,CubicBezierCurve:no,CubicBezierCurve3:tc,EllipseCurve:Vr,LineCurve:io,LineCurve3:nc,QuadraticBezierCurve:so,QuadraticBezierCurve3:ic,SplineCurve:ro}),sc=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Nu[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ao=class extends sc{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new io(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new so(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new no(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ro(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new Vr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Wr=class extends ao{constructor(e){super(e),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ao().fromJSON(i))}return this}};function Jg(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=um(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nx(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let d=t;d<i;d+=t){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return oo(r,a,t,o,l,c,0),a}function um(s,e,t,n,i){let r;if(i===fx(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=_p(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=_p(a/n|0,s[a],s[a+1],r);return r&&Xr(r,r.next)&&(co(r),r=r.next),r}function Xs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Xr(t,t.next)||Gt(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(s,e,t,n,i,r,a){if(!s)return;!a&&r&&ox(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Qg(s,n,i,r):jg(s)){e.push(l.i,s.i,c.i),co(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=ex(Xs(s),e),oo(s,e,t,n,i,r,2)):a===2&&tx(s,e,t,n,i,r):oo(Xs(s),e,t,n,i,r,1);break}}}function jg(s){let e=s.prev,t=s,n=s.next;if(Gt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Fa(i,o,r,l,a,c,p.x,p.y)&&Gt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Qg(s,e,t,n){let i=s.prev,r=s,a=s.next;if(Gt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Fu(f,p,e,t,n),v=Fu(x,m,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Fa(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Fa(o,h,l,u,c,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Fa(o,h,l,u,c,d,M.x,M.y)&&Gt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=v;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==i&&y!==a&&Fa(o,h,l,u,c,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function ex(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Xr(n,i)&&fm(n,t,t.next,i)&&lo(n,i)&&lo(i,n)&&(e.push(n.i,t.i,i.i),co(t),co(t.next),t=s=i),t=t.next}while(t!==s);return Xs(t)}function tx(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hx(a,o)){let l=pm(a,o);a=Xs(a,a.next),l=Xs(l,l.next),oo(a,e,t,n,i,r,0),oo(l,e,t,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function nx(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:s.length,c=um(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(cx(c))}i.sort(ix);for(let r=0;r<i.length;r++)t=sx(i[r],t);return t}function ix(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function sx(s,e){let t=rx(s,e);if(!t)return e;let n=pm(t,s);return Xs(n,n.next),Xs(t,t.next)}function rx(s,e){let t=e,n=s.x,i=s.y,r=-1/0,a;if(Xr(s,t))return t;do{if(Xr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dm(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);lo(t,s)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ax(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ax(s,e){return Gt(s.prev,s,e.prev)<0&&Gt(e.next,s,s.next)<0}function ox(s,e,t,n){let i=s;do i.z===0&&(i.z=Fu(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,lx(i)}function lx(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,t*=2}while(e>1);return s}function Fu(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function cx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function dm(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function Fa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&dm(s,e,t,n,i,r,a,o)}function hx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!ux(s,e)&&(lo(s,e)&&lo(e,s)&&dx(s,e)&&(Gt(s.prev,s,e.prev)||Gt(s,e.prev,e))||Xr(s,e)&&Gt(s.prev,s,s.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Xr(s,e){return s.x===e.x&&s.y===e.y}function fm(s,e,t,n){let i=Nl(Gt(s,e,t)),r=Nl(Gt(s,e,n)),a=Nl(Gt(t,n,s)),o=Nl(Gt(t,n,e));return!!(i!==r&&a!==o||i===0&&Dl(s,t,e)||r===0&&Dl(s,n,e)||a===0&&Dl(t,s,n)||o===0&&Dl(t,e,n))}function Dl(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Nl(s){return s>0?1:s<0?-1:0}function ux(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&fm(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function lo(s,e){return Gt(s.prev,s,s.next)<0?Gt(s,e,s.next)>=0&&Gt(s,s.prev,e)>=0:Gt(s,e,s.prev)<0||Gt(s,s.next,e)<0}function dx(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function pm(s,e){let t=Uu(s.i,s.x,s.y),n=Uu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _p(s,e,t,n){let i=Uu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function co(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Uu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fx(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Ou=class{static triangulate(e,t,n=2){return Jg(e,t,n)}},Ns=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];yp(e),Mp(n,e);let a=e.length;t.forEach(yp);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,Mp(n,t[l]);let o=Ou.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function yp(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Mp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ho=class s extends dt{constructor(e=new Wr([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new it(i,3)),this.setAttribute("uv",new it(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:px,M,y=!1,w,b,_,S;if(g){M=g.getSpacedPoints(h),y=!0,d=!1;let J=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,J),b=new U,_=new U,S=new U}d||(m=0,f=0,p=0,x=0);let A=o.extractPoints(c),R=A.shape,D=A.holes;if(!Ns.isClockWise(R)){R=R.reverse();for(let J=0,fe=D.length;J<fe;J++){let ae=D[J];Ns.isClockWise(ae)&&(D[J]=ae.reverse())}}function G(J){let ae=10000000000000001e-36,pe=J[0];for(let me=1;me<=J.length;me++){let ke=me%J.length,ee=J[ke],be=ee.x-pe.x,Ae=ee.y-pe.y,ze=be*be+Ae*Ae,O=Math.max(Math.abs(ee.x),Math.abs(ee.y),Math.abs(pe.x),Math.abs(pe.y)),et=ae*O*O;if(ze<=et){J.splice(ke,1),me--;continue}pe=ee}}G(R),D.forEach(G);let C=D.length,P=R;for(let J=0;J<C;J++){let fe=D[J];R=R.concat(fe)}function N(J,fe,ae){return fe||tt("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(fe,ae)}let k=R.length;function X(J,fe,ae){let pe,me,ke,ee=J.x-fe.x,be=J.y-fe.y,Ae=ae.x-J.x,ze=ae.y-J.y,O=ee*ee+be*be,et=ee*ze-be*Ae;if(Math.abs(et)>Number.EPSILON){let Ze=Math.sqrt(O),je=Math.sqrt(Ae*Ae+ze*ze),ge=fe.x-be/Ze,lt=fe.y+ee/Ze,Ge=ae.x-ze/je,Je=ae.y+Ae/je,I=((Ge-ge)*ze-(Je-lt)*Ae)/(ee*ze-be*Ae);pe=ge+ee*I-J.x,me=lt+be*I-J.y;let T=pe*pe+me*me;if(T<=2)return new ie(pe,me);ke=Math.sqrt(T/2)}else{let Ze=!1;ee>Number.EPSILON?Ae>Number.EPSILON&&(Ze=!0):ee<-Number.EPSILON?Ae<-Number.EPSILON&&(Ze=!0):Math.sign(be)===Math.sign(ze)&&(Ze=!0),Ze?(pe=-be,me=ee,ke=Math.sqrt(O)):(pe=ee,me=be,ke=Math.sqrt(O/2))}return new ie(pe/ke,me/ke)}let B=[];for(let J=0,fe=P.length,ae=fe-1,pe=J+1;J<fe;J++,ae++,pe++)ae===fe&&(ae=0),pe===fe&&(pe=0),B[J]=X(P[J],P[ae],P[pe]);let W=[],$,xe=B.concat();for(let J=0,fe=C;J<fe;J++){let ae=D[J];$=[];for(let pe=0,me=ae.length,ke=me-1,ee=pe+1;pe<me;pe++,ke++,ee++)ke===me&&(ke=0),ee===me&&(ee=0),$[pe]=X(ae[pe],ae[ke],ae[ee]);W.push($),xe=xe.concat($)}let se;if(m===0)se=Ns.triangulateShape(P,D);else{let J=[],fe=[];for(let ae=0;ae<m;ae++){let pe=ae/m,me=f*Math.cos(pe*Math.PI/2),ke=p*Math.sin(pe*Math.PI/2)+x;for(let ee=0,be=P.length;ee<be;ee++){let Ae=N(P[ee],B[ee],ke);_e(Ae.x,Ae.y,-me),pe===0&&J.push(Ae)}for(let ee=0,be=C;ee<be;ee++){let Ae=D[ee];$=W[ee];let ze=[];for(let O=0,et=Ae.length;O<et;O++){let Ze=N(Ae[O],$[O],ke);_e(Ze.x,Ze.y,-me),pe===0&&ze.push(Ze)}pe===0&&fe.push(ze)}}se=Ns.triangulateShape(J,fe)}let V=se.length,ce=p+x;for(let J=0;J<k;J++){let fe=d?N(R[J],xe[J],ce):R[J];y?(_.copy(w.normals[0]).multiplyScalar(fe.x),b.copy(w.binormals[0]).multiplyScalar(fe.y),S.copy(M[0]).add(_).add(b),_e(S.x,S.y,S.z)):_e(fe.x,fe.y,0)}for(let J=1;J<=h;J++)for(let fe=0;fe<k;fe++){let ae=d?N(R[fe],xe[fe],ce):R[fe];y?(_.copy(w.normals[J]).multiplyScalar(ae.x),b.copy(w.binormals[J]).multiplyScalar(ae.y),S.copy(M[J]).add(_).add(b),_e(S.x,S.y,S.z)):_e(ae.x,ae.y,u/h*J)}for(let J=m-1;J>=0;J--){let fe=J/m,ae=f*Math.cos(fe*Math.PI/2),pe=p*Math.sin(fe*Math.PI/2)+x;for(let me=0,ke=P.length;me<ke;me++){let ee=N(P[me],B[me],pe);_e(ee.x,ee.y,u+ae)}for(let me=0,ke=D.length;me<ke;me++){let ee=D[me];$=W[me];for(let be=0,Ae=ee.length;be<Ae;be++){let ze=N(ee[be],$[be],pe);y?_e(ze.x,ze.y+M[h-1].y,M[h-1].x+ae):_e(ze.x,ze.y,u+ae)}}}re(),oe();function re(){let J=i.length/3;if(d){let fe=0,ae=k*fe;for(let pe=0;pe<V;pe++){let me=se[pe];Ne(me[2]+ae,me[1]+ae,me[0]+ae)}fe=h+m*2,ae=k*fe;for(let pe=0;pe<V;pe++){let me=se[pe];Ne(me[0]+ae,me[1]+ae,me[2]+ae)}}else{for(let fe=0;fe<V;fe++){let ae=se[fe];Ne(ae[2],ae[1],ae[0])}for(let fe=0;fe<V;fe++){let ae=se[fe];Ne(ae[0]+k*h,ae[1]+k*h,ae[2]+k*h)}}n.addGroup(J,i.length/3-J,0)}function oe(){let J=i.length/3,fe=0;ne(P,fe),fe+=P.length;for(let ae=0,pe=D.length;ae<pe;ae++){let me=D[ae];ne(me,fe),fe+=me.length}n.addGroup(J,i.length/3-J,1)}function ne(J,fe){let ae=J.length;for(;--ae>=0;){let pe=ae,me=ae-1;me<0&&(me=J.length-1);for(let ke=0,ee=h+m*2;ke<ee;ke++){let be=k*ke,Ae=k*(ke+1),ze=fe+pe+be,O=fe+me+be,et=fe+me+Ae,Ze=fe+pe+Ae;ue(ze,O,et,Ze)}}}function _e(J,fe,ae){l.push(J),l.push(fe),l.push(ae)}function Ne(J,fe,ae){Se(J),Se(fe),Se(ae);let pe=i.length/3,me=v.generateTopUV(n,i,pe-3,pe-2,pe-1);Ye(me[0]),Ye(me[1]),Ye(me[2])}function ue(J,fe,ae,pe){Se(J),Se(fe),Se(pe),Se(fe),Se(ae),Se(pe);let me=i.length/3,ke=v.generateSideWallUV(n,i,me-6,me-3,me-2,me-1);Ye(ke[0]),Ye(ke[1]),Ye(ke[3]),Ye(ke[1]),Ye(ke[2]),Ye(ke[3])}function Se(J){i.push(l[J*3+0]),i.push(l[J*3+1]),i.push(l[J*3+2])}function Ye(J){r.push(J.x),r.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return mx(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Nu[i.type]().fromJSON(i)),new s(n,e.options)}},px={generateTopUV:function(s,e,t,n,i){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ie(r,a),new ie(o,l),new ie(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[i*3],f=e[i*3+1],p=e[i*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ie(a,1-l),new ie(c,1-u),new ie(d,1-p),new ie(x,1-g)]:[new ie(o,1-l),new ie(h,1-u),new ie(f,1-p),new ie(m,1-g)]}};function mx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var uo=class s extends jl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},fo=class s extends dt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=ct(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new U,d=new ie,f=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=t;v++){let M=n+v*h*i,y=Math.sin(M),w=Math.cos(M);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*w,a.push(u.x,u.y,u.z),d.x=v/t,d.y=b/(e.length-1),o.push(d.x,d.y);let _=l[3*b+0]*y,S=l[3*b+1],A=l[3*b+0]*w;c.push(_,S,A)}}for(let v=0;v<t;v++)for(let M=0;M<e.length-1;M++){let y=M+v*e.length,w=y,b=y+e.length,_=y+e.length+1,S=y+1;r.push(w,b,S),r.push(_,S,b)}this.setIndex(r),this.setAttribute("position",new it(a,3)),this.setAttribute("uv",new it(o,2)),this.setAttribute("normal",new it(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var Kt=class s extends dt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,y=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(M,y,b),f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var qr=class s extends dt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let v=[],M=g/n,y=a+M*o,w=e*Math.cos(y),b=Math.sqrt(e*e-w*w),_=0;g===0&&a===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let A=S/t,R=i+A*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-M),v.push(c++)}h.push(v)}for(let g=0;g<n;g++)for(let v=0;v<t;v++){let M=h[g][v+1],y=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(M,y,b),(g!==n-1||l<Math.PI)&&f.push(y,w,b)}this.setIndex(f),this.setAttribute("position",new it(p,3)),this.setAttribute("normal",new it(x,3)),this.setAttribute("uv",new it(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var po=class s extends dt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let v=g/i*r;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,v=(i+1)*(x-1)+m-1,M=(i+1)*(x-1)+m,y=(i+1)*x+m;l.push(g,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new it(c,3)),this.setAttribute("normal",new it(h,3)),this.setAttribute("uv",new it(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Sp(i))i.isRenderTargetTexture?(Ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Sp(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function yn(s){let e={};for(let t=0;t<s.length;t++){let n=Qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Sp(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function gx(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function yd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Tn={clone:Qs,merge:yn},xx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,At=class extends vn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xx,this.fragmentShader=vx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=gx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new De().setHex(i.value);break;case"v2":this.uniforms[n].value=new ie().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Et().fromArray(i.value);break;case"m3":this.uniforms[n].value=new st().fromArray(i.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},rc=class extends At{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oe=class extends vn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ut=class extends Oe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var mo=class extends vn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Do,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}};var ac=class extends vn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},oc=class extends vn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function us(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Ua(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function _x(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bp(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let l=0;l!==e;++l)i[a++]=s[o+l]}return i}function yx(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=s[i++];while(r!==void 0)}var Ti=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Iu:r=e,o=2*t-n;break;case Lu:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Iu:a=e,l=2*n-t;break;case Lu:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(i-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+y*a[u+w];return r}},cc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},hc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},uc=class extends Ti{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(i-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],y=e*d+p*2,w=h[y],b=h[y+1],_=Sx(n,t,v,w,i);r[p]=mm(_,x,M,b,m)}return r}};function mm(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function Mx(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function Sx(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=mm(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=Mx(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Cn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=us(t,this.TimeBufferType),this.values=us(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:us(e.times,Array),values:us(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Ua(e.settings)&&(n.settings={inTangents:us(e.settings.inTangents,Array),outTangents:us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new uc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Us:t=this.InterpolantFactoryMethodDiscrete;break;case Os:t=this.InterpolantFactoryMethodLinear;break;case Ol:t=this.InterpolantFactoryMethodSmooth;break;case Cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Us;case this.InterpolantFactoryMethodLinear:return Os;case this.InterpolantFactoryMethodSmooth:return Ol;case this.InterpolantFactoryMethodBezier:return Cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Ua(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Ua(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&og(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ol,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Ua(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function wp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function Tp(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Os;var Xi=class extends Cn{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Us;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};go.prototype.ValueTypeName="color";var qi=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};qi.prototype.ValueTypeName="number";var dc=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Yi=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};Yi.prototype.ValueTypeName="quaternion";Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Cn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Us;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Cn{constructor(e,t,n,i){super(e,t,n,i)}};ps.prototype.ValueTypeName="vector";var xo=class{constructor(e="",t=-1,n=[],i=$p){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=ui(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(wx(n[a]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Cn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);let h=_x(l);l=bp(l,1,h),c=bp(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new qi(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){let c=e[o],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let a=[];for(let o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function bx(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qi;case"vector":case"vector2":case"vector3":case"vector4":return ps;case"color":return go;case"quaternion":return Yi;case"bool":case"boolean":return Xi;case"string":return Ki}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function wx(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=bx(s.type);if(s.times===void 0){let n=[],i=[];yx(s.keys,n,i,"value"),s.times=n,s.values=i}let t;return e.parse!==void 0?t=e.parse(s):t=new e(s.name,s.times,s.values,s.interpolation),Ua(s.settings)&&(t.settings={inTangents:us(s.settings.inTangents,Float32Array),outTangents:us(s.settings.outTangents,Float32Array)}),t}var yi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(Ep(s)||(this.files[s]=e))},get:function(s){if(this.enabled!==!1&&!Ep(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function Ep(s){try{let e=s.slice(s.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var fc=class{constructor(e,t,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gm=new fc,Xn=class{constructor(e){this.manager=e!==void 0?e:gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bi={},Bu=class extends Error{constructor(e,t){super(e),this.response=t}},Zi=class extends Xn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:i});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:i});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Bi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0,x=0,m=new ReadableStream({start(g){v();function v(){u.read().then(({done:M,value:y})=>{if(M)g.close();else{x+=y.byteLength;let w=new ProgressEvent("progress",{lengthComputable:p,loaded:x,total:f});for(let b=0,_=h.length;b<_;b++){let S=h[b];S.onProgress&&S.onProgress(w)}g.enqueue(y),v()}},M=>{g.error(M)})}}});return new Response(m)}else throw new Bu(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{yi.add(`file:${e}`,c);let h=Bi[e];delete Bi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Bi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Cr=new WeakMap,pc=class extends Xn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Cr.get(a);u===void 0&&(u=[],Cr.set(a,u)),u.push({onLoad:t,onError:i})}return a}let o=Ur("img");function l(){h(),t&&t(this);let u=Cr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),yi.remove(`image:${e}`);let d=Cr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),yi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var vo=class extends Xn{constructor(e){super(e)}load(e,t,n,i){let r=new Qt,a=new pc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},qs=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_o=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eu=new $e,Ap=new U,Rp=new U,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ds,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ap.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ap),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Eu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===Fr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=new U,Ul=new xn,_i=new U,yo=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ul,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ul,_i.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fl,Ul,_i),_i.x===1&&_i.y===1&&_i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ul,_i.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},hs=new U,Cp=new ie,Pp=new ie,$t=class extends yo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hs.x,hs.y).multiplyScalar(-e/hs.z),hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hs.x,hs.y).multiplyScalar(-e/hs.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,Pp),t.subVectors(Pp,Cp)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},zu=class extends Yr{constructor(){super(new $t(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=Bs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ms=class extends qs{constructor(e,t,n=0,i=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new zu}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},ku=class extends Yr{constructor(){super(new $t(90,1,.5,500)),this.isPointLightShadow=!0}},Ys=class extends qs{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ku}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$i=class extends yo{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hu=class extends Yr{constructor(){super(new $i(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ks=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Hu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Au=new WeakMap,Mo=class extends Xn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=yi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{Au.has(a)===!0?(i&&i(Au.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Au.set(l,c),yi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=-90,Ir=1,gs=class extends Ot{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new $t(Pr,Ir,e,t);i.layers=this.layers,this.add(i);let r=new $t(Pr,Ir,e,t);r.layers=this.layers,this.add(r);let a=new $t(Pr,Ir,e,t);a.layers=this.layers,this.add(a);let o=new $t(Pr,Ir,e,t);o.layers=this.layers,this.add(o);let l=new $t(Pr,Ir,e,t);l.layers=this.layers,this.add(l);let c=new $t(Pr,Ir,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},mc=class extends $t{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},So=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Tx.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Tx(){this._document.hidden===!1&&this.reset()}var Md="\\[\\]\\.:\\/",Ex=new RegExp("["+Md+"]","g"),Sd="[^"+Md+"]",Ax="[^"+Md.replace("\\.","")+"]",Rx=/((?:WC+[\/:])*)/.source.replace("WC",Sd),Cx=/(WCOD+)?/.source.replace("WCOD",Ax),Px=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sd),Ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sd),Lx=new RegExp("^"+Rx+Cx+Px+Ix+"$"),Dx=["material","materials","bones","map"],Gu=class{constructor(e,t,n){let i=n||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ex,"")}static parseTrackName(e){let t=Lx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Dx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[i];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Gu;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q1=new Float32Array(1);var Rd=class Rd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Rd.prototype.isMatrix2=!0;var Vu=Rd;function bd(s,e,t,n){let i=Nx(n);switch(t){case od:return s*e;case Tc:return s*e/i.components*i.byteLength;case Ec:return s*e/i.components*i.byteLength;case vs:return s*e*2/i.components*i.byteLength;case Ac:return s*e*2/i.components*i.byteLength;case ld:return s*e*3/i.components*i.byteLength;case In:return s*e*4/i.components*i.byteLength;case Rc:return s*e*4/i.components*i.byteLength;case Eo:case Ao:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ro:case Co:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Lc:return Math.max(s,16)*Math.max(e,8)/4;case Cc:case Ic:return Math.max(s,8)*Math.max(e,8)/2;case Dc:case Nc:case Uc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Po:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Io:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Nx(s){switch(s){case _n:case id:return{byteLength:1,components:1};case Jr:case sd:case Vt:return{byteLength:2,components:1};case bc:case wc:return{byteLength:2,components:4};case li:case Sc:case zn:return{byteLength:4,components:1};case rd:case ad:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Bm(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Ux(s){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(s.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var Ox=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bx=`#ifdef USE_ALPHAHASH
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
#endif`,zx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vx=`#ifdef USE_AOMAP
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
#endif`,Wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xx=`#ifdef USE_BATCHING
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
#endif`,qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$x=`#ifdef USE_IRIDESCENCE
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
#endif`,Jx=`#ifdef USE_BUMPMAP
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
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ev=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,av=`#define PI 3.141592653589793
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
} // validated`,ov=`vec3 transformedNormal = objectNormal;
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
#endif`,lv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dv="gl_FragColor = linearToOutputTexel( gl_FragColor );",fv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gv=`#ifdef USE_ENVMAP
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
#endif`,xv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,_v=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bv=`#ifdef USE_GRADIENTMAP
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
}`,wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ev=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Av=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Iv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dv=`PhysicalMaterial material;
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
#endif`,Nv=`uniform sampler2D dfgLUT;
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
}`,Fv=`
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
#endif`,Uv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ov=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qv=`#if defined( USE_POINTS_UV )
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
#endif`,Yv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$v=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jv=`#ifdef USE_MORPHTARGETS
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
#endif`,Qv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,r_=`#ifdef USE_NORMALMAP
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
#endif`,a_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,x_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M_=`float getShadowMask() {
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
}`,S_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,w_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform float backgroundBlurriness;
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`uniform float scale;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,$_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,ey=`#define MATCAP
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
}`,ty=`#define MATCAP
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
}`,ny=`#define NORMAL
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
}`,iy=`#define NORMAL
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
}`,sy=`#define PHONG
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
}`,ry=`#define PHONG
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
}`,ay=`#define STANDARD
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
}`,oy=`#define STANDARD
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
}`,ly=`#define TOON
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
}`,cy=`#define TOON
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
}`,hy=`uniform float size;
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
}`,uy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 color;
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
}`,py=`uniform float rotation;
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
}`,my=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:Ox,alphahash_pars_fragment:Bx,alphamap_fragment:zx,alphamap_pars_fragment:kx,alphatest_fragment:Hx,alphatest_pars_fragment:Gx,aomap_fragment:Vx,aomap_pars_fragment:Wx,batching_pars_vertex:Xx,batching_vertex:qx,begin_vertex:Yx,beginnormal_vertex:Kx,bsdfs:Zx,iridescence_fragment:$x,bumpmap_pars_fragment:Jx,clipping_planes_fragment:jx,clipping_planes_pars_fragment:Qx,clipping_planes_pars_vertex:ev,clipping_planes_vertex:tv,color_fragment:nv,color_pars_fragment:iv,color_pars_vertex:sv,color_vertex:rv,common:av,defaultnormal_vertex:ov,displacementmap_pars_vertex:lv,displacementmap_vertex:cv,emissivemap_fragment:hv,emissivemap_pars_fragment:uv,colorspace_fragment:dv,colorspace_pars_fragment:fv,envmap_fragment:pv,envmap_common_pars_fragment:mv,envmap_pars_fragment:gv,envmap_pars_vertex:xv,envmap_physical_pars_fragment:Rv,envmap_vertex:vv,fog_vertex:_v,fog_pars_vertex:yv,fog_fragment:Mv,fog_pars_fragment:Sv,gradientmap_pars_fragment:bv,lightmap_pars_fragment:wv,lights_lambert_fragment:Tv,lights_lambert_pars_fragment:Ev,lights_pars_begin:Av,lights_toon_fragment:Cv,lights_toon_pars_fragment:Pv,lights_phong_fragment:Iv,lights_phong_pars_fragment:Lv,lights_physical_fragment:Dv,lights_physical_pars_fragment:Nv,lights_fragment_begin:Fv,lights_fragment_maps:Uv,lights_fragment_end:Ov,lightprobes_pars_fragment:Bv,logdepthbuf_fragment:zv,logdepthbuf_pars_fragment:kv,logdepthbuf_pars_vertex:Hv,logdepthbuf_vertex:Gv,map_fragment:Vv,map_pars_fragment:Wv,map_particle_fragment:Xv,map_particle_pars_fragment:qv,metalnessmap_fragment:Yv,metalnessmap_pars_fragment:Kv,morphinstance_vertex:Zv,morphcolor_vertex:$v,morphnormal_vertex:Jv,morphtarget_pars_vertex:jv,morphtarget_vertex:Qv,normal_fragment_begin:e_,normal_fragment_maps:t_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:r_,clearcoat_normal_fragment_begin:a_,clearcoat_normal_fragment_maps:o_,clearcoat_pars_fragment:l_,iridescence_pars_fragment:c_,opaque_fragment:h_,packing:u_,premultiplied_alpha_fragment:d_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:x_,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:__,shadowmap_vertex:y_,shadowmask_pars_fragment:M_,skinbase_vertex:S_,skinning_pars_vertex:b_,skinning_vertex:w_,skinnormal_vertex:T_,specularmap_fragment:E_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:L_,uv_pars_vertex:D_,uv_vertex:N_,worldpos_vertex:F_,background_vert:U_,background_frag:O_,backgroundCube_vert:B_,backgroundCube_frag:z_,cube_vert:k_,cube_frag:H_,depth_vert:G_,depth_frag:V_,distance_vert:W_,distance_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:K_,linedashed_frag:Z_,meshbasic_vert:$_,meshbasic_frag:J_,meshlambert_vert:j_,meshlambert_frag:Q_,meshmatcap_vert:ey,meshmatcap_frag:ty,meshnormal_vert:ny,meshnormal_frag:iy,meshphong_vert:sy,meshphong_frag:ry,meshphysical_vert:ay,meshphysical_frag:oy,meshtoon_vert:ly,meshtoon_frag:cy,points_vert:hy,points_frag:uy,shadow_vert:dy,shadow_frag:fy,sprite_vert:py,sprite_frag:my},Be={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Ri={basic:{uniforms:yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:yn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:yn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:yn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new De(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:yn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:yn([Be.points,Be.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:yn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:yn([Be.common,Be.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:yn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:yn([Be.sprite,Be.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:yn([Be.common,Be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:yn([Be.lights,Be.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Ri.physical={uniforms:yn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};var ah={r:0,b:0,g:0},gy=new $e,zm=new st;zm.set(-1,0,0,0,1,0,0,0,1);function xy(s,e,t,n,i,r){let a=new De(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(v){let M=!1,y=f(v);y===null?m(a,o):y&&y.isColor&&(m(y,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let y=f(M);y&&y.isCubeTexture?(c===void 0&&(c=new Ee(new vt(1,1,1),new At({name:"BackgroundCubeMaterial",uniforms:Qs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gy.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zm),c.material.toneMapped=ot.getTransfer(y.colorSpace)!==wt,(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ee(new Kt(2,2),new At({name:"BackgroundMaterial",uniforms:Qs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(ah,yd(s)),t.buffers.color.setClear(ah.r,ah.g,ah.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function vy(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(D,F,G,C,P){let N=!1,k=u(D,C,G,F);r!==k&&(r=k,c(r.object)),N=f(D,C,G,P),N&&p(D,C,G,P),P!==null&&e.update(P,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,y(D,F,G,C),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,F,G,C){let P=C.wireframe===!0,N=n[F.id];N===void 0&&(N={},n[F.id]=N);let k=D.isInstancedMesh===!0?D.id:0,X=N[k];X===void 0&&(X={},N[k]=X);let B=X[G.id];B===void 0&&(B={},X[G.id]=B);let W=B[P];return W===void 0&&(W=d(l()),B[P]=W),W}function d(D){let F=[],G=[],C=[];for(let P=0;P<t;P++)F[P]=0,G[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:C,object:D,attributes:{},index:null}}function f(D,F,G,C){let P=r.attributes,N=F.attributes,k=0,X=G.getAttributes();for(let B in X)if(X[B].location>=0){let $=P[B],xe=N[B];if(xe===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(xe=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(xe=D.instanceColor)),$===void 0||$.attribute!==xe||xe&&$.data!==xe.data)return!0;k++}return r.attributesNum!==k||r.index!==C}function p(D,F,G,C){let P={},N=F.attributes,k=0,X=G.getAttributes();for(let B in X)if(X[B].location>=0){let $=N[B];$===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let xe={};xe.attribute=$,$&&$.data&&(xe.data=$.data),P[B]=xe,k++}r.attributes=P,r.attributesNum=k,r.index=C}function x(){let D=r.newAttributes;for(let F=0,G=D.length;F<G;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){let G=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;G[D]=1,C[D]===0&&(s.enableVertexAttribArray(D),C[D]=1),P[D]!==F&&(s.vertexAttribDivisor(D,F),P[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let G=0,C=F.length;G<C;G++)F[G]!==D[G]&&(s.disableVertexAttribArray(G),F[G]=0)}function M(D,F,G,C,P,N,k){k===!0?s.vertexAttribIPointer(D,F,G,P,N):s.vertexAttribPointer(D,F,G,C,P,N)}function y(D,F,G,C){x();let P=C.attributes,N=G.getAttributes(),k=F.defaultAttributeValues;for(let X in N){let B=N[X];if(B.location>=0){let W=P[X];if(W===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){let $=W.normalized,xe=W.itemSize,se=e.get(W);if(se===void 0)continue;let V=se.buffer,ce=se.type,re=se.bytesPerElement,oe=ce===s.INT||ce===s.UNSIGNED_INT||W.gpuType===Sc;if(W.isInterleavedBufferAttribute){let ne=W.data,_e=ne.isInterleavedBuffer===!0?ne.stride:ne.itemSize,Ne=W.offset;if(ne.isInstancedInterleavedBuffer||ne.isInstancedBufferAttribute){for(let ue=0;ue<B.locationSize;ue++)g(B.location+ue,ne.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ue=0;ue<B.locationSize;ue++)m(B.location+ue);s.bindBuffer(s.ARRAY_BUFFER,V);for(let ue=0;ue<B.locationSize;ue++)M(B.location+ue,xe/B.locationSize,ce,$,_e*re,(Ne+xe/B.locationSize*ue)*re,oe)}else{if(W.isInstancedBufferAttribute){for(let ne=0;ne<B.locationSize;ne++)g(B.location+ne,W.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ne=0;ne<B.locationSize;ne++)m(B.location+ne);s.bindBuffer(s.ARRAY_BUFFER,V);for(let ne=0;ne<B.locationSize;ne++)M(B.location+ne,xe/B.locationSize,ce,$,xe*re,xe/B.locationSize*ne*re,oe)}}else if(k!==void 0){let $=k[X];if($!==void 0)switch($.length){case 2:s.vertexAttrib2fv(B.location,$);break;case 3:s.vertexAttrib3fv(B.location,$);break;case 4:s.vertexAttrib4fv(B.location,$);break;default:s.vertexAttrib1fv(B.location,$)}}}}v()}function w(){A();for(let D in n){let F=n[D];for(let G in F){let C=F[G];for(let P in C){let N=C[P];for(let k in N)h(N[k].object),delete N[k];delete C[P]}}delete n[D]}}function b(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let G in F){let C=F[G];for(let P in C){let N=C[P];for(let k in N)h(N[k].object),delete N[k];delete C[P]}}delete n[D.id]}function _(D){for(let F in n){let G=n[F];for(let C in G){let P=G[C];if(P[D.id]===void 0)continue;let N=P[D.id];for(let k in N)h(N[k].object),delete N[k];delete P[D.id]}}}function S(D){for(let F in n){let G=n[F],C=D.isInstancedMesh===!0?D.id:0,P=G[C];if(P!==void 0){for(let N in P){let k=P[N];for(let X in k)h(k[X].object),delete k[X];delete P[N]}delete G[C],Object.keys(G).length===0&&delete n[F]}}}function A(){R(),a=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function _y(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(_){return!(_!==In&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let S=_===Vt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==_n&&_!==zn&&!S&&n.convert(_)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ke("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:b}}function My(s){let e=this,t=null,n=0,i=!1,r=!1,a=new ri,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,M=v*4,y=g.clippingState||null;l.value=y,y=h(p,d,M,f);for(let w=0;w!==M;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=f;M!==x;++M,y+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var er=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ja(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vt(5,5,5),r=new At({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:on});r.uniforms.tEquirect.value=t;let a=new Ee(i,r),o=t.minFilter;return t.minFilter===Pn&&(t.minFilter=Jt),new gs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},xm=256,Sy=3,by=20,km=256,Hm=16,wy=3,Ty=new U,Ey=new De,ea=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gs(1,10,null),this._boxMesh=new Ee(new vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=Ty}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(Ey));let m=new gs(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_m(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xm,gd(e))}_fromTexture(e,t){e.mapping===Js||e.mapping===Zr?this._setSize(e.image.length===0?xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=vm(e,!1,!1),n=Math.log2(e)-Sy;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=vm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Js||e.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_m()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ay(),this._integrationMaterial=Ry());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Hm);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-wy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(km*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cy());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function vm(s,e,t){return new er(s,{minFilter:Pn,generateMipmaps:e,type:Vt,colorSpace:jt,depthBuffer:t})}function Uo(s,e,t){return new At({name:s,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:t,side:en,blending:on,depthTest:!1,depthWrite:!1})}function Ay(){return Uo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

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
	`)}function Ry(){return Uo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Hm}},`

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
	`)}function Cy(){return Uo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${by}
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
	`)}function _m(){return Uo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ym(){return Uo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Py(s){let e=new WeakMap,t=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===_c||f===yc)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new er(p.height);return x.fromEquirectangularTexture(s,d),e.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===_c||f===yc,x=f===Js||f===Zr;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ea(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(n===null&&(n=new ea(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===_c?d.mapping=Js:f===yc&&(d.mapping=Zr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function Iy(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Fs("WebGLRenderer: "+n+" extension not supported."),i}}}function Ly(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?Ya:qa,y=new M(Math.ceil(v/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,A=0;S<v;S+=3){let R=_[S+0],D=_[S+1],F=_[S+2];w[A++]=R,w[A++]=D,w[A++]=D,w[A++]=F,w[A++]=F,w[A++]=R}}else{g=m.version;for(let _=0,S=0;_<v;_+=3){let A=_+0,R=_+1,D=_+2;w[S++]=A,w[S++]=R,w[S++]=R,w[S++]=D,w[S++]=D,w[S++]=A}}y.version=g;let b=r.get(p);b&&e.remove(b),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Dy(s,e,t){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ny(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case s.TRIANGLES:t.triangles+=o*(r/3);break;case s.LINES:t.lines+=o*(r/2);break;case s.LINE_STRIP:t.lines+=o*(r-1);break;case s.LINE_LOOP:t.lines+=o*r;break;case s.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Fy(s,e,t){let n=new WeakMap,i=new Et;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let A=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let y=o.attributes.position.count*M,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*w*4*u),_=new Va(b,y,w,u);_.type=zn,_.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let D=m[R],F=g[R],G=v[R],C=y*w*4*R;for(let P=0;P<D.count;P++){let N=P*S;f===!0&&(i.fromBufferAttribute(D,P),b[C+N+0]=i.x,b[C+N+1]=i.y,b[C+N+2]=i.z,b[C+N+3]=0),p===!0&&(i.fromBufferAttribute(F,P),b[C+N+4]=i.x,b[C+N+5]=i.y,b[C+N+6]=i.z,b[C+N+7]=0),x===!0&&(i.fromBufferAttribute(G,P),b[C+N+8]=i.x,b[C+N+9]=i.y,b[C+N+10]=i.z,b[C+N+11]=G.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new ie(y,w)},n.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Uy(s,e,t,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Oy={[$u]:"LINEAR_TONE_MAPPING",[Ju]:"REINHARD_TONE_MAPPING",[ju]:"CINEON_TONE_MAPPING",[To]:"ACES_FILMIC_TONE_MAPPING",[ed]:"AGX_TONE_MAPPING",[td]:"NEUTRAL_TONE_MAPPING",[Qu]:"CUSTOM_TONE_MAPPING"};function By(s,e,t,n,i,r){let a=new zt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dt;h.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new it([0,2,0,0,2,0],2));let u=new rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ee(h,u),f=new $i(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],y=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let b=a.width,_=a.height;M.length>0&&o===null&&(o=new zt(b,_,{type:Vt,depthBuffer:!1,stencilBuffer:!1}),l=new zt(b,_,{type:Vt,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&M.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new oi(b,_),r===!0&&(c.format=ci,c.type=Ji)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(b,_),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===Kn&&M.length===0)return!1;if(v=b,b!==null){let _=b.width,S=b.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Kn,!0},this.hasRenderPass=function(){return y},this.end=function(w,b){w.toneMapping=g,m=!0;let _=a,S=o;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(w,S,_,b),R.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},ot.getTransfer(p)===wt&&(u.defines.SRGB_TRANSFER="");let A=Oy[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Gm=new Qt,Vm=new oi(1,1),Wm=new Qa(1),Xm=new Va,qm=new Kl,Ym=new Ja,Mm=[],Sm=[],bm=new Float32Array(16),wm=new Float32Array(9),Tm=new Float32Array(4);function ta(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Mm[i];if(r===void 0&&(r=new Float32Array(i),Mm[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function tn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function nn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ch(s,e){let t=Sm[e];t===void 0&&(t=new Int32Array(e),Sm[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function zy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2fv(this.addr,e),nn(t,e)}}function Hy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;s.uniform3fv(this.addr,e),nn(t,e)}}function Gy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4fv(this.addr,e),nn(t,e)}}function Vy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Tm.set(n),s.uniformMatrix2fv(this.addr,!1,Tm),nn(t,n)}}function Wy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;wm.set(n),s.uniformMatrix3fv(this.addr,!1,wm),nn(t,n)}}function Xy(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;bm.set(n),s.uniformMatrix4fv(this.addr,!1,bm),nn(t,n)}}function qy(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Yy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2iv(this.addr,e),nn(t,e)}}function Ky(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3iv(this.addr,e),nn(t,e)}}function Zy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4iv(this.addr,e),nn(t,e)}}function $y(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;s.uniform2uiv(this.addr,e),nn(t,e)}}function jy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;s.uniform3uiv(this.addr,e),nn(t,e)}}function Qy(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;s.uniform4uiv(this.addr,e),nn(t,e)}}function hh(s){return s.version===0&&(s.compareFunction=dd,s.needsUpdate=!0),s}function eM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=hh(Vm):r=Gm,t.setTexture2D(e||r,i)}function tM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||qm,i)}function nM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=hh(Wm):r=Ym,t.setTextureCube(e||r,i)}function iM(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Xm,i)}function sM(s){switch(s){case 5126:return zy;case 35664:return ky;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Wy;case 35676:return Xy;case 5124:case 35670:return qy;case 35667:case 35671:return Yy;case 35668:case 35672:return Ky;case 35669:case 35673:return Zy;case 5125:return $y;case 36294:return Jy;case 36295:return jy;case 36296:return Qy;case 35678:case 36198:case 36298:case 36306:case 35682:return eM;case 35679:case 36299:case 36307:return tM;case 35680:case 36300:case 36308:case 36293:return nM;case 36289:case 36303:case 36311:case 36292:return iM}}function rM(s,e){s.uniform1fv(this.addr,e)}function aM(s,e){let t=ta(e,this.size,2);s.uniform2fv(this.addr,t)}function oM(s,e){let t=ta(e,this.size,3);s.uniform3fv(this.addr,t)}function lM(s,e){let t=ta(e,this.size,4);s.uniform4fv(this.addr,t)}function cM(s,e){let t=ta(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function hM(s,e){let t=ta(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function uM(s,e){let t=ta(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function dM(s,e){s.uniform1iv(this.addr,e)}function fM(s,e){s.uniform2iv(this.addr,e)}function pM(s,e){s.uniform3iv(this.addr,e)}function mM(s,e){s.uniform4iv(this.addr,e)}function gM(s,e){s.uniform1uiv(this.addr,e)}function xM(s,e){s.uniform2uiv(this.addr,e)}function vM(s,e){s.uniform3uiv(this.addr,e)}function _M(s,e){s.uniform4uiv(this.addr,e)}function yM(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=hh(Vm):a=Gm;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function MM(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||qm,r[a])}function SM(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=hh(Wm):a=Ym;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function bM(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);tn(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||Xm,r[a])}function wM(s){switch(s){case 5126:return rM;case 35664:return aM;case 35665:return oM;case 35666:return lM;case 35674:return cM;case 35675:return hM;case 35676:return uM;case 5124:case 35670:return dM;case 35667:case 35671:return fM;case 35668:case 35672:return pM;case 35669:case 35673:return mM;case 5125:return gM;case 36294:return xM;case 36295:return vM;case 36296:return _M;case 35678:case 36198:case 36298:case 36306:case 35682:return yM;case 35679:case 36299:case 36307:return MM;case 35680:case 36300:case 36308:case 36293:return SM;case 36289:case 36303:case 36311:case 36292:return bM}}var Id=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sM(t.type)}},Ld=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wM(t.type)}},Dd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Cd=/(\w+)(\])?(\[|\.)?/g;function Em(s,e){s.seq.push(e),s.map[e.id]=e}function TM(s,e,t){let n=s.name,i=n.length;for(Cd.lastIndex=0;;){let r=Cd.exec(n),a=Cd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Em(t,c===void 0?new Id(o,s,e):new Ld(o,s,e));break}else{let u=t.map[o];u===void 0&&(u=new Dd(o),Em(t,u)),t=u}}}var Qr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);TM(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Am(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var EM=37297,AM=0;function RM(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Rm=new st;function CM(s){ot._getMatrix(Rm,ot.workingColorSpace,s);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case Ha:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return Ke("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cm(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+RM(s.getShaderSource(e),o)}else return r}function PM(s,e){let t=CM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IM={[$u]:"Linear",[Ju]:"Reinhard",[ju]:"Cineon",[To]:"ACESFilmic",[ed]:"AgX",[td]:"Neutral",[Qu]:"Custom"};function LM(s,e){let t=IM[e];return t===void 0?(Ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oh=new U;function DM(){ot.getLuminanceCoefficients(oh);let s=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function FM(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function UM(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Fo(s){return s!==""}function Pm(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Im(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var OM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(s){return s.replace(OM,BM)}function BM(s,e){let t=ht[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nd(t)}var zM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(s){return s.replace(zM,kM)}function kM(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Dm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var HM={[Zs]:"SHADOWMAP_TYPE_PCF",[Kr]:"SHADOWMAP_TYPE_VSM"};function GM(s){return HM[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var VM={[Zr]:"ENVMAP_MODE_REFRACTION"};function WM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XM={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function qM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":XM[s.combine]||"ENVMAP_BLENDING_NONE"}function YM(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=GM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WM(t),u=qM(t),d=NM(t),f=FM(r),p=i.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Fo).join(`
`),m.length>0&&(m+=`
`)):(x=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),m=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?ht.tonemapping_pars_fragment:"",t.toneMapping!==Kn?LM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,PM("linearToOutputTexel",t.outputColorSpace),DM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),a=Nd(a),a=Pm(a,t),a=Im(a,t),o=Nd(o),o=Pm(o,t),o=Im(o,t),a=Lm(a),o=Lm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,y=Am(i,i.VERTEX_SHADER,v),w=Am(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,w),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(R){if(s.debug.checkShaderErrors){let D=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(y)||"",G=i.getShaderInfoLog(w)||"",C=D.trim(),P=F.trim(),N=G.trim(),k=!0,X=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,w);else{let B=Cm(i,y,"vertex"),W=Cm(i,w,"fragment");tt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+B+`
`+W)}else C!==""?Ke("WebGLProgram: Program Info Log:",C):(P===""||N==="")&&(X=!1);X&&(R.diagnostics={runnable:k,programLog:C,vertexShader:{log:P,prefix:x},fragmentShader:{log:N,prefix:m}})}i.deleteShader(y),i.deleteShader(w),_=new Qr(i,p),S=UM(i,p)}let _;this.getUniforms=function(){return _===void 0&&b(this),_};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,EM)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var KM=0,Fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ud(e),t.set(e,n)),n}},Ud=class{constructor(e){this.id=KM++,this.code=e,this.usedTimes=0}};function ZM(s){return s===vs||s===Po||s===Io}function $M(s,e,t,n,i,r){let a=new Wa,o=new Fd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,A,R,D,F){let G=R.fog,C=D.geometry,P=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||P,N),X=d[_.type],B=n.precision;_.precision!==null&&(B=n.getMaxPrecision(_.precision),B!==_.precision&&Ke("WebGLProgram.getParameters:",_.precision,"not supported, using",B,"instead."));let W=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,$=W!==void 0?W.length:0,xe=0;C.morphAttributes.position!==void 0&&(xe=1),C.morphAttributes.normal!==void 0&&(xe=2),C.morphAttributes.color!==void 0&&(xe=3);let se,V,ce,re;if(X){let Pe=Ri[X];se=Pe.vertexShader,V=Pe.fragmentShader}else{se=_.vertexShader,V=_.fragmentShader;let Pe=o.getVertexShaderStage(_),St=o.getFragmentShaderStage(_);o.update(_,Pe,St),ce=Pe.id,re=St.id}let oe=s.getRenderTarget(),ne=s.state.buffers.depth.getReversed(),_e=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,ue=!!_.map,Se=!!_.matcap,Ye=!!k,J=Ye&&k.isPMREMTexture===!0,fe=!!_.aoMap,ae=!!_.lightMap,pe=!!_.bumpMap&&_.wireframe===!1,me=!!_.normalMap,ke=!!_.displacementMap,ee=!!_.emissiveMap,be=!!_.metalnessMap,Ae=!!_.roughnessMap,ze=_.anisotropy>0,O=_.clearcoat>0,et=_.diffuseRoughness>0,Ze=_.dispersion>0,je=_.retroreflectivity>0,ge=_.iridescence>0,lt=_.sheen>0,Ge=_.transmission>0,Je=ze&&!!_.anisotropyMap,I=O&&!!_.clearcoatMap,T=O&&!!_.clearcoatNormalMap,q=O&&!!_.clearcoatRoughnessMap,ve=et&&!!_.diffuseRoughnessMap,le=ge&&!!_.iridescenceMap,we=ge&&!!_.iridescenceThicknessMap,Re=lt&&!!_.sheenColorMap,Q=lt&&!!_.sheenRoughnessMap,te=!!_.specularMap,Te=!!_.specularColorMap,L=!!_.specularIntensityMap,z=Ge&&!!_.transmissionMap,Z=Ge&&!!_.thicknessMap,he=!!_.gradientMap,de=!!_.alphaMap,Me=_.alphaTest>0,Fe=!!_.alphaHash,Qe=!!_.extensions,ye=Kn;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ye=s.toneMapping);let Ve=J?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,nt={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:se,fragmentShader:V,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:re,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:B,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:_e,instancingColor:_e&&D.instanceColor!==null,instancingMorph:_e&&D.morphTexture!==null,outputColorSpace:oe===null?s.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:ue,matcap:Se,envMap:Ye,envMapMode:Ye&&k.mapping,envMapPMREM:J,envMapMaxLod:J?Ve.length-1:null,envMapSize:J?Ve[0].width:null,aoMap:fe,lightMap:ae,bumpMap:pe,normalMap:me,displacementMap:ke,emissiveMap:ee,normalMapObjectSpace:me&&_.normalMapType===jp,normalMapTangentSpace:me&&_.normalMapType===Do,packedNormalMap:me&&_.normalMapType===Do&&ZM(_.normalMap.format),metalnessMap:be,roughnessMap:Ae,anisotropy:ze,anisotropyMap:Je,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:et,diffuseRoughnessMap:ve,dispersion:Ze,retroreflection:je,iridescence:ge,iridescenceMap:le,iridescenceThicknessMap:we,sheen:lt,sheenColorMap:Re,sheenRoughnessMap:Q,specularMap:te,specularColorMap:Te,specularIntensityMap:L,transmission:Ge,transmissionMap:z,thicknessMap:Z,gradientMap:he,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:de,alphaTest:Me,alphaHash:Fe,combine:_.combine,mapUv:ue&&f(_.map.channel),aoMapUv:fe&&f(_.aoMap.channel),lightMapUv:ae&&f(_.lightMap.channel),bumpMapUv:pe&&f(_.bumpMap.channel),normalMapUv:me&&f(_.normalMap.channel),displacementMapUv:ke&&f(_.displacementMap.channel),emissiveMapUv:ee&&f(_.emissiveMap.channel),metalnessMapUv:be&&f(_.metalnessMap.channel),roughnessMapUv:Ae&&f(_.roughnessMap.channel),anisotropyMapUv:Je&&f(_.anisotropyMap.channel),clearcoatMapUv:I&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(_.sheenRoughnessMap.channel),specularMapUv:te&&f(_.specularMap.channel),specularColorMapUv:Te&&f(_.specularColorMap.channel),specularIntensityMapUv:L&&f(_.specularIntensityMap.channel),transmissionMapUv:z&&f(_.transmissionMap.channel),thicknessMapUv:Z&&f(_.thicknessMap.channel),alphaMapUv:de&&f(_.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(me||ze),vertexNormals:!!C.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(ue||de),fog:!!G,useFog:_.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||C.attributes.normal===void 0&&me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:xe,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Pe=>Pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:ue&&_.map.isVideoTexture===!0&&ot.getTransfer(_.map.colorSpace)===wt,decodeVideoTextureEmissive:ee&&_.emissiveMap.isVideoTexture===!0&&ot.getTransfer(_.emissiveMap.colorSpace)===wt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===en,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Qe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&_.extensions.multiDraw===!0||Ne)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let A in _.defines)S.push(A),S.push(_.defines[A]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_),S.push(s.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){let S=d[_.type],A;if(S){let R=Ri[S];A=Tn.clone(R.uniforms)}else A=_.uniforms;return A}function M(_,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new YM(s,S,_,i),c.push(A),h.set(S,A)),A}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function JM(){let s=new WeakMap;function e(a){return s.has(a)}function t(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function jM(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Nm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Fm(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=s[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||jM),n.length>1&&n.sort(f||Nm),i.length>1&&i.sort(f||Nm)}function u(){for(let d=e,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function QM(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Fm,s.set(n,[a])):i>=r.length?(a=new Fm,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function eS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new De};break;case"SpotLight":t={position:new U,direction:new U,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function tS(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var nS=0;function iS(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function sS(s){let e=new eS,t=tS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new $e,a=new $e;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,y=0,w=0,b=0,_=0,S=0,A=0,R=0;c.sort(iS);for(let F=0,G=c.length;F<G;F++){let C=c[F],P=C.color,N=C.intensity,k=C.distance,X=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===vs?X=C.shadow.map.texture:X=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=P.r*N,u+=P.g*N,d+=P.b*N;else if(C.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(C.sh.coefficients[B],N);R++}else if(C.isSunLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=$,n.sunShadowMap[p]=X;let xe=W.getViewportCount();for(let se=0;se<xe;se++)n.sunShadowMatrix[x+se]=W.getMatrix(se),n.sunShadowCascade[x+se]=W._cascadeData[se];x+=xe,p++}n.sun[f]=B,f++}else if(C.isDirectionalLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let W=C.shadow,$=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.directionalShadow[m]=$,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=B,m++}else if(C.isSpotLight){let B=e.get(C);B.position.setFromMatrixPosition(C.matrixWorld),B.color.copy(P).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(C.angle),B.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),B.decay=C.decay,n.spot[v]=B;let W=C.shadow;if(C.map&&(n.spotLightMap[S]=C.map,S++,W.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[v]=W.matrix,C.castShadow){let $=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=X,_++}v++}else if(C.isRectAreaLight){let B=e.get(C);B.color.copy(P).multiplyScalar(N),B.halfWidth.set(C.width*.5,0,0),B.halfHeight.set(0,C.height*.5,0),n.rectArea[M]=B,M++}else if(C.isPointLight){let B=e.get(C);if(B.color.copy(C.color).multiplyScalar(C.intensity),B.distance=C.distance,B.decay=C.decay,C.castShadow){let W=C.shadow,$=t.get(C);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=B,g++}else if(C.isHemisphereLight){let B=e.get(C);B.skyColor.copy(C.color).multiplyScalar(N),B.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[y]=B,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==y||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==_||D.numSpotMaps!==S||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=v,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-A,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=y,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=_,D.numSpotMaps=S,D.numLightProbes=R,n.version=nS++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Um(s){let e=new sS(s),t=[],n=[],i=[];function r(u){h.camera=u,t.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function rS(s){let e=new WeakMap;function t(i,r=0){let a=e.get(i),o;return a===void 0?(o=new Um(s),e.set(i,[o])):r>=a.length?(o=new Um(s),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var aS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oS=`uniform sampler2D shadow_pass;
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
}`,lS=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],cS=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Om=new $e,No=new U,Pd=new U;function hS(s,e,t){let n=new ds,i=new ie,r=new ie,a=new Et,o=new ac,l=new oc,c={},h=t.maxTextureSize,u={[Ei]:en,[en]:Ei,[kt]:kt},d=new At({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:aS,fragmentShader:oS}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new dt;p.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ee(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zs;let g=this.type;this.render=function(b,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===xc&&(Ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zs);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(on),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=g!==this.type;G&&_.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(P=>P.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,P=b.length;C<P;C++){let N=b[C],k=N.shadow;if(k===void 0){Ke("WebGLShadowMap:",N,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let X=k.getFrameExtents();i.multiply(X),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Kr){if(N.isPointLight){Ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new zt(i.x,i.y,{format:vs,type:Vt,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),k.map.texture.name=N.name+".shadowMap",k.map.depthTexture=new oi(i.x,i.y,zn),k.map.depthTexture.name=N.name+".shadowMapDepth",k.map.depthTexture.format=Hi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt}else N.isPointLight?(k.map=new er(i.x),k.map.depthTexture=new Qa(i.x,li)):(k.map=new zt(i.x,i.y),k.map.depthTexture=new oi(i.x,i.y,li)),k.map.depthTexture.name=N.name+".shadowMap",k.map.depthTexture.format=Hi,this.type===Zs?(k.map.depthTexture.compareFunction=B?ud:hd,k.map.depthTexture.minFilter=Jt,k.map.depthTexture.magFilter=Jt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();N.isPointLight!==!0&&k.updateMatrices(N,S);let $=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let xe=0;xe<W;xe++){let se=k.getCamera(xe);if(N.isPointLight){let V=k.camera,ce=k.matrix,re=N.distance||V.far;re!==V.far&&(V.far=re,V.updateProjectionMatrix()),No.setFromMatrixPosition(N.matrixWorld),V.position.copy(No),Pd.copy(V.position),Pd.add(lS[xe]),V.up.copy(cS[xe]),V.lookAt(Pd),V.updateMatrixWorld(),ce.makeTranslation(-No.x,-No.y,-No.z),Om.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Om,V.coordinateSystem,V.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,xe),s.clear();else{xe===0&&(s.setRenderTarget(k.map),s.clear());let V=k.getViewport(xe);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),F.viewport(a)}n=k.getFrustum(xe),y(_,S,se,N,$,this.type)}k.isPointLightShadow!==!0&&this.type===Kr&&v(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,R,D)};function v(b,_){let S=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new zt(i.x,i.y,{format:vs,type:Vt}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(_,null,S,f,x,null)}function M(b,_,S,A){let R=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,G=_.uuid,C=c[F];C===void 0&&(C={},c[F]=C);let P=C[G];P===void 0&&(P=R.clone(),C[G]=P,_.addEventListener("dispose",w)),R=P}if(R.visible=_.visible,R.wireframe=_.wireframe,A===Kr?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=S}return R}function y(b,_,S,A,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===Kr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let C=e.update(b),P=b.material;if(Array.isArray(P)){let N=C.groups;for(let k=0,X=N.length;k<X;k++){let B=N[k],W=P[B.materialIndex];if(W&&W.visible){let $=M(b,W,A,D);b.onBeforeShadow(s,b,_,S,C,$,B),s.renderBufferDirect(S,null,C,$,b,B),b.onAfterShadow(s,b,_,S,C,$,B)}}}else if(P.visible){let N=M(b,P,A,D);b.onBeforeShadow(s,b,_,S,C,N,null),s.renderBufferDirect(S,null,C,N,b,null),b.onAfterShadow(s,b,_,S,C,N,null)}}let G=b.children;for(let C=0,P=G.length;C<P;C++)y(G[C],_,S,A,R,D)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function uS(s,e){function t(){let L=!1,z=new Et,Z=null,he=new Et(0,0,0,0);return{setMask:function(de){Z!==de&&!L&&(s.colorMask(de,de,de,de),Z=de)},setLocked:function(de){L=de},setClear:function(de,Me,Fe,Qe,ye){ye===!0&&(de*=Qe,Me*=Qe,Fe*=Qe),z.set(de,Me,Fe,Qe),he.equals(z)===!1&&(s.clearColor(de,Me,Fe,Qe),he.copy(z))},reset:function(){L=!1,Z=null,he.set(-1,0,0,0)}}}function n(){let L=!1,z=!1,Z=null,he=null,de=null;return{setReversed:function(Me){if(z!==Me){let Fe=e.get("EXT_clip_control");Me?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),z=Me;let Qe=de;de=null,this.setClear(Qe)}},getReversed:function(){return z},setTest:function(Me){Me?ne(s.DEPTH_TEST):_e(s.DEPTH_TEST)},setMask:function(Me){Z!==Me&&!L&&(s.depthMask(Me),Z=Me)},setFunc:function(Me){if(z&&(Me=lm[Me]),he!==Me){switch(Me){case zl:s.depthFunc(s.NEVER);break;case kl:s.depthFunc(s.ALWAYS);break;case Hl:s.depthFunc(s.LESS);break;case Dr:s.depthFunc(s.LEQUAL);break;case Gl:s.depthFunc(s.EQUAL);break;case Vl:s.depthFunc(s.GEQUAL);break;case Wl:s.depthFunc(s.GREATER);break;case Xl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}he=Me}},setLocked:function(Me){L=Me},setClear:function(Me){de!==Me&&(de=Me,z&&(Me=1-Me),s.clearDepth(Me))},reset:function(){L=!1,Z=null,he=null,de=null,z=!1}}}function i(){let L=!1,z=null,Z=null,he=null,de=null,Me=null,Fe=null,Qe=null,ye=null;return{setTest:function(Ve){L||(Ve?ne(s.STENCIL_TEST):_e(s.STENCIL_TEST))},setMask:function(Ve){z!==Ve&&!L&&(s.stencilMask(Ve),z=Ve)},setFunc:function(Ve,nt,Pe){(Z!==Ve||he!==nt||de!==Pe)&&(s.stencilFunc(Ve,nt,Pe),Z=Ve,he=nt,de=Pe)},setOp:function(Ve,nt,Pe){(Me!==Ve||Fe!==nt||Qe!==Pe)&&(s.stencilOp(Ve,nt,Pe),Me=Ve,Fe=nt,Qe=Pe)},setLocked:function(Ve){L=Ve},setClear:function(Ve){ye!==Ve&&(s.clearStencil(Ve),ye=Ve)},reset:function(){L=!1,z=null,Z=null,he=null,de=null,Me=null,Fe=null,Qe=null,ye=null}}}let r=new t,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new De(0,0,0),A=0,R=!1,D=null,F=null,G=null,C=null,P=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,X=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=X>=2);let W=null,$={},xe=s.getParameter(s.SCISSOR_BOX),se=s.getParameter(s.VIEWPORT),V=new Et().fromArray(xe),ce=new Et().fromArray(se);function re(L,z,Z,he){let de=new Uint8Array(4),Me=s.createTexture();s.bindTexture(L,Me),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Fe=0;Fe<Z;Fe++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(z,0,s.RGBA,1,1,he,0,s.RGBA,s.UNSIGNED_BYTE,de):s.texImage2D(z+Fe,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,de);return Me}let oe={};oe[s.TEXTURE_2D]=re(s.TEXTURE_2D,s.TEXTURE_2D,1),oe[s.TEXTURE_CUBE_MAP]=re(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[s.TEXTURE_2D_ARRAY]=re(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),oe[s.TEXTURE_3D]=re(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ne(s.DEPTH_TEST),a.setFunc(Dr),pe(!1),me(Wu),ne(s.CULL_FACE),fe(on);function ne(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function _e(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Ne(L,z){return d[L]!==z?(s.bindFramebuffer(L,z),d[L]=z,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=z),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=z),!0):!1}function ue(L,z){let Z=p,he=!1;if(L){Z=f.get(z),Z===void 0&&(Z=[],f.set(z,Z));let de=L.textures;if(Z.length!==de.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,Fe=de.length;Me<Fe;Me++)Z[Me]=s.COLOR_ATTACHMENT0+Me;Z.length=de.length,he=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,he=!0);he&&s.drawBuffers(Z)}function Se(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let Ye={[Yn]:s.FUNC_ADD,[Dp]:s.FUNC_SUBTRACT,[Np]:s.FUNC_REVERSE_SUBTRACT};Ye[Fp]=s.MIN,Ye[Up]=s.MAX;let J={[$s]:s.ZERO,[Op]:s.ONE,[Bp]:s.SRC_COLOR,[Yu]:s.SRC_ALPHA,[Gp]:s.SRC_ALPHA_SATURATE,[wo]:s.DST_COLOR,[bo]:s.DST_ALPHA,[zp]:s.ONE_MINUS_SRC_COLOR,[Ku]:s.ONE_MINUS_SRC_ALPHA,[Hp]:s.ONE_MINUS_DST_COLOR,[kp]:s.ONE_MINUS_DST_ALPHA,[Vp]:s.CONSTANT_COLOR,[Wp]:s.ONE_MINUS_CONSTANT_COLOR,[Xp]:s.CONSTANT_ALPHA,[qp]:s.ONE_MINUS_CONSTANT_ALPHA};function fe(L,z,Z,he,de,Me,Fe,Qe,ye,Ve){if(L===on){m===!0&&(_e(s.BLEND),m=!1);return}if(m===!1&&(ne(s.BLEND),m=!0),L!==vc){if(L!==g||Ve!==R){if((v!==Yn||w!==Yn)&&(s.blendEquation(s.FUNC_ADD),v=Yn,w=Yn),Ve)switch(L){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qn:s.blendFunc(s.ONE,s.ONE);break;case Xu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:tt("WebGLState: Invalid blending: ",L);break}else switch(L){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case qn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Xu:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",L);break}M=null,y=null,b=null,_=null,S.set(0,0,0),A=0,g=L,R=Ve}return}de=de||z,Me=Me||Z,Fe=Fe||he,(z!==v||de!==w)&&(s.blendEquationSeparate(Ye[z],Ye[de]),v=z,w=de),(Z!==M||he!==y||Me!==b||Fe!==_)&&(s.blendFuncSeparate(J[Z],J[he],J[Me],J[Fe]),M=Z,y=he,b=Me,_=Fe),(Qe.equals(S)===!1||ye!==A)&&(s.blendColor(Qe.r,Qe.g,Qe.b,ye),S.copy(Qe),A=ye),g=L,R=!1}function ae(L,z){L.side===kt?_e(s.CULL_FACE):ne(s.CULL_FACE);let Z=L.side===en;z&&(Z=!Z),pe(Z),L.blending===xs&&L.transparent===!1?fe(on):fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let he=L.stencilWrite;o.setTest(he),he&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ne(s.SAMPLE_ALPHA_TO_COVERAGE):_e(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(L){D!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),D=L)}function me(L){L!==Ip?(ne(s.CULL_FACE),L!==F&&(L===Wu?s.cullFace(s.BACK):L===Lp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):_e(s.CULL_FACE),F=L}function ke(L){L!==G&&(k&&s.lineWidth(L),G=L)}function ee(L,z,Z){L?(ne(s.POLYGON_OFFSET_FILL),(C!==z||P!==Z)&&(C=z,P=Z,a.getReversed()&&(z=-z,Z=-Z),s.polygonOffset(z,Z))):_e(s.POLYGON_OFFSET_FILL)}function be(L){L?ne(s.SCISSOR_TEST):_e(s.SCISSOR_TEST)}function Ae(L){L===void 0&&(L=s.TEXTURE0+N-1),W!==L&&(s.activeTexture(L),W=L)}function ze(L,z,Z){Z===void 0&&(W===null?Z=s.TEXTURE0+N-1:Z=W);let he=$[Z];he===void 0&&(he={type:void 0,texture:void 0},$[Z]=he),(he.type!==L||he.texture!==z)&&(W!==Z&&(s.activeTexture(Z),W=Z),s.bindTexture(L,z||oe[L]),he.type=L,he.texture=z)}function O(){let L=$[W];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function et(){try{s.compressedTexImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Ze(){try{s.compressedTexImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function je(){try{s.texSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function ge(){try{s.texSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function lt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function Ge(){try{s.compressedTexSubImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function Je(){try{s.texStorage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function I(){try{s.texStorage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function T(){try{s.texImage2D(...arguments)}catch(L){tt("WebGLState:",L)}}function q(){try{s.texImage3D(...arguments)}catch(L){tt("WebGLState:",L)}}function ve(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function le(L,z){u[L]!==z&&(s.pixelStorei(L,z),u[L]=z)}function we(L){V.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function Re(L){ce.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),ce.copy(L))}function Q(L,z){let Z=c.get(z);Z===void 0&&(Z=new WeakMap,c.set(z,Z));let he=Z.get(L);he===void 0&&(he=s.getUniformBlockIndex(z,L.name),s.uniformBlockBinding(z,he,he),Z.set(L,he))}function te(L,z,Z){let de=c.get(z).get(L);l[de]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,de,Z),l[de]=Z)}function Te(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,$={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,y=null,w=null,b=null,_=null,S=new De(0,0,0),A=0,R=!1,D=null,F=null,G=null,C=null,P=null,V.set(0,0,s.canvas.width,s.canvas.height),ce.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ne,disable:_e,bindFramebuffer:Ne,drawBuffers:ue,useProgram:Se,setBlending:fe,setMaterial:ae,setFlipSided:pe,setCullFace:me,setLineWidth:ke,setPolygonOffset:ee,setScissorTest:be,activeTexture:Ae,bindTexture:ze,unbindTexture:O,compressedTexImage2D:et,compressedTexImage3D:Ze,texImage2D:T,texImage3D:q,pixelStorei:le,getParameter:ve,updateUBOMapping:Q,uniformBlockBinding:te,texStorage2D:Je,texStorage3D:I,texSubImage2D:je,texSubImage3D:ge,compressedTexSubImage2D:lt,compressedTexSubImage3D:Ge,scissor:we,viewport:Re,reset:Te}}function dS(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Ur("canvas")}function v(I,T,q){let ve=1,le=Je(I);if((le.width>q||le.height>q)&&(ve=q/Math.max(le.width,le.height)),ve<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let we=Math.floor(ve*le.width),Re=Math.floor(ve*le.height);d===void 0&&(d=g(we,Re));let Q=T?g(we,Re):d;return Q.width=we,Q.height=Re,Q.getContext("2d").drawImage(I,0,0,we,Re),Ke("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Re+")."),Q}else return"data"in I&&Ke("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),I;return I}function M(I){return I.generateMipmaps}function y(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,T,q,ve,le,we=!1){if(I!==null){if(s[I]!==void 0)return s[I];Ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Re;ve&&(Re=e.get("EXT_texture_norm16"),Re||Ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(q===s.FLOAT&&(Q=s.R32F),q===s.HALF_FLOAT&&(Q=s.R16F),q===s.UNSIGNED_BYTE&&(Q=s.R8),q===s.UNSIGNED_SHORT&&Re&&(Q=Re.R16_EXT),q===s.SHORT&&Re&&(Q=Re.R16_SNORM_EXT)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.R8UI),q===s.UNSIGNED_SHORT&&(Q=s.R16UI),q===s.UNSIGNED_INT&&(Q=s.R32UI),q===s.BYTE&&(Q=s.R8I),q===s.SHORT&&(Q=s.R16I),q===s.INT&&(Q=s.R32I)),T===s.RG&&(q===s.FLOAT&&(Q=s.RG32F),q===s.HALF_FLOAT&&(Q=s.RG16F),q===s.UNSIGNED_BYTE&&(Q=s.RG8),q===s.UNSIGNED_SHORT&&Re&&(Q=Re.RG16_EXT),q===s.SHORT&&Re&&(Q=Re.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RG8UI),q===s.UNSIGNED_SHORT&&(Q=s.RG16UI),q===s.UNSIGNED_INT&&(Q=s.RG32UI),q===s.BYTE&&(Q=s.RG8I),q===s.SHORT&&(Q=s.RG16I),q===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),q===s.UNSIGNED_INT&&(Q=s.RGB32UI),q===s.BYTE&&(Q=s.RGB8I),q===s.SHORT&&(Q=s.RGB16I),q===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),q===s.UNSIGNED_INT&&(Q=s.RGBA32UI),q===s.BYTE&&(Q=s.RGBA8I),q===s.SHORT&&(Q=s.RGBA16I),q===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(q===s.UNSIGNED_SHORT&&Re&&(Q=Re.RGB16_EXT),q===s.SHORT&&Re&&(Q=Re.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){let te=we?Ha:ot.getTransfer(le);q===s.FLOAT&&(Q=s.RGBA32F),q===s.HALF_FLOAT&&(Q=s.RGBA16F),q===s.UNSIGNED_BYTE&&(Q=te===wt?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&Re&&(Q=Re.RGBA16_EXT),q===s.SHORT&&Re&&(Q=Re.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function _(I,T){let q;return I?T===null||T===li||T===Ji?q=s.DEPTH24_STENCIL8:T===zn?q=s.DEPTH32F_STENCIL8:T===Jr&&(q=s.DEPTH24_STENCIL8,Ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===li||T===Ji?q=s.DEPTH_COMPONENT24:T===zn?q=s.DEPTH_COMPONENT32F:T===Jr&&(q=s.DEPTH_COMPONENT16),q}function S(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Nt&&I.minFilter!==Jt?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){let T=new WeakRef(I);n.get(I).__ref=T,p.add(T),x.register(I,T,T)}function R(I){let T=n.get(I).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function D(I){G(I.target)}function F(I){C(I.target)}function G(I){I.removeEventListener("dispose",D),R(I),N(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function C(I){I.removeEventListener("dispose",F),R(I),X(I)}function P(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):G(T))}p.clear(),u.clear()}function N(I){let T=n.get(I);if(T.__webglInit===void 0)return;let q=I.source,ve=f.get(q);if(ve){let le=ve[T.__cacheKey];le.usedTimes--,le.usedTimes===0&&k(I),Object.keys(ve).length===0&&f.delete(q)}n.remove(I)}function k(I){let T=n.get(I);s.deleteTexture(T.__webglTexture);let q=I.source,ve=f.get(q);delete ve[T.__cacheKey],a.memory.textures--}function X(I){let T=n.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=I.depthTexture;if(q&&q.renderTarget===I&&G(q),I.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(T.__webglFramebuffer[le]))for(let we=0;we<T.__webglFramebuffer[le].length;we++)s.deleteFramebuffer(T.__webglFramebuffer[le][we]);else s.deleteFramebuffer(T.__webglFramebuffer[le]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[le])}else{if(Array.isArray(T.__webglFramebuffer))for(let le=0;le<T.__webglFramebuffer.length;le++)s.deleteFramebuffer(T.__webglFramebuffer[le]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let le=0;le<T.__webglColorRenderbuffer.length;le++)T.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[le]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ve=I.textures;for(let le=0,we=ve.length;le<we;le++){let Re=n.get(ve[le]);Re.__webglTexture&&(s.deleteTexture(Re.__webglTexture),a.memory.textures--),n.remove(ve[le])}n.remove(I)}let B=0;function W(){B=0}function $(){return B}function xe(I){B=I}function se(){let I=B;return I>=i.maxTextures&&Ke("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+i.maxTextures),B+=1,I}function V(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function ce(I,T){let q=n.get(I);if(I.isVideoTexture&&lt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&q.__version!==I.version){let ve=I.image;if(ve===null)Ke("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)Ke("WebGLRenderer: Texture marked for update but image is incomplete");else{ae(q,I,T);return}}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function re(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ae(q,I,T);return}else I.isExternalTexture&&(q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function oe(I,T){let q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&q.__version!==I.version){ae(q,I,T);return}t.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function ne(I,T){let q=n.get(I);if(I.version>0&&q.__version!==I.version){pe(q,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}let _e={[gn]:s.REPEAT,[cn]:s.CLAMP_TO_EDGE,[Nr]:s.MIRRORED_REPEAT},Ne={[Nt]:s.NEAREST,[Mc]:s.NEAREST_MIPMAP_NEAREST,[js]:s.NEAREST_MIPMAP_LINEAR,[Jt]:s.LINEAR,[$r]:s.LINEAR_MIPMAP_NEAREST,[Pn]:s.LINEAR_MIPMAP_LINEAR},ue={[em]:s.NEVER,[dd]:s.ALWAYS,[tm]:s.LESS,[hd]:s.LEQUAL,[nm]:s.EQUAL,[ud]:s.GEQUAL,[im]:s.GREATER,[sm]:s.NOTEQUAL};function Se(I,T){if(T.type===zn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Jt||T.magFilter===$r||T.magFilter===js||T.magFilter===Pn||T.minFilter===Jt||T.minFilter===$r||T.minFilter===js||T.minFilter===Pn)&&Ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,_e[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,_e[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,_e[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,Ne[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,Ne[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,ue[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Nt||T.minFilter!==js&&T.minFilter!==Pn||T.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ye(I,T){let q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",D),A(T));let ve=T.source,le=f.get(ve);le===void 0&&(le={},f.set(ve,le));let we=V(T);if(we!==I.__cacheKey){le[we]===void 0&&(le[we]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),le[we].usedTimes++;let Re=le[I.__cacheKey];Re!==void 0&&(le[I.__cacheKey].usedTimes--,Re.usedTimes===0&&k(T)),I.__cacheKey=we,I.__webglTexture=le[we].texture}return q}function J(I,T,q){return Math.floor(Math.floor(I/q)/T)}function fe(I,T,q,ve){let we=I.updateRanges;if(we.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,q,ve,T.data);else{we.sort((L,z)=>L.start-z.start);let Re=0;for(let L=1;L<we.length;L++){let z=we[Re],Z=we[L],he=z.start+z.count,de=J(Z.start,T.width,4),Me=J(z.start,T.width,4);Z.start<=he+1&&de===Me&&J(Z.start+Z.count-1,T.width,4)===de?z.count=Math.max(z.count,Z.start+Z.count-z.start):(++Re,we[Re]=Z)}we.length=Re+1;let Q=t.getParameter(s.UNPACK_ROW_LENGTH),te=t.getParameter(s.UNPACK_SKIP_PIXELS),Te=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let L=0,z=we.length;L<z;L++){let Z=we[L],he=Math.floor(Z.start/4),de=Math.ceil(Z.count/4),Me=he%T.width,Fe=Math.floor(he/T.width),Qe=de,ye=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(s.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(s.TEXTURE_2D,0,Me,Fe,Qe,ye,q,ve,T.data)}I.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Q),t.pixelStorei(s.UNPACK_SKIP_PIXELS,te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Te)}}function ae(I,T,q){let ve=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ve=s.TEXTURE_3D);let le=Ye(I,T),we=T.source;t.bindTexture(ve,I.__webglTexture,s.TEXTURE0+q);let Re=n.get(we);if(we.version!==Re.__version||le===!0){if(t.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ye=ot.getPrimaries(ot.workingColorSpace),Ve=T.colorSpace===hi?null:ot.getPrimaries(T.colorSpace),nt=T.colorSpace===hi||ye===Ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let te=v(T.image,!1,i.maxTextureSize);te=Ge(T,te);let Te=r.convert(T.format,T.colorSpace),L=r.convert(T.type),z=b(T.internalFormat,Te,L,T.normalized,T.colorSpace,T.isVideoTexture);Se(ve,T);let Z,he=T.mipmaps,de=T.isVideoTexture!==!0,Me=Re.__version===void 0||le===!0,Fe=we.dataReady,Qe=S(T,te);if(T.isDepthTexture)z=_(T.format===ci,T.type),Me&&(de?t.texStorage2D(s.TEXTURE_2D,1,z,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,z,te.width,te.height,0,Te,L,null));else if(T.isDataTexture)if(he.length>0){de&&Me&&t.texStorage2D(s.TEXTURE_2D,Qe,z,he[0].width,he[0].height);for(let ye=0,Ve=he.length;ye<Ve;ye++)Z=he[ye],de?Fe&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Z.width,Z.height,Te,L,Z.data):t.texImage2D(s.TEXTURE_2D,ye,z,Z.width,Z.height,0,Te,L,Z.data);T.generateMipmaps=!1}else de?(Me&&t.texStorage2D(s.TEXTURE_2D,Qe,z,te.width,te.height),Fe&&fe(T,te,Te,L)):t.texImage2D(s.TEXTURE_2D,0,z,te.width,te.height,0,Te,L,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,z,he[0].width,he[0].height,te.depth);for(let ye=0,Ve=he.length;ye<Ve;ye++)if(Z=he[ye],T.format!==In)if(Te!==null)if(de){if(Fe)if(T.layerUpdates.size>0){let nt=bd(Z.width,Z.height,T.format,T.type);for(let Pe of T.layerUpdates){let St=Z.data.subarray(Pe*nt/Z.data.BYTES_PER_ELEMENT,(Pe+1)*nt/Z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,Pe,Z.width,Z.height,1,Te,St)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Z.width,Z.height,te.depth,Te,Z.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ye,z,Z.width,Z.height,te.depth,0,Z.data,0,0);else Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Fe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ye,0,0,0,Z.width,Z.height,te.depth,Te,L,Z.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ye,z,Z.width,Z.height,te.depth,0,Te,L,Z.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{de&&Me&&t.texStorage2D(s.TEXTURE_2D,Qe,z,he[0].width,he[0].height);for(let ye=0,Ve=he.length;ye<Ve;ye++)Z=he[ye],T.format!==In?Te!==null?de?Fe&&t.compressedTexSubImage2D(s.TEXTURE_2D,ye,0,0,Z.width,Z.height,Te,Z.data):t.compressedTexImage2D(s.TEXTURE_2D,ye,z,Z.width,Z.height,0,Z.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Fe&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Z.width,Z.height,Te,L,Z.data):t.texImage2D(s.TEXTURE_2D,ye,z,Z.width,Z.height,0,Te,L,Z.data)}else if(T.isDataArrayTexture)if(de){if(Me&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Qe,z,te.width,te.height,te.depth),Fe)if(T.layerUpdates.size>0){let ye=bd(te.width,te.height,T.format,T.type);for(let Ve of T.layerUpdates){let nt=te.data.subarray(Ve*ye/te.data.BYTES_PER_ELEMENT,(Ve+1)*ye/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ve,te.width,te.height,1,Te,L,nt)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Te,L,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,z,te.width,te.height,te.depth,0,Te,L,te.data);else if(T.isData3DTexture)de?(Me&&t.texStorage3D(s.TEXTURE_3D,Qe,z,te.width,te.height,te.depth),Fe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Te,L,te.data)):t.texImage3D(s.TEXTURE_3D,0,z,te.width,te.height,te.depth,0,Te,L,te.data);else if(T.isFramebufferTexture){if(Me)if(de)t.texStorage2D(s.TEXTURE_2D,Qe,z,te.width,te.height);else{let ye=te.width,Ve=te.height;for(let nt=0;nt<Qe;nt++)t.texImage2D(s.TEXTURE_2D,nt,z,ye,Ve,0,Te,L,null),ye>>=1,Ve>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let ye=s.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),te.parentNode!==ye){ye.appendChild(te),u.add(T),ye.onpaint=Ve=>{let nt=Ve.changedElements;for(let Pe of u)nt.includes(Pe.image)&&(Pe.needsUpdate=!0)},ye.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,te);else{let nt=s.RGBA,Pe=s.RGBA,St=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,nt,Pe,St,te)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(he.length>0){if(de&&Me){let ye=Je(he[0]);t.texStorage2D(s.TEXTURE_2D,Qe,z,ye.width,ye.height)}for(let ye=0,Ve=he.length;ye<Ve;ye++)Z=he[ye],de?Fe&&t.texSubImage2D(s.TEXTURE_2D,ye,0,0,Te,L,Z):t.texImage2D(s.TEXTURE_2D,ye,z,Te,L,Z);T.generateMipmaps=!1}else if(de){if(Me){let ye=Je(te);t.texStorage2D(s.TEXTURE_2D,Qe,z,ye.width,ye.height)}Fe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te,L,te)}else t.texImage2D(s.TEXTURE_2D,0,z,Te,L,te);M(T)&&T.mipmapsAutoUpdate===!0&&y(ve),Re.__version=we.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function pe(I,T,q){if(T.image.length!==6)return;let ve=Ye(I,T),le=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+q);let we=n.get(le);if(le.version!==we.__version||ve===!0){t.activeTexture(s.TEXTURE0+q);let Re=ot.getPrimaries(ot.workingColorSpace),Q=T.colorSpace===hi?null:ot.getPrimaries(T.colorSpace),te=T.colorSpace===hi||Re===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let Te=T.isCompressedTexture||T.image[0].isCompressedTexture,L=T.image[0]&&T.image[0].isDataTexture,z=[];for(let Pe=0;Pe<6;Pe++)!Te&&!L?z[Pe]=v(T.image[Pe],!0,i.maxCubemapSize):z[Pe]=L?T.image[Pe].image:T.image[Pe],z[Pe]=Ge(T,z[Pe]);let Z=z[0],he=r.convert(T.format,T.colorSpace),de=r.convert(T.type),Me=b(T.internalFormat,he,de,T.normalized,T.colorSpace),Fe=T.isVideoTexture!==!0,Qe=we.__version===void 0||ve===!0,ye=le.dataReady,Ve=S(T,Z);Se(s.TEXTURE_CUBE_MAP,T);let nt;if(T.isDepthTexture){if(Me=_(T.format===ci,T.type),Qe)if(Fe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Me,Z.width,Z.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,Z.width,Z.height,0,he,de,null)}else if(Te){Fe&&Qe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,Me,Z.width,Z.height);for(let Pe=0;Pe<6;Pe++){nt=z[Pe].mipmaps;for(let St=0;St<nt.length;St++){let Xt=nt[St];T.format!==In?he!==null?Fe?ye&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St,0,0,Xt.width,Xt.height,he,Xt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St,Me,Xt.width,Xt.height,0,Xt.data):Ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St,0,0,Xt.width,Xt.height,he,de,Xt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St,Me,Xt.width,Xt.height,0,he,de,Xt.data)}}}else{if(nt=T.mipmaps,Fe&&Qe){nt.length>0&&Ve++;let Pe=Je(z[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Ve,Me,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(L){Fe?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,z[Pe].width,z[Pe].height,he,de,z[Pe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,z[Pe].width,z[Pe].height,0,he,de,z[Pe].data);for(let St=0;St<nt.length;St++){let xi=nt[St].image[Pe].image;Fe?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St+1,0,0,xi.width,xi.height,he,de,xi.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St+1,Me,xi.width,xi.height,0,he,de,xi.data)}}else{Fe?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,he,de,z[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Me,he,de,z[Pe]);for(let St=0;St<nt.length;St++){let Xt=nt[St];Fe?ye&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St+1,0,0,he,de,Xt.image[Pe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,St+1,Me,he,de,Xt.image[Pe])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),we.__version=le.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function me(I,T,q,ve,le,we){let Re=r.convert(q.format,q.colorSpace),Q=r.convert(q.type),te=b(q.internalFormat,Re,Q,q.normalized,q.colorSpace),Te=n.get(T),L=n.get(q);if(L.__renderTarget=T,!Te.__hasExternalTextures){let z=Math.max(1,T.width>>we),Z=Math.max(1,T.height>>we);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,we,te,z,Z,T.depth,0,Re,Q,null):t.texImage2D(le,we,te,z,Z,0,Re,Q,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),ge(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,le,L.__webglTexture,0,je(T)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,le,L.__webglTexture,we),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ke(I,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let ve=T.depthTexture,le=ve&&ve.isDepthTexture?ve.type:null,we=_(T.stencilBuffer,le),Re=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ge(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(T),we,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(T),we,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,we,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Re,s.RENDERBUFFER,I)}else{let ve=T.textures;for(let le=0;le<ve.length;le++){let we=ve[le],Re=r.convert(we.format,we.colorSpace),Q=r.convert(we.type),te=b(we.internalFormat,Re,Q,we.normalized,we.colorSpace);ge(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,je(T),te,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,je(T),te,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,te,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ee(I,T,q){let ve=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(T.depthTexture);le.__renderTarget=T;let we=ve?T.depthTexture.image[0]:T.depthTexture.image;(!le.__webglTexture||we.width!==T.width||we.height!==T.height)&&(we.width=T.width,we.height=T.height,T.depthTexture.needsUpdate=!0),ve?ne(T.depthTexture,0):ce(T.depthTexture,0);let Re=le.__webglTexture,Q=je(T),te=ve?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,Te=T.depthTexture.format===ci?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hi)ge(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,te,Re,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,Te,te,Re,0);else if(T.depthTexture.format===ci)ge(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Te,te,Re,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,Te,te,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(I){let T=n.get(I),q=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let ve=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ve){let le=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ve.removeEventListener("dispose",le)};ve.addEventListener("dispose",le),T.__depthDisposeCallback=le}T.__boundDepthTexture=ve}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let ve=0;ve<6;ve++)ee(T.__webglFramebuffer[ve],I,ve);else I.texture.mipmaps.length>0?ee(T.__webglFramebuffer[0],I,0):ee(T.__webglFramebuffer,I,0);else if(q){T.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ve]),T.__webglDepthbuffer[ve]===void 0)T.__webglDepthbuffer[ve]=s.createRenderbuffer(),ke(T.__webglDepthbuffer[ve],I,!1);else{let le=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,we)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ke(T.__webglDepthbuffer,I,!1);else{let le=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,we),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,we)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ae(I,T,q){let ve=n.get(I);T!==void 0&&me(ve.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&be(I)}function ze(I){let T=I.texture,q=n.get(I),ve=n.get(T);I.addEventListener("dispose",F),A(I);let le=I.textures,we=I.isWebGLCubeRenderTarget===!0,Re=le.length>1;if(Re||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=T.version,a.memory.textures++),we){q.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){q.__webglFramebuffer[Q]=[];for(let te=0;te<T.mipmaps.length;te++)q.__webglFramebuffer[Q][te]=s.createFramebuffer()}else q.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)q.__webglFramebuffer[Q]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Re)for(let Q=0,te=le.length;Q<te;Q++){let Te=n.get(le[Q]);Te.__webglTexture===void 0&&(Te.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&ge(I)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Q=0;Q<le.length;Q++){let te=le[Q];q.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Q]);let Te=r.convert(te.format,te.colorSpace),L=r.convert(te.type),z=b(te.internalFormat,Te,L,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),Z=je(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,z,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,q.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ke(q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(we){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),Se(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)me(q.__webglFramebuffer[Q][te],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else me(q.__webglFramebuffer[Q],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(T)?y(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let Q=0,te=le.length;Q<te;Q++){let Te=le[Q],L=n.get(Te),z=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(z,L.__webglTexture),Se(z,Te),me(q.__webglFramebuffer,I,Te,s.COLOR_ATTACHMENT0+Q,z,0),M(Te)&&y(z)}t.unbindTexture()}else{let Q=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,ve.__webglTexture),Se(Q,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)me(q.__webglFramebuffer[te],I,T,s.COLOR_ATTACHMENT0,Q,te);else me(q.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,Q,0);M(T)?y(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&be(I)}function O(I){let T=I.textures;for(let q=0,ve=T.length;q<ve;q++){let le=T[q];if(M(le)&&le.mipmapsAutoUpdate===!0){let we=w(I),Re=n.get(le).__webglTexture;t.bindTexture(we,Re),y(we),t.unbindTexture()}}}let et=[];function Ze(I){if(I.samples>0){if(ge(I)===!1){let T=I.textures,q=I.width,ve=I.height,le=s.COLOR_BUFFER_BIT,we=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Re=n.get(I),Q=T.length>1;if(Q)for(let Te=0;Te<T.length;Te++)t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<T.length;Te++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let L=n.get(T[Te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,q,ve,0,0,q,ve,le,s.NEAREST),l===!0&&(et.length=0,et.push(s.COLOR_ATTACHMENT0+Te),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&et.push(we),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let Te=0;Te<T.length;Te++){t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let L=n.get(T[Te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Re.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,L,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function je(I){return Math.min(i.maxSamples,I.samples)}function ge(I){let T=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(I){let T=a.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Ge(I,T){let q=I.colorSpace,ve=I.format,le=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||q!==jt&&q!==hi&&(ot.getTransfer(q)===wt?(ve!==In||le!==_n)&&Ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",q)),T}function Je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=W,this.getTextureUnits=$,this.setTextureUnits=xe,this.setTexture2D=ce,this.setTexture2DArray=re,this.setTexture3D=oe,this.setTextureCube=ne,this.rebindTextures=Ae,this.setupRenderTarget=ze,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ge,this.dispose=P}function fS(s,e){function t(n,i=hi){let r,a=ot.getTransfer(i);if(n===_n)return s.UNSIGNED_BYTE;if(n===bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===id)return s.BYTE;if(n===sd)return s.SHORT;if(n===Jr)return s.UNSIGNED_SHORT;if(n===Sc)return s.INT;if(n===li)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===Vt)return s.HALF_FLOAT;if(n===od)return s.ALPHA;if(n===ld)return s.RGB;if(n===In)return s.RGBA;if(n===Hi)return s.DEPTH_COMPONENT;if(n===ci)return s.DEPTH_STENCIL;if(n===Tc)return s.RED;if(n===Ec)return s.RED_INTEGER;if(n===vs)return s.RG;if(n===Ac)return s.RG_INTEGER;if(n===Rc)return s.RGBA_INTEGER;if(n===Eo||n===Ao||n===Ro||n===Co)if(a===wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Co)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cc||n===Pc||n===Ic||n===Lc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dc||n===Nc||n===Fc||n===Uc||n===Oc||n===Po||n===Bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dc||n===Nc)return a===wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uc)return r.COMPRESSED_R11_EAC;if(n===Oc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Po)return r.COMPRESSED_RG11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===kc||n===Hc||n===Gc||n===Vc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===$c||n===Jc||n===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jc)return a===wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===eh||n===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===Io||n===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var pS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mS=`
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

}`,Od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new At({vertexShader:pS,fragmentShader:mS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new Kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bd=class extends Mi{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Od,g={},v=t.getContextAttributes(),M=null,y=null,w=[],b=[],_=new ie,S=null,A=null,R=new $t;R.viewport=new Et;let D=new $t;D.viewport=new Et;let F=[R,D],G=new mc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ce=w[V];return ce===void 0&&(ce=new zr,w[V]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(V){let ce=w[V];return ce===void 0&&(ce=new zr,w[V]=ce),ce.getGripSpace()},this.getHand=function(V){let ce=w[V];return ce===void 0&&(ce=new zr,w[V]=ce),ce.getHandSpace()};function N(V){let ce=b.indexOf(V.inputSource);if(ce===-1)return;let re=w[ce];re!==void 0&&(re.update(V.inputSource,V.frame,c||a),re.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",X);for(let V=0;V<w.length;V++){let ce=b[V];ce!==null&&(b[V]=null,w[V].disconnect(ce))}C=null,P=null,m.reset();for(let V in g)delete g[V];if(e.setRenderTarget(M),f=null,d=null,u=null,i=null,y=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),A!==null){let V=A.camera;V.fov=A.fov,V.zoom=A.zoom,V.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&Ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",k),i.addEventListener("inputsourceschange",X),v.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,ne=null;v.depth&&(ne=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=v.stencil?ci:Hi,oe=v.stencil?Ji:li);let _e={colorFormat:t.RGBA8,depthFormat:ne,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(_e),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new zt(d.textureWidth,d.textureHeight,{format:In,type:_n,depthTexture:new oi(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,re),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new zt(f.framebufferWidth,f.framebufferHeight,{format:In,type:_n,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),se.setContext(i),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function X(V){for(let ce=0;ce<V.removed.length;ce++){let re=V.removed[ce],oe=b.indexOf(re);oe>=0&&(b[oe]=null,w[oe].disconnect(re))}for(let ce=0;ce<V.added.length;ce++){let re=V.added[ce],oe=b.indexOf(re);if(oe===-1){for(let _e=0;_e<w.length;_e++)if(_e>=b.length){b.push(re),oe=_e;break}else if(b[_e]===null){b[_e]=re,oe=_e;break}if(oe===-1)break}let ne=w[oe];ne&&ne.connect(re)}}function B(V,ce){ce===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ce.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let ce=V.near,re=V.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(re=m.depthFar)),G.near=D.near=R.near=ce,G.far=D.far=R.far=re,(C!==G.near||P!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),C=G.near,P=G.far),G.layers.mask=V.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let oe=V.parent,ne=G.cameras;B(G,oe);for(let _e=0;_e<ne.length;_e++)B(ne[_e],oe);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&V.isPerspectiveCamera&&(A={camera:V,fov:V.fov,zoom:V.zoom}),W(V,G,oe)};function W(V,ce,re){re===null?V.matrix.copy(ce.matrixWorld):(V.matrix.copy(re.matrixWorld),V.matrix.invert(),V.matrix.multiply(ce.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ce.projectionMatrix),V.projectionMatrixInverse.copy(ce.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(V){return g[V]};let $=null;function xe(V,ce){if(h=ce.getViewerPose(c||a),p=ce,h!==null){let re=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let oe=!1;re.length!==G.cameras.length&&(G.cameras.length=0,oe=!0);for(let ue=0;ue<re.length;ue++){let Se=re[ue],Ye=null;if(f!==null)Ye=f.getViewport(Se);else{let fe=u.getViewSubImage(d,Se);Ye=fe.viewport,ue===0&&(e.setRenderTargetTextures(y,fe.colorTexture,fe.depthStencilTexture),e.setRenderTarget(y))}let J=F[ue];J===void 0&&(J=new $t,J.layers.enable(ue),J.viewport=new Et,F[ue]=J),J.matrix.fromArray(Se.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Se.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(Ye.x,Ye.y,Ye.width,Ye.height),ue===0&&(G.matrix.copy(J.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),oe===!0&&G.cameras.push(J)}let ne=i.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let ue=u.getDepthInformation(re[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,i.renderState)}if(ne&&ne.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<re.length;ue++){let Se=re[ue].camera;if(Se){let Ye=g[Se];Ye||(Ye=new eo,g[Se]=Ye);let J=u.getCameraImage(Se);Ye.sourceTexture=J}}}}for(let re=0;re<w.length;re++){let oe=b[re],ne=w[re];oe!==null&&ne!==void 0&&ne.update(oe,ce,c||a)}$&&$(V,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}let se=new Bm;se.setAnimationLoop(xe),this.setAnimationLoop=function(V){$=V},this.dispose=function(){}}},gS=new $e,Km=new st;Km.set(-1,0,0,0,1,0,0,0,1);function xS(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,yd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,v,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===en&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===en&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),M=v.envMap,y=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(gS.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Km),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function vS(s,e,t,n){let i={},r={};function a(v,M){let y=M.program;n.uniformBlockBinding(v,y,i[v.id])}function o(v,M){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let w=M.program;n.updateUBOMapping(v,w);let b=e.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),y=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=i[v.id],y=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,_=y.length;b<_;b++){let S=y[b];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)h(S[A],b,A,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,w){if(d(v,M,y,w)===!0){let b=v.__offset,_=v.value;if(Array.isArray(_)){let S=0;for(let A=0;A<_.length;A++){let R=_[A],D=x(R,!0);u(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function d(v,M,y,w){let b=v.value,_=M+"_"+y;if(Array.isArray(b)){w[_]===void 0&&(w[_]=[]);let S=w[_],A=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(A=!0);return A}return f(b,w,_)}function f(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let w=M[y];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,w=16;for(let _=0,S=M.length;_<S;_++){let A=Array.isArray(M[_])?M[_]:[M[_]];for(let R=0,D=A.length;R<D;R++){let F=A[R],G=Array.isArray(F.value)?F.value:[F.value],C=Array.isArray(M[_])||Array.isArray(F.value),P=y;for(let k=0,X=G.length;k<X;k++){let B=G[k],W=x(B,C),$=y%w,xe=$%W.boundary,se=$+xe;y+=xe,se!==0&&w-se<W.storage&&(y+=w-se),k===0&&(P=y),y+=W.storage}let N=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new N((y-P)/Float32Array.BYTES_PER_ELEMENT),F.__offset=P}}let b=y%w;return b>0&&(y+=w-b),v.__size=y,v.__cache={},this}function x(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Ke("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:a,update:o,dispose:g}}var _S=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function yS(){return Ai===null&&(Ai=new bi(_S,16,16,vs,Vt),Ai.name="DFG_LUT",Ai.minFilter=Jt,Ai.magFilter=Jt,Ai.wrapS=cn,Ai.wrapT=cn,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var lh=class{constructor(e={}){let{canvas:t=rm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=_n}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([Rc,Ac,Ec]),g=new Set([_n,li,Jr,Ji,bc,wc]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,b=null,_=[],S=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,G=null,C=null,P=null;this._outputColorSpace=It;let N=0,k=0,X=null,B=-1,W=null,$=new Et,xe=new Et,se=null,V=new De(0),ce=0,re=t.width,oe=t.height,ne=1,_e=null,Ne=null,ue=new Et(0,0,re,oe),Se=new Et(0,0,re,oe),Ye=!1,J=new ds,fe=new Zl,ae=!1,pe=!1,me=new $e,ke=new U,ee=new Et,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function ze(){return X===null?ne:1}let O=n;function et(E,H){return t.getContext(E,H)}let Ze,je,ge,lt,Ge,Je,I,T,q,ve,le,we,Re,Q,te,Te,L,z,Z,he,de,Me,Fe;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ve,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),O===null){let H="webgl2";if(O=et(H,E),O===null)throw et(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Qe()}catch(E){throw t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),tt("WebGLRenderer: "+E.message),E}function Qe(){Ze=new Iy(O),Ze.init(),de=new fS(O,Ze),je=new yy(O,Ze,e,de),ge=new uS(O,Ze),je.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),G=O.createFramebuffer(),C=O.createFramebuffer(),P=O.createFramebuffer(),lt=new Ny(O),Ge=new JM,Je=new dS(O,Ze,ge,Ge,je,de,lt),I=new Py(R),T=new Ux(O),Me=new vy(O,T),q=new Ly(O,T,lt,Me),ve=new Uy(O,q,T,Me,lt),z=new Fy(O,je,Je),te=new My(Ge),le=new $M(R,I,Ze,je,Me,te),we=new xS(R,Ge),Re=new QM,Q=new rS(Ze),L=new xy(R,I,ge,ve,p,l),Te=new hS(R,ve,je),Fe=new vS(O,lt,je,ge),Z=new _y(O,Ze,lt),he=new Dy(O,Ze,lt),lt.programs=le.programs,R.capabilities=je,R.extensions=Ze,R.properties=Ge,R.renderLists=Re,R.shadowMap=Te,R.state=ge,R.info=lt}x!==_n&&(A=new By(x,t.width,t.height,o,i,r));let ye=new Bd(R,O);this.xr=ye,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let E=Ze.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ze.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(E){E!==void 0&&(ne=E,this.setSize(re,oe,!1))},this.getSize=function(E){return E.set(re,oe)},this.setSize=function(E,H,j=!0){if(ye.isPresenting){Ke("WebGLRenderer: Can't change size while VR device is presenting.");return}re=E,oe=H,t.width=Math.floor(E*ne),t.height=Math.floor(H*ne),j===!0&&(t.style.width=E+"px",t.style.height=H+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(re*ne,oe*ne).floor()},this.setDrawingBufferSize=function(E,H,j){re=E,oe=H,ne=j,t.width=Math.floor(E*j),t.height=Math.floor(H*j),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(x===_n){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){Ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(ue)},this.setViewport=function(E,H,j,Y){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,H,j,Y),ge.viewport($.copy(ue).multiplyScalar(ze()).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,H,j,Y){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,H,j,Y),ge.scissor(xe.copy(Se).multiplyScalar(ze()).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(E){ge.setScissorTest(Ye=E)},this.setOpaqueSort=function(E){_e=E},this.setTransparentSort=function(E){Ne=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,j=!0){let Y=0;if(E){let K=!1;if(X!==null){let Ce=X.texture.format;K=m.has(Ce)}if(K){let Ce=X.texture.type,He=g.has(Ce),Ie=L.getClearColor(),Ue=L.getClearAlpha(),We=Ie.r,rt=Ie.g,mt=Ie.b;He?(v[0]=We,v[1]=rt,v[2]=mt,v[3]=Ue,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=We,M[1]=rt,M[2]=mt,M[3]=Ue,O.clearBufferiv(O.COLOR,0,M))}else Y|=O.COLOR_BUFFER_BIT}H&&(Y|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),j&&(Y|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&O.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ve,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),L.dispose(),Re.dispose(),Q.dispose(),Je.dispose(),Ge.dispose(),I.dispose(),ve.dispose(),q.dispose(),Me.dispose(),Fe.dispose(),le.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",nl),ye.removeEventListener("sessionend",Ma),jn.stop()};function Ve(E){E.preventDefault(),Ga("WebGLRenderer: Context Lost."),D=!0}function nt(){Ga("WebGLRenderer: Context Restored."),D=!1;let E=lt.autoReset,H=Te.enabled,j=Te.autoUpdate,Y=Te.needsUpdate,K=Te.type;Qe(),lt.autoReset=E,Te.enabled=H,Te.autoUpdate=j,Te.needsUpdate=Y,Te.type=K}function Pe(E){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function St(E){let H=E.target;H.removeEventListener("dispose",St),Xt(H)}function Xt(E){xi(E),Ge.remove(E)}function xi(E){let H=Ge.get(E).programs;H!==void 0&&(H.forEach(function(j){le.releaseProgram(j)}),E.isShaderMaterial&&le.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,j,Y,K,Ce){H===null&&(H=be);let He=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ie=Qh(E,H,j,Y,K);ge.setMaterial(Y,He);let Ue=j.index,We=1;if(Y.wireframe===!0){if(Ue=q.getWireframeAttribute(j),Ue===void 0)return;We=2}let rt=j.drawRange,mt=j.attributes.position,Xe=rt.start*We,gt=(rt.start+rt.count)*We;Ce!==null&&(Xe=Math.max(Xe,Ce.start*We),gt=Math.min(gt,(Ce.start+Ce.count)*We)),Ue!==null?(Xe=Math.max(Xe,0),gt=Math.min(gt,Ue.count)):mt!=null&&(Xe=Math.max(Xe,0),gt=Math.min(gt,mt.count));let qt=gt-Xe;if(qt<0||qt===1/0)return;Me.setup(K,Y,Ie,j,Ue);let Dt,Ct=Z;if(Ue!==null&&(Dt=T.get(Ue),Ct=he,Ct.setIndex(Dt)),K.isMesh)Y.wireframe===!0?(ge.setLineWidth(Y.wireframeLinewidth*ze()),Ct.setMode(O.LINES)):Ct.setMode(O.TRIANGLES);else if(K.isLine){let dn=Y.linewidth;dn===void 0&&(dn=1),ge.setLineWidth(dn*ze()),K.isLineSegments?Ct.setMode(O.LINES):K.isLineLoop?Ct.setMode(O.LINE_LOOP):Ct.setMode(O.LINE_STRIP)}else K.isPoints?Ct.setMode(O.POINTS):K.isSprite&&Ct.setMode(O.TRIANGLES);if(K.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Ct.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let dn=K._multiDrawStarts,qe=K._multiDrawCounts,Sn=K._multiDrawCount,bt=Ue?T.get(Ue).bytesPerElement:1,Rs=Ge.get(Y).currentProgram.getUniforms();for(let fn=0;fn<Sn;fn++)Rs.setValue(O,"_gl_DrawID",fn),Ct.render(dn[fn]/bt,qe[fn])}else if(K.isInstancedMesh)Ct.renderInstances(Xe,qt,K.count);else if(j.isInstancedBufferGeometry){let dn=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,qe=Math.min(j.instanceCount,dn);Ct.renderInstances(Xe,qt,qe)}else Ct.render(Xe,qt)};function tl(E,H,j,Y){F!==null&&E.isNodeMaterial&&F.setObject(Y,E),ae===!0&&te.setState(E,j,!1),E.transparent===!0&&E.side===kt&&E.forceSinglePass===!1?(E.side=en,E.needsUpdate=!0,ss(E,H,Y),E.side=Ei,E.needsUpdate=!0,ss(E,H,Y),E.side=kt):ss(E,H,Y)}this.compile=function(E,H,j=null){j===null&&(j=E),F!==null&&F.renderStart(E,H,j),b=Q.get(j),b.init(H),S.push(b),j.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),E!==j&&E.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(b.pushLight(K),K.castShadow&&b.pushShadow(K))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),pe=this.localClippingEnabled,ae=te.init(this.clippingPlanes,pe),ae===!0&&te.setGlobalState(this.clippingPlanes,H),F!==null&&Te.render(b.state.shadowsArray,j,H);let Y=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let He=0;He<Ce.length;He++){let Ie=Ce[He];tl(Ie,j,H,K),Y.add(Ie)}else tl(Ce,j,H,K),Y.add(Ce)}),b=S.pop(),F!==null&&F.renderEnd(),Y},this.compileAsync=function(E,H,j=null){let Y=this.compile(E,H,j);return new Promise(K=>{function Ce(){if(Y.forEach(function(He){let Ue=Ge.get(He).currentProgram;(Ue===void 0||Ue.isReady())&&Y.delete(He)}),Y.size===0){K(E);return}setTimeout(Ce,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let _a=null;function ya(E){_a&&_a(E)}function nl(){jn.stop()}function Ma(){jn.start()}let jn=new Bm;jn.setAnimationLoop(ya),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(E){_a=E,ye.setAnimationLoop(E),E===null?jn.stop():jn.start()},ye.addEventListener("sessionstart",nl),ye.addEventListener("sessionend",Ma),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(E,H);let j=ye.enabled===!0&&ye.isPresenting===!0,Y=A!==null&&(X===null||j)&&A.begin(R,X);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(H),H=ye.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,H,X),b=Q.get(E,S.length),b.init(H),b.state.textureUnits=Je.getTextureUnits(),S.push(b),me.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?fe.setFromArrayCamera(H):J.setFromProjectionMatrix(me,Wn,H.reversedDepth),pe=this.localClippingEnabled,ae=te.init(this.clippingPlanes,pe),w=Re.get(E,_.length),w.init(),_.push(w),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let He=R.xr.getDepthSensingMesh();He!==null&&ur(He,H,-1/0,R.sortObjects)}ur(E,H,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(_e,Ne),Ae=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ae&&L.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ae===!0&&te.beginShadows();let K=b.state.shadowsArray;if(Te.render(K,E,H),ae===!0&&te.endShadows(),(Y&&A.hasRenderPass())===!1){let He=w.opaque,Ie=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Ue=H.cameras;if(Ie.length>0)for(let We=0,rt=Ue.length;We<rt;We++){let mt=Ue[We];il(He,Ie,E,mt)}Ae&&L.render(E);for(let We=0,rt=Ue.length;We<rt;We++){let mt=Ue[We];dr(w,E,mt,mt.viewport)}}else Ie.length>0&&il(He,Ie,E,H),Ae&&L.render(E),dr(w,E,H)}X!==null&&k===0&&(Je.updateMultisampleRenderTarget(X),Je.updateRenderTargetMipmap(X)),Y&&A.end(R),E.isScene===!0&&E.onAfterRender(R,E,H),Me.resetDefaultState(),B=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],Je.setTextureUnits(b.state.textureUnits),ae===!0&&te.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function ur(E,H,j,Y){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)j=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let He=H.isArrayCamera?fe:J;if(!E.frustumCulled||E.intersectsFrustum(He)){Y&&ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(me);let Ie=ve.update(E),Ue=E.material;Ue.visible&&w.push(E,Ie,Ue,j,ee.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let He=H.isArrayCamera?fe:J;if(!E.frustumCulled||E.intersectsFrustum(He)){let Ie=ve.update(E),Ue=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ee.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),ee.copy(Ie.boundingSphere.center)),ee.applyMatrix4(E.matrixWorld).applyMatrix4(me)),Array.isArray(Ue)){let We=Ie.groups;for(let rt=0,mt=We.length;rt<mt;rt++){let Xe=We[rt],gt=Ue[Xe.materialIndex];gt&&gt.visible&&w.push(E,Ie,gt,j,ee.z,Xe,H)}}else Ue.visible&&w.push(E,Ie,Ue,j,ee.z,null,H)}}}let Ce=E.children;for(let He=0,Ie=Ce.length;He<Ie;He++)ur(Ce[He],H,j,Y)}function dr(E,H,j,Y){let{opaque:K,transmissive:Ce,transparent:He}=E;b.setupLightsView(j),ae===!0&&te.setGlobalState(R.clippingPlanes,j),Y&&ge.viewport($.copy(Y)),K.length>0&&Qn(K,H,j),Ce.length>0&&Qn(Ce,H,j),He.length>0&&Qn(He,H,j),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function il(E,H,j,Y){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Xe=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new zt(1,1,{generateMipmaps:!0,type:Xe?Vt:_n,minFilter:Pn,samples:Math.max(4,je.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let Ce=b.state.transmissionRenderTarget[Y.id],He=Y.viewport||$;Ce.setSize(He.z*R.transmissionResolutionScale,He.w*R.transmissionResolutionScale);let Ie=R.getRenderTarget(),Ue=R.getActiveCubeFace(),We=R.getActiveMipmapLevel();R.setRenderTarget(Ce),R.getClearColor(V),ce=R.getClearAlpha(),ce<1&&R.setClearColor(16777215,.5),R.clear(),Ae&&L.render(j);let rt=R.toneMapping;R.toneMapping=Kn;let mt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ae===!0&&te.setGlobalState(R.clippingPlanes,Y),Qn(E,j,Y),Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let gt=0,qt=H.length;gt<qt;gt++){let Dt=H[gt],{object:Ct,geometry:dn,material:qe,group:Sn}=Dt;if(qe.side===kt&&Ct.layers.test(Y.layers)){let bt=qe.side;qe.side=en,qe.needsUpdate=!0,vi(Ct,j,Y,dn,qe,Sn),qe.side=bt,qe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Je.updateMultisampleRenderTarget(Ce),Je.updateRenderTargetMipmap(Ce))}R.setRenderTarget(Ie,Ue,We),R.setClearColor(V,ce),mt!==void 0&&(Y.viewport=mt),R.toneMapping=rt}function Qn(E,H,j){let Y=H.isScene===!0?H.overrideMaterial:null;for(let K=0,Ce=E.length;K<Ce;K++){let He=E[K],{object:Ie,geometry:Ue,group:We}=He,rt=He.material;rt.allowOverride===!0&&Y!==null&&(rt=Y),Ie.layers.test(j.layers)&&vi(Ie,H,j,Ue,rt,We)}}function vi(E,H,j,Y,K,Ce){F!==null&&K.isNodeMaterial&&F.setObject(E,K),E.onBeforeRender(R,H,j,Y,K,Ce),E.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(R,H,j,Y,E,Ce),K.transparent===!0&&K.side===kt&&K.forceSinglePass===!1?(K.side=en,K.needsUpdate=!0,R.renderBufferDirect(j,H,Y,K,E,Ce),K.side=Ei,K.needsUpdate=!0,R.renderBufferDirect(j,H,Y,K,E,Ce),K.side=kt):R.renderBufferDirect(j,H,Y,K,E,Ce),E.onAfterRender(R,H,j,Y,K,Ce)}function ei(E){let H=0;for(let j of E)j.texture!==null&&H++;return H}function ss(E,H,j){H.isScene!==!0&&(H=be);let Y=Ge.get(E),K=b.state.lights,Ce=b.state.shadowsArray,He=K.state.version,Ie=le.getParameters(E,K.state,Ce,H,j,b.state.lightProbeGridArray),Ue=le.getProgramCacheKey(Ie),We=Y.programs;Y.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,Y.fog=H.fog;let rt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Y.envMap=I.get(E.envMap||Y.environment,rt),Y.envMapRotation=Y.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",St),We=new Map,Y.programs=We,Y.programVariants=new Map);let mt=We.get(Ue);if(mt!==void 0){if(Y.currentProgram===mt&&Y.lightsStateVersion===He)return sl(E,Ie),mt}else Ie.uniforms=le.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,j,Ie),E.onBeforeCompile(Ie,R),mt=le.acquireProgram(Ie,Ue),We.set(Ue,mt),Y.uniforms=Ie.uniforms;let Xe=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Xe.clippingPlanes=te.uniform),sl(E,Ie),Y.needsLights=rl(E),Y.lightsStateVersion=He,Y.needsLights&&(Xe.ambientLightColor.value=K.state.ambient,Xe.lightProbe.value=K.state.probe,Xe.sunLights.value=K.state.sun,Xe.sunLightShadows.value=K.state.sunShadow,Xe.directionalLights.value=K.state.directional,Xe.directionalLightShadows.value=K.state.directionalShadow,Xe.spotLights.value=K.state.spot,Xe.spotLightShadows.value=K.state.spotShadow,Xe.rectAreaLights.value=K.state.rectArea,Xe.ltc_1.value=K.state.rectAreaLTC1,Xe.ltc_2.value=K.state.rectAreaLTC2,Xe.pointLights.value=K.state.point,Xe.pointLightShadows.value=K.state.pointShadow,Xe.hemisphereLights.value=K.state.hemi,Xe.sunShadowMatrix.value=K.state.sunShadowMatrix,Xe.sunShadowCascade.value=K.state.sunShadowCascade,Xe.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Xe.spotLightMatrix.value=K.state.spotLightMatrix,Xe.spotLightMap.value=K.state.spotLightMap,Xe.pointShadowMatrix.value=K.state.pointShadowMatrix),Y.numLightProbeGrids=ei(b.state.lightProbeGridArray),Y.currentProgram=mt,Y.uniformsList=null,mt}function Sa(E,H,j,Y,K){let Ce=Ge.get(E),He=Ce.currentProgram.id+","+Y+","+K,Ie=Ce.programVariants.get(He);return Ie===void 0?(Ie=ss(E,H,j),Ce.programVariants.set(He,Ie)):(Ce.currentProgram=Ie,Ce.uniformsList=null,Ce.outputColorSpace=Y,Ce.toneMapping=K),Ie}function fr(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=Qr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function sl(E,H){let j=Ge.get(E);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function Qh(E,H,j,Y,K){H.isScene!==!0&&(H=be),Je.resetTextureUnits();let Ce=H.fog,He=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?H.environment:null,Ie=X===null?R.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:ot.workingColorSpace,Ue=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,We=I.get(Y.envMap||He,Ue),rt=Y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,mt=!!j.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Xe=!!j.morphAttributes.position,gt=!!j.morphAttributes.normal,qt=!!j.morphAttributes.color,Dt=Kn;Y.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Dt=R.toneMapping);let Ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,dn=Ct!==void 0?Ct.length:0,qe=Ge.get(Y),Sn=b.state.lights;if(ae===!0&&(pe===!0||E!==W)){let Ht=E===W&&Y.id===B;te.setState(Y,E,Ht)}let bt=!1,Rs=!1;Y.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Sn.state.version||K.isBatchedMesh&&qe.batching===!1||!K.isBatchedMesh&&qe.batching===!0||K.isBatchedMesh&&qe.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&qe.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&qe.instancing===!1||!K.isInstancedMesh&&qe.instancing===!0||K.isSkinnedMesh&&qe.skinning===!1||!K.isSkinnedMesh&&qe.skinning===!0||K.isInstancedMesh&&qe.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&qe.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&qe.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&qe.instancingMorph===!1&&K.morphTexture!==null||qe.envMap!==We||Y.fog===!0&&qe.fog!==Ce||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==te.numPlanes||qe.numIntersection!==te.numIntersection)||qe.vertexAlphas!==rt||qe.vertexTangents!==mt||qe.morphTargets!==Xe||qe.morphNormals!==gt||qe.morphColors!==qt||qe.morphTargetsCount!==dn||qe.numLightProbeGrids!==ei(b.state.lightProbeGridArray)?bt=!0:(qe.outputColorSpace!==Ie||qe.toneMapping!==Dt)&&(Rs=!0):(bt=!0,qe.__version=Y.version);let fn=qe.currentProgram;(bt===!0||Rs===!0)&&(fn=Rs===!0?Sa(Y,H,K,Ie,Dt):ss(Y,H,K),F&&Y.isNodeMaterial&&F.onUpdateProgram(Y,fn,qe));let al=!1,rs=!1,Cs=!1,yt=fn.getUniforms(),ln=qe.uniforms;if(ge.useProgram(fn.program)&&(al=!0,rs=!0,Cs=!0),Y.id!==B&&(B=Y.id,rs=!0),al||W!==E){ge.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),yt.setValue(O,"projectionMatrix",E.projectionMatrix),yt.setValue(O,"viewMatrix",E.matrixWorldInverse);let rn=yt.map.cameraPosition;rn!==void 0&&rn.setValue(O,ke.setFromMatrixPosition(E.matrixWorld)),je.logarithmicDepthBuffer&&yt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&yt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),W!==E&&(W=E,rs=!0,Cs=!0)}if(qe.needsLights&&(Sn.state.sunShadowMap.length>0&&yt.setValue(O,"sunShadowMap",Sn.state.sunShadowMap,Je),Sn.state.directionalShadowMap.length>0&&yt.setValue(O,"directionalShadowMap",Sn.state.directionalShadowMap,Je),Sn.state.spotShadowMap.length>0&&yt.setValue(O,"spotShadowMap",Sn.state.spotShadowMap,Je),Sn.state.pointShadowMap.length>0&&yt.setValue(O,"pointShadowMap",Sn.state.pointShadowMap,Je)),K.isSkinnedMesh){yt.setOptional(O,K,"bindMatrix"),yt.setOptional(O,K,"bindMatrixInverse");let Ht=K.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),yt.setValue(O,"boneTexture",Ht.boneTexture,Je))}K.isBatchedMesh&&(yt.setOptional(O,K,"batchingTexture"),yt.setValue(O,"batchingTexture",K._matricesTexture,Je),yt.setOptional(O,K,"batchingIdTexture"),yt.setValue(O,"batchingIdTexture",K._indirectTexture,Je),yt.setOptional(O,K,"batchingColorTexture"),K._colorsTexture!==null&&yt.setValue(O,"batchingColorTexture",K._colorsTexture,Je));let ti=j.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&z.update(K,j,fn),(rs||qe.receiveShadow!==K.receiveShadow)&&(qe.receiveShadow=K.receiveShadow,yt.setValue(O,"receiveShadow",K.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&H.environment!==null&&(ln.envMapIntensity.value=H.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=yS()),rs){if(yt.setValue(O,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&ba(ln,Cs),Ce&&Y.fog===!0&&we.refreshFogUniforms(ln,Ce),we.refreshMaterialUniforms(ln,Y,ne,oe,b.state.transmissionRenderTarget[E.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Ht=y,rn=0;for(let Li of b.state.lightProbeGridArray)Li.texture!==null&&(Ht.textures[rn]=Li.texture,Ht.min[rn]=Li.boundingBox.min,Ht.max[rn]=Li.boundingBox.max,Ht.resolution[rn]=Li.resolution,rn++);for(let Li in Ht)Ht[Li].length=rn;ln.probesSH.value=Ht.textures,ln.probesMin.value=Ht.min,ln.probesMax.value=Ht.max,ln.probesResolution.value=Ht.resolution}Qr.upload(O,fr(qe),ln,Je)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Qr.upload(O,fr(qe),ln,Je),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&yt.setValue(O,"center",K.center),yt.setValue(O,"modelViewMatrix",K.modelViewMatrix),yt.setValue(O,"normalMatrix",K.normalMatrix),yt.setValue(O,"modelMatrix",K.matrixWorld),Y.uniformsGroups!==void 0){let Ht=Y.uniformsGroups;for(let rn=0,Li=Ht.length;rn<Li;rn++){let Uf=Ht[rn];Fe.update(Uf,fn),Fe.bind(Uf,fn)}}return fn}function ba(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.sunLights.needsUpdate=H,E.sunLightShadows.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function rl(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(E,H,j){let Y=Ge.get(E);Y.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ge.get(E.texture).__webglTexture=H,Ge.get(E.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:j,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let j=Ge.get(E);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,j=0){X=E,N=H,k=j;let Y=null,K=!1,Ce=!1;if(E){let Ie=Ge.get(E);if(Ie.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(O.FRAMEBUFFER,Ie.__webglFramebuffer),$.copy(E.viewport),xe.copy(E.scissor),se=E.scissorTest,ge.viewport($),ge.scissor(xe),ge.setScissorTest(se),B=-1;return}else if(Ie.__webglFramebuffer===void 0)Je.setupRenderTarget(E);else if(Ie.__hasExternalTextures)Je.rebindTextures(E,Ge.get(E.texture).__webglTexture,Ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let rt=E.depthTexture;if(Ie.__boundDepthTexture!==rt){if(rt!==null&&Ge.has(rt)&&(E.width!==rt.image.width||E.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(E)}}let Ue=E.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Ce=!0);let We=Ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[H])?Y=We[H][j]:Y=We[H],K=!0):E.samples>0&&Je.useMultisampledRTT(E)===!1?Y=Ge.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?Y=We[j]:Y=We,$.copy(E.viewport),xe.copy(E.scissor),se=E.scissorTest}else $.copy(ue).multiplyScalar(ne).floor(),xe.copy(Se).multiplyScalar(ne).floor(),se=Ye;if(j!==0&&(Y=G),ge.bindFramebuffer(O.FRAMEBUFFER,Y)&&ge.drawBuffers(E,Y),ge.viewport($),ge.scissor(xe),ge.setScissorTest(se),K){let Ie=Ge.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ie.__webglTexture,j)}else if(Ce){let Ie=H;for(let Ue=0;Ue<E.textures.length;Ue++){let We=Ge.get(E.textures[Ue]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ue,We.__webglTexture,j,Ie)}}else if(E!==null&&j!==0){let Ie=Ge.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,j)}B=-1};function As(E){let H=Ge.get(E);return(H.__readFormat!==E.format||H.__readType!==E.type)&&(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=je.textureFormatReadable(E.format),H.__typeReadable=je.textureTypeReadable(E.type)),H}this.readRenderTargetPixels=function(E,H,j,Y,K,Ce,He,Ie=0){if(!(E&&E.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){ge.bindFramebuffer(O.FRAMEBUFFER,Ue);try{let We=E.textures[Ie],rt=We.format,mt=We.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);let Xe=As(We);if(Xe.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-Y&&j>=0&&j<=E.height-K&&O.readPixels(H,j,Y,K,de.convert(rt),de.convert(mt),Ce)}finally{let We=X!==null?Ge.get(X).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,H,j,Y,K,Ce,He,Ie=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=Ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ue=Ue[He],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(H>=0&&H<=E.width-Y&&j>=0&&j<=E.height-K){ge.bindFramebuffer(O.FRAMEBUFFER,Ue);let We=E.textures[Ie],rt=We.format,mt=We.type;E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ie);let Xe=As(We);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.bufferData(O.PIXEL_PACK_BUFFER,Ce.byteLength,O.STREAM_READ),O.readPixels(H,j,Y,K,de.convert(rt),de.convert(mt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let qt=X!==null?Ge.get(X).__webglFramebuffer:null;ge.bindFramebuffer(O.FRAMEBUFFER,qt);let Dt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await om(O,Dt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,gt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Ce),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(gt),O.deleteSync(Dt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,j=0){let Y=Math.pow(2,-j),K=Math.floor(E.image.width*Y),Ce=Math.floor(E.image.height*Y),He=H!==null?H.x:0,Ie=H!==null?H.y:0;Je.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,j,0,0,He,Ie,K,Ce),ge.unbindTexture()},this.copyTextureToTexture=function(E,H,j=null,Y=null,K=0,Ce=0){let He,Ie,Ue,We,rt,mt,Xe,gt,qt,Dt=E.isCompressedTexture?E.mipmaps[Ce]:E.image;if(j!==null)He=j.max.x-j.min.x,Ie=j.max.y-j.min.y,Ue=j.isBox3?j.max.z-j.min.z:1,We=j.min.x,rt=j.min.y,mt=j.isBox3?j.min.z:0;else{let yt=Math.pow(2,-K);He=Math.floor(Dt.width*yt),Ie=Math.floor(Dt.height*yt),E.isDataArrayTexture?Ue=Dt.depth:E.isData3DTexture?Ue=Math.floor(Dt.depth*yt):Ue=1,We=0,rt=0,mt=0}Y!==null?(Xe=Y.x,gt=Y.y,qt=Y.z):(Xe=0,gt=0,qt=0);let Ct=de.convert(H.format),dn=de.convert(H.type),qe;H.isData3DTexture?(Je.setTexture3D(H,0),qe=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Je.setTexture2DArray(H,0),qe=O.TEXTURE_2D_ARRAY):(Je.setTexture2D(H,0),qe=O.TEXTURE_2D),ge.activeTexture(O.TEXTURE0),ge.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),ge.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),ge.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let Sn=ge.getParameter(O.UNPACK_ROW_LENGTH),bt=ge.getParameter(O.UNPACK_IMAGE_HEIGHT),Rs=ge.getParameter(O.UNPACK_SKIP_PIXELS),fn=ge.getParameter(O.UNPACK_SKIP_ROWS),al=ge.getParameter(O.UNPACK_SKIP_IMAGES);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Dt.width),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Dt.height),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,We),ge.pixelStorei(O.UNPACK_SKIP_ROWS,rt),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,mt);let rs=E.isDataArrayTexture||E.isData3DTexture,Cs=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let yt=Ge.get(E),ln=Ge.get(H),ti=Ge.get(yt.__renderTarget),Ht=Ge.get(ln.__renderTarget);ge.bindFramebuffer(O.READ_FRAMEBUFFER,ti.__webglFramebuffer),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let rn=0;rn<Ue;rn++)rs&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(E).__webglTexture,K,mt+rn),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ge.get(H).__webglTexture,Ce,qt+rn)),O.blitFramebuffer(We,rt,We+He,rt+Ie,Xe,gt,Xe+He,gt+Ie,O.DEPTH_BUFFER_BIT,O.NEAREST);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Ge.has(E)){let yt=Ge.get(E),ln=Ge.get(H);ge.bindFramebuffer(O.READ_FRAMEBUFFER,C),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,P);for(let ti=0;ti<Ue;ti++)rs?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,yt.__webglTexture,K,mt+ti):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,yt.__webglTexture,K),Cs?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ln.__webglTexture,Ce,qt+ti):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ln.__webglTexture,Ce),K!==0?O.blitFramebuffer(We,rt,We+He,rt+Ie,Xe,gt,Xe+He,gt+Ie,O.COLOR_BUFFER_BIT,O.NEAREST):Cs?O.copyTexSubImage3D(qe,Ce,Xe,gt,qt+ti,We,rt,He,Ie):O.copyTexSubImage2D(qe,Ce,Xe,gt,We,rt,He,Ie);ge.bindFramebuffer(O.READ_FRAMEBUFFER,null),ge.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Cs?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(qe,Ce,Xe,gt,qt,He,Ie,Ue,Ct,dn,Dt.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(qe,Ce,Xe,gt,qt,He,Ie,Ue,Ct,Dt.data):O.texSubImage3D(qe,Ce,Xe,gt,qt,He,Ie,Ue,Ct,dn,Dt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Ce,Xe,gt,He,Ie,Ct,dn,Dt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Ce,Xe,gt,Dt.width,Dt.height,Ct,Dt.data):O.texSubImage2D(O.TEXTURE_2D,Ce,Xe,gt,He,Ie,Ct,dn,Dt);ge.pixelStorei(O.UNPACK_ROW_LENGTH,Sn),ge.pixelStorei(O.UNPACK_IMAGE_HEIGHT,bt),ge.pixelStorei(O.UNPACK_SKIP_PIXELS,Rs),ge.pixelStorei(O.UNPACK_SKIP_ROWS,fn),ge.pixelStorei(O.UNPACK_SKIP_IMAGES,al),Ce===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&O.generateMipmap(qe),ge.unbindTexture()},this.initRenderTarget=function(E){Ge.get(E).__webglFramebuffer===void 0&&Je.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Je.setTextureCube(E,0):E.isData3DTexture?Je.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Je.setTexture2DArray(E,0):Je.setTexture2D(E,0),ge.unbindTexture()},this.resetState=function(){N=0,k=0,X=null,ge.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var tr=[{id:"apex",name:"APEX R",class:"GT3",style:"gt",number:7,tagline:"Mid-engine GT racer. Balanced, communicative, built for long stints.",drivetrain:"RWD",layout:"Mid-engine",powerKw:405,mass:1290,cgHeight:.43,wheelbase:2.63,trackF:1.67,trackR:1.63,frontWeight:.45,yawRadius:1.18,wheelRadius:.335,wheelInertia:1.5,gripScale:1,engine:{type:"ice",cylinders:8,idle:1200,redline:8600,limiter:8900,inertia:.2,brake:55,torque:[[1e3,330],[2500,420],[4e3,505],[5500,560],[6800,575],[7800,548],[8900,470]],fuelRate:.046},gears:[3.1,2.3,1.82,1.49,1.25,1.07],finalDrive:3.6,shiftTime:.075,efficiency:.9,aero:{cd0:.8,clF0:.55,clR0:.55,kF:.085,kR:.11,kdF:.006,kdR:.016,floor:.55,hOpt:.055,drsDrag:.1},brakeTorque:13200,brakeBias:.57,fuelCapacity:110,fuelDefault:45,springs:[120,130],susp:{unsprung:42,rcF:.05,rcR:.06,antiDive:.25,antiSquat:.3,camberGain:.55,bumpTravel:.045,droop:.07},dims:{length:4.62,width:2.02,height:1.19},color:"#e8ecef",accent:"#ff3b2f"},{id:"proto",name:"PROTO LM",class:"LMP",style:"proto",number:11,tagline:"Closed-cockpit prototype. Huge downforce, ruthless on the brakes.",drivetrain:"RWD",layout:"Mid-engine",powerKw:500,mass:960,cgHeight:.33,wheelbase:3.01,trackF:1.62,trackR:1.58,frontWeight:.44,yawRadius:1.25,wheelRadius:.34,wheelInertia:1.3,gripScale:1.04,engine:{type:"ice",cylinders:6,idle:2e3,redline:9600,limiter:9800,inertia:.14,brake:50,torque:[[2e3,360],[4e3,470],[5500,540],[7e3,560],[8500,540],[9800,470]],fuelRate:.05},gears:[2.95,2.25,1.82,1.53,1.32,1.16,1.04],finalDrive:3.55,shiftTime:.04,efficiency:.92,aero:{cd0:.82,clF0:1.15,clR0:1.05,kF:.13,kR:.16,kdF:.008,kdR:.02,floor:1.45,hOpt:.045,drsDrag:.12},brakeTorque:12500,brakeBias:.56,fuelCapacity:75,fuelDefault:35,springs:[170,180],susp:{unsprung:36,rcF:.03,rcR:.045,antiDive:.3,antiSquat:.35,camberGain:.65,bumpTravel:.035,droop:.06},dims:{length:4.75,width:1.98,height:1.05},color:"#121417",accent:"#2ee6c5"},{id:"nightfall",name:"NIGHTFALL V12",class:"HYPER",style:"super",number:12,tagline:"Road-legal hypercar. Low drag, enormous top end, handles with respect.",drivetrain:"RWD",layout:"Mid-engine V12",powerKw:560,mass:1495,cgHeight:.46,wheelbase:2.7,trackF:1.7,trackR:1.66,frontWeight:.42,yawRadius:1.25,wheelRadius:.345,wheelInertia:1.7,gripScale:.93,engine:{type:"ice",cylinders:12,idle:1e3,redline:8900,limiter:9200,inertia:.26,brake:60,torque:[[1e3,420],[2500,560],[4e3,650],[5500,700],[7e3,690],[8200,640],[9200,560]],fuelRate:.06},gears:[3.3,2.4,1.86,1.5,1.24,1.04,.88],finalDrive:3.35,shiftTime:.09,efficiency:.88,aero:{cd0:.7,clF0:.3,clR0:.35,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.35,hOpt:.07,drsDrag:.06},brakeTorque:13e3,brakeBias:.6,fuelCapacity:90,fuelDefault:45,springs:[95,105],susp:{unsprung:45,rcF:.06,rcR:.075,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.055,droop:.08},dims:{length:4.7,width:2.04,height:1.14},color:"#6a2bd6",accent:"#ffb020"},{id:"rally",name:"RALLY XR",class:"TCR",style:"rally",number:33,tagline:"All-wheel-drive hot hatch. Short gears, forgiving, loves kerbs.",drivetrain:"AWD",layout:"Front-engine",powerKw:290,awdFront:.42,mass:1230,cgHeight:.5,wheelbase:2.58,trackF:1.6,trackR:1.58,frontWeight:.58,yawRadius:1.12,wheelRadius:.33,wheelInertia:1.3,gripScale:.97,engine:{type:"ice",cylinders:4,idle:1e3,redline:7400,limiter:7600,inertia:.17,brake:40,torque:[[1e3,260],[2200,420],[3500,470],[5e3,470],[6200,430],[7600,360]],fuelRate:.035},gears:[3.4,2.42,1.85,1.48,1.2,1],finalDrive:4.1,shiftTime:.07,efficiency:.86,aero:{cd0:.74,clF0:.35,clR0:.4,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.25,hOpt:.08,drsDrag:.07},brakeTorque:10500,brakeBias:.64,fuelCapacity:70,fuelDefault:35,springs:[80,70],susp:{unsprung:40,rcF:.09,rcR:.1,antiDive:.15,antiSquat:.15,camberGain:.35,bumpTravel:.07,droop:.1},dims:{length:4.3,width:1.9,height:1.4},color:"#ff6a1a",accent:"#111418"},{id:"volt",name:"VOLT GT-E",class:"E-GT",style:"ev",number:1,tagline:"Twin-motor electric grand tourer. Instant torque, heavy, single speed.",drivetrain:"AWD",layout:"Twin motor",powerKw:520,awdFront:.4,mass:1840,cgHeight:.4,wheelbase:2.9,trackF:1.68,trackR:1.66,frontWeight:.49,yawRadius:1.32,wheelRadius:.345,wheelInertia:1.8,gripScale:.95,engine:{type:"ev",idle:0,redline:16e3,limiter:16500,inertia:.08,brake:45,maxTorque:1050,fuelRate:0},gears:[1],finalDrive:8.6,shiftTime:0,efficiency:.94,aero:{cd0:.64,clF0:.25,clR0:.3,kF:.045,kR:.07,kdF:.004,kdR:.011,floor:.3,hOpt:.07,drsDrag:.05},brakeTorque:14500,brakeBias:.6,fuelCapacity:0,fuelDefault:0,springs:[110,115],susp:{unsprung:48,rcF:.06,rcR:.07,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.05,droop:.08},dims:{length:4.95,width:2,height:1.28},color:"#1fb7c7",accent:"#e8ecef"},{id:"formula",name:"VORTEX FR",class:"FORMULA",style:"formula",number:4,tagline:"Open-wheel single-seater. Featherweight, savage downforce, punishes every mistake.",drivetrain:"RWD",layout:"Mid-engine V6 hybrid",powerKw:740,mass:800,cgHeight:.28,wheelbase:3.6,trackF:1.6,trackR:1.55,frontWeight:.45,yawRadius:1.3,wheelRadius:.36,wheelInertia:1.2,gripScale:1.1,engine:{type:"ice",cylinders:6,idle:4e3,redline:12e3,limiter:12500,inertia:.08,brake:45,torque:[[4e3,430],[6e3,540],[8e3,620],[1e4,630],[11500,600],[12500,540]],fuelRate:.05},gears:[3,2.35,1.95,1.66,1.45,1.29,1.16,1.05],finalDrive:4.55,shiftTime:.03,efficiency:.93,aero:{cd0:.95,clF0:1.4,clR0:1.3,kF:.15,kR:.17,kdF:.009,kdR:.022,floor:1.9,hOpt:.04,drsDrag:.16},brakeTorque:10500,brakeBias:.56,fuelCapacity:100,fuelDefault:40,springs:[200,190],susp:{unsprung:30,rcF:.04,rcR:.06,antiDive:.35,antiSquat:.4,camberGain:.7,bumpTravel:.03,droop:.05},dims:{length:5.5,width:2,height:.97},color:"#0d1b2a",accent:"#ffcf3a"}],uh=s=>tr.find(e=>e.id===s)||tr[0],Zn={soft:{id:"soft",name:"Soft",color:"#ff3b3b",mu:1.78,wetMu:.82,tOpt:92,window:14,wear:1.7,heat:1.15},medium:{id:"medium",name:"Medium",color:"#ffd23f",mu:1.7,wetMu:.8,tOpt:98,window:16,wear:1,heat:1},hard:{id:"hard",name:"Hard",color:"#f2f2f2",mu:1.62,wetMu:.76,tOpt:106,window:18,wear:.6,heat:.88},wet:{id:"wet",name:"Wet",color:"#3aa0ff",mu:1.42,wetMu:1.36,tOpt:62,window:16,wear:2.4,heat:1.25}},$m={asphalt:{mu:1,crr:.013,drag:0,bump:0},kerb:{mu:.9,crr:.018,drag:0,bump:1},runoff:{mu:.94,crr:.016,drag:0,bump:0},grass:{mu:.58,crr:.045,drag:.0034,bump:.35},gravel:{mu:.48,crr:.16,drag:.016,bump:.7}};function MS(s){let e=[],t=s.length;for(let n=0;n<t;n++){let i=s[(n-1+t)%t],r=s[n],a=s[(n+1)%t],o=r[3]||25,l=Zm(r[0]-i[0],r[1]-i[1]),c=Zm(a[0]-r[0],a[1]-r[1]),h=[r[0]-l[0]*o,r[1]-l[1]*o],u=[r[0]+c[0]*o,r[1]+c[1]*o];for(let d of[0,.5,1]){let f=1-d;e.push([f*f*h[0]+2*f*d*r[0]+d*d*u[0],f*f*h[1]+2*f*d*r[1]+d*d*u[1],r[2]||0])}}return e}function Zm(s,e){let t=Math.hypot(s,e)||1;return[s/t,e/t]}var Oo=[{id:"suncoast",name:"Suncoast Ring",country:"Pacific Coast",theme:"coast",description:"A fast coastal circuit: a 650 m main straight, a technical clifftop complex and a long sweeping back section where aero balance decides the lap.",width:14,barrier:16,hills:.7,defaultTime:"golden",laps:5,startIndex:0,points:[[0,-150,0],[0,100,0],[0,330,.5],[-10,430,1],[-55,495,2],[-130,512,3],[-230,497,4],[-300,522,6],[-360,590,8],[-440,620,10],[-520,592,11],[-560,520,11],[-552,430,10],[-600,362,9],[-680,332,8],[-740,262,7],[-748,150,6],[-702,60,5],[-690,-60,4],[-722,-170,3],[-692,-262,2],[-612,-302,2],[-522,-272,1],[-452,-322,1],[-352,-382,.5],[-222,-402,0],[-112,-420,0],[-32,-392,0],[0,-310,0]]},{id:"ironwood",name:"Ironwood Park",country:"Northern Highlands",theme:"forest",description:"Old-school parkland circuit carved through pine forest. Big elevation change, blind crests and a plunging downhill section that punishes cold brakes.",width:12.5,barrier:13,hills:1.8,defaultTime:"morning",laps:5,startIndex:0,points:[[0,0,10],[0,200,11],[0,400,13],[25,490,15],[100,535,17],[195,520,19],[255,465,22],[275,380,24],[340,305,26],[445,290,27],[540,325,29],[615,400,31],[640,500,33],[605,590,35],[520,635,36],[430,640,37],[370,705,38],[260,760,38],[120,770,36],[-20,720,33],[-120,630,30],[-160,500,26],[-140,380,22],[-190,250,18],[-260,150,15],[-270,30,12],[-210,-80,10],[-120,-140,9],[-40,-120,9],[0,-60,10]]},{id:"harbour",name:"Neon Harbour",country:"Port District",theme:"city",description:"A night street race between dockside warehouses. Ninety-degree corners, walls on every exit and a 700 m blast along the waterfront.",width:11.5,barrier:3.2,hills:0,defaultTime:"night",laps:6,startIndex:0,street:!0,points:MS([[0,420,0,32],[-180,420,0,24],[-180,560,0,24],[-420,560,0,30],[-420,300,0,22],[-300,300,0,22],[-300,120,0,30],[-520,120,0,34],[-520,-180,0,40],[-250,-260,0,30],[-120,-180,0,20],[0,-260,0,28]])}],zd=s=>Oo.find(e=>e.id===s)||Oo[0],ys={morning:{id:"morning",name:"Morning",sunElevation:18,sunAzimuth:110,exposure:.76},noon:{id:"noon",name:"Midday",sunElevation:58,sunAzimuth:165,exposure:.56},golden:{id:"golden",name:"Golden hour",sunElevation:11,sunAzimuth:250,exposure:.85},night:{id:"night",name:"Night",sunElevation:-12,sunAzimuth:250,exposure:.85}},En={dry:{id:"dry",name:"Dry",wet:0,cloud:.1,ambient:24},overcast:{id:"overcast",name:"Overcast",wet:0,cloud:.8,ambient:17},rain:{id:"rain",name:"Rain",wet:1,cloud:1,ambient:13}},dh={grandprix:{id:"grandprix",name:"Grand Prix",blurb:"Standing start, full field, flags, penalties and DRS.",ai:!0},sprint:{id:"sprint",name:"Sprint",blurb:"Three-lap dash. Grid order reversed, no DRS for the first lap.",ai:!0},endurance:{id:"endurance",name:"Endurance",blurb:"Long race with tyre wear, fuel load and one mandatory pit stop.",ai:!0},timetrial:{id:"timetrial",name:"Time Trial",blurb:"Solo running against the clock and your ghost. Track limits delete laps.",ai:!1},championship:{id:"championship",name:"Championship",blurb:"Three rounds, one per circuit. 25-18-15-12-10-8-6-4 points plus fastest lap.",ai:!0}},Jm=[25,18,15,12,10,8,6,4,2,1],jm=[{name:"L. Moreau",code:"MOR",skill:.985,aggression:.7},{name:"K. Tanaka",code:"TAN",skill:.975,aggression:.5},{name:"A. Okafor",code:"OKA",skill:.97,aggression:.65},{name:"S. Lindqvist",code:"LIN",skill:.962,aggression:.45},{name:"R. Duarte",code:"DUA",skill:.955,aggression:.8},{name:"M. Petrova",code:"PET",skill:.95,aggression:.55},{name:"J. Whitlock",code:"WHI",skill:.945,aggression:.6},{name:"D. Castell",code:"CAS",skill:.94,aggression:.5},{name:"E. Novak",code:"NOV",skill:.935,aggression:.4}],Bo=["#e8ecef","#121417","#ff3b2f","#ff6a1a","#ffd23f","#38e07b","#1fb7c7","#2f6bff","#6a2bd6","#ff4fa3","#8a96a3","#c9fb61"],kd={simulation:{id:"simulation",name:"Simulation",grip:1},sport:{id:"sport",name:"Sport",grip:1.12},arcade:{id:"arcade",name:"Arcade",grip:1.26}},zo={rookie:{id:"rookie",name:"Rookie",pace:.9},club:{id:"club",name:"Club",pace:.96},pro:{id:"pro",name:"Pro",pace:1},alien:{id:"alien",name:"Alien",pace:1.035}};var Qm="horizon-run-save-v2";function e0(s){return{frontWing:5,rearWing:6,rideF:Math.round(s.aero.hOpt*1e3+5),rideR:Math.round(s.aero.hOpt*1e3+15),springF:s.springs[0],springR:s.springs[1],arbF:6,arbR:5,bumpF:6,bumpR:6,reboundF:7,reboundR:7,brakeBias:Math.round(s.brakeBias*100),brakePressure:100,diffPower:55,diffCoast:35,preload:80,finalDrive:0,compound:"medium",pressureF:24.5,pressureR:24,camberF:-3,camberR:-2,fuel:s.fuelDefault}}function t0(){let s={};for(let t of tr)s[t.id]=e0(t);let e={};for(let t of tr)e[t.id]={body:t.color,accent:t.accent};return{version:2,profile:{name:"Driver",code:"YOU",number:17,created:Date.now(),races:0,wins:0,podiums:0,poles:0,fastestLaps:0,distance:0,penalties:0,records:{},history:[]},garage:{carId:"apex",colors:e},setups:s,event:{mode:"grandprix",trackId:"suncoast",laps:5,opponents:7,difficulty:"club",aiPace:0,catchup:"light",weather:"dry",time:"golden",startPos:"back",rules:{damage:!0,tyreWear:!0,fuel:!0,penalties:!0,flags:!0,drs:!0,ghost:!0}},championship:null,settings:{quality:"auto",gpu:"auto",ao:!0,gfxRev:2,dynamicRes:!0,resolution:1,shadows:!0,bloom:!0,motionBlur:!1,particles:!0,camera:"chase",fov:62,shake:.6,units:"kmh",handling:"sport",abs:!0,tc:!0,stability:!0,steeringAid:!0,autoGears:!0,racingLine:"braking",autoDrs:!1,volume:.8,engineVolume:.9,sfxVolume:.8,showFps:!1,sensitivity:1,deadzone:.08,steerCurve:1.5,rumble:!0,bindings:{}},lastResult:null,ghosts:{}}}function n0(s,e){if(!e||typeof e!="object"||Array.isArray(e))return e===void 0?s:e;let t={...s};for(let n of Object.keys(e))t[n]=s&&typeof s[n]=="object"&&!Array.isArray(s[n])&&s[n]!==null?n0(s[n],e[n]):e[n];return t}function SS(s){let e=t0(),t=s.event,n=(a,o)=>Object.prototype.hasOwnProperty.call(o,a);n(t.mode,dh)||(t.mode=e.event.mode),Oo.some(a=>a.id===t.trackId)||(t.trackId=e.event.trackId),n(t.weather,En)||(t.weather=e.event.weather),t.time!=="auto"&&!n(t.time,ys)&&(t.time=e.event.time),n(t.difficulty,zo)||(t.difficulty=e.event.difficulty),["pole","middle","back","random"].includes(t.startPos)||(t.startPos=e.event.startPos),["off","light","strong"].includes(t.catchup)||(t.catchup=e.event.catchup),t.aiPace=Math.min(10,Math.max(-10,Math.round(+t.aiPace)||0)),t.laps=Math.min(30,Math.max(1,Math.round(+t.laps)||e.event.laps)),t.opponents=Math.min(9,Math.max(1,Math.round(+t.opponents)||e.event.opponents)),tr.some(a=>a.id===s.garage.carId)||(s.garage.carId=e.garage.carId);for(let a of tr)(!s.setups[a.id]||typeof s.setups[a.id]!="object")&&(s.setups[a.id]=e.setups[a.id]),s.garage.colors[a.id]||(s.garage.colors[a.id]=e.garage.colors[a.id]);let i=s.settings;i.gfxRev>=2||(i.quality="auto",i.gfxRev=2),["auto","low","medium","high","ultra"].includes(i.quality)||(i.quality="auto"),["auto","integrated","dedicated"].includes(i.gpu)||(i.gpu="auto"),["simulation","sport","arcade"].includes(i.handling)||(i.handling="sport");let r=s.championship;return r&&(!Array.isArray(r.tracks)||!r.tracks.every(a=>Oo.some(o=>o.id===a))||typeof r.standings!="object")&&(s.championship=null),s}var na=null;function ia(){if(na)return na;let s=null;try{s=JSON.parse(localStorage.getItem(Qm)||"null")}catch{s=null}return na=SS(n0(t0(),s||{})),na}function Hd(s=na){na=s;try{localStorage.setItem(Qm,JSON.stringify(s))}catch{}}var bS=()=>uh(ia().garage.carId),i0=()=>{let s=ia(),e=bS();return{...e0(e),...s.setups[e.id]||{}}};function Gd(s,e){return`${s}|${e}`}function kn(s,e=!1){if(s==null||!isFinite(s))return"--:--.---";let t=s<0?"-":e?"+":"";s=Math.abs(s);let n=Math.floor(s/60),i=s-n*60;return n>0?`${t}${n}:${i.toFixed(3).padStart(6,"0")}`:`${t}${i.toFixed(3)}`}function s0(s,e){return e==="mph"?s*2.23694:s*3.6}var _t={ASPHALT:0,KERB:1,GRASS:2,GRAVEL:3,RUNOFF:4},a0=["asphalt","kerb","grass","gravel","runoff"],wS=2,r0=4;function TS(s,e,t,n,i,r){let a=(d,f)=>Math.pow(Math.hypot(f[0]-d[0],f[1]-d[1],(f[2]-d[2])*2)||1e-4,.5),l=0+a(s,e),c=l+a(e,t),h=c+a(t,n),u=l+(c-l)*i;for(let d=0;d<3;d++){let f=(l-u)/(l-0)*s[d]+(u-0)/(l-0)*e[d],p=(c-u)/(c-l)*e[d]+(u-l)/(c-l)*t[d],x=(h-u)/(h-c)*t[d]+(u-c)/(h-c)*n[d],m=(c-u)/(c-0)*f+(u-0)/(c-0)*p,g=(h-u)/(h-l)*p+(u-l)/(h-l)*x;r[d]=(c-u)/(c-l)*m+(u-l)/(c-l)*g}return r}var fh=class{constructor(e){this.def=e,this.width=e.width,this.halfW=e.width/2,this.street=!!e.street,this.build()}build(){let e=this.def.points,t=e.length,n=[],i=[0,0,0];for(let y=0;y<t;y++){let w=e[(y-1+t)%t],b=e[y],_=e[(y+1)%t],S=e[(y+2)%t],A=Math.max(8,Math.ceil(Math.hypot(_[0]-b[0],_[1]-b[1])/1));for(let R=0;R<A;R++)TS(w,b,_,S,R/A,i),n.push([i[0],i[1],i[2]])}let r=[0];for(let y=1;y<=n.length;y++){let w=n[y-1],b=n[y%n.length];r.push(r[y-1]+Math.hypot(b[0]-w[0],b[1]-w[1]))}let a=r[r.length-1],o=Math.round(a/wS);this.N=o,this.length=a,this.ds=a/o;let l=this.px=new Float32Array(o),c=this.pz=new Float32Array(o),h=this.py=new Float32Array(o),u=0;for(let y=0;y<o;y++){let w=y*this.ds;for(;r[u+1]<w;)u++;let b=(w-r[u])/(r[u+1]-r[u]||1),_=n[u],S=n[(u+1)%n.length];l[y]=_[0]+(S[0]-_[0])*b,c[y]=_[1]+(S[1]-_[1])*b,h[y]=_[2]+(S[2]-_[2])*b}for(let y=0;y<6;y++){let w=h.slice();for(let b=0;b<o;b++){let _=0;for(let S=-6;S<=6;S++)_+=w[(b+S+o)%o];h[b]=_/13}}let d=this.tx=new Float32Array(o),f=this.tz=new Float32Array(o),p=this.nx=new Float32Array(o),x=this.nz=new Float32Array(o),m=this.heading=new Float32Array(o),g=this.grade=new Float32Array(o);for(let y=0;y<o;y++){let w=(y-1+o)%o,b=(y+1)%o,_=l[b]-l[w],S=c[b]-c[w],A=Math.hypot(_,S)||1;_/=A,S/=A,d[y]=_,f[y]=S,p[y]=S,x[y]=-_,m[y]=Math.atan2(_,S),g[y]=(h[b]-h[w])/(2*this.ds)}let v=this.curv=new Float32Array(o);for(let y=0;y<o;y++){let w=(y-2+o)%o,b=(y+2)%o,_=m[b]-m[w];for(;_>Math.PI;)_-=2*Math.PI;for(;_<-Math.PI;)_+=2*Math.PI;v[y]=_/(4*this.ds)}ko(v,4,3);let M=this.vcurv=new Float32Array(o);for(let y=0;y<o;y++){let w=(y-3+o)%o,b=(y+3)%o;M[y]=(h[b]-2*h[y]+h[w])/(9*this.ds*this.ds)}ko(M,4,3),this.buildHash(),this.buildSides(),this.buildSectorsAndZones(),this.buildRacingLine(),this.buildCorners(),this.buildPit()}buildHash(){this.cell=40,this.hash=new Map;for(let r=0;r<this.N;r++){let a=this.key(Math.floor(this.px[r]/this.cell),Math.floor(this.pz[r]/this.cell)),o=this.hash.get(a);o||this.hash.set(a,o=[]),o.push(r)}let e=1/0,t=-1/0,n=1/0,i=-1/0;for(let r=0;r<this.N;r++)e=Math.min(e,this.px[r]),t=Math.max(t,this.px[r]),n=Math.min(n,this.pz[r]),i=Math.max(i,this.pz[r]);this.bounds={minX:e,maxX:t,minZ:n,maxZ:i,cx:(e+t)/2,cz:(n+i)/2,size:Math.max(t-e,i-n)}}key(e,t){return e*73856093^t*19349663}globalNearest(e,t,n=1,i=null){let r=Math.floor(e/this.cell),a=Math.floor(t/this.cell),o=-1,l=1/0;for(let c=n;c<=40;c=c*2+1){for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++){let d=this.hash.get(this.key(r+h,a+u));if(d)for(let f of d){if(i&&i(f))continue;let p=(this.px[f]-e)**2+(this.pz[f]-t)**2;p<l&&(l=p,o=f)}}if(o>=0)break}return{i:o,d:Math.sqrt(l)}}buildSides(){let e=this.N,t=this.halfW;this.kerbL=new Uint8Array(e),this.kerbR=new Uint8Array(e),this.runL=new Uint8Array(e),this.runR=new Uint8Array(e),this.barL=new Float32Array(e),this.barR=new Float32Array(e);let n=[];for(let l=0;l<e;l++)Math.abs(this.curv[l])>.0075&&n.push(l);let i=Math.round(22/this.ds);for(let l of n)for(let c=-i;c<=i;c++){let h=(l+c+e)%e;this.kerbL[h]=1,this.kerbR[h]=1}let r=Math.round(70/this.ds);for(let l=0;l<e;l++)this.runL[l]=this.street?_t.RUNOFF:_t.GRASS,this.runR[l]=this.runL[l];if(!this.street)for(let l=0;l<e;l++){let c=this.curv[l];if(!(Math.abs(c)<.011))for(let h=-r/3;h<=r;h++){let u=(l+Math.round(h)+e)%e;c>0?this.runR[u]=_t.GRAVEL:this.runL[u]=_t.GRAVEL}}let a=this.def.barrier;for(let l=0;l<e;l++){let c=t+a,h=t+a;this.runL[l]===_t.GRAVEL&&(c+=14),this.runR[l]===_t.GRAVEL&&(h+=14),this.street&&Math.abs(this.curv[l])>.01&&(this.curv[l]>0?h+=7:c+=7),this.barL[l]=c,this.barR[l]=h}let o=Math.round(160/this.ds);for(let l=0;l<e;l++)for(let c of[1,-1]){let h=c>0?this.barL:this.barR,u=h[l];for(let d=t+2;d<=u+t+4;d+=3){let f=this.px[l]+this.nx[l]*d*c,p=this.pz[l]+this.nz[l]*d*c,x=this.globalNearest(f,p,1,m=>{let g=Math.abs(m-l);return g=Math.min(g,e-g),g<o});if(x.i>=0&&x.d<t+3){h[l]=Math.max(t+2,Math.min(u,(d+(t-x.d))/2+t*.5));break}}}ko(this.barL,3,2,Math.min),ko(this.barR,3,2,Math.min);for(let l=0;l<40;l++){let c=!1;for(let h of[1,-1]){let u=h>0?this.barL:this.barR;for(let d=0;d<e;d++){let f=(d+1)%e,p=u[d]*h,x=u[f]*h,m=this.px[f]+this.nx[f]*x-(this.px[d]+this.nx[d]*p),g=this.pz[f]+this.nz[f]*x-(this.pz[d]+this.nz[d]*p);if(m*this.tx[d]+g*this.tz[d]<.4*this.ds)for(let v of[d,f,(d-1+e)%e,(f+1)%e])u[v]>t+1.6&&(u[v]=Math.max(t+1.6,u[v]-.25),c=!0)}}if(!c)break}}buildSectorsAndZones(){let e=this.length;this.sectors=[0,e/3,2*e/3];let t=this.N,n=new Uint8Array(t);for(let l=0;l<t;l++)n[l]=Math.abs(this.curv[l])<.0028?1:0;let i=0;for(;n[i]&&i<t-1;)i++;let r=[],a=i,o=0;for(let l=0;l<=t;l++){let c=(i+l)%t;n[c]&&l<t?(o||(a=c),o++):o&&(r.push({from:a,len:o}),o=0)}r.sort((l,c)=>c.len-l.len),this.drsZones=[];for(let l of r.slice(0,2)){let c=l.len*this.ds;if(c<380)continue;let h=(l.from*this.ds+70)%e,u=(l.from*this.ds+c-110)%e;this.drsZones.push({detect:(h-130+e)%e,start:h,end:u,length:c-180})}this.straights=r.filter(l=>l.len*this.ds>160).map(l=>({from:l.from*this.ds,len:l.len*this.ds}))}buildRacingLine(){let e=this.N,t=this.halfW-1.3,n=new Float32Array(e),i=new Float32Array(e),r=new Float32Array(e);(()=>{for(let c=0;c<e;c++)i[c]=this.px[c]+this.nx[c]*n[c],r[c]=this.pz[c]+this.nz[c]*n[c]})();for(let c of[24,12,6,3])for(let h=0;h<70;h++)for(let u=0;u<e;u++){let d=(u-c+e)%e,f=(u+c)%e,p=(i[d]+i[f])/2,x=(r[d]+r[f])/2,m=(p-this.px[u])*this.nx[u]+(x-this.pz[u])*this.nz[u];m=n[u]+(m-n[u])*.6,n[u]=Math.max(-t,Math.min(t,m)),i[u]=this.px[u]+this.nx[u]*n[u],r[u]=this.pz[u]+this.nz[u]*n[u]}this.lineOff=n,this.lineX=i,this.lineZ=r;let o=this.lineCurv=new Float32Array(e),l=this.lineDs=new Float32Array(e);for(let c=0;c<e;c++){let h=(c-3+e)%e,u=(c+3)%e,d=i[c]-i[h],f=r[c]-r[h],p=i[u]-i[c],x=r[u]-r[c],m=d*x-f*p,g=Math.hypot(d,f),v=Math.hypot(p,x),M=Math.hypot(i[u]-i[h],r[u]-r[h]);o[c]=-2*m/(g*v*M||1);let y=(c+1)%e;l[c]=Math.hypot(i[y]-i[c],r[y]-r[c])}ko(o,3,2)}buildCorners(){let e=this.N,t=this.curv,n=[],i=Math.round(30/this.ds);for(let a=0;a<e;a++){let o=Math.abs(t[a]);if(o<.009)continue;let l=!0;for(let c=-i;c<=i&&l;c++)Math.abs(t[(a+c+e)%e])>o&&(l=!1);l&&n.push(a)}let r=[];for(let a of n){let o=r[r.length-1];if(o&&(a-o.i)*this.ds<70&&Math.sign(t[a])===Math.sign(t[o.i])){Math.abs(t[a])>Math.abs(t[o.i])&&(o.i=a);continue}r.push({i:a})}this.corners=r.map((a,o)=>{let l=a.i;for(let h=0;h<120;h++){let u=(a.i-h+e)%e;if(Math.abs(t[u])<.003){l=u;break}}let c=0;for(let h=1;h<300;h++){let u=(l-h+e)%e;if(Math.abs(t[u])>.004)break;c++}return{number:o+1,i:a.i,s:a.i*this.ds,entry:l,entryS:l*this.ds,dir:t[a.i]>0?"L":"R",radius:1/Math.abs(t[a.i]),straightBefore:c*this.ds}})}buildPit(){let e=this.halfW,t=this.pit={entry:-170,exit:230,offset:-(e+10),boxStart:10,boxGap:9,limit:80/3.6,wallFrom:-100,wallTo:160,wallLat:-(e+r0)};this.pitWall=new Uint8Array(this.N);for(let n=t.entry-20;n<=t.exit+20;n+=this.ds){let i=this.wrap(Math.round(this.wrapS(n)/this.ds));this.barR[i]=Math.max(this.barR[i],e+16),this.runR[i]=_t.RUNOFF,this.kerbR[i]=0,n>=t.wallFrom&&n<=t.wallTo&&(this.pitWall[i]=1)}}wrap(e){let t=this.N;return(e%t+t)%t}wrapS(e){let t=this.length;return(e%t+t)%t}project(e,t,n,i){let r=this.N,a=n,o=1/0;if(n<0)a=this.globalNearest(e,t).i;else{for(let m=-24;m<=24;m++){let g=(n+m+r)%r,v=(this.px[g]-e)**2+(this.pz[g]-t)**2;v<o&&(o=v,a=g)}o>3600&&(a=this.globalNearest(e,t).i)}let l=a,c=((e-this.px[l])*this.tx[l]+(t-this.pz[l])*this.tz[l])/this.ds,h=l;c<0&&(h=(a-1+r)%r,c=1+c),c=Math.max(0,Math.min(1,c));let u=(h+1)%r,d=this.px[h]+(this.px[u]-this.px[h])*c,f=this.pz[h]+(this.pz[u]-this.pz[h])*c,p=this.nx[h]+(this.nx[u]-this.nx[h])*c,x=this.nz[h]+(this.nz[u]-this.nz[h])*c;return i.i=h,i.t=c,i.s=(h+c)*this.ds,i.lat=(e-d)*p+(t-f)*x,i.y=this.py[h]+(this.py[u]-this.py[h])*c,i.grade=this.grade[h],i}pointAt(e,t=0,n={}){let i=this.wrapS(e)/this.ds,r=Math.floor(i)%this.N,a=(r+1)%this.N,o=i-Math.floor(i),l=this.nx[r]+(this.nx[a]-this.nx[r])*o,c=this.nz[r]+(this.nz[a]-this.nz[r])*o;n.x=this.px[r]+(this.px[a]-this.px[r])*o+l*t,n.z=this.pz[r]+(this.pz[a]-this.pz[r])*o+c*t,n.y=this.py[r]+(this.py[a]-this.py[r])*o;let h=this.heading[a]-this.heading[r];return h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),n.heading=this.heading[r]+h*o,n.i=r,n}surfaceAt(e,t){let n=this.halfW,i=Math.abs(t);if(i<=n)return _t.ASPHALT;let r=t>0;return(r?this.kerbL[e]:this.kerbR[e])&&i<=n+1.3?_t.KERB:i<=n+1.8?(this.street,_t.RUNOFF):r?this.runL[e]:this.runR[e]}barrierAt(e,t,n=!1){return t>0?this.barL[e]:this.pitWall[e]&&!n?Math.min(this.barR[e],this.halfW+r0):this.barR[e]}barrierFace(e,t,n=!1){return t>0?this.barL[e]:-this.barrierAt(e,-1,n)}barrierKind(e,t){return t<0&&this.pitWall[e]||this.street?"concrete":(t>0?this.runL[e]:this.runR[e])===_t.GRAVEL?"tyres":"armco"}vcurvAt(e){let t=this.wrapS(e)/this.ds,n=Math.floor(t)%this.N,i=(n+1)%this.N,r=t-Math.floor(t);return this.vcurv[n]+(this.vcurv[i]-this.vcurv[n])*r}surfaceHeight(e,t,n){let i=Math.abs(n);switch(e){case _t.KERB:{let r=Math.min(1,Math.max(0,(i-this.halfW)/1.3));return .004+Math.sin(r*Math.PI*.9)*.05+.005*Math.sin(t*3.2)}case _t.ASPHALT:return 7e-4*Math.sin(t*.83+n*.61)+2e-4*Math.sin(t*2.1+1.3)+.0014*Math.sin(t*.21-n*.5);case _t.GRASS:return-.008+.003*Math.sin(t*.52+n*.9)+.0015*Math.sin(t*1.13-n*.6);case _t.GRAVEL:return-.03+.004*Math.sin(t*.71+n*1.3)+.0025*Math.sin(t*1.6-n*.9);default:return 0}}terrainHeight(e,t){let n=this.globalNearest(e,t,2),i=n.i>=0?this.py[n.i]:0,r=n.i>=0?n.d:500,a=ES(this.halfW+30,this.halfW+180,r),o=(Math.sin(e*.0061)*Math.cos(t*.0047)*18+Math.sin(e*.017+t*.011)*5+Math.sin(t*.0023+1)*10)*(this.def.hills??1),l=r<this.halfW+2?-.06:-.12;return i+l+a*o}};function ES(s,e,t){let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)}function ko(s,e,t,n=null){let i=s.length;for(let r=0;r<t;r++){let a=s.slice();for(let o=0;o<i;o++)if(n){let l=a[o];for(let c=-e;c<=e;c++)l=n(l,a[(o+c+i)%i]);s[o]=l}else{let l=0;for(let c=-e;c<=e;c++)l+=a[(o+c+i)%i];s[o]=l/(2*e+1)}}}var mh=1.45,Vd=Math.tan(Math.PI/(2*mh)),Qi=.11,AS=Math.tan(.12),RS=Math.tan(.095),o0=.74,Mt=(s,e,t)=>s<e?e:s>t?t:s,nr=(s,e,t)=>s+(e-s)*t;function c0(s){return Math.sin(mh*Math.atan(Vd*s))}function CS(s,e){if(e<=s[0][0])return s[0][1]*Math.max(.3,e/s[0][0]);for(let t=1;t<s.length;t++)if(e<=s[t][0]){let n=s[t-1],i=s[t];return n[1]+(i[1]-n[1])*(e-n[0])/(i[0]-n[0])}return s[s.length-1][1]}function l0(s,e){if(s<e*.45)return Mt(.55+s/(e*.45)*.35,.45,.9);let t=(s-e)/e;return t<0?1-t*t*.6:Math.exp(-t*t*.55)}function PS(s,e){let t={};t.car=s,t.massDry=s.mass,t.wb=s.wheelbase,t.fw=s.frontWeight,t.a=t.wb*(1-t.fw),t.b=t.wb*t.fw,t.trackF=s.trackF,t.trackR=s.trackR,t.R=s.wheelRadius,t.Iw=s.wheelInertia,t.yawRadius=s.yawRadius;let n=(e.rideF+e.rideR)/2e3;t.cgH=s.cgHeight+(n-s.aero.hOpt)*.9,t.rideF=e.rideF/1e3,t.rideR=e.rideR/1e3,t.springF=e.springF,t.springR=e.springR;let i=(e.arbF*9+e.springF*.5)*s.trackF**2,r=(e.arbR*7.5+e.springR*.5)*s.trackR**2;t.rsdF=Mt(i/(i+r),.3,.75);let a=s.aero;t.aero=a,t.frontWing=e.frontWing,t.rearWing=e.rearWing,t.clF=a.clF0+a.kF*e.frontWing,t.clRwing=a.kR*e.rearWing,t.clR=a.clR0+t.clRwing,t.cdA=a.cd0+a.kdF*e.frontWing+a.kdR*e.rearWing,t.floor=a.floor,t.hOpt=a.hOpt,t.engine=s.engine,t.ev=s.engine.type==="ev",t.final=s.finalDrive*(1+(e.finalDrive||0)/100),t.gears=s.gears.slice(),t.shiftTime=s.shiftTime,t.eff=s.efficiency,t.drive=s.drivetrain,t.frontSplit=s.drivetrain==="AWD"?s.awdFront:s.drivetrain==="FWD"?1:0,t.diffPower=e.diffPower/100,t.diffCoast=e.diffCoast/100,t.preload=e.preload,t.powerW=s.powerKw*1e3,t.brakeTorque=s.brakeTorque*e.brakePressure/100,t.bias=e.brakeBias/100,t.compound=Zn[e.compound]||Zn.medium,t.gripScale=s.gripScale;let o=x=>Mt(1-.011*(x-24.5)**2,.85,1);t.pressF=o(e.pressureF),t.pressR=o(e.pressureR),t.pressHeatF=1+(24.5-e.pressureF)*.03,t.pressHeatR=1+(24.5-e.pressureR)*.03;let l=x=>.965+.022*Math.min(Math.abs(x),3.5)-.045*Math.max(0,Math.abs(x)-3.5),c=x=>1.02-.012*Math.abs(x);t.camLatF=l(e.camberF),t.camLatR=l(e.camberR),t.camLongF=c(e.camberF),t.camLongR=c(e.camberR),t.camWearF=1+.07*(Math.abs(e.camberF)-2),t.camWearR=1+.07*(Math.abs(e.camberR)-2),t.camF=Math.abs(e.camberF),t.camR=Math.abs(e.camberR);let h=s.susp||{};t.mu=h.unsprung??42,t.kF=e.springF*1e3,t.kR=e.springR*1e3,t.karbF=e.arbF*9e3,t.karbR=e.arbR*7500,t.kt=32e4,t.ct=400,t.rcF=h.rcF??.05,t.rcR=h.rcR??.08,t.antiDive=h.antiDive??.25,t.antiSquat=h.antiSquat??.3,t.camberGain=h.camberGain??.55,t.bumpTravel=h.bumpTravel??.045,t.droop=h.droop??.07;let u=s.mass+(e.fuel||0)*o0-4*t.mu,d=u*t.fw/2,f=u*(1-t.fw)/2,p=(x,m)=>2*Math.sqrt(x*m);return t.cbF=p(t.kF,d)*.055*(e.bumpF??6),t.cbR=p(t.kR,f)*.055*(e.bumpR??6),t.crF=p(t.kF,d)*.09*(e.reboundF??7),t.crR=p(t.kR,f)*.09*(e.reboundR??7),t.fuel0=(e.fuel||0)*o0,t.steerLock=.42,t.rearGrip=s.rearGrip||(s.drivetrain==="AWD"&&s.frontWeight>.5?1.02:1.07),t}var IS=["FL","FR","RL","RR"],LS=[1,1,1,-1,-1,1,-1,-1,1,0,-1,0,.45,1,.45,-1,-.45,1,-.45,-1],gh=class{constructor(e,t,n={}){this.car=e,this.setup=t,this.p=PS(e,t),this.opts={abs:!0,tc:!0,esc:!1,wet:0,ambient:22,damage:!0,tyreWear:!0,fuel:!0,...n};let i=this.p;this.x=0,this.z=0,this.y=0,this.yaw=0,this.vx=0,this.vz=0,this.r=0,this.u=0,this.v=0,this.speed=0,this.axF=0,this.ayL=0,this.gLong=0,this.gLat=0,this.controls={throttle:0,brake:0,steer:0,handbrake:0},this.steerAngle=0,this.gear=1,this.targetGear=1,this.shiftTimer=0,this.rpm=i.ev?0:i.engine.idle,this.limiter=0,this.engineTorque=0,this.power=0,this.powerBoost=1,this.fuel=(this.opts.fuel,i.fuel0),this.damage={front:0,rear:0,engine:0,susp:0},this.damagePull=0,this.tow=0,this.drsOpen=!1,this.drsAvailable=!1,this.downforceF=0,this.downforceR=0,this.drag=0,this.cdA=i.cdA,this.clA=0,this.rideHF=i.rideF,this.rideHR=i.rideR,this.bottoming=0,this.brakeTemp=[this.opts.ambient+200,this.opts.ambient+200],this.absActive=!1,this.tcActive=!1,this.escActive=!1,this.wheels=[0,1,2,3].map(r=>({name:IS[r],front:r<2,left:r%2===0,pF:r<2?i.a:-i.b,pL:(r%2===0?1:-1)*(r<2?i.trackF:i.trackR)/2,omega:0,angle:0,steer:0,fz:0,fx:0,fy:0,kappa:0,alpha:0,slip:0,slipPower:0,temp:82,core:82,wear:0,surface:_t.ASPHALT,absScale:1,rot:0,lat:0,offTrack:!1,zRel:0,travel:0,camber:0,roadRate:0})),this.tcScale=1,this.q={i:-1,t:0,s:0,lat:0,y:0,grade:0},this.trackIdx=-1,this.susp={pitch:0,roll:0,heave:0,bump:0},this.vs={h:0,vh:0,th:0,vth:0,ph:0,vph:0,zw:[0,0,0,0],vzw:[0,0,0,0],road:[0,0,0,0],curve:[0,0,0,0],ft:[0,0,0,0],fs:[0,0,0,0],xs:[0,0,0,0],init:!1},this.plankDrag=0,this.events=[],this.lastImpact=0,this.time=0,this.ghost=!1,this.retired=!1,this.reverseHold=0}get mass(){return this.p.massDry+this.fuel}ratioOf(e){let t=this.p;return e===0?0:e<0?-(t.ev?1:3.1)*t.final:t.gears[e-1]*t.final}get gearRatio(){return this.ratioOf(this.gear)}place(e,t,n,i=0){this.x=e,this.z=t,this.yaw=n,this.y=i,this.vx=this.vz=this.r=0;for(let a of this.wheels)a.omega=0;this.trackIdx=-1;let r=this.vs;r.h=r.vh=r.th=r.vth=r.ph=r.vph=0;for(let a=0;a<4;a++)r.zw[a]=r.vzw[a]=0,r.road[a]=0;r.init=!1,this.aySm=this.axSm=0}shift(e){let t=this.p;if(t.ev){e<0&&this.speed<1?this.gear=this.gear===1?-1:this.gear:e>0&&this.gear===-1&&(this.gear=1);return}let n=this.shiftTimer>0?this.targetGear:this.gear,i=Mt(n+e,-1,t.gears.length);if(i!==n&&!(i===-1&&this.u>1)){if(e<0&&i>0){let r=t.gears[i-1]*t.final;if(Math.abs(this.avgDrivenOmega())*r*60/(2*Math.PI)>t.engine.limiter*1.02){this.events.push({type:"shiftDenied"});return}}this.targetGear=i,this.shiftTimer=i===0||n===0?.02:t.shiftTime,this.events.push({type:"shift",dir:e})}}avgDrivenOmega(){let e=this.wheels,t=this.p.frontSplit,n=(e[0].omega+e[1].omega)/2,i=(e[2].omega+e[3].omega)/2;return t>=1?n:t<=0?i:n*t+i*(1-t)}autoGearbox(e){let t=this.p,n=this.controls;if(t.ev||this.shiftTimer>0)return;let i=t.engine.redline;if(this.gear>0){let r=this.p.frontSplit>0?.25:.12,a=this.wheels.some((o,l)=>(t.frontSplit>0||l>1)&&o.kappa>r*2.4);if(this.rpm>i*.975&&this.gear<t.gears.length&&!a)this.shift(1);else if(this.gear>1){let o=Math.abs(this.u)/t.R*t.gears[this.gear-1]*t.final*60/(2*Math.PI),l=Math.max(this.rpm,o)*t.gears[this.gear-2]/t.gears[this.gear-1];(l<i*.82&&Math.max(this.rpm,o)<i*.5||n.brake>.2&&l<i*.9)&&this.shift(-1)}}this.gear===0&&this.shift(1)}step(e,t){let n=this.p,i=this.controls,r=this.opts;this.time+=e;let a=t.project(this.x,this.z,this.trackIdx,this.q);this.trackIdx=a.i;let o=this.mass,l=o*n.yawRadius*n.yawRadius,c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=c,d=h,f=h,p=-c,x=this.vx*u+this.vz*d,m=this.vx*f+this.vz*p,g=Math.hypot(this.vx,this.vz);this.u=x,this.v=m,this.speed=g;let v=Mt(i.steer,-1,1)*n.steerLock+this.damage.susp*.005*this.damagePull,M=3.2*e;this.steerAngle+=Mt(v-this.steerAngle,-M,M);let y=this.steerAngle,w=.1*Math.abs(y);this.wheels[0].steer=y>0?y+w:y+w*.6,this.wheels[1].steer=y<0?y-w:y-w*.6,this.wheels[2].steer=0,this.wheels[3].steer=0;let b=.5*1.225*g*g,_=n.aero,S=this.rideHF,A=this.rideHR,R=l0(S,n.hOpt),D=l0(A,n.hOpt),G=.42+Mt((A-S)*3.5,-.08,.1),C=this.drsOpen?1:0,P=n.clF+n.floor*G*R,N=n.clR-C*(n.clRwing*.8)+n.floor*(1-G)*D,k=n.cdA-C*(_.kdR*n.rearWing*.75+_.drsDrag);P*=1-.45*this.damage.front,N*=1-.3*this.damage.rear,k*=1+.12*(this.damage.front+this.damage.rear);let X=this.tow;k*=1-.3*X,P*=1-.28*X,N*=1-.12*X,g>1&&(k*=1+1.4*(m/g)**2),k*=1+this.bottoming*.05,this.cdA=k,this.clA=P+N,this.downforceF=nr(this.downforceF,b*P,.5),this.downforceR=nr(this.downforceR,b*N,.5),this.drag=b*k;let B=this.wheels,W=this.vs,$=t.nx[a.i],xe=t.nz[a.i],se=t.tx[a.i],V=t.tz[a.i],ce=t.vcurvAt(a.s),re=0;for(let L=0;L<4;L++){let z=B[L],Z=u*z.pF+f*z.pL,he=d*z.pF+p*z.pL,de=a.lat+Z*$+he*xe,Me=Z*se+he*V;z.lat=de,z.surface=t.surfaceAt(a.i,de),z.offTrack=Math.abs(de)>t.halfW+.1;let Fe=.5*ce*Me*Me,Qe=Fe+t.surfaceHeight(z.surface,a.s+Me,de);z.roadRate=W.init?Mt((Qe-W.road[L])/e,-2.5,2.5):0,W.road[L]=Qe,W.curve[L]=Fe,z.surface!==_t.ASPHALT&&(re+=Math.abs(z.roadRate))}W.init=!0,this.susp.bump=Math.min(1.5,re*.25);let oe=this.vx*se+this.vz*V;this.suspend(e,o,oe*oe*ce);let ne=o*9.81/4;this.shiftTimer>0&&(this.shiftTimer-=e,this.shiftTimer<=0&&(this.gear=this.targetGear,this.shiftTimer=0));let _e=this.gearRatio,Ne=this.avgDrivenOmega(),ue=Mt(i.throttle,0,1);(this.retired||r.fuel&&n.fuel0>0&&this.fuel<=0)&&(ue=0);let Se=0,Ye=-1,J=1;if(this.escActive=!1,r.esc&&x>6){let L=n.compound.mu*n.gripScale*9.81*(1+this.clA*.5*1.225*x*x/(o*9.81)),z=L/x;J=1-.45*Mt((Math.abs(x*this.r)/L-.25)/.6,0,1);let Z=Mt(x*this.steerAngle/n.wb,-z*1.1,z*1.1),he=this.r-Z,de=Math.atan2(m,Math.abs(x)),Me=(de-(this._betaPrev??de))/e;this._betaPrev=de,this._betaRate=(this._betaRate??0)+(Me-(this._betaRate??0))*Mt(e/.05,0,1);let Fe=(this.wheels[0].slip+this.wheels[1].slip)/2,Qe=(this.wheels[2].slip+this.wheels[3].slip)/2,ye=Qe>1.02&&Qe>Fe+.06,Ve=Math.sign(this._betaRate)===Math.sign(de)&&Math.abs(this._betaRate)>.06,nt=Math.abs(de)>.07||Math.abs(this.r)>z*1.25||ye&&Ve&&Math.abs(de)>.03;if(r.escDrift&&(this._hbRecent=i.handbrake>.3?.8:Math.max(0,(this._hbRecent||0)-e),!!i.counter||this._hbRecent>0?nt=Math.abs(de)>n.steerLock*.9||Math.abs(de)>n.steerLock*.62&&Ve:nt=Math.abs(de)>.11||Math.abs(this.r)>z*1.35&&Ve&&Math.abs(de)>.03||ye&&Ve&&Math.abs(de)>.05),nt&&Math.abs(he)>.04&&Math.sign(he)===Math.sign(this.r)){let Pe=Mt((Math.abs(he)-.04)*3+Math.max(0,Math.abs(de)-.04)*4+(ye?(Qe-1)*1.2:0),0,1);Ye=he>0?1:0,Se=Pe*n.brakeTorque*(r.escDrift&&Math.abs(de)>n.steerLock*.62?.5:.35),J*=1-.85*Pe,ue*=1-.7*Pe,this.escActive=Pe>.05}}let fe=0,ae=n.engine;if(n.ev){let L=Math.abs(Ne*_e);this.rpm=L*60/(2*Math.PI);let z=Math.min(ae.maxTorque,n.powerW/Math.max(L,1)),Z=ue*z*(1-this.damage.engine*.4)*this.powerBoost;ue<.05&&this.u>3&&this.gear>0&&(Z=-Math.min(ae.maxTorque*.22,n.powerW*.18/Math.max(L,1))),this.rpm>ae.limiter&&(Z=Math.min(Z,0)),this.engineTorque=Z,fe=Z*_e*n.eff,this.power=Math.max(0,Z*L)}else{let L=Math.abs(Ne*_e)*60/(2*Math.PI),z,Z=!1;if(this.gear===0||this.shiftTimer>0){let de=ae.idle+ue*(ae.redline-ae.idle),Me=this.ratioOf(this.targetGear),Fe=this.shiftTimer>0&&Me>0?Math.abs(Ne*Me)*60/(2*Math.PI):de;z=nr(this.rpm,Fe,Mt(e*(this.shiftTimer>0?28:6),0,1))}else{let de=ae.idle+2600+ue*1500;L<ae.idle*1.15+ue*2600?(Z=!0,z=Math.max(L,nr(this.rpm,ae.idle+ue*(de-ae.idle),Mt(e*8,0,1)))):z=L}z>=ae.limiter&&(this.limiter=.07),this.limiter>0&&(this.limiter-=e),this.rpm=Mt(z,ae.idle*.8,ae.limiter+150);let he=CS(ae.torque,this.rpm)*ue*(1-this.damage.engine*.45)*this.powerBoost;he-=(1-ue)*ae.brake*(this.rpm/ae.redline),this.limiter>0&&(he=-ae.brake*.6),(this.gear===0||this.shiftTimer>0)&&(he=0),Z&&ue<.05&&(he=Math.max(he,0)+(this.gear>0?18:0)),this.engineTorque=he,fe=he*_e*n.eff,this.power=Math.max(0,he*this.rpm*2*Math.PI/60),r.fuel&&n.fuel0>0&&(this.fuel=Math.max(0,this.fuel-ae.fuelRate*(.08+ue*this.rpm/ae.redline)*e))}if(this.tcActive=!1,r.tc&&fe>0){let L=0;for(let he=0;he<4;he++)(n.frontSplit>0||he>1)&&(L=Math.max(L,B[he].kappa));let z=0;for(let he=0;he<4;he++)(n.frontSplit>0||he>1)&&B[he].kappa>.03&&(z=Math.max(z,B[he].slip));let Z=r.escDrift?Qi*(i.counter?2.2:1.5):Qi*1.15;L>Z||!r.escDrift&&z>1.12?(this.tcScale=Math.max(.15,this.tcScale-e*9),this.tcActive=!0):this.tcScale=Math.min(1,this.tcScale+e*3),fe*=this.tcScale}else this.tcScale=1;if(i.handbrake>.3&&(fe*=1-Mt(i.handbrake,0,1)*(1-n.frontSplit)),fe<0&&(r.tc||r.esc)){let L=0;for(let z=0;z<4;z++)(n.frontSplit>0||z>1)&&(L=Math.min(L,B[z].kappa));L<-Qi*.8&&(fe*=Mt(1-(-L-Qi*.8)/(Qi*.6),0,1))}let pe=[0,0,0,0],me=n.frontSplit,ke=(L,z,Z)=>{let he=n.preload+(L>=0?n.diffPower:n.diffCoast)*Math.abs(L),de=Mt(160*(B[z].omega-B[Z].omega),-he,he);pe[z]+=L/2-de/2,pe[Z]+=L/2+de/2};me>0&&ke(fe*me,0,1),me<1&&ke(fe*(1-me),2,3);let ee=this.gear!==0&&this.shiftTimer<=0?(ae.inertia||.1)*_e*_e:0,be=Mt(i.brake,0,1),Ae=this.brakeTemp,ze=Ae[0]>780?Math.max(.6,1-(Ae[0]-780)*.0011):Ae[0]<120?.92:1,O=Ae[1]>780?Math.max(.6,1-(Ae[1]-780)*.0011):Ae[1]<120?.92:1,et=[be*n.brakeTorque*n.bias/2*ze,be*n.brakeTorque*n.bias/2*ze,be*n.brakeTorque*(1-n.bias)/2*O*J,be*n.brakeTorque*(1-n.bias)/2*O*J],Ze=Mt(i.handbrake,0,1)*4200;Ye>=0&&(et[Ye]+=Se);let je=n.compound,ge=r.wet,lt=nr(je.mu,je.wetMu,ge)*n.gripScale,Ge=0,Je=0,I=0,T=0;this.absActive=!1;for(let L=0;L<4;L++){let z=B[L],Z=Math.cos(z.steer),he=Math.sin(z.steer),de=x-this.r*z.pL,Me=m+this.r*z.pF,Fe=de*Z+Me*he,Qe=-de*he+Me*Z,ye=Math.max(Math.abs(Fe),3),Ve=(z.omega*n.R-Fe)/ye,nt=Qe/Math.max(Math.abs(Fe),.8),Pe=$m[a0[z.surface]],St=Math.abs(z.temp-je.tOpt),Xt=St<=je.window?1:Math.max(.74,1-(St-je.window)*.0055);z.temp<45&&(Xt*=.94);let xi=1-.32*Math.pow(z.wear,1.6),tl=Mt(1-.11*(z.fz/ne-1),.72,1.12),_a=z.front?n.pressF:n.pressR*n.rearGrip,ya=lt*Pe.mu*Xt*xi*tl*_a*(z.surface===_t.KERB?nr(1,.8,ge):1)*(1-ge*.04),nl=z.front?n.camLongF:n.camLongR,Ma=Ve/Qi,jn=nt/(z.front?AS:RS),ur=(z.left?-1:1)*(z.front?n.camF:n.camR)-W.ph*57.2958*(1-n.camberGain);z.camber=ur;let dr=ur*Mt(-jn*3,-1,1),il=dr>=0?Math.max(.9,1.04-.0028*(dr-3.2)**2):Math.max(.9,1.0113+.006*dr),Qn=Math.hypot(Ma,jn),vi=0,ei=0;if(Qn>1e-6&&z.fz>0){let We=ya*z.fz*c0(Qn);vi=We*(Ma/Qn)*nl,ei=-We*(jn/Qn)*il}let ss=o/4*Math.abs(Qe)/e*.9;Math.abs(ei)>ss&&(ei=Math.sign(ei)*ss);let Sa=0;Math.abs(Fe)>.05&&(Sa=Math.sign(Fe)*Math.min((Pe.crr+Pe.drag*Math.abs(Fe))*Math.max(z.fz,ne*.6),o/4*Math.abs(Fe)/e*.5)),z.kappa=Ve,z.alpha=Math.atan(nt),z.fx=vi,z.fy=ei,z.slip=Qn;let fr=Math.abs(Ve)>1e-4?Math.abs(vi/Ve):ya*z.fz*mh*Vd/Qi;fr=Math.min(fr,ya*z.fz*mh*Vd/Qi);let sl=fr*n.R/ye,Qh=L<2&&me>0||L>=2&&me<1,ba=n.Iw+(Qh?ee*(L<2?me:1-me)/2:0),rl=1+e*sl*n.R/ba;z.omega+=e*(pe[L]-vi*n.R)/ba/rl;let As=et[L],E=L>1?Ze:0;r.abs&&As>0&&g>3?(Ve<-Qi*1.05||Qn>1.08&&Ve<-.025?(z.absScale=Math.max(z.fz<ne*.25?0:.15,z.absScale-e*16),this.absActive=!0):z.absScale=Math.min(1,z.absScale+e*7),As*=z.absScale):z.absScale=1,As+=E;let H=As*e/(ba*rl);Math.abs(z.omega)<=H?z.omega=0:z.omega-=Math.sign(z.omega)*H,z.rot+=z.omega*e;let j=(vi-Sa)*Z-ei*he,Y=(vi-Sa)*he+ei*Z;Ge+=j,Je+=Y,I+=z.pF*Y-z.pL*j;let K=Math.hypot(z.omega*n.R-Fe,Qe),Ce=Math.abs(vi)*Math.abs(z.omega*n.R-Fe)+Math.abs(ei)*Math.abs(Qe);z.slipPower=Ce,z.slipV=K,T+=Ce;let He=je.heat*(z.front?n.pressHeatF:n.pressHeatR),Ie=Ce*1e-4*He+z.fz*Math.abs(Fe)*23e-7*He,Ue=(z.temp-r.ambient)*(.006+34e-5*g)*(1+ge*1.8);z.temp+=(Ie-Ue)*e,z.temp+=(Ae[L<2?0:1]-z.temp)*.0018*e,r.tyreWear&&(z.wear=Math.min(1,z.wear+Ce*1e-7*je.wear*(z.front?n.camWearF:n.camWearR)*(z.surface===_t.GRAVEL?3:1)*e))}this.slipEnergy=T;for(let L=0;L<2;L++){let z=L*2,Z=(et[z]*B[z].absScale*Math.abs(B[z].omega)+et[z+1]*B[z+1].absScale*Math.abs(B[z+1].omega))/2;Ae[L]+=(Z*46e-5*(L===0?1:1.25)-(Ae[L]-r.ambient)*(.01+.0012*g))*e}let q=Ge*u+Je*f,ve=Ge*d+Je*p;if(g>.01){let L=this.drag+this.plankDrag;q-=L*this.vx/g,ve-=L*this.vz/g}q-=o*9.81*a.grade*t.tx[a.i],ve-=o*9.81*a.grade*t.tz[a.i];let le=q/o,we=ve/o;this.vx+=le*e,this.vz+=we*e,this.r+=I/l*e,g<.4&&be>.2&&ue<.05&&(this.vx*=.8,this.vz*=.8,this.r*=.8),this.x+=this.vx*e,this.z+=this.vz*e,this.yaw+=this.r*e,this.y=nr(this.y,a.y,Mt(e*20,0,1));let Re=le*u+we*d,Q=le*f+we*p,te=Mt(e/.015,0,1);this.axF+=(Mt(Re,-60,60)-this.axF)*te,this.ayL+=(Mt(Q,-60,60)-this.ayL)*te,this.gLong=this.axF/9.81,this.gLat=this.ayL/9.81;let Te=this.susp;Te.pitch=-W.th,Te.roll=-W.ph,Te.heave=W.h;for(let L=0;L<4;L++)B[L].zRel=W.zw[L],B[L].travel=W.xs[L];this.collideBarriers(t,a)}suspend(e,t,n){let i=this.p,r=this.vs,a=this.wheels,o=i.mu,l=t-4*o,c=9.81+n,h=(t*i.cgH-4*o*i.R)/l,u=(i.trackF+i.trackR)/2,d=l*(.36*u)**2,f=l*(.5*i.wb)**2,p=this.axF,x=this.ayL;this.aySm=(this.aySm??0)+(x-(this.aySm??0))*Mt(e/.03,0,1),this.axSm=(this.axSm??0)+(p-(this.axSm??0))*Mt(e/.03,0,1);let m=p<0?i.antiDive:i.antiSquat,g=(i.rcF*i.b+i.rcR*i.a)/i.wb,v=l*x*(h-g),M=(1-m)*l*p*h,y=l*9.81*i.fw/2,w=l*9.81*(1-i.fw)/2,b=this.downforceF,_=this.downforceR,S=r.fs,A=r.xs,R=r.ft,D=this._tyreF||(this._tyreF=[0,0,0,0]);D[0]=D[1]=D[2]=D[3]=0;let F=0,G=2,C=e/G;for(let xe=0;xe<G;xe++){for(let Se=0;Se<4;Se++){let Ye=a[Se],J=Se<2,fe=r.h+r.th*Ye.pF+r.ph*Ye.pL,ae=r.vh+r.vth*Ye.pF+r.vph*Ye.pL,pe=r.zw[Se]-fe,me=r.vzw[Se]-ae,ke=Math.max(0,(J?y:w)+(J?i.kF:i.kR)*pe),ee=pe-i.bumpTravel;ee>0&&(ke+=4e5*ee+3e7*ee*ee),pe<-i.droop&&(ke+=3e5*(pe+i.droop));let be=me>0?J?i.cbF:i.cbR:J?i.crF:i.crR,Ae=Math.abs(me);ke+=Math.sign(me)*(Ae<.1?be*Ae:be*.1+be*.45*(Ae-.1)),S[Se]=ke,A[Se]=pe}let se=i.karbF*(A[0]-A[1]),V=i.karbR*(A[2]-A[3]);S[0]+=se,S[1]-=se,S[2]+=V,S[3]-=V;let ce=0,re=0,oe=0;for(let Se=0;Se<4;Se++){let Ye=a[Se],J=((Se<2?y:w)+o*9.81)/i.kt,fe=r.road[Se]-r.zw[Se]+J,ae=0;fe>0&&(ae=Math.max(0,i.kt*fe+i.ct*(Ye.roadRate-r.vzw[Se]))),R[Se]=ae,D[Se]+=ae/G,r.vzw[Se]+=((ae-S[Se])/o-c)*C,r.zw[Se]+=r.vzw[Se]*C,ce+=S[Se],re+=S[Se]*Ye.pF,oe+=S[Se]*Ye.pL}let ne=i.rideF+r.h+r.th*i.a-(r.curve[0]+r.curve[1])/2,_e=i.rideR+r.h-r.th*i.b-(r.curve[2]+r.curve[3])/2,Ne=0,ue=0;ne<.004&&(Ne=6e5*(.004-ne)+Math.max(0,-(r.vh+r.vth*i.a))*4e3),_e<.004&&(ue=6e5*(.004-_e)+Math.max(0,-(r.vh-r.vth*i.b))*4e3),ce+=Ne+ue,re+=Ne*i.a-ue*i.b,F+=(Ne+ue)/G,r.vh+=((ce-b-_)/l-c)*C,r.vth+=(re-b*i.a+_*i.b+M)/f*C,r.vph+=(oe+v)/d*C,r.h+=r.vh*C,r.th+=r.vth*C,r.ph+=r.vph*C}r.h=Mt(r.h,-.2,1.2),r.th=Mt(r.th,-.35,.35),r.ph=Mt(r.ph,-.35,.35),this.plankDrag=F*.35,this.rideHF=i.rideF+r.h+r.th*i.a-(r.curve[0]+r.curve[1])/2,this.rideHR=i.rideR+r.h-r.th*i.b-(r.curve[2]+r.curve[3])/2,this.bottoming=Math.max(0,.012-Math.min(this.rideHF,this.rideHR))/.012;let P=(m*l*h+4*o*i.R)*this.axSm/i.wb,N=(l*i.fw*i.rcF+2*o*i.R)*this.aySm/i.trackF,k=(l*(1-i.fw)*i.rcR+2*o*i.R)*this.aySm/i.trackR,X=-P/2-N,B=-P/2+N,W=P/2-k,$=P/2+k;a[0].fz=D[0]>0?Math.max(0,D[0]+X):0,a[1].fz=D[1]>0?Math.max(0,D[1]+B):0,a[2].fz=D[2]>0?Math.max(0,D[2]+W):0,a[3].fz=D[3]>0?Math.max(0,D[3]+$):0}collideBarriers(e,t){if(t.i<0||!e.barrierFace)return;let n=this.p,i=this.car,r=i.dims.length/2,a=i.dims.width/2,o=Math.sin(this.yaw),l=Math.cos(this.yaw),c=o,h=l,u=l,d=-o,f=this.x,p=this.z,x=e.N,m=this._contacts||(this._contacts=[]);m.length=0;let g=this._barPts||(this._barPts={x:new Float64Array(12),z:new Float64Array(12),i:new Int32Array(12)}),v=LS;for(let P of[1,-1]){for(let X=0;X<12;X++){let B=(t.i-5+X+x)%x,W=e.barrierFace(B,P,this.inPit);g.x[X]=e.px[B]+e.nx[B]*W,g.z[X]=e.pz[B]+e.nz[B]*W,g.i[X]=B}let k=this._segOk||(this._segOk=new Uint8Array(12));for(let X=0;X<11;X++){let B=g.i[X];k[X]=(g.x[X+1]-g.x[X])*e.tx[B]+(g.z[X+1]-g.z[X])*e.tz[B]>.05?1:0}for(let X=0;X<v.length;X+=2){let B=v[X]*r,W=v[X+1]*a,$=f+c*B+u*W,xe=p+h*B+d*W,se=1/0,V=-1,ce=0,re=0,oe=0;for(let pe=0;pe<11;pe++){if(!k[pe])continue;let me=g.x[pe],ke=g.z[pe],ee=g.x[pe+1]-me,be=g.z[pe+1]-ke,Ae=ee*ee+be*be||1e-9,ze=(($-me)*ee+(xe-ke)*be)/Ae;ze=ze<0?0:ze>1?1:ze;let O=me+ee*ze,et=ke+be*ze,Ze=($-O)**2+(xe-et)**2;Ze<se&&(se=Ze,V=pe,ce=ze,re=O,oe=et)}if(V<0)continue;let ne=0,_e=0,Ne=pe=>{let me=g.x[pe+1]-g.x[pe],ke=g.z[pe+1]-g.z[pe],ee=Math.hypot(me,ke)||1;return P>0?[-ke/ee,me/ee]:[ke/ee,-me/ee]},ue=Ne(V);if(ne=ue[0],_e=ue[1],ce<=0&&V>0&&k[V-1]){let pe=Ne(V-1);ne+=pe[0],_e+=pe[1]}else if(ce>=1&&V<10&&k[V+1]){let pe=Ne(V+1);ne+=pe[0],_e+=pe[1]}let Se=Math.hypot(ne,_e)||1;if(ne/=Se,_e/=Se,($-re)*ne+(xe-oe)*_e>=0)continue;let J=Math.sqrt(se);if(J>2.5)continue;let fe=ne,ae=_e;J>1e-4&&(fe=(re-$)/J,ae=(oe-xe)/J),m.push({x:$,z:xe,nx:fe,nz:ae,depth:J,i:g.i[V],side:P})}for(let X=1;X<11;X++){if(!k[X-1]&&!k[X])continue;let B=g.x[X]-f,W=g.z[X]-p,$=B*c+W*h,xe=B*u+W*d;if(Math.abs($)>=r||Math.abs(xe)>=a)continue;let se=[r-$,r+$,a-xe,a+xe],V=0;for(let re=1;re<4;re++)se[re]<se[V]&&(V=re);let ce=V===0?[-c,-h]:V===1?[c,h]:V===2?[-u,-d]:[u,d];m.push({x:g.x[X],z:g.z[X],nx:ce[0],nz:ce[1],depth:se[V],i:g.i[X],side:P})}}if(!m.length)return;let M=0,y=0;for(let P=0;P<3;P++)for(let N of m){let k=N.depth-(M*N.nx+y*N.nz);k>0&&(M+=N.nx*k,y+=N.nz*k)}this.x+=M,this.z+=y;let w=this.mass,b=w*n.yawRadius*n.yawRadius,_=0,S=0,A=m[0],R=0,D=0;for(let P of m){P.rx=P.x-f,P.rz=P.z-p,P.tx=-P.nz,P.tz=P.nx;let N=P.rz*P.nx-P.rx*P.nz,k=P.rz*P.tx-P.rx*P.tz;P.kn=1/w+N*N/b,P.kt=1/w+k*k/b;let X=(this.vx+this.r*P.rz)*P.nx+(this.vz-this.r*P.rx)*P.nz,B=e.barrierKind(P.i,P.side),W=Math.max(0,-X);P.e=B==="tyres"?.06+.2*Math.exp(-W/4):B==="armco"?.12+.33*Math.exp(-W/6):.1+.3*Math.exp(-W/5),P.mu=B==="tyres"?.7:B==="armco"?.35:.5,P.target=W>.5?P.e*W:0,P.jn=0,P.jt=0,W>_&&(_=W,A=P)}for(let P=0;P<6;P++)for(let N of m){let k=(this.vx+this.r*N.rz)*N.nx+(this.vz-this.r*N.rx)*N.nz,X=(N.target-k)/N.kn,B=Math.max(0,N.jn+X);X=B-N.jn,N.jn=B,this.applyImpulse(N,N.nx*X,N.nz*X,w,b),R+=N.nx*X,D+=N.nz*X;let W=(this.vx+this.r*N.rz)*N.tx+(this.vz-this.r*N.rx)*N.tz,$=-W/N.kt,xe=Mt(N.jt+$,-N.mu*N.jn,N.mu*N.jn);$=xe-N.jt,N.jt=xe,this.applyImpulse(N,N.tx*$,N.tz*$,w,b),R+=N.tx*$,D+=N.tz*$,P===0&&(S=Math.max(S,Math.abs(W)))}let F=R*c+D*h,G=R*u+D*d,C=w-4*n.mu;if(this.vs.vph+=G*.06/(C*(.36*(n.trackF+n.trackR)/2)**2),this.vs.vth+=F*.05/(C*(.5*n.wb)**2),_>1.5){let P=A.rx*u+A.rz*d;this.applyDamage(_,A.rx*c+A.rz*h>0,Math.sign(P)||1)}this.events.push({type:"wall",speed:_,scrape:S,kind:e.barrierKind(A.i,A.side),x:A.x,z:A.z})}applyImpulse(e,t,n,i,r){this.vx+=t/i,this.vz+=n/i,this.r+=(e.rz*t-e.rx*n)/r}applyDamage(e,t,n=0){if(!this.opts.damage)return;let i=Math.max(0,e-6),r=Math.min(.35,i*i*.0012);r<=0||(t?this.damage.front=Math.min(1,this.damage.front+r):this.damage.rear=Math.min(1,this.damage.rear+r),this.damage.susp=Math.min(1,this.damage.susp+r*.35),n&&(this.damagePull=n),e>20&&(this.damage.engine=Math.min(.6,this.damage.engine+r*.4)))}totalDamage(){let e=this.damage;return Math.min(1,(e.front+e.rear+e.engine+e.susp)/2.2)}recover(e,t,n=0){let i=e.pointAt(t,n);this.place(i.x,i.z,i.heading,i.y),this.steerAngle=0,this.axF=this.ayL=0,this.p.ev||(this.gear=1)}};var Ln=(s,e,t)=>s<e?e:s>t?t:s;function xh(s,e,t=1){let n=e.p,i=s.N,r=e.mass,a=n.compound.mu*n.gripScale*.9*t*(1-e.opts.wet*.3),o=n.clF+n.clR+n.floor*.85,l=n.cdA,c=.5*1.225,h=n.ev?n.final:n.gears[n.gears.length-1]*n.final,u=n.engine.limiter*.98*2*Math.PI/60/h*n.R,d=Math.cbrt(n.powerW*n.eff/(c*l)),f=Math.min(u,d),p=new Float32Array(i);for(let g=0;g<i;g++){let v=Math.abs(s.lineCurv[g]);if(v<1e-4){p[g]=f;continue}let M=r*v-a*c*o;p[g]=M<=0?f:Math.min(f,Math.sqrt(a*r*9.81/M))}let x=g=>a*(9.81+c*o*g*g/r),m=(g,v)=>{let M=g*g*Math.abs(s.lineCurv[v]),y=Math.min(1,M/x(g));return Math.sqrt(Math.max(.05,1-y*y))};for(let g=0;g<2;g++){for(let v=0;v<i;v++){let M=v%i,y=(v+1)%i,w=Math.max(p[M],3),b=a*9.81*(n.frontSplit>0?1:1-n.fw+.08),_=n.powerW*n.eff*.92/(r*w),S=Math.min(_,b*m(w,M))-c*l*w*w/r-.015*9.81,A=s.lineDs[M];p[y]=Math.min(p[y],Math.sqrt(Math.max(0,p[M]*p[M]+2*S*A)))}for(let v=i*2;v>0;v--){let M=v%i,y=(v+1)%i,w=p[y],b=x(w)*.92*m(w,y)+c*l*w*w/r,_=s.lineDs[M];p[M]=Math.min(p[M],Math.sqrt(w*w+2*b*_))}}return p.vTop=f,p}var h0={off:{power:0,corner:0,ease:0,easeCorner:0},light:{power:.14,corner:.01,ease:.04,easeCorner:.015},strong:{power:.28,corner:.018,ease:.08,easeCorner:.03}},Ho=class{constructor(e,t,n,i,r={}){this.vehicle=e,this.track=t,this.info=n,this.pace=n.skill*i*(1+(r.paceBias||0)),this.catchup=h0[r.catchup]||h0.off,this.band=0,this.grip=1,this.profile=xh(t,e,this.pace),this.offset=0,this.offsetTarget=0,this.mistake=0,this.stuck=0,this.wantPit=!1}latCap(e){let t=e.p,n=.5*1.225;return t.compound.mu*t.gripScale*.95*(1+n*(t.clF+t.clR+t.floor*.85)*e.speed*e.speed/(e.mass*9.81))}refreshProfile(){this.profile=xh(this.track,this.vehicle,this.pace)}drive(e,t,n,i){let r=this.vehicle,a=this.track,o=r.controls,l=a.N,c=r.trackIdx<0?0:r.trackIdx,h=r.speed,u=a.halfW-1.4,d=1/0;this.offsetTarget*=Math.pow(.4,e);for(let ue of n){if(ue===t||ue.finished&&ue.vehicle.speed<1||ue.inPit)continue;let Se=ue.dist-t.dist;if(Math.abs(Se)>40)continue;let Ye=r.q.lat,J=ue.vehicle.q.lat,fe=J-Ye;if(Se>0&&Se<32&&Math.abs(fe)<2.6){if(h-ue.vehicle.speed>-1){let pe=u-J,me=J+u,ke=pe>me?1:-1;this.offsetTarget=Ln(J+ke*3-a.lineOff[c],-u*2,u*2)}Se<14&&Math.abs(fe)<2.1&&(d=Math.min(d,ue.vehicle.speed+(Se-7)*.8))}else Math.abs(Se)<6&&Math.abs(fe)<2.6&&(this.offsetTarget+=-Math.sign(fe||1)*(2.6-Math.abs(fe))*1.5);Se<0&&Se>-40&&ue.lap>t.lap&&i.rules.flags&&(this.offsetTarget=Ln(this.offsetTarget-3*Math.sign(a.lineOff[c]||1),-u*2,u*2),d=Math.min(d,h-1.5))}this.offset+=Ln(this.offsetTarget-this.offset,-2.6*e,2.6*e);let f=null,p=1/0;if(t.pitState){let ue=i.pitTarget(t);f=ue.lat,p=ue.speed}let x=Ln(5+h*.42,7,38),m=(c+Math.round(x/a.ds))%l,g=f!=null?i.pitLatAt(t,m*a.ds):Ln(a.lineOff[m]+this.offset,-u,u),v=a.px[m]+a.nx[m]*g,M=a.pz[m]+a.nz[m]*g,y=Math.sin(r.yaw),w=Math.cos(r.yaw),b=v-r.x,_=M-r.z,S=b*y+_*w,A=b*w-_*y,R=2*A/(S*S+A*A+.001),D=Math.atan(r.p.wb*R),F=h>5?Math.atan2(r.v,Math.abs(r.u)):0;D+=F*.6,o.steer=Ln(D/r.p.steerLock,-1,1);let G=this.catchup,C=i.player,P=0;if(G.power>0&&C&&C!==t&&i.phase==="green"&&!C.finished&&!t.pitState){let ue=C.dist-t.dist;P=ue>0?Ln((ue-25)/200,0,1):-Ln((-ue-60)/260,0,1)}this.band+=(P-this.band)*Math.min(1,e*.8);let N=this.band;r.powerBoost=N>=0?1+N*G.power:1+N*G.ease;let k=r.p.compound,X=ue=>{let Se=Math.abs(ue.temp-k.tOpt);return(Se<=k.window?1:Math.max(.74,1-(Se-k.window)*.0055))*(1-.32*Math.pow(ue.wear,1.6))},B=r.wheels,W=Math.min((X(B[0])+X(B[1]))/2,(X(B[2])+X(B[3]))/2);this.grip+=(Math.min(1,W/.97)-this.grip)*Math.min(1,e*.5);let $=(N>=0?1+N*G.corner:1+N*G.easeCorner)*Math.sqrt(this.grip),xe=Math.round((h*.3+4)/a.ds),se=this.profile,V=se.vTop||90,ce=ue=>se[ue]>=V*.985?V*1.3:se[ue]*$,re=Math.min(ce((c+xe)%l),ce((c+xe*2)%l)*1.05);this.mistake>0?(this.mistake-=e,re*=.9):Math.random()<e*.004*(1.02-this.pace)&&(this.mistake=.6+Math.random()),re=Math.min(re,d,p),Math.abs(this.offset)>1.5&&(re*=.985),i.phase!=="green"&&(re=i.phase==="grid"||i.phase==="lights"?0:re);let oe=re-h,ne=Ln(Math.abs(r.gLat)/(this.latCap(r)||1.5),0,1),_e=Math.sqrt(Math.max(.08,1-ne*ne));if(oe>0){o.throttle=Ln(.55+oe*.6,0,1)*Ln(_e*1.25,.25,1)*(1-Math.min(.7,Math.abs(F)*5));let ue=(r.wheels[2].slip+r.wheels[3].slip)/2;ue>.95&&(o.throttle*=Ln(1-(ue-.95)*2.5,.3,1)),o.brake=0}else{o.throttle=oe>-.6?.2:0;let ue=oe<-.6?Math.min(-oe*3.2,45)*_e:0;o.brake=Ln(ue*r.mass*r.p.R/r.p.brakeTorque,0,1),Math.abs(F)>.06&&(o.brake*=Ln(1-(Math.abs(F)-.06)*6,.2,1))}(i.phase==="grid"||i.phase==="lights")&&(o.throttle=0,o.brake=1),(t.pitState==="stopped"||t.finishedStop)&&(o.throttle=0,o.brake=1),o.handbrake=0,r.autoGearbox(e);let Ne=Math.cos(r.yaw-a.heading[c])<-.2;i.phase==="green"&&!t.pitState&&!t.finished&&(h<2||Ne)?this.stuck+=e:this.stuck=Math.max(0,this.stuck-e),this.stuck>3.5&&(this.stuck=0,i.recoverCar(t))}};var sa=(s,e,t)=>s<e?e:s>t?t:s,vh=1/240,Wd=5,_h=class{constructor(e,t){this.track=e,this.cfg=t,this.mode=t.mode,this.timeTrial=t.mode==="timetrial",this.laps=t.laps,this.rules={...t.rules};let n=En[t.weather]||En.dry;this.weather=n,this.wet=n.wet,this.ambient=n.ambient+(t.time==="night"?-6:t.time==="noon"?4:0),this.phase="grid",this.phaseTime=0,this.time=0,this.wallTime=0,this.lights=0,this.lightsOutAt=0,this.messages=[],this.events=[],this.sectorYellow=[0,0,0],this.bestLap=null,this.bestSectors=[1/0,1/0,1/0],this.drsEnabled=!1,this.chequered=!1,this.leaderFinished=!1,this.finishOrder=[],this.acc=0,this.entries=[],this.buildGrid()}buildGrid(){let e=this.track,t=this.cfg,n={abs:t.assists.abs,tc:t.assists.tc,esc:t.assists.esc,wet:this.wet,ambient:this.ambient,damage:this.rules.damage,tyreWear:this.rules.tyreWear,fuel:this.rules.fuel},i={id:"player",isPlayer:!0,name:t.profile.name,code:t.profile.code||"YOU",number:t.profile.number,car:t.car,setup:t.setup,color:t.colors.body,accent:t.colors.accent},r=[];this.timeTrial||jm.slice().sort((u,d)=>d.skill-u.skill).slice(0,t.opponents).forEach((u,d)=>{let f=Bo[(d*5+3)%Bo.length],p=Bo[(d*7+8)%Bo.length];r.push({id:"ai"+d,isPlayer:!1,name:u.name,code:u.code,number:2+(d*7+3)%90,driver:u,car:t.car,setup:{...t.setup,compound:this.wet?"wet":t.setup.compound==="wet"?"medium":t.setup.compound},color:f===t.colors.body?"#8a96a3":f,accent:p===f?"#111418":p})});let a=r.slice(),o=t.startPos,l=o==="pole"?0:o==="middle"?Math.floor(a.length/2):o==="random"?Math.floor(Math.random()*(a.length+1)):a.length;this.mode==="sprint"&&a.reverse(),a.splice(l,0,i);let c=Math.ceil(((this.laps+2)*e.length+600)/Wd);a.forEach((h,u)=>{let d=new gh(h.car,h.setup,{...n,abs:h.isPlayer?n.abs:!0,tc:h.isPlayer?n.tc:!0,esc:h.isPlayer?n.esc:!0,escDrift:!!h.isPlayer}),f={...h,vehicle:d,grid:u,dist:0,lastS:0,lap:0,nextLine:this.timeTrial?0:e.length,lapStart:0,sectorStart:0,sector:0,sectorTimes:[null,null,null],lastLap:null,bestLap:null,laps:[],bestSectors:[1/0,1/0,1/0],lapValid:!0,warnings:0,offExcursion:!1,offTime:0,penalties:0,penaltyLog:[],finished:!1,finishTime:null,retired:!1,pitState:null,pitRequested:!1,pitStops:0,pitTimer:0,compound:h.setup.compound,drsEligible:!1,inDrs:!1,hist:new Float32Array(c).fill(-1),histBase:-600,position:u+1,startPos:u+1,topSpeed:0,maxG:0,ghostTimer:0,blueTime:0,yellowCheck:null,telemetry:[],bestTelemetry:null,currentTrace:[]};h.isPlayer&&(d.p.gripScale*=(kd[t.handling]||kd.simulation).grip),h.isPlayer||(f.ai=new Ho(d,e,h.driver,(zo[t.difficulty]||zo.club).pace,{paceBias:(t.aiPace||0)/100,catchup:t.catchup||"off"}));let p,x;if(this.timeTrial?(p=-260,x=e.lineOff[e.wrap(Math.round(e.wrapS(-260)/e.ds))]):(p=-10-u*8,x=(u%2===0?1:-1)*e.halfW*.38),d.recover(e,p,x),f.dist=p,f.lastS=e.wrapS(p),f.gridDist=p,this.timeTrial){let m=e.pointAt(p);d.vx=Math.sin(m.heading)*32,d.vz=Math.cos(m.heading)*32;for(let g of d.wheels)g.omega=32/d.p.R;d.gear=Math.min(3,d.p.gears.length)}for(let m of d.wheels)m.temp=this.rules.tyreWear?75:Zn[h.setup.compound]?.tOpt||90;this.entries.push(f)}),this.player=this.entries.find(h=>h.isPlayer),this.timeTrial&&(this.phase="green",this.time=0,this.message("Time trial \u2014 flying lap starts at the line","info"))}message(e,t="info",n=null){n&&!n.isPlayer&&t!=="flag"&&t!=="record"||(this.messages.push({text:e,type:t,t:this.wallTime}),this.messages.length>30&&this.messages.shift())}update(e,t){this.acc=Math.min(this.acc+e,.1);let n=0;for(;this.acc>=vh;)this.acc-=vh,this.fixedStep(vh,t),n++;return n}get alpha(){return this.acc/vh}fixedStep(e,t){for(let n of this.entries){let i=n.vehicle,r=n.prev||(n.prev={});r.x=i.x,r.y=i.y,r.z=i.z,r.yaw=i.yaw}if(this.wallTime+=e,this.phaseTime+=e,this.phase==="grid"&&this.phaseTime>2.2&&(this.phase="lights",this.phaseTime=0,this.lights=0,this.lightsOutAt=4.6+.3+Math.random()*2.2),this.phase==="lights"){let n=Math.min(5,Math.floor(this.phaseTime/.9)+1);if(n!==this.lights&&(this.lights=n,this.events.push({type:"light",n})),this.phaseTime>=this.lightsOutAt){this.phase="green",this.phaseTime=0,this.lights=0,this.time=0,this.events.push({type:"go"}),this.message("LIGHTS OUT \u2014 GO!","flag");let i=this.player;i&&Math.abs(i.dist-i.gridDist)>.8&&this.rules.penalties&&this.penalize(i,5,"Jump start")}}(this.phase==="green"||this.phase==="chequered")&&(this.time+=e);for(let n of this.entries){let i=n.vehicle;n.ai?n.ai.drive(e,n,this.entries,this):n.pitState?this.autopilot(n,e):n.finished?(i.controls.throttle=0,i.controls.brake=.35,i.controls.steer=0):t(i,e,this),this.phase==="grid"&&!n.isPlayer&&(i.controls.throttle=0,i.controls.brake=1)}this.aeroInteraction();for(let n of this.entries)n.vehicle.step(e,this.track);this.collisions();for(let n of this.entries)this.score(n,e),this.pitLogic(n,e),n.vehicle.inPit=!!n.pitState;this.updateFlags(e),this.updatePositions()}aeroInteraction(){let e=this.track,t=e.length;for(let n of this.entries){let i=n.vehicle,r=0;for(let u of this.entries){if(u===n||u.pitState)continue;let d=u.dist-n.dist;if(d<=2||d>55)continue;let f=Math.abs(u.vehicle.q.lat-i.q.lat);f>2.4||(r=Math.max(r,Math.pow(1-d/55,1.15)*(1-f/2.4)))}r*=sa((i.speed-12)/25,0,1),i.tow+=(r-i.tow)*.05;let a=e.wrapS(n.dist),o=!1,l=null;for(let u of e.drsZones)Xd(a,u.start,u.end,t)&&(o=!0),Xd(a,u.detect,(u.detect+6)%t,t)&&(l=u);let c=this.sectorYellow[this.sectorOf(a)]>0,h=this.rules.drs&&!this.wet&&!n.pitState&&(this.timeTrial||this.drsEnabled&&this.phase==="green");if(l&&!this.timeTrial){let u=this.carAhead(n);n.drsEligible=!!u&&this.gapBetween(u,n)<1}this.timeTrial&&(n.drsEligible=!0),i.drsAvailable=h&&o&&n.drsEligible&&!c,!i.drsAvailable||i.controls.brake>.05?i.drsOpen=!1:n.ai&&i.controls.brake===0&&(i.drsOpen=!0),!o&&!this.timeTrial&&(l||(n._leftZone=!0)),!o&&n._wasInZone&&(n.drsEligible=this.timeTrial),n._wasInZone=o,n.inDrs=o}}carAhead(e){let t=null,n=1/0;for(let i of this.entries){if(i===e||i.pitState||i.finished)continue;let r=i.dist-e.dist;r>0&&r<n&&(n=r,t=i)}return t}sectorOf(e){return e<this.track.sectors[1]?0:e<this.track.sectors[2]?1:2}gapBetween(e,t){let n=Math.floor((t.dist-e.histBase)/Wd);return n<0||n>=e.hist.length||e.hist[n]<0?Math.max(0,(e.dist-t.dist)/Math.max(t.vehicle.speed,10)):Math.max(0,this.time-e.hist[n])}collisions(){let e=this.entries;for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let i=e[t].vehicle,r=e[n].vehicle;if(i.ghost||r.ghost)continue;let a=r.x-i.x,o=r.z-i.z;if(a*a+o*o>49)continue;let l=DS(i,r);if(!l)continue;NS(i,r,l),i.collideBarriers(this.track,i.q),r.collideBarriers(this.track,r.q);let c=l.impact;if(c>.8){this.events.push({type:"contact",speed:c,x:l.cx,z:l.cz,player:e[t].isPlayer||e[n].isPlayer}),c>2&&(i.applyDamage(c*.8,l.frontA),r.applyDamage(c*.8,l.frontB));for(let[h,u,d,f]of[[e[t],e[n],l.frontA,l.frontB],[e[n],e[t],l.frontB,l.frontA]])h.isPlayer&&d&&!f&&c>6&&this.rules.penalties&&this.phase==="green"&&this.wallTime-(h.lastCollisionPen||-99)>8&&(h.lastCollisionPen=this.wallTime,this.penalize(h,5,`Causing a collision with #${u.number}`))}}}score(e,t){let n=this.track,i=n.length,r=e.vehicle,a=r.q.s-e.lastS;if(a>i/2?a-=i:a<-i/2&&(a+=i),e.lastS=r.q.s,this.phase==="grid"||this.phase==="lights"){e.dist+=a;return}e.dist+=a;let o=Math.floor((e.dist-e.histBase)/Wd);if(o>=0&&o<e.hist.length&&e.hist[o]<0&&(e.hist[o]=this.time),e.topSpeed=Math.max(e.topSpeed,r.speed),e.maxG=Math.max(e.maxG,Math.hypot(r.gLat,r.gLong)),e.finished)return;let l=e.dist-(e.nextLine-i);if(e.nextLine>0||this.timeTrial){let c=sa(Math.floor(l/(i/3)),0,2);if(c>e.sector&&l>=0){let h=this.time-e.sectorStart;this.closeSector(e,e.sector,h),e.sector=c,e.sectorStart=this.time}}if(e.isPlayer&&l>=0){let c=e.currentTrace;(!c.length||l-c[c.length-1][0]>=10)&&c.push([Math.round(l),Math.round(r.speed*36)/10,Math.round(r.controls.throttle*100),Math.round(r.controls.brake*100),+(this.time-e.lapStart).toFixed(3),r.gear,Math.round(r.x*10)/10,Math.round(r.z*10)/10,+r.yaw.toFixed(3)])}if(!e.pitState){let c=r.wheels.every(h=>h.offTrack);c&&r.speed>4?(e.offTime+=t,e.offTime>.15&&!e.offExcursion&&(e.offExcursion=!0,e.lapValid=!1)):c||(e.offExcursion&&(e.offExcursion=!1,e.warnings++,this.rules.penalties&&!this.timeTrial?e.warnings===3?(this.message("BLACK & WHITE FLAG \u2014 Track limits, final warning","warn",e),e.bwFlag=this.wallTime):e.warnings>3?this.penalize(e,5,"Track limits"):this.message(`Track limits warning ${e.warnings}/3 \u2014 lap time deleted`,"warn",e):e.isPlayer&&this.message("Track limits \u2014 lap invalidated","warn",e)),e.offTime=0)}if(e.pitRequested&&!e.pitState&&this.phase==="green"){let c=n.wrapS(e.dist);Xd(c,n.wrapS(n.pit.entry-25),n.wrapS(n.pit.entry),i)&&(e.pitState="entering",e.pitRequested=!1,e.vehicle.ghost=!1,e.pitLapBase=e.dist-n.wrapS(e.dist-n.pit.entry),this.message("Pit entry \u2014 limiter on, 80 km/h","info",e))}e.dist>=e.nextLine&&(this.timeTrial&&e.nextLine===0?(e.lapStart=this.time,e.sector=0,e.sectorStart=this.time,e.lapValid=!0,e.currentTrace=[]):this.completeLap(e),e.nextLine+=i)}closeSector(e,t,n){e.sectorTimes[t]=n;let i="yellow";e.lapValid&&n<e.bestSectors[t]&&(e.bestSectors[t]=n,i="green"),e.lapValid&&n<this.bestSectors[t]&&(this.bestSectors[t]=n,i="purple"),e.sectorColors=e.sectorColors||[],e.sectorColors[t]=i}completeLap(e){let t=this.time-e.lapStart;this.closeSector(e,2,this.time-e.sectorStart),e.lap++;let n={n:e.lap,time:t,sectors:e.sectorTimes.slice(),valid:e.lapValid,compound:e.compound,pit:!!e.pitLap};if(e.laps.push(n),e.lastLap=t,e.lapValid&&(!e.bestLap||t<e.bestLap)&&(e.bestLap=t,e.isPlayer&&(e.bestTelemetry=e.currentTrace.slice(),this.events.push({type:"bestLap",time:t})),!this.bestLap||t<this.bestLap.time)){let i=!this.bestLap;this.bestLap={time:t,entry:e},(!i||this.timeTrial)&&this.message(`Fastest lap: #${e.number} ${e.code} ${u0(t)}`,"record",e)}if(e.isPlayer&&this.message(`Lap ${e.lap}: ${u0(t)}${e.lapValid?"":" (deleted)"}`,e.lapValid?"lap":"warn"),e.lastTrace=e.currentTrace,e.currentTrace=[],e.lapStart=this.time,e.sectorStart=this.time,e.sector=0,e.sectorTimes=[null,null,null],e.lapValid=!0,e.pitLap=!1,!this.drsEnabled&&e.position===1&&e.lap>=2&&this.rules.drs&&!this.wet&&this.mode!=="timetrial"&&(this.drsEnabled=!0,this.message("DRS ENABLED","flag")),this.timeTrial?e.lap>=this.laps&&this.finishEntry(e):(!this.chequered&&e.lap>=this.laps&&(this.chequered=!0,this.phase="chequered",this.message("CHEQUERED FLAG","flag")),this.chequered&&this.finishEntry(e)),e.ai&&this.rules.tyreWear){let i=Math.max(...e.vehicle.wheels.map(a=>a.wear)),r=this.mode==="endurance"&&e.pitStops===0&&e.lap>=Math.floor(this.laps/2);(i>.62||r)&&e.lap<this.laps-1&&(e.pitRequested=!0)}}finishEntry(e){e.finished||(e.finished=!0,e.finishTime=this.time,this.mode==="endurance"&&e.pitStops===0&&this.rules.penalties&&!e.retired&&this.penalize(e,30,"Mandatory pit stop not served"),this.finishOrder.push(e),e.isPlayer&&(this.events.push({type:"finish"}),this.playerFinishedAt=this.wallTime))}penalize(e,t,n){e.penalties+=t,e.penaltyLog.push({seconds:t,reason:n,lap:e.lap+1,t:this.time}),this.message(`${t}s TIME PENALTY \u2014 ${n}`,"penalty",e),e.isPlayer&&this.events.push({type:"penalty"})}updateFlags(e){for(let a=0;a<3;a++)this.sectorYellow[a]=Math.max(0,this.sectorYellow[a]-e);if(!this.rules.flags)return;let t=this.track;for(let a of this.entries){if(this.phase!=="green"&&this.phase!=="chequered")break;if(a.pitState||a.finished||this.time<5)continue;let o=a.vehicle,l=Math.abs(o.q.lat)>t.halfW+3;if(o.speed<12&&l||o.speed<4){let c=this.sectorOf(t.wrapS(a.dist));this.sectorYellow[c]<=0&&this.message(`YELLOW FLAG \u2014 Sector ${c+1}`,"flag"),this.sectorYellow[c]=5}}let n=this.player;if(!n||n.finished)return;let i=this.sectorOf(t.wrapS(n.dist));if(n.yellow=this.sectorYellow[i]>0,n.yellow&&this.rules.penalties&&this.phase==="green"){n.yellowCheck||(n.yellowCheck=new Set(this.entries.filter(a=>a!==n&&a.dist>n.dist&&!a.pitState).map(a=>a.id)));for(let a of this.entries)n.yellowCheck.has(a.id)&&a.dist<n.dist-3&&a.vehicle.speed>20&&(n.yellowCheck.delete(a.id),this.penalize(n,5,`Overtaking under yellow (#${a.number})`))}else n.yellowCheck=null;let r=!1;for(let a of this.entries)a===n||a.pitState||a.lap>n.lap&&a.dist<n.dist&&n.dist-a.dist<50&&(r=!0);r&&this.rules.flags?(n.blue||this.message("BLUE FLAG \u2014 let the faster car through","flag"),n.blueTime+=e,n.blueTime>10&&this.rules.penalties&&(n.blueTime=0,this.penalize(n,5,"Ignoring blue flags"))):n.blueTime=Math.max(0,n.blueTime-e),n.blue=r}updatePositions(){let e=this.entries.slice().sort((t,n)=>{if(t.retired!==n.retired)return t.retired?1:-1;if(t.finished&&n.finished)return this.finishOrder.indexOf(t)-this.finishOrder.indexOf(n);if(t.finished!==n.finished){let i=t.finished?t:n;return(t.finished?n:t).lap>=i.lap?t.finished?1:-1:t.finished?-1:1}return n.dist-t.dist});e.forEach((t,n)=>{t.position=n+1}),this.order=e}pitBoxRel(e){let t=this.track;return t.pit.boxStart+e.grid*t.pit.boxGap-t.pit.entry}pitLatAt(e,t){let n=this.track,i=n.pit,r=n.length,a=n.wrapS(t-i.entry),o=i.exit-i.entry,l=-(n.halfW-1.2),c=h=>h*h*(3-2*h);return a>o+80?l:a<70?l+(i.offset-l)*c(sa(a/70,0,1)):a<o-70?i.offset:i.offset+(l-i.offset)*c(sa((a-(o-70))/70,0,1))}pitTarget(e){let t=this.track,n=t.pit,i=t.wrapS(e.dist-n.entry),r=this.pitBoxRel(e),a=n.limit;return i<60&&(a=Math.max(n.limit,60-i*.6)),(e.pitState==="entering"||e.pitState==="lane")&&(a=Math.min(a,Math.sqrt(Math.max(0,14*(r-i)))+.3)),{lat:this.pitLatAt(e,e.dist),speed:a}}autopilot(e,t){e._pilot||(e._pilot=new Ho(e.vehicle,this.track,{skill:.95},1)),e._pilot.drive(t,e,this.entries,this)}service(e){let t=e.vehicle,n=2.4,i=e.isPlayer?this.cfg.pitCompound||(this.wet?"wet":e.compound):this.wet?"wet":e.compound==="soft"?"medium":"hard";t.p.compound=Zn[i],e.compound=i;for(let r of t.wheels)r.wear=0,r.temp=70;if(this.rules.fuel&&t.p.fuel0>0){let r=Math.max(0,t.p.fuel0-t.fuel);n+=r*.2,t.fuel+=r}return(t.damage.front>.15||t.damage.rear>.15)&&(n+=6,t.damage.front=0,t.damage.rear=0),e.ai&&e.ai.refreshProfile(),n}pitLogic(e,t){if(!e.pitState)return;let n=this.track,i=n.pit,r=n.wrapS(e.dist-i.entry),a=i.exit-i.entry,o=this.pitBoxRel(e),l=e.vehicle;e.pitState==="entering"&&r>70&&(e.pitState="lane"),e.pitState==="lane"&&r>=o-1.2&&l.speed<1.2&&(e.pitState="stopped",e.pitTimer=this.service(e),e.pitLap=!0,this.message(`Pit stop \u2014 ${Zn[e.compound].name} tyres`,"info",e)),e.pitState==="lane"&&r>o+4&&(e.pitState="stopped",e.pitTimer=this.service(e)),e.pitState==="stopped"&&(e.pitTimer-=t,e.pitTimer<=0&&(e.pitState="exiting",e.pitStops++,this.message("Released \u2014 go go go!","info",e))),e.pitState==="exiting"&&r>a+60&&r<a+400&&(e.pitState=null,e._pilot&&(e._pilot=null))}recoverCar(e){let t=this.track,n=e.vehicle,i=t.wrapS(e.dist),r=sa(n.q.lat,-t.halfW+2,t.halfW-2);n.recover(t,i,r),n.ghost=!0,e.ghostTimer=3,e.lapValid=!1,e.isPlayer&&this.message("Car recovered to the track \u2014 lap invalidated","warn",e)}frame(e){for(let t of this.entries)t.ghostTimer>0&&(t.ghostTimer-=e,t.ghostTimer<=0&&(t.vehicle.ghost=!1)),t.pitState?t.vehicle.ghost=!0:t.ghostTimer<=0&&(t.vehicle.ghost=!1);if(this.playerFinishedAt!=null&&!this.done){let t=this.entries.filter(n=>!n.finished&&!n.retired);if(!t.length||this.wallTime-this.playerFinishedAt>40){for(let n of t)n.finished=!0,n.dnfTime=!0,n.finishTime=null,this.finishOrder.push(n);this.done=!0}}}classification(){let e=this.track.length,t=this.entries.map(i=>{let r=i.finishTime!=null?i.finishTime+i.penalties:null;return{e:i,laps:i.lap,total:r,dist:i.dist}});t.sort((i,r)=>i.e.retired!==r.e.retired?i.e.retired?1:-1:i.laps!==r.laps?r.laps-i.laps:i.total!=null&&r.total!=null?i.total-r.total:i.total!=null?-1:r.total!=null?1:r.dist-i.dist);let n=t[0];return t.map((i,r)=>({pos:r+1,id:i.e.id,name:i.e.name,code:i.e.code,number:i.e.number,isPlayer:i.e.isPlayer,color:i.e.color,laps:i.laps,total:i.total,gap:r===0?null:i.laps<n.laps?`+${n.laps-i.laps} LAP${n.laps-i.laps>1?"S":""}`:i.total!=null&&n.total!=null?i.total-n.total:null,bestLap:i.e.bestLap,penalties:i.e.penalties,penaltyLog:i.e.penaltyLog,pitStops:i.e.pitStops,startPos:i.e.startPos,retired:i.e.retired,fastest:this.bestLap&&this.bestLap.entry===i.e}))}};function Xd(s,e,t,n){return e<=t?s>=e&&s<=t:s>=e||s<=t}function u0(s){let e=Math.floor(s/60),t=s-e*60;return`${e}:${t.toFixed(3).padStart(6,"0")}`}function DS(s,e){let t=[s,e].map(p=>{let x=Math.sin(p.yaw),m=Math.cos(p.yaw);return{x:p.x,z:p.z,f:[x,m],l:[m,-x],hl:p.car.dims.length/2-.05,hw:p.car.dims.width/2-.08}}),[n,i]=t,r=[n.f,n.l,i.f,i.l],a=[i.x-n.x,i.z-n.z],o=1/0,l=null;for(let p of r){let x=n.hl*Math.abs(n.f[0]*p[0]+n.f[1]*p[1])+n.hw*Math.abs(n.l[0]*p[0]+n.l[1]*p[1]),m=i.hl*Math.abs(i.f[0]*p[0]+i.f[1]*p[1])+i.hw*Math.abs(i.l[0]*p[0]+i.l[1]*p[1]),g=a[0]*p[0]+a[1]*p[1],v=x+m-Math.abs(g);if(v<=0)return null;v<o&&(o=v,l=g<0?[-p[0],-p[1]]:[p[0],p[1]])}let c=p=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,m])=>[p.x+p.f[0]*p.hl*x+p.l[0]*p.hw*m,p.z+p.f[1]*p.hl*x+p.l[1]*p.hw*m]),h=null,u=1/0;for(let p of c(i)){let x=(p[0]-n.x)*l[0]+(p[1]-n.z)*l[1];x<u&&(u=x,h=p)}let d=(h[0]-n.x)*n.f[0]+(h[1]-n.z)*n.f[1]>n.hl*.45,f=(h[0]-i.x)*i.f[0]+(h[1]-i.z)*i.f[1]>i.hl*.45;return{n:l,pen:o,cx:h[0],cz:h[1],frontA:d,frontB:f,impact:0}}function NS(s,e,t){let n=t.n,i=s.mass,r=e.mass,a=i*s.p.yawRadius**2,o=r*e.p.yawRadius**2,l=i+r;s.x-=n[0]*t.pen*(r/l),s.z-=n[1]*t.pen*(r/l),e.x+=n[0]*t.pen*(i/l),e.z+=n[1]*t.pen*(i/l);let c=[t.cx-s.x,t.cz-s.z],h=[t.cx-e.x,t.cz-e.z],u=[s.vx+s.r*c[1],s.vz-s.r*c[0]],d=[e.vx+e.r*h[1],e.vz-e.r*h[0]],f=[d[0]-u[0],d[1]-u[1]],p=f[0]*n[0]+f[1]*n[1];if(p>=0)return;let x=c[1]*n[0]-c[0]*n[1],m=h[1]*n[0]-h[0]*n[1],g=.15,v=.5,M=a/v,y=o/v,w=-(1+g)*p/(1/i+1/r+x*x/M+m*m/y),b=[-n[1],n[0]],_=f[0]*b[0]+f[1]*b[1],S=c[1]*b[0]-c[0]*b[1],A=h[1]*b[0]-h[0]*b[1],R=-_/(1/i+1/r+S*S/M+A*A/y);R=sa(R,-.2*w,.2*w);let D=n[0]*w+b[0]*R,F=n[1]*w+b[1]*R;s.vx-=D/i,s.vz-=F/i,s.r-=(c[1]*D-c[0]*F)/M,e.vx+=D/r,e.vz+=F/r,e.r+=(h[1]*D-h[0]*F)/y,t.impact=-p}var ra=class s extends Ee{constructor(){let e=s.SkyShader,t=new At({name:e.name,uniforms:Tn.clone(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:en,depthWrite:!1});super(new vt(1,1,1),t),this.isSky=!0}};ra.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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


		}`};var Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},FS=new $i(-1,1,1,-1,0,1),qd=class extends dt{constructor(){super(),this.setAttribute("position",new it([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new it([0,2,0,0,2,0],2))}},US=new qd,Ms=class{constructor(e){this._mesh=new Ee(US,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,FS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ir=class extends Hn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof At?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Tn.clone(e.uniforms),this.material=new At({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ms(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Go=class extends Hn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},yh=class extends Hn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Mh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ir(Ci),this.copyPass.material.blending=on,this.timer=new So}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(a instanceof Go?n=!0:a instanceof yh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Sh=class extends Hn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new De}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=i}};var d0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new De(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var aa=class s extends Hn{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new De(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new zt(r,a,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new zt(r,a,{type:Vt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new zt(r,a,{type:Vt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=d0;this.highPassUniforms=Tn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new At({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ie(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Tn.clone(Ci.uniforms),this.blendMaterial=new At({uniforms:this.copyUniforms,vertexShader:Ci.vertexShader,fragmentShader:Ci.fragmentShader,premultipliedAlpha:!0,blending:qn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new De,this._oldClearAlpha=1,this._basic=new Ft,this._fsQuad=new Ms(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ie(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new At({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};aa.BlurDirectionX=new ie(1,0);aa.BlurDirectionY=new ie(0,1);var f0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ie(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Vo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new $e},cameraProjectionMatrixInverse:{value:new $e},cameraWorldMatrix:{value:new $e},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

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
		}`},Wo={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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
		}`};function p0(s=5){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=OS(e),n=t.length,i=new Uint8Array(n*4);for(let a=0;a<n;++a){let o=t[a],l=2*Math.PI*o/n,c=new U(Math.cos(l),Math.sin(l),0).normalize();i[a*4]=(c.x*.5+.5)*255,i[a*4+1]=(c.y*.5+.5)*255,i[a*4+2]=127,i[a*4+3]=255}let r=new bi(i,e,e);return r.wrapS=gn,r.wrapT=gn,r.needsUpdate=!0,r}function OS(s){let e=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),t=e*e,n=Array(t).fill(0),i=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(i===-1&&r===e?(r=e-2,i=0):(r===e&&(r=0),i<0&&(i=e-1)),n[i*e+r]!==0){r-=2,i++;continue}else n[i*e+r]=a++;r++,i--}return n}var Xo={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:Yd(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new ie},cameraProjectionMatrixInverse:{value:new $e},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Yd(s,e,t){let n=BS(s,e,t),i="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=n[r];i+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return i}function BS(s,e,t){let n=[];for(let i=0;i<s;i++){let r=2*Math.PI*e*i/s,a=Math.pow(i/(s-1),t);n.push(new U(Math.cos(r),Math.sin(r),a))}return n}var wh=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,i,r,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=e-d,x=t-f,m,g;p>x?(m=1,g=0):(m=0,g=1);let v=p-m+h,M=x-g+h,y=p-1+2*h,w=x-1+2*h,b=l&255,_=c&255,S=this.perm[b+this.perm[_]]%12,A=this.perm[b+m+this.perm[_+g]]%12,R=this.perm[b+1+this.perm[_+1]]%12,D=.5-p*p-x*x;D<0?n=0:(D*=D,n=D*D*this._dot(this.grad3[S],p,x));let F=.5-v*v-M*M;F<0?i=0:(F*=F,i=F*F*this._dot(this.grad3[A],v,M));let G=.5-y*y-w*w;return G<0?r=0:(G*=G,r=G*G*this._dot(this.grad3[R],y,w)),70*(n+i+r)}noise3d(e,t,n){let i,r,a,o,c=(e+t+n)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(n+c),f=1/6,p=(h+u+d)*f,x=h-p,m=u-p,g=d-p,v=e-x,M=t-m,y=n-g,w,b,_,S,A,R;v>=M?M>=y?(w=1,b=0,_=0,S=1,A=1,R=0):v>=y?(w=1,b=0,_=0,S=1,A=0,R=1):(w=0,b=0,_=1,S=1,A=0,R=1):M<y?(w=0,b=0,_=1,S=0,A=1,R=1):v<y?(w=0,b=1,_=0,S=0,A=1,R=1):(w=0,b=1,_=0,S=1,A=1,R=0);let D=v-w+f,F=M-b+f,G=y-_+f,C=v-S+2*f,P=M-A+2*f,N=y-R+2*f,k=v-1+3*f,X=M-1+3*f,B=y-1+3*f,W=h&255,$=u&255,xe=d&255,se=this.perm[W+this.perm[$+this.perm[xe]]]%12,V=this.perm[W+w+this.perm[$+b+this.perm[xe+_]]]%12,ce=this.perm[W+S+this.perm[$+A+this.perm[xe+R]]]%12,re=this.perm[W+1+this.perm[$+1+this.perm[xe+1]]]%12,oe=.6-v*v-M*M-y*y;oe<0?i=0:(oe*=oe,i=oe*oe*this._dot3(this.grad3[se],v,M,y));let ne=.6-D*D-F*F-G*G;ne<0?r=0:(ne*=ne,r=ne*ne*this._dot3(this.grad3[V],D,F,G));let _e=.6-C*C-P*P-N*N;_e<0?a=0:(_e*=_e,a=_e*_e*this._dot3(this.grad3[ce],C,P,N));let Ne=.6-k*k-X*X-B*B;return Ne<0?o=0:(Ne*=Ne,o=Ne*Ne*this._dot3(this.grad3[re],k,X,B)),32*(i+r+a+o)}noise4d(e,t,n,i){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(e+t+n+i)*l,m=Math.floor(e+x),g=Math.floor(t+x),v=Math.floor(n+x),M=Math.floor(i+x),y=(m+g+v+M)*c,w=m-y,b=g-y,_=v-y,S=M-y,A=e-w,R=t-b,D=n-_,F=i-S,G=A>R?32:0,C=A>D?16:0,P=R>D?8:0,N=A>F?4:0,k=R>F?2:0,X=D>F?1:0,B=G+C+P+N+k+X,W=a[B][0]>=3?1:0,$=a[B][1]>=3?1:0,xe=a[B][2]>=3?1:0,se=a[B][3]>=3?1:0,V=a[B][0]>=2?1:0,ce=a[B][1]>=2?1:0,re=a[B][2]>=2?1:0,oe=a[B][3]>=2?1:0,ne=a[B][0]>=1?1:0,_e=a[B][1]>=1?1:0,Ne=a[B][2]>=1?1:0,ue=a[B][3]>=1?1:0,Se=A-W+c,Ye=R-$+c,J=D-xe+c,fe=F-se+c,ae=A-V+2*c,pe=R-ce+2*c,me=D-re+2*c,ke=F-oe+2*c,ee=A-ne+3*c,be=R-_e+3*c,Ae=D-Ne+3*c,ze=F-ue+3*c,O=A-1+4*c,et=R-1+4*c,Ze=D-1+4*c,je=F-1+4*c,ge=m&255,lt=g&255,Ge=v&255,Je=M&255,I=o[ge+o[lt+o[Ge+o[Je]]]]%32,T=o[ge+W+o[lt+$+o[Ge+xe+o[Je+se]]]]%32,q=o[ge+V+o[lt+ce+o[Ge+re+o[Je+oe]]]]%32,ve=o[ge+ne+o[lt+_e+o[Ge+Ne+o[Je+ue]]]]%32,le=o[ge+1+o[lt+1+o[Ge+1+o[Je+1]]]]%32,we=.6-A*A-R*R-D*D-F*F;we<0?h=0:(we*=we,h=we*we*this._dot4(r[I],A,R,D,F));let Re=.6-Se*Se-Ye*Ye-J*J-fe*fe;Re<0?u=0:(Re*=Re,u=Re*Re*this._dot4(r[T],Se,Ye,J,fe));let Q=.6-ae*ae-pe*pe-me*me-ke*ke;Q<0?d=0:(Q*=Q,d=Q*Q*this._dot4(r[q],ae,pe,me,ke));let te=.6-ee*ee-be*be-Ae*Ae-ze*ze;te<0?f=0:(te*=te,f=te*te*this._dot4(r[ve],ee,be,Ae,ze));let Te=.6-O*O-et*et-Ze*Ze-je*je;return Te<0?p=0:(Te*=Te,p=Te*Te*this._dot4(r[le],O,et,Ze,je)),27*(h+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,i){return e[0]*t+e[1]*n+e[2]*i}_dot4(e,t,n,i,r){return e[0]*t+e[1]*n+e[2]*i+e[3]*r}};var qo=class s extends Hn{constructor(e,t,n=512,i=512,r,a,o){super(),this.width=n,this.height=i,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=p0(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new zt(this.width,this.height,{type:Vt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new At({defines:Object.assign({},Vo.defines),uniforms:Tn.clone(Vo.uniforms),vertexShader:Vo.vertexShader,fragmentShader:Vo.fragmentShader,blending:on,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new mo,this.normalMaterial.blending=on,this.pdMaterial=new At({defines:Object.assign({},Xo.defines),uniforms:Tn.clone(Xo.uniforms),vertexShader:Xo.vertexShader,fragmentShader:Xo.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new At({defines:Object.assign({},Wo.defines),uniforms:Tn.clone(Wo.uniforms),vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,blending:on}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new At({uniforms:Tn.clone(Ci.uniforms),vertexShader:Ci.vertexShader,fragmentShader:Ci.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:wo,blendDst:$s,blendEquation:Yn,blendSrcAlpha:bo,blendDstAlpha:$s,blendEquationAlpha:Yn}),this.blendMaterial=new At({uniforms:Tn.clone(bh.uniforms),vertexShader:bh.vertexShader,fragmentShader:bh.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:vc,blendSrc:wo,blendDst:$s,blendEquation:Yn,blendSrcAlpha:bo,blendDstAlpha:$s,blendEquationAlpha:Yn}),this._fsQuad=new Ms(null),this._originalClearColor=new De,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let i=new oi;i.format=ci,i.type=Ji,this.normalRenderTarget=new zt(this.width,this.height,{minFilter:Nt,magFilter:Nt,type:Vt,depthTexture:i})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Yd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=on,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,n,i,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,i,r){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,i=t.clearColor||i,r=t.clearAlpha||r,i!=null&&(e.setClearColor(i),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new wh,n=e*e*4,i=new Uint8Array(n);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=a,c=o;i[(a*e+o)*4]=(t.noise(l,c)*.5+.5)*255,i[(a*e+o)*4+1]=(t.noise(l+e,c)*.5+.5)*255,i[(a*e+o)*4+2]=(t.noise(l,c+e)*.5+.5)*255,i[(a*e+o)*4+3]=(t.noise(l+e,c+e)*.5+.5)*255}let r=new bi(i,e,e,In,_n);return r.wrapS=gn,r.wrapT=gn,r.needsUpdate=!0,r}};qo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var zS=["low","medium","high","ultra"],Th=null;function kS(){if(Th)return Th;let s="Unknown graphics";try{let i=document.createElement("canvas").getContext("webgl2");if(i){let r=i.getExtension("WEBGL_debug_renderer_info");s=String(r?i.getParameter(r.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER)),i.getExtension("WEBGL_lose_context")?.loseContext()}else s="No WebGL 2"}catch{}let e=s.replace(/^ANGLE \([^,]*,\s*/,"");e=e.split(/ \(0x| Direct3D| OpenGL| Vulkan| Metal|, /)[0].replace(/\)$/,"").replace(/\s+/g," ").trim();let t="dedicated";/swiftshader|llvmpipe|software|basic render|no webgl/i.test(s)?t="software":/intel|uhd|iris|hd graphics|mali|adreno|powervr|videocore|apple gpu|radeon\(tm\) graphics|vega \d+ graphics/i.test(s)&&(t="integrated");let n=/rtx|radeon rx [6-9]\d{3}|apple m\d (pro|max|ultra)|arc a7/i.test(s);return Th={name:e,kind:t,highEnd:n},Th}function m0(s,e="auto"){if(zS.includes(s))return s;let t=kS(),n=e==="integrated"||e==="dedicated"?e:t.kind;return n==="software"?"low":n==="integrated"?"medium":e==="dedicated"||t.highEnd?"ultra":"high"}var Tt=new Map;function Mn(s,e=s){let t=document.createElement("canvas");return t.width=s,t.height=e,t}function Yo(s){let e=s>>>0;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Eh(s,e,t=5){let n=Yo(e),i=[];for(let a=0;a<t;a++){let o=4<<a,l=new Float32Array(o*o);for(let c=0;c<l.length;c++)l[c]=n();i.push({n:o,g:l})}let r=new Float32Array(s*s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=0,c=.5,h=0;for(let{n:u,g:d}of i){let f=o/s*u,p=a/s*u,x=Math.floor(f),m=Math.floor(p),g=f-x,v=p-m,M=g*g*(3-2*g),y=v*v*(3-2*v),w=d[m%u*u+x%u],b=d[m%u*u+(x+1)%u],_=d[(m+1)%u*u+x%u],S=d[(m+1)%u*u+(x+1)%u];l+=c*(w+(b-w)*M+(_-w)*y+(w-b-_+S)*M*y),h+=c,c*=.5}r[a*s+o]=l/h}return r}function hn(s,{repeat:e=1,srgb:t=!0,aniso:n=8}={}){let i=new ja(s);return i.wrapS=i.wrapT=gn,i.repeat.set(e,e),i.anisotropy=n,i.colorSpace=t?It:hi,i.generateMipmaps=!0,i.minFilter=Pn,i}function g0(s,e,t){let n=Mn(e),i=n.getContext("2d"),r=i.createImageData(e,e);for(let a=0;a<e;a++)for(let o=0;o<e;o++){let l=(f,p)=>s[(p+e)%e*e+(f+e)%e],c=(l(o+1,a)-l(o-1,a))*t,h=(l(o,a+1)-l(o,a-1))*t,u=Math.hypot(c,h,1),d=(a*e+o)*4;r.data[d]=(-c/u*.5+.5)*255,r.data[d+1]=(h/u*.5+.5)*255,r.data[d+2]=(1/u*.5+.5)*255,r.data[d+3]=255}return i.putImageData(r,0,0),n}function Rh(s,e,t,n,{heightScale:i=2,roughFn:r=null,grain:a=0}={}){if(Tt.has(s))return Tt.get(s);let o=Eh(e,t,6),l=Eh(e,t+7,3),c=Yo(t+99),h=new Float32Array(e*e),u=Mn(e),d=u.getContext("2d"),f=d.createImageData(e,e),p=Mn(e),x=p.getContext("2d"),m=x.createImageData(e,e);for(let v=0;v<e*e;v++){let M=a?(c()-.5)*a:0,[y,w,b,_,S]=n(o[v],l[v],M,c);f.data[v*4]=y,f.data[v*4+1]=w,f.data[v*4+2]=b,f.data[v*4+3]=255,h[v]=_;let A=r?r(o[v],l[v],M):S??.8;m.data[v*4]=m.data[v*4+1]=m.data[v*4+2]=A*255,m.data[v*4+3]=255}d.putImageData(f,0,0),x.putImageData(m,0,0);let g={map:hn(u),normalMap:hn(g0(h,e,i),{srgb:!1}),roughnessMap:hn(p,{srgb:!1})};return Tt.set(s,g),g}function x0(){return Rh("asphalt",512,11,(s,e,t,n)=>{let i=n(),r=58+(s-.5)*26+(e-.5)*18+t,a=s*.4+t*.02;return i>.985?(r+=40,a+=.6):i<.02&&(r-=18,a-=.4),[r,r+1,r+3,a,.78+(s-.5)*.25]},{heightScale:3,grain:22})}function v0(){return Rh("grass",512,23,(s,e,t,n)=>{let i=n(),r=.75+(s-.5)*.5+(i-.5)*.25,a=Math.max(0,e-.55)*1.4;return[(52+a*70)*r,(92+a*30)*r,(38+a*10)*r,s+i*.4,.95]},{heightScale:4})}function _0(){return Rh("gravel",512,37,(s,e,t,n)=>{let i=n(),r=150+(s-.5)*60+(i-.5)*70;return[r*1.02,r*.95,r*.82,i*.9+s*.3,.95]},{heightScale:6})}function Ch(){return Rh("concrete",256,41,(s,e,t)=>{let n=150+(s-.5)*40+t;return[n,n,n*.98,s*.3,.9]},{heightScale:1.5,grain:14})}function y0(){if(Tt.has("kerb"))return Tt.get("kerb");let s=Mn(64,256),e=s.getContext("2d");for(let i=0;i<2;i++)e.fillStyle=i?"#f2f2f0":"#d42a1f",e.fillRect(0,i*128,64,128);for(let i=0;i<256;i+=8)e.fillStyle="rgba(0,0,0,0.10)",e.fillRect(0,i,64,2);let t=e.createLinearGradient(0,0,64,0);t.addColorStop(0,"rgba(0,0,0,0.25)"),t.addColorStop(.2,"rgba(0,0,0,0)"),t.addColorStop(1,"rgba(0,0,0,0.15)"),e.fillStyle=t,e.fillRect(0,0,64,256);let n=hn(s);return Tt.set("kerb",n),n}function M0(){let s=Mn(128,32),e=s.getContext("2d");for(let n=0;n<16;n++)for(let i=0;i<4;i++)e.fillStyle=(n+i)%2?"#111":"#f4f4f4",e.fillRect(n*8,i*8,8,8);let t=hn(s);return t.magFilter=Nt,t}function es(s="rgba(0,0,0,0.75)",e="rgba(0,0,0,0)",t=128){let n="radial"+s+e+t;if(Tt.has(n))return Tt.get(n);let i=Mn(t),r=i.getContext("2d"),a=r.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);a.addColorStop(0,s),a.addColorStop(1,e),r.fillStyle=a,r.fillRect(0,0,t,t);let o=hn(i);return o.wrapS=o.wrapT=cn,Tt.set(n,o),o}function S0(){if(Tt.has("smoke"))return Tt.get("smoke");let s=128,e=Mn(s),t=e.getContext("2d"),n=Eh(s,77,4),i=t.createImageData(s,s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=Math.hypot(o-s/2,a-s/2)/(s/2),c=Math.max(0,1-l)**1.6*(.55+n[a*s+o]*.9),h=(a*s+o)*4;i.data[h]=i.data[h+1]=i.data[h+2]=255,i.data[h+3]=Math.min(255,c*255)}t.putImageData(i,0,0);let r=hn(e);return r.wrapS=r.wrapT=cn,Tt.set("smoke",r),r}function b0(){if(Tt.has("carbon"))return Tt.get("carbon");let s=Mn(64),e=s.getContext("2d");for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=e.createLinearGradient(i*8,n*8,i*8+8,n*8+8),a=(i+n)%2;r.addColorStop(0,a?"#2a2d31":"#16181b"),r.addColorStop(1,a?"#141619":"#25282c"),e.fillStyle=r,e.fillRect(i*8,n*8,8,8)}let t=hn(s,{repeat:8});return Tt.set("carbon",t),t}var Ah=[["VELOCE","#ff3b2f","#ffffff"],["ORBIT FUEL","#ffd23f","#111418"],["NORDTYRE","#111418","#ffffff"],["HELIX","#2f6bff","#ffffff"],["APEX TIMING","#ffffff","#111418"],["KESTREL","#38e07b","#0b1410"],["LUMEN","#6a2bd6","#ffffff"]];function Ph(s){let e="ad"+s;if(Tt.has(e))return Tt.get(e);let[t,n,i]=Ah[s%Ah.length],r=Mn(512,64),a=r.getContext("2d");a.fillStyle=n,a.fillRect(0,0,512,64),a.fillStyle=i,a.font="900 44px Bahnschrift, Arial Narrow, Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(t,128,34,230),a.fillText(t,384,34,230);let o=hn(r);return Tt.set(e,o),o}function w0(s=3){let e="windows"+s;if(Tt.has(e))return Tt.get(e);let t=Mn(256,512),n=t.getContext("2d"),i=Yo(s);n.fillStyle="#0d1116",n.fillRect(0,0,256,512);for(let a=8;a<512;a+=20)for(let o=8;o<256;o+=16){let l=i();n.fillStyle=l>.62?`hsl(${35+i()*20},${60+i()*30}%,${55+i()*25}%)`:l>.5?"#2d3b4f":"#161c24",n.fillRect(o,a,10,12)}let r=hn(t);return Tt.set(e,r),r}function T0(s){let e=Mn(128,160),t=e.getContext("2d");return t.fillStyle="#f4f4f0",t.fillRect(0,0,128,160),t.strokeStyle="#111",t.lineWidth=8,t.strokeRect(4,4,120,152),t.fillStyle="#111",t.font="900 64px Bahnschrift, Arial, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(s,64,84,110),hn(e)}function E0(){if(Tt.has("crowd"))return Tt.get("crowd");let s=Mn(512,128),e=s.getContext("2d"),t=Yo(5);e.fillStyle="#1b1f26",e.fillRect(0,0,512,128);for(let i=0;i<128;i+=9)for(let r=0;r<512;r+=6)e.fillStyle=`hsl(${Math.floor(t()*360)},${30+t()*50}%,${35+t()*40}%)`,e.fillRect(r+t()*2,i+t()*2,4,5),e.fillStyle=`hsl(25,${30+t()*30}%,${55+t()*25}%)`,e.fillRect(r+1+t()*2,i-2+t(),2.5,2.5);let n=hn(s);return Tt.set("crowd",n),n}function A0(){if(Tt.has("waterN"))return Tt.get("waterN");let s=256,e=Eh(s,91,5),t=hn(g0(e,s,6),{srgb:!1});return Tt.set("waterN",t),t}function R0(){if(Tt.has("fence"))return Tt.get("fence");let s=Mn(64),e=s.getContext("2d");e.clearRect(0,0,64,64),e.strokeStyle="rgba(200,205,210,0.9)",e.lineWidth=1.5,e.beginPath();for(let n=-64;n<128;n+=16)e.moveTo(n,0),e.lineTo(n+64,64),e.moveTo(n+64,0),e.lineTo(n,64);e.stroke();let t=hn(s,{repeat:1});return Tt.set("fence",t),t}function Kd(s,e,t,n,{roundels:i=!0}={}){let o=Mn(1024,512),l=o.getContext("2d");l.fillStyle=s,l.fillRect(0,0,1024,512),l.fillStyle=e;let c=512*.5;l.fillRect(0,c-34,1024,22),l.fillRect(0,c+12,1024,22);let h=(p,x)=>{l.beginPath(),l.moveTo(1024*.12,p),l.lineTo(1024*.78,p),l.lineTo(1024*.9,p+x*46),l.lineTo(1024*.2,p+x*46),l.closePath(),l.fill()};h(512*.86,-1),h(512*.14,1);let u=(p,x,m)=>{l.save(),l.translate(1024*.47,p),l.scale(x?-1:1,m?-1:1),l.fillStyle="#f7f7f4",l.beginPath(),l.ellipse(0,0,70,58,0,0,Math.PI*2),l.fill(),l.lineWidth=6,l.strokeStyle=e,l.stroke(),l.fillStyle="#111418",l.font="900 84px Bahnschrift, Arial Narrow, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.fillText(String(t),0,6,120),l.restore(),l.save(),l.translate(1024*.25,p),l.scale(x?-1:1,m?-1:1),l.fillStyle=e==="#ffffff"||e==="#e8ecef"?"#111418":"#ffffff",l.font="800 34px Bahnschrift, Arial Narrow, Arial, sans-serif",l.textAlign="center",l.textBaseline="middle",l.globalAlpha=.9,l.fillText("ORBIT FUEL",0,0,180),l.restore()};i&&(u(512*.72,!0,!1),u(512*.28,!1,!0));let d=l.createLinearGradient(0,0,1024*.25,0);d.addColorStop(0,"rgba(0,0,0,0.22)"),d.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=d,l.fillRect(0,0,1024*.25,512);let f=hn(o,{repeat:1});return f.wrapS=f.wrapT=cn,f}function C0(s,e){let t=Mn(256,256),n=t.getContext("2d");n.fillStyle="#f6f6f2",n.beginPath(),n.roundRect(10,22,236,212,36),n.fill(),n.lineWidth=10,n.strokeStyle=e,n.stroke(),n.fillStyle="#111418",n.font="900 150px Bahnschrift, Arial Narrow, Arial, sans-serif",n.textAlign="center",n.textBaseline="middle",n.fillText(String(s),128,136,200);let i=hn(t,{repeat:1});return i.wrapS=i.wrapT=cn,i}function P0(){let s=Mn(1024,512),e=s.getContext("2d"),t=Yo(8);e.fillStyle="#000",e.fillRect(0,0,1024,512);for(let n=0;n<1600;n++){let i=t()**3;e.fillStyle=`rgba(255,255,255,${.2+i*.8})`,e.fillRect(t()*1024,t()*512,1+(i>.9?1:0),1)}return hn(s)}var GS={low:{shadow:0,pr:.85,msaa:0,bloom:!1,bloomDiv:4,fxaa:!0,ao:!1,soft:!1},medium:{shadow:1024,pr:1,msaa:0,bloom:!0,bloomDiv:4,fxaa:!0,ao:!1,soft:!1},high:{shadow:2048,pr:1,msaa:4,bloom:!0,bloomDiv:2,fxaa:!1,ao:!1,soft:!1},ultra:{shadow:4096,pr:1.5,msaa:4,bloom:!0,bloomDiv:2,fxaa:!1,ao:!0,soft:!0}},VS={uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uVignette:{value:.22},uTime:{value:0},uTint:{value:new U(1,1,1)},uBlur:{value:1},uFlash:{value:0},uFlashColor:{value:new U(1,.2,.1)},uExposure:{value:1},uContrast:{value:1.1},uSaturation:{value:1.17},uSharpen:{value:.25}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uSpeed; uniform float uVignette; uniform float uTime; uniform vec3 uTint; uniform float uBlur;
    uniform float uFlash; uniform vec3 uFlashColor; uniform float uExposure; uniform float uContrast; uniform float uSaturation; uniform float uSharpen;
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
    }`},Ih=class{constructor(e,t){this.cfg=t,this.qualityName=m0(t.quality,t.gpu);let n=this.q=GS[this.qualityName],i=this.renderer=new lh({canvas:e,antialias:!1,powerPreference:"high-performance",stencil:!1});this.basePR=Math.min(window.devicePixelRatio||1,n.pr)*(t.resolution||1),this.scale=1,this.dyn={ema:16.7,slow:0,fast:0,cool:2,floor:n.pr>=1?.72:.6,before:0,check:0},i.setPixelRatio(this.basePR),i.outputColorSpace=It,i.toneMapping=To;let r=ys[t.time]||ys.golden,a=En[t.weather]||En.dry;this.time=r,this.weather=a,this.night=r.id==="night",this.exposure=r.exposure*(a.cloud>.7?1.15:1),i.toneMappingExposure=this.exposure,i.shadowMap.enabled=n.shadow>0&&t.shadows!==!1,i.shadowMap.type=n.soft?xc:Zs;let o=this.scene=new zs,l=new U,c=di.degToRad(90-r.sunElevation),h=di.degToRad(r.sunAzimuth);l.setFromSphericalCoords(1,c,h),this.sunDir=l;let u=a.cloud,d;if(this.night){d=new De(725024),o.background=new De(329745);let b=new Ee(new qr(9e3,32,16),new Ft({map:P0(),side:en,fog:!1,color:u>.7?2236962:16777215}));o.add(b);let _=new Ee(new qr(120,24,16),new Ft({color:15265013,fog:!1}));_.position.set(-3e3,2600,4200),o.add(_)}else{let b=new ra;b.scale.setScalar(2e4);let _=b.material.uniforms;_.turbidity.value=2.2+u*12,_.rayleigh.value=u>.7?.6:r.id==="golden"?2.4:1.4,_.mieCoefficient.value=.0022+u*.02,_.mieDirectionalG.value=.93-u*.15,_.sunPosition.value.copy(l),_.cloudCoverage&&(_.cloudCoverage.value=.2+u*.75,_.cloudDensity&&(_.cloudDensity.value=.4+u*.5));let S=b.material.clone();S.uniforms={..._,uSkyGain:{value:r.id==="golden"?.6:.38}},S.fragmentShader=`uniform float uSkyGain;
`+S.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( texColor * uSkyGain, 1.0 );"),b.material=S,this.sky=b;let A=new er(512,{type:Vt}),R=new zs;R.add(b);let D=new gs(1,3e4,A);this.bakeSky=()=>D.update(i,R),this.bakeSky(),o.background=A.texture,d=u>.7?new De(9213340):r.id==="golden"?new De(14070927):r.id==="morning"?new De(12832211):new De(12110552)}this.fogColor=d;let f=u>.9?.0019:u>.7?.0011:this.night?9e-4:45e-5;o.fog=new Xa(d,f);let p=r.id==="golden"?16761994:r.id==="morning"?16769732:16774374,x={noon:{ibl:.45,hemi:.45,sun:1.85},morning:{ibl:1,hemi:1,sun:1.15},golden:{ibl:1,hemi:1,sun:1.4}}[r.id]||{ibl:.35,hemi:.35,sun:1},m=u>.7,g=m?1.25:x.sun,v=this.sun=new Ks(this.night?10466559:p,this.night?.35:(r.id==="noon"?3.2:3)*(1-u*.6)*g);if(v.position.copy(l.y>.05?l:new U(-.4,.8,.45)).multiplyScalar(400),v.castShadow=i.shadowMap.enabled&&!this.night,v.castShadow){v.shadow.mapSize.set(n.shadow,n.shadow);let b=n.shadow>=4096?110:85;Object.assign(v.shadow.camera,{left:-b,right:b,top:b,bottom:-b,near:10,far:900}),v.shadow.bias=-25e-5,v.shadow.normalBias=.035,v.shadow.radius=3}o.add(v,v.target);let M=this.hemi=new _o(this.night?1713216:u>.7?12108492:r.id==="golden"?13227248:12375807,this.night?658448:4871224,this.night?.35:x.hemi+u*.6);o.add(M);let y=new ea(i),w=new zs;if(this.sky){let b=new ra;b.scale.setScalar(1e3),b.material.uniforms=this.sky.material.uniforms,w.add(b);let _=new Ee(new wi(900,32),new Ft({color:3949622}));_.rotation.x=-Math.PI/2,_.position.y=-5,w.add(_)}else{w.background=new De(659228);for(let b=0;b<10;b++){let _=new Ee(new Kt(60,12),new Ft({color:16767392,side:kt})),S=b/10*Math.PI*2;_.position.set(Math.cos(S)*200,60,Math.sin(S)*200),_.lookAt(0,0,0),w.add(_)}}if(this.envMap=y.fromScene(w,.02).texture,y.dispose(),this.iblRough=this.night?.35:m?Math.max(.85,x.ibl):x.ibl,this.iblGloss=this.night?.35:1,this.envSeen=new WeakSet,this.envSweep=0,this.lampLights=[],this.night)for(let b=0;b<(n.shadow>=2048?6:4);b++){let _=new Ys(16766624,this.night?320:0,40,1.7);o.add(_),this.lampLights.push(_)}if(this.composer=null,t.post!==!1){let b=i.getDrawingBufferSize(new ie),_=new zt(b.x,b.y,{type:Vt,samples:n.msaa}),S=this.composer=new Mh(i,_);if(this.renderPass=new Sh(o,null),S.addPass(this.renderPass),i.toneMapping=Kn,n.bloom&&t.bloom!==!1){let R=this.bloom=new aa(new ie(b.x/n.bloomDiv,b.y/n.bloomDiv),this.night?.42:.1,this.night?.45:.3,this.night?.82:5),D=R.materialHighPassFilter;D.fragmentShader=D.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv ); float mx = max(max(texel.r, texel.g), texel.b); if (!(mx < 65000.0)) texel.rgb = vec3(0.0); else if (mx > 12.0) texel.rgb *= 12.0 / mx;"),D.needsUpdate=!0;let F=n.bloomDiv/2,G=R.setSize.bind(R);R.setSize=(C,P)=>G(Math.max(64,Math.round(C/F)),Math.max(64,Math.round(P/F))),S.addPass(R)}this.grade=new ir(VS),this.grade.uniforms.uBlur.value=t.motionBlur?1:0,this.grade.uniforms.uExposure.value=this.exposure;let A=r.id==="golden"?[1.05,.98,.9]:this.night?[.92,.96,1.08]:u>.7?[.96,.99,1.02]:[1,1,1];this.grade.uniforms.uTint.value.set(...A),S.addPass(this.grade),n.fxaa&&(this.fxaa=new ir(f0),S.addPass(this.fxaa)),i.outputColorSpace=jt}}setScale(e){this.scale=e;let t=this.basePR*e;this.renderer.setPixelRatio(t),this.composer?(this.composer.setPixelRatio(t),this.composer.setSize(this.w,this.h),this.updateFxaa()):this.renderer.setSize(this.w,this.h,!1)}updateFxaa(){if(!this.fxaa)return;let e=this.renderer.getDrawingBufferSize(new ie);this.fxaa.uniforms.resolution.value.set(1/e.x,1/e.y)}adapt(e,t=!0){let n=this.dyn;if(!(!t||!(e>0)||e>250)&&(n.ema+=(e-n.ema)*.08,n.cool-=e/1e3,!(n.cool>0))){if(n.ema>19.5?n.slow+=e/1e3:n.slow=0,n.ema<14.5?n.fast+=e/1e3:n.fast=0,n.check){let i=n.check;if(n.check=0,n.ema>n.before*.93){n.floor=Math.max(n.floor,i),this.setScale(i),n.cool=1.5;return}}if(n.slow>.6&&this.scale>n.floor+.01){let i=this.scale;this.setScale(Math.max(n.floor,this.scale*(n.ema>30?.85:.92))),n.before=n.ema,n.check=i,n.slow=0,n.cool=1.5}else n.slow>2&&this.scale<=n.floor+.01&&n.ema>26&&this.ao&&this.ao.enabled?(this.ao.enabled=!1,this.downgraded="ao",this.setScale(Math.max(n.floor,.85)),n.slow=0,n.cool=2):n.fast>3&&this.scale<1&&(this.setScale(Math.min(1,this.scale*1.08)),n.fast=0,n.cool=2)}}resize(e,t,n){this.w=e,this.h=t,this.renderer.setSize(e,t,!1),this.composer&&(this.composer.setSize(e,t),this.updateFxaa()),n.aspect=e/t,n.updateProjectionMatrix()}followShadow(e){if(!this.sun.castShadow)return;let t=this.sunDir.y>.05?this.sunDir:new U(-.4,.8,.45),n=this.sun.shadow.camera.right*2,i=n/this.sun.shadow.mapSize.x,r=Math.round(e.x/i)*i,a=Math.round(e.z/i)*i;this.sun.target.position.set(r,e.y,a),this.sun.position.set(r+t.x*400,e.y+t.y*400,a+t.z*400),this.sun.target.updateMatrixWorld()}placeLamps(e,t){if(!this.lampLights.length||!e||!e.length)return;let n=e.map(i=>[i.distanceToSquared(t),i]).sort((i,r)=>i[0]-r[0]);this.lampLights.forEach((i,r)=>{n[r]&&i.position.copy(n[r][1])})}ensureAO(e){if(!this.q.ao||this.ao||!this.composer||this.cfg.ao===!1)return;let t=this.renderer.getDrawingBufferSize(new ie),n=this.ao=new qo(this.scene,e,t.x,t.y,void 0,{radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12,distanceFallOff:1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});n.blendIntensity=.85,this.composer.insertPass(n,1),this.composer.setSize(this.w,this.h)}applyEnv(e=this.scene){e.traverse(t=>{if(!(!t.isMesh&&!t.isInstancedMesh))for(let n of Array.isArray(t.material)?t.material:[t.material]){if(!n||this.envSeen.has(n)||!(n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)||(this.envSeen.add(n),n.envMap&&n.envMap!==this.envMap))continue;let i=n.userData.envBase??(n.userData.envBase=n.envMapIntensity??1),r=n.roughness??1,a=Math.max(n.clearcoat>.3?1:0,Math.min(1,Math.max(0,(.65-r)/.4)));n.envMap=this.envMap,n.envMapIntensity=i*(this.iblRough+(this.iblGloss-this.iblRough)*a),n.needsUpdate=!0}})}render(e,t={}){if(--this.envSweep<=0&&(this.applyEnv(),this.envSweep=90),this.composer){this.ensureAO(e),this.renderPass.camera=e,this.ao&&(this.ao.camera=e);let n=this.grade.uniforms;n.uSpeed.value=t.speed||0,n.uTime.value=(n.uTime.value+.37)%100,n.uFlash.value=t.flash||0,this.composer.render()}else this.renderer.render(this.scene,e)}};function L0(s,e=!1){let t=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new dt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=I0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=I0(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function I0(s){let e,t,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new pt(a,t,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*t}return i!==void 0&&(o.gpuType=i),o}function Zd(s,e){if(e===cd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===jr||e===Lo){let t=s.getIndex();if(t===null){let r=[],a=s.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);s.setIndex(r),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===jr)for(let r=1;r<=n;r++)i.push(t.getX(0)),i.push(t.getX(r)),i.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(i.push(t.getX(r)),i.push(t.getX(r+1)),i.push(t.getX(r+2))):(i.push(t.getX(r+2)),i.push(t.getX(r+1)),i.push(t.getX(r)));return i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),s.setIndex(i),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}function Ko(s,e=new Set,{minCount:t=2}={}){s.updateMatrixWorld(!0);let n=new $e().copy(s.matrixWorld).invert(),i=new Map,r=l=>{if(!e.has(l)){if(l!==s&&l.isMesh&&!l.isInstancedMesh&&!l.isSkinnedMesh&&!Array.isArray(l.material)&&l.visible&&l.geometry&&!l.morphTargetInfluences){let c=l.geometry,h=Object.keys(c.attributes).sort().join(","),u=`${l.material.uuid}|${l.castShadow}|${l.receiveShadow}|${l.renderOrder}|${h}`;i.has(u)||i.set(u,[]),i.get(u).push(l)}for(let c of l.children.slice())r(c)}};r(s);let a=0;for(let l of i.values()){if(l.length<t)continue;let c=l.map(f=>{let p=f.geometry.clone();if(!p.index){let x=p.attributes.position.count;p.setIndex(Array.from({length:x},(m,g)=>g))}for(let x of Object.keys(p.attributes))p.attributes[x].isInterleavedBufferAttribute&&p.setAttribute(x,p.attributes[x].clone());return p.applyMatrix4(new $e().multiplyMatrices(n,f.matrixWorld)),p.morphAttributes={},p}),h=L0(c,!1);if(c.forEach(f=>f.dispose()),!h)continue;let u=l[0],d=new Ee(h,u.material);d.castShadow=u.castShadow,d.receiveShadow=u.receiveShadow,d.renderOrder=u.renderOrder,d.name="merged",s.add(d);for(let f of l)f.parent.remove(f);a+=l.length}let o=l=>{for(let c of l.children.slice())o(c),c.type==="Group"&&c.children.length===0&&!e.has(c)&&l.remove(c)};return o(s),a}var $d=(s,e,t)=>{let n=Math.max(0,Math.min(1,(t-s)/(e-s)));return n*n*(3-2*n)};function D0(s,e){let t=[],n=-1,i=0;for(;i<s&&e(i);)i++;if(i===s)return[[0,s]];for(let r=1;r<=s;r++){let a=(i+r)%s,o=r<s&&e(a);o&&n<0&&(n=r),!o&&n>=0&&(t.push([(i+n)%s,r-n]),n=-1)}return t}function oa(s,e,t,n,i,{vScale:r=4,closed:a=!1}={}){let o=s.N,l=t+1,c=new Float32Array(l*(n+1)*3),h=new Float32Array(l*(n+1)*2),u=new Float32Array(l*(n+1)*3),d=0;for(let m=0;m<l;m++){let g=(e+m)%o;for(let v=0;v<=n;v++){let M=i(g,v/n,m);c[d*3]=s.px[g]+s.nx[g]*M.lat,c[d*3+1]=s.py[g]+(M.dy||0),c[d*3+2]=s.pz[g]+s.nz[g]*M.lat,h[d*2]=M.u??v/n,h[d*2+1]=(e+m)*s.ds/r;let y=M.shade??1;u[d*3]=u[d*3+1]=u[d*3+2]=y,d++}}let f=[];for(let m=0;m<t;m++)for(let g=0;g<n;g++){let v=m*(n+1)+g,M=v+1,y=v+n+1,w=y+1;f.push(v,M,y,M,w,y)}if(i.flat&&f.length){let m=v=>[c[v*3],c[v*3+1],c[v*3+2]],g=0;for(let v=0;v<f.length;v+=3*Math.max(1,Math.floor(f.length/300))){let M=m(f[v]),y=m(f[v+1]),w=m(f[v+2]),b=y[0]-M[0],_=y[2]-M[2],S=w[0]-M[0],A=w[2]-M[2];g+=_*S-b*A}if(g<0)for(let v=0;v<f.length;v+=3){let M=f[v+1];f[v+1]=f[v+2],f[v+2]=M}}let p=new dt;p.setAttribute("position",new pt(c,3)),p.setAttribute("uv",new pt(h,2)),p.setAttribute("color",new pt(u,3)),p.setIndex(f),p.computeVertexNormals();let x=p.getAttribute("normal");if(i.flat)for(let m=0;m<x.count;m++)x.getY(m)<0&&x.setXYZ(m,-x.getX(m),-x.getY(m),-x.getZ(m));return p}function Ss(s,e,t,n,i,r){return i.flat=!0,oa(s,e,t,n,i,r)}async function N0(s,e,t){let{theme:n,night:i,wet:r,quality:a}=t,o=t.pause||(()=>Promise.resolve()),l=a==="high"||a==="ultra",c=a==="ultra",h=e.N,u=e.halfW,d=e.ds,f=new ft;s.add(f);let p={root:f,marshals:[],lamps:[],startLights:null,update:null},x=e.bounds,m=n==="coast",g=n==="city",v=n==="forest",M=x.minX-140,y=(ee,be)=>{let Ae=e.terrainHeight(ee,be);if(m&&(Ae-=$d(M+80,M-160,ee)*14),g){let ze=e.globalNearest(ee,be,2);Ae=(ze.i>=0?e.py[ze.i]:0)-.08,be<x.minZ-90&&(Ae-=$d(x.minZ-90,x.minZ-140,be)*6)}return Ae},w=x.size+1600,b=c?360:l?280:180,_=new Kt(w,w,b,b);_.rotateX(-Math.PI/2),_.translate(x.cx,0,x.cz);let S=_.getAttribute("position"),A=new Float32Array(S.count*3);for(let ee=0;ee<S.count;ee++){let be=S.getX(ee),Ae=S.getZ(ee),ze=y(be,Ae);S.setY(ee,ze);let O=.82+Math.sin(be*.013+Math.cos(Ae*.011)*2)*.1+Math.sin(be*.051-Ae*.043)*.05,et=O,Ze=O,je=O;if(m&&ze<.6&&be<x.minX){let ge=$d(.6,-1.2,ze);et=O+ge*.9,Ze=O+ge*.55,je=O+ge*.2}v&&(et*=.85,je*=.9),A[ee*3]=et,A[ee*3+1]=Ze,A[ee*3+2]=je,(ee&1023)===1023&&await o()}_.setAttribute("color",new pt(A,3)),_.computeVertexNormals(),await o("terrain mesh");let R=g?Ch():v0(),D=w/(g?10:7),F=new Oe({map:R.map.clone(),normalMap:R.normalMap.clone(),roughnessMap:R.roughnessMap.clone(),vertexColors:!0,roughness:r?.7:1,color:g?7106678:16777215,normalScale:new ie(.8,.8)});for(let ee of[F.map,F.normalMap,F.roughnessMap])ee.repeat.set(D,D),ee.needsUpdate=!0;let G=new Ee(_,F);if(G.receiveShadow=!0,f.add(G),m||g){let ee=A0();ee.repeat.set(60,60);let be=new Ut({color:g?727586:1922915,roughness:.06,metalness:.1,normalMap:ee,normalScale:new ie(.35,.35),envMapIntensity:1.2,clearcoat:.5}),Ae=new Ee(new Kt(w*2,w*2),be);Ae.rotation.x=-Math.PI/2,Ae.position.set(x.cx,m?-2.2:-3.5,x.cz),f.add(Ae),p.water=ee}await o("terrain");let C=x0(),P=new Oe({map:C.map,normalMap:C.normalMap,roughnessMap:C.roughnessMap,vertexColors:!0,roughness:r?.32:1,metalness:0,envMapIntensity:r?1.6:.28,normalScale:new ie(.45,.45),polygonOffset:!0,polygonOffsetFactor:-1});P.color.setScalar(r?1.25:1.8);let N=new Float32Array(h);if(e.corners)for(let ee of e.corners)for(let be=0;be<60;be++)N[e.wrap(ee.entry-be)]=Math.max(N[e.wrap(ee.entry-be)],1-be/60);let X=Ss(e,0,h,10,(ee,be)=>{let Ae=-u+be*2*u,ze=Ae-e.lineOff[ee],O=Math.exp(-(ze*ze)/1.6)*(.22+N[ee]*.18)+Math.exp(-((Math.abs(Ae)-u)**2)/.3)*.08;return{lat:Ae,u:Ae/4,shade:1-O}}),B=new Ee(X,P);B.receiveShadow=!0,f.add(B);let W=new Oe({color:15329764,roughness:r?.35:.65,polygonOffset:!0,polygonOffsetFactor:-3});for(let ee of[1,-1]){let be=Ss(e,0,h,1,(ze,O)=>({lat:ee*(u-.05-O*.22),dy:.003})),Ae=new Ee(be,W);Ae.receiveShadow=!0,f.add(Ae)}await o("road");let $=y0(),xe=new Oe({map:$,roughness:r?.3:.55,polygonOffset:!0,polygonOffsetFactor:-2});for(let ee of[1,-1]){let be=ee>0?e.kerbL:e.kerbR;for(let[Ae,ze]of D0(h,O=>be[O])){let O=Ss(e,Ae,ze,4,(Ze,je,ge)=>{let lt=Math.min(1,Math.min(ge,ze-ge)/2);return{lat:ee*(u+je*1.3),dy:.004+Math.sin(je*Math.PI*.9)*.05*lt,u:je}},{vScale:4}),et=new Ee(O,xe);et.receiveShadow=!0,et.castShadow=!1,f.add(et)}}let se=new Oe({map:C.map,normalMap:C.normalMap,color:12171700,roughness:r?.4:.95,envMapIntensity:r?1:.4,polygonOffset:!0,polygonOffsetFactor:-1});for(let ee of[1,-1]){let be=ee>0?e.kerbL:e.kerbR,Ae=ee>0?e.runL:e.runR,ze=ee>0?e.barL:e.barR,O=Ss(e,0,h,2,(Ze,je)=>{let ge=u+(be[Ze]?1.3:0),lt=Ae[Ze]===_t.RUNOFF?Math.max(ge+.4,ze[Ze]-.2):u+1.8;return{lat:ee*(ge+je*(lt-ge)),dy:-.004,u:je*(lt-ge)/4}}),et=new Ee(O,se);et.receiveShadow=!0,f.add(et)}await o("kerbs");let V=_0(),ce=new Oe({map:V.map,normalMap:V.normalMap,roughness:1,color:14273974,polygonOffset:!0,polygonOffsetFactor:-1});for(let ee of[1,-1]){let be=ee>0?e.runL:e.runR,Ae=ee>0?e.barL:e.barR;for(let[ze,O]of D0(h,et=>be[et]===_t.GRAVEL)){let et=Ss(e,ze,O,3,(je,ge)=>{let lt=u+1.8,Ge=Math.max(lt+1,Ae[je]-1.2);return{lat:ee*(lt+ge*(Ge-lt)),dy:-.02,u:ge*(Ge-lt)/4}}),Ze=new Ee(et,ce);Ze.receiveShadow=!0,f.add(Ze)}}await o("gravel");let re=M0(),oe=new Kt(e.width,1.2);oe.rotateX(-Math.PI/2),re.repeat.set(1,1);let ne=new Ee(oe,new Oe({map:re,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4})),_e=e.pointAt(0);ne.position.set(_e.x,_e.y+.006,_e.z),ne.rotation.y=_e.heading,ne.receiveShadow=!0,f.add(ne);for(let ee=0;ee<12;ee++){let be=-10-ee*8,Ae=(ee%2===0?1:-1)*u*.38,ze=Ss(e,e.wrap(Math.round(e.wrapS(be+2.5)/d)),1,1,(O,et)=>({lat:Ae-1.1+et*2.2,dy:.005}));f.add(new Ee(ze,W))}let Ne=e.pit,ue=e.wrap(Math.round(e.wrapS(Ne.entry)/d)),Se=Math.round((Ne.exit-Ne.entry)/d),Ye=Ss(e,ue,Se,3,(ee,be,Ae)=>{let ze=Ne.entry+Ae*d,O=Math.min(1,Math.min(ze-Ne.entry,Ne.exit-ze)/70),et=u+1.8+(Math.abs(Ne.offset)+3.5-u-1.8)*O;return{lat:-(u+1.8+be*(et-u-1.8)),dy:-.003,u:be*3}});f.add(new Ee(Ye,se));let J=new Oe({map:Ch().map,color:14146012,roughness:.85}),fe=e.wrap(Math.round(e.wrapS(Ne.wallFrom)/d)),ae=Math.round((Ne.wallTo-Ne.wallFrom)/d),pe=oa(e,fe,ae,3,(ee,be)=>{let ze=[[Ne.wallLat,-.1],[Ne.wallLat,1.05],[Ne.wallLat-.45,1.05],[Ne.wallLat-.45,-.1]][Math.round(be*3)];return{lat:ze[0],dy:ze[1],u:be}}),me=new Ee(pe,J);me.castShadow=!0,me.receiveShadow=!0,f.add(me);let ke=new Oe({color:16765503,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3});for(let ee=0;ee<12;ee++){let be=Ne.boxStart+ee*Ne.boxGap,Ae=Ss(e,e.wrap(Math.round(e.wrapS(be-2.5)/d)),3,1,(ze,O)=>({lat:Ne.offset-1.4+O*.15,dy:.004}));f.add(new Ee(Ae,ke))}return await o("pit lane"),XS(f,e,i),await o("pit building"),qS(f,e,n,l),await o("barriers"),p.startLights=YS(f,e),KS(f,e),await o("grandstands"),p.marshals=ZS(f,e),$S(f,e),await o("boards"),g?jS(f,e,y,l,i):JS(f,e,y,v,a),await o("scenery"),(i||g)&&(p.lamps=QS(f,e,i)),g||e1(f,e,v),await o("ridges"),p.update=ee=>{p.water&&(p.water.offset.x=ee*.004,p.water.offset.y=ee*.0025)},p.heightFn=y,Ko(f),p}function WS(s,e,t,n=0){let i=s.pointAt(e,t);return{x:i.x,y:i.y+n,z:i.z,heading:i.heading}}function sr(s,e,t,n,i=0,r=0){let a=WS(e,t,n,i);return s.position.set(a.x,a.y,a.z),s.rotation.y=a.heading+r,s}function XS(s,e,t){let n=e.halfW,i=e.pit,r=300,a=16,o=9,l=new ft,c=new Oe({color:13619926,roughness:.6,metalness:.1}),h=new Ut({color:989732,roughness:.05,metalness:.3,envMapIntensity:1.5}),u=new Oe({color:1777444,emissive:16773852,emissiveIntensity:t?.9:.25,roughness:.8}),d=new Ee(new vt(a,o,r),c);d.position.set(-a/2,o/2,0),d.castShadow=!0,d.receiveShadow=!0,l.add(d);let f=new Ee(new vt(a*.9,3,r),h);f.position.set(-a*.45+.3,o+1.5,0),l.add(f);let p=new Ee(new vt(a+4,.4,r+4),c);p.position.set(-a/2+1,o+3.2,0),p.castShadow=!0,l.add(p);for(let x=0;x<16;x++){let m=new Ee(new Kt(14,5.5),u);m.position.set(.02,2.75,-r/2+10+x*18.5),m.rotation.y=Math.PI/2,l.add(m)}sr(l,e,(i.entry+i.exit)/2+10,-(n+16.5),-.05,0),s.add(l)}function qS(s,e,t,n){let i=e.N,r=e.halfW,a=Ch(),o=new Oe({color:11844031,metalness:.6,roughness:.55}),l=new Oe({map:a.map,normalMap:a.normalMap,color:t==="city"?14935008:13619924,roughness:.9}),c=R0();c.repeat.set(1,1);let h=new Oe({map:c,alphaTest:.4,transparent:!1,side:kt,metalness:.6,roughness:.5});for(let u of[1,-1]){let d=u>0?e.barL:e.barR,f=u>0?e.runL:e.runR,p=g=>e.barrierFace(g,u,!0),x=g=>p(g)+u*(t!=="city"&&f[g]===_t.GRAVEL?.72:.06);if(t==="city"){let g=oa(e,0,i,3,(y,w)=>{let b=p(y),S=[[b,-.2],[b,1.1],[b+u*.45,1.1],[b+u*.45,-.2]][Math.round(w*3)];return{lat:S[0],dy:S[1],u:w}},{vScale:6}),v=new Ee(g,l);v.castShadow=!0,v.receiveShadow=!0,s.add(v);let M=oa(e,0,i,1,(y,w)=>({lat:p(y)+u*.2,dy:1.1+w*3.2,u:w*3.2/1.2}),{vScale:1.2});s.add(new Ee(M,h))}else{for(let F of[.45,.75]){let G=oa(e,0,i,1,(P,N)=>({lat:x(P),dy:F-.15+N*.3,u:N}),{vScale:4}),C=new Ee(G,o);C.castShadow=!0,C.receiveShadow=!0,C.material.side=kt,s.add(C)}let g=new ai(new vt(.12,1,.12),o,Math.ceil(i/2)),v=new $e,M=0;for(let F=0;F<i;F+=2){let G=x(F)+u*.15;v.makeTranslation(e.px[F]+e.nx[F]*G,e.py[F]+.4,e.pz[F]+e.nz[F]*G),g.setMatrixAt(M++,v)}g.count=M,g.castShadow=n,s.add(g);let y=new Un(.33,.33,.26,12),w=new Oe({color:1579291,roughness:.9}),b=new Oe({color:15921904,roughness:.6}),_=i*3,S=new ai(y,w,_),A=0;for(let F=0;F<i;F++)if(!(f[F]!==_t.GRAVEL||F%1))for(let G=0;G<3&&A<_;G++){let C=p(F)+u*.34;v.makeTranslation(e.px[F]+e.nx[F]*C,e.py[F]+.13+G*.26,e.pz[F]+e.nz[F]*C),S.setMatrixAt(A++,v)}S.count=A,S.castShadow=n,S.receiveShadow=!0,s.add(S);let R=oa(e,0,i,1,(F,G)=>({lat:p(F)+u*.015,dy:f[F]===_t.GRAVEL?.05+G*.75:0+G*.001,u:G}),{vScale:4}),D=new Ee(R,b);D.material.side=kt,s.add(D)}let m=new Kt(7.6,.95);for(let g of e.straights||[])for(let v=g.from+30;v<g.from+g.len-30;v+=9){let M=e.wrap(Math.round(e.wrapS(v)/e.ds));if(u<0&&e.pitWall[M])continue;let y=Math.floor(v/9)%Ah.length,w=new Ee(m,new Oe({map:Ph(y),roughness:.55,emissive:16777215,emissiveMap:Ph(y),emissiveIntensity:.06})),b=p(M)+u*.03;sr(w,e,v,b,t==="city"?.55:.6,u>0?-Math.PI/2:Math.PI/2),s.add(w)}}}function YS(s,e){let t=e.halfW,n=new ft,i=new Oe({color:2764598,metalness:.7,roughness:.4}),r=e.width+6;for(let h of[r/2,-r/2]){let u=new Ee(new vt(.6,8,.6),i);u.position.set(h,4,0),u.castShadow=!0,n.add(u)}let a=new Ee(new vt(r,1.4,.8),i);a.position.set(0,7.6,0),a.castShadow=!0,n.add(a);let o=new Ee(new Kt(r-1,1.1),new Oe({map:Ph(4),roughness:.5}));o.position.set(0,7.6,-.42),o.rotation.y=Math.PI,n.add(o);let l=[],c=new Oe({color:723982,roughness:.6});for(let h=0;h<5;h++){let u=new Ee(new vt(.7,1.6,.4),c),d=(h-2)*1;u.position.set(d,6.1,-.2),n.add(u);let f=new Oe({color:2228224,emissive:16718346,emissiveIntensity:0,roughness:.3});for(let p of[6.5,5.8]){let x=new Ee(new wi(.22,20),f);x.position.set(d,p,-.41),x.rotation.y=Math.PI,n.add(x)}l.push(f)}return sr(n,e,0,0,0,0),s.add(n),l}function KS(s,e){let t=E0(),n=new Oe({map:t,roughness:.9}),i=new Oe({color:10134445,metalness:.4,roughness:.6}),r=new Oe({color:13882840,roughness:.5,metalness:.2});for(let a of[-130,-45,40,125]){let o=e.wrap(Math.round(e.wrapS(a)/e.ds)),l=e.barL[o]+5,c=new ft,h=70,u=10;for(let p=0;p<u;p++){let x=new Ee(new vt(1.4,.7,h),n);x.position.set(p*1.2+.7,.35+p*.7,0),x.castShadow=!0,x.receiveShadow=!0,c.add(x)}let d=new Ee(new vt(.4,u*.7+4,h),i);d.position.set(u*1.2+1,(u*.7+4)/2,0),d.castShadow=!0,c.add(d);let f=new Ee(new vt(u*1.2+4,.25,h+2),r);f.position.set(u*1.2/2,u*.7+4,0),f.rotation.z=-.08,f.castShadow=!0,c.add(f);for(let p of[-h/2,0,h/2]){let x=new Ee(new vt(.3,u*.7+4,.3),i);x.position.set(.2,(u*.7+4)/2,p),c.add(x)}sr(c,e,a,l,0,0),s.add(c)}}function ZS(s,e){let t=[],n=new Oe({color:13816526,roughness:.8}),i=e.length;for(let r=140;r<i-60;r+=260){let a=e.wrap(Math.round(r/e.ds)),o=e.curv[a]>0?-1:1,l=o>0?e.barL[a]:e.barR[a],c=new ft,h=new Ee(new vt(1.6,2.2,1.6),n);h.position.y=1.1,h.castShadow=!0,c.add(h);let u=new Oe({color:1118481,emissive:65382,emissiveIntensity:0,roughness:.4}),d=new Ee(new Kt(1.1,.7),u);d.position.set(-o*.81,1.6,0),d.rotation.y=-o*Math.PI/2,c.add(d),sr(c,e,r,o*(l+2.2),0,0),s.add(c),t.push({s:r,mat:u})}return t}function $S(s,e){let t=new Oe({color:7830400,metalness:.6,roughness:.5});for(let n of e.corners||[]){if(n.straightBefore<200)continue;let i=n.dir==="L"?-1:1;for(let r of[150,100,50]){let a=n.entryS-r,o=e.wrap(Math.round(e.wrapS(a)/e.ds)),l=i>0?e.barL[o]:e.barR[o],c=new ft,h=new Ee(new Kt(.9,1.1),new Oe({map:T0(String(r)),roughness:.6}));h.position.y=1.25,h.rotation.y=Math.PI,c.add(h);let u=new Ee(new vt(.08,.7,.08),t);u.position.y=.35,c.add(u),sr(c,e,a,i*Math.min(l-.6,e.halfW+4),0,0),s.add(c)}}}function JS(s,e,t,n,i){let r=i==="ultra"?n?4200:1600:i==="high"?n?2800:1100:n?1300:500,a=e.bounds,o=new Un(.16,.26,1,6);o.translate(0,.5,0);let l=n?new to(1,1,9,3):new uo(1,1);n&&l.translate(0,.5,0);let c=l.getAttribute("position");for(let S=0;S<c.count;S++){let A=1+Math.sin(S*12.9898)*.12;c.setXYZ(S,c.getX(S)*A,c.getY(S),c.getZ(S)*A)}l.computeVertexNormals();let h=new Oe({color:4863526,roughness:.95}),u=new Oe({color:16777215,roughness:.9,flatShading:!1}),d=new ai(o,h,r),f=new ai(l,u,r),p=new $e,x=new xn,m=new U,g=new U,v=new De,M=0,y=0,w=1234,b=()=>(w=w*16807%2147483647)/2147483647,_=a.size+900;for(;M<r&&y<r*8;){y++;let S=a.cx+(b()-.5)*_,A=a.cz+(b()-.5)*_,R=e.globalNearest(S,A,2),D=e.halfW+Math.max(e.barL[R.i]||20,e.barR[R.i]||20)+6;if(R.d<D||R.d<D+40&&b()<.3)continue;let F=t(S,A);if(F<.3&&S<a.minX)continue;let G=n?9+b()*12:5+b()*6,C=n?G*(.2+b()*.07):2+b()*1.6;x.setFromAxisAngle(new U(0,1,0),b()*6.28),g.set(S,F-.2,A),m.set(1,n?G*.35:G*.45,1),p.compose(g,x,m),d.setMatrixAt(M,p),n?(g.set(S,F+G*.2,A),m.set(C,G*.85,C)):(g.set(S,F+G*.45+C*.5,A),m.set(C,C*.85,C)),p.compose(g,x,m),f.setMatrixAt(M,p),v.setHSL(n?.3+b()*.05:.25+b()*.07,n?.35+b()*.2:.38+b()*.2,n?.12+b()*.06:.13+b()*.07),f.setColorAt(M,v),M++}d.count=f.count=M,d.castShadow=f.castShadow=i!=="low",f.receiveShadow=!0,s.add(d,f)}function jS(s,e,t,n,i){let r=e.bounds,a=new vt(1,1,1);a.translate(0,.5,0);let o=[0,1,2].map(v=>{let M=w0(v+3);return new Oe({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:i?1.3:.15,roughness:.6,metalness:.2})}),l=n?420:220,c=o.map(v=>new ai(a,v,l)),h=[0,0,0],u=new $e,d=new xn,f=new U,p=new U,x=99,m=()=>(x=x*16807%2147483647)/2147483647;for(let v=r.minX-500;v<r.maxX+500;v+=46)for(let M=r.minZ-400;M<r.maxZ+500;M+=46){if(M<r.minZ-110)continue;let y=v+(m()-.5)*12,w=M+(m()-.5)*12,b=e.globalNearest(y,w,2),_=e.halfW+Math.max(e.barL[b.i],e.barR[b.i])+22;if(b.d<_)continue;let S=Math.floor(m()*3);if(h[S]>=l)continue;let A=Math.min(1,b.d/300),R=10+m()*(20+A*70),D=18+m()*16,F=18+m()*16;d.setFromAxisAngle(new U(0,1,0),0),p.set(y,t(y,w)-.5,w),f.set(D,R,F),u.compose(p,d,f),c[S].setMatrixAt(h[S]++,u)}c.forEach((v,M)=>{v.count=h[M],v.castShadow=!0,v.receiveShadow=!0,s.add(v)});let g=new Oe({color:14240298,metalness:.5,roughness:.5});for(let v=r.minX;v<r.maxX;v+=160){let M=new ft;for(let w of[-5,5])for(let b of[-4,4]){let _=new Ee(new vt(.8,30,.8),g);_.position.set(w,15,b),M.add(_)}let y=new Ee(new vt(2,2,60),g);y.position.set(0,31,-14),M.add(y),M.position.set(v,-.5,r.minZ-125),s.add(M)}}function QS(s,e,t){let n=[],i=new Oe({color:3817286,metalness:.7,roughness:.4}),r=new Oe({color:16777215,emissive:16769712,emissiveIntensity:t?6:.3}),a=new Ft({map:es("rgba(255,214,150,0.55)","rgba(255,214,150,0)",128),transparent:!0,blending:qn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6}),o=new Un(.1,.14,9,8);o.translate(0,4.5,0);let l=new vt(2.6,.12,.12),c=new vt(.9,.12,.4),h=new Kt(16,16);h.rotateX(-Math.PI/2);let u=e.length,d=0;for(let f=0;f<u;f+=42){let p=d++%2?1:-1,x=e.wrap(Math.round(f/e.ds)),m=p>0?e.barL[x]:e.barR[x],g=p*(Math.min(m,e.halfW+12)+.8),v=new ft;v.add(new Ee(o,i));let M=new Ee(l,i);M.position.set(-p*1.2,9,0),v.add(M);let y=new Ee(c,r);y.position.set(-p*2.4,8.9,0),v.add(y),sr(v,e,f,g,0,0),s.add(v);let w=e.pointAt(f,g-p*3.5);if(t){let b=new Ee(h,a);b.position.set(w.x,w.y+.03,w.z),b.renderOrder=2,s.add(b)}n.push(new U(w.x,w.y+8.5,w.z))}return n}function e1(s,e,t){let n=e.bounds,i=new Oe({color:t?3097652:5925468,roughness:1,flatShading:!0}),r=n.size/2+1300,a=96,o=[];for(let h=0;h<a;h++){let u=h/a*Math.PI*2,d=(h+1)/a*Math.PI*2,f=60+Math.sin(u*5)*40+Math.sin(u*13+1)*25+(t?80:0),p=60+Math.sin(d*5)*40+Math.sin(d*13+1)*25+(t?80:0),x=[n.cx+Math.cos(u)*r,-20,n.cz+Math.sin(u)*r],m=[n.cx+Math.cos(d)*r,-20,n.cz+Math.sin(d)*r],g=[n.cx+Math.cos(u)*(r+300),f,n.cz+Math.sin(u)*(r+300)],v=[n.cx+Math.cos(d)*(r+300),p,n.cz+Math.sin(d)*(r+300)];o.push(...x,...g,...m,...m,...g,...v)}let l=new dt;l.setAttribute("position",new it(o,3)),l.computeVertexNormals();let c=new Ee(l,i);c.material.side=kt,s.add(c)}function F0(s){let e=new Map,t=new Map,n=s.clone();return U0(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;let r=i,a=e.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function U0(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)U0(s.children[n],e.children[n],t)}var Lh=class extends Xn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new sf(t)}),this.register(function(t){return new rf(t)}),this.register(function(t){return new af(t)}),this.register(function(t){return new mf(t)}),this.register(function(t){return new gf(t)}),this.register(function(t){return new xf(t)}),this.register(function(t){return new lf(t)}),this.register(function(t){return new cf(t)}),this.register(function(t){return new hf(t)}),this.register(function(t){return new uf(t)}),this.register(function(t){return new nf(t)}),this.register(function(t){return new df(t)}),this.register(function(t){return new of(t)}),this.register(function(t){return new pf(t)}),this.register(function(t){return new ff(t)}),this.register(function(t){return new ef(t)}),this.register(function(t){return new Dh(t,ut.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Dh(t,ut.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new vf(t)})}load(e,t,n,i){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let c=Bn.extractUrlBase(e);a=Bn.resolveURL(c,this.path)}else a=Bn.extractUrlBase(e);this.manager.itemStart(e);let o=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Zi(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===H0){try{a[ut.KHR_BINARY_GLTF]=new _f(e)}catch(u){i&&i(u);return}r=JSON.parse(a[ut.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Ef(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case ut.KHR_MATERIALS_UNLIT:a[u]=new tf;break;case ut.KHR_DRACO_MESH_COMPRESSION:a[u]=new yf(r,this.dracoLoader);break;case ut.KHR_TEXTURE_TRANSFORM:a[u]=new Mf;break;case ut.KHR_MESH_QUANTIZATION:a[u]=new Sf;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function t1(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}function Wt(s,e,t){let n=s.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var ut={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},ef=class{constructor(e){this.parser=e,this.name=ut.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new De(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],jt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ks(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ys(h),c.distance=u;break;case"spot":c=new ms(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Pi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}},tf=class{constructor(){this.name=ut.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){let i=[];e.color=new De(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],jt),e.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(i)}},nf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(i.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(r,r)}return Promise.all(i)}},rf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(i)}},af=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},of=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(i)}},lf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SHEEN}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],jt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,It)),n.sheenRoughnessTexture!==void 0&&i.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(i)}},cf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&i.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(i)}},hf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_VOLUME}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&i.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(r[0],r[1],r[2],jt),Promise.all(i)}},uf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_IOR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},df=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(r[0],r[1],r[2],jt),n.specularColorTexture!==void 0&&i.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,It)),Promise.all(i)}},ff=class{constructor(e){this.parser=e,this.name=ut.EXT_MATERIALS_BUMP}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&i.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(i)}},pf=class{constructor(e){this.parser=e,this.name=ut.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Wt(this.parser,e,this.name)!==null?Ut:null}extendMaterialParams(e,t){let n=Wt(this.parser,e,this.name);if(n===null)return Promise.resolve();let i=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&i.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(i)}},mf=class{constructor(e){this.parser=e,this.name=ut.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},gf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},xf=class{constructor(e){this.parser=e,this.name=ut.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=i.images[a.source],l=n.textureLoader;if(o.uri){let c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}},Dh=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}},vf=class{constructor(e){this.name=ut.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==$n.TRIANGLES&&c.mode!==$n.TRIANGLE_STRIP&&c.mode!==$n.TRIANGLE_FAN&&c.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],l={};for(let c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let p of u){let x=new $e,m=new U,g=new xn,v=new U(1,1,1),M=new ai(p.geometry,p.material,d);for(let w=0;w<d;w++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,w),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,w),l.SCALE&&v.fromBufferAttribute(l.SCALE,w),M.setMatrixAt(w,x.compose(m,g,v));let y=null;for(let w in l)if(w==="_COLOR_0"){let b=l[w];M.instanceColor=new Wi(b.array,b.itemSize,b.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(y===null){let _=M.geometry;y=new dt,y.name=_.name;for(let S in _.attributes)y.setAttribute(S,_.attributes[S]);for(let S in _.morphAttributes)y.morphAttributes[S]=_.morphAttributes[S];_.index!==null&&y.setIndex(_.index),y.morphTargetsRelative=_.morphTargetsRelative;for(let S of _.groups)y.addGroup(S.start,S.count,S.materialIndex);_.boundingBox!==null&&(y.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(y.boundingSphere=_.boundingSphere.clone()),y.drawRange.start=_.drawRange.start,y.drawRange.count=_.drawRange.count,y.userData=Object.assign({},_.userData),M.geometry=y}let b=l[w];y.setAttribute(w,new Wi(b.array,b.itemSize,b.normalized))}Ot.prototype.copy.call(M,p),this.parser.assignFinalMaterial(M),f.push(M)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},H0="glTF",Zo=12,O0={JSON:1313821514,BIN:5130562},_f=class{constructor(e){this.name=ut.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==H0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Zo,r=new DataView(e,Zo),a=0;for(;a<i;){let o=r.getUint32(a,!0);a+=4;let l=r.getUint32(a,!0);if(a+=4,l===O0.JSON){let c=new Uint8Array(e,Zo+a,o);this.content=n.decode(c)}else if(l===O0.BIN){let c=Zo+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},yf=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ut.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(let h in a){let u=wf[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=wf[h]||h.toLowerCase();if(a[h]!==void 0){let d=n.accessors[e.attributes[h]],f=la[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(let p in f.attributes){let x=f.attributes[p],m=l[p];m!==void 0&&(x.normalized=m)}u(f)},o,c,jt,d)})})}},Mf=class{constructor(){this.name=ut.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),i=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*i,e.offset.x,-e.repeat.x*i,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Sf=class{constructor(){this.name=ut.KHR_MESH_QUANTIZATION}},Nh=class extends Ti{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let a=0;a!==i;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,x=p-c,m=-2*f+3*d,g=f-d,v=1-m,M=g-d+u;for(let y=0;y!==o;y++){let w=a[x+y+o],b=a[x+y+l]*h,_=a[p+y+o],S=a[p+y]*h;r[y]=v*w+M*b+m*_+g*S}return r}},n1=new xn,bf=class extends Nh{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return n1.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},la={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},B0={9728:Nt,9729:Jt,9984:Mc,9985:$r,9986:js,9987:Pn},z0={33071:cn,33648:Nr,10497:gn},Jd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},wf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},bs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},i1={CUBICSPLINE:void 0,LINEAR:Os,STEP:Us},jd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function s1(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Oe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),s.DefaultMaterial}function rr(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function r1(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;a.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function a1(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function o1(s){let e,t=s.extensions&&s.extensions[ut.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Qd(t.attributes):e=s.indices+":"+Qd(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Qd(s.targets[n]);return e}function Qd(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Tf(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function l1(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var c1=new $e,Ef=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new t1,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let l=o.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?(this.textureLoader=new vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Mo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zi(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return rr(r,o,i),Pi(o,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(let l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let a=t[i].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let a=e[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(a,o)=>{let l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(let[c,h]of a.children.entries())r(h,o.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ut.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,a){n.load(Bn.resolveURL(t.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let a=Jd[i.type],o=la[i.componentType],l=i.normalized===!0,c=new o(i.count*a);return Promise.resolve(new pt(c,a,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],l=Jd[i.type],c=la[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,p=i.normalized===!0,x,m;if(f&&f!==u){let g=Math.floor(d/f),v="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+g+":"+i.count,M=t.cache.get(v);M||(x=new c(o,g*f,i.count*f/h),M=new Vi(x,f/h),t.cache.add(v,M)),m=new Si(M,l,d%f/h,p)}else o===null?x=new c(i.count*l):x=new c(o,d,i.count*l),m=new pt(x,l,p);if(i.sparse!==void 0){let g=Jd.SCALAR,v=la[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,w=new v(a[1],M,i.sparse.count*g),b=new c(a[2],y,i.sparse.count*l);o!==null&&(m=new pt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let _=0,S=w.length;_<S;_++){let A=w[_];if(m.setX(A,b[_*l]),l>=2&&m.setY(A,b[_*l+1]),l>=3&&m.setZ(A,b[_*l+2]),l>=4&&m.setW(A,b[_*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let i=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let d=(r.samplers||{})[a.sampler]||{};return h.magFilter=B0[d.magFilter]||Jt,h.minFilter=B0[d.minFilter]||Pn,h.wrapS=z0[d.wrapS]||gn,h.wrapT=z0[d.wrapT]||gn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Nt&&h.minFilter!==Jt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let a=i.images[e],o=self.URL||self.webkitURL,l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let x=f;t.isImageBitmapLoader===!0&&(x=function(m){let g=new Qt(m);g.needsUpdate=!0,f(g)}),t.load(Bn.resolveURL(d,r.path),x,void 0,p)})})}let u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),Pi(d,a),d.userData.mimeType=a.mimeType||l1(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ut.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[ut.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let l=r.associations.get(a);a=r.extensions[ut.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return i!==void 0&&(a.colorSpace=i),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new Gr,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,l=this.cache.get(o);l||(l=new fs,vn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Oe}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],a,o={},l=r.extensions||{},c=[];if(l[ut.KHR_MATERIALS_UNLIT]){let u=i[ut.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new De(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],jt),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,It)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=kt);let h=r.alphaMode||jd.OPAQUE;if(h===jd.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===jd.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ft&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ft&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ft){let u=r.emissiveFactor;o.emissive=new De().setRGB(u[0],u[1],u[2],jt)}return r.emissiveTexture!==void 0&&a!==Ft&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){let u=new a(o);return r.name&&(u.name=r.name),Pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&rr(i,u,r),u})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[ut.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return k0(l,o,t)})}let a=[];for(let o=0,l=e.length;o<l;o++){let c=e[o],h=o1(c),u=i[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[ut.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=k0(new dt,c,t),c.mode===$n.TRIANGLE_STRIP?d=d.then(f=>Zd(f,Lo)):c.mode===$n.TRIANGLE_FAN&&(d=d.then(f=>Zd(f,jr))),i[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){let h=a[l].material===void 0?s1(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){let x=h[f],m=a[f],g,v=c[f];if(m.mode===$n.TRIANGLES||m.mode===$n.TRIANGLE_STRIP||m.mode===$n.TRIANGLE_FAN||m.mode===void 0){let M=r.isSkinnedMesh===!0,y=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&y===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&y?new Ka(x,v):new Ee(x,v),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===$n.LINES)g=new Vs(x,v);else if(m.mode===$n.LINE_STRIP)g=new Gs(x,v);else if(m.mode===$n.LINE_LOOP)g=new $a(x,v);else if(m.mode===$n.POINTS)g=new Ws(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&a1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),Pi(g,r),m.extensions&&rr(i,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&rr(i,u[0],r),u[0];let d=new ft;r.extensions&&rr(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new $t(di.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new $i(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),a=i,o=[],l=[];for(let c=0,h=a.length;c<h;c++){let u=a[c];if(u){o.push(u);let d=new $e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Za(o,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let f=i.channels[u],p=i.samplers[f.sampler],x=f.target,m=x.node,g=i.parameters!==void 0?i.parameters[p.input]:p.input,v=i.parameters!==void 0?i.parameters[p.output]:p.output;x.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",v)),c.push(p),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],p=u[2],x=u[3],m=u[4],g=[];for(let M=0,y=d.length;M<y;M++){let w=d[M],b=f[M],_=p[M],S=x[M],A=m[M];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,b,_,S,A);if(R)for(let D=0;D<R.length;D++)g.push(R[D])}let v=new xo(r,void 0,g);return Pi(v,i),v})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=i.weights.length;l<c;l++)o.morphTargetInfluences[l]=i.weights[l]}),a})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=i.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,c1)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,p=u[0];h.pivot=new U().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?i.createUniqueName(r.name):"",o=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Hr:c.length>1?h=new ft:c.length===1?h=c[0]:h=new Ot,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),Pi(h,r),r.extensions&&rr(n,h,r),r.matrix!==void 0){let u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new ft;n.name&&(r.name=i.createUniqueName(n.name)),Pi(r,n),n.extensions&&rr(t,r,n);let a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(i.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(F0(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of i.associations)(d instanceof vn||d instanceof Qt)&&u.set(d,f);return h.traverse(d=>{let f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}bs[r.path]===bs.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(bs[r.path]){case bs.weights:h=qi;break;case bs.rotation:h=Yi;break;case bs.translation:case bs.scale:h=ps;break;default:n.itemSize===1?h=qi:h=ps;break}let u=i.interpolation!==void 0?i1[i.interpolation]:Os,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){let x=new h(l[f]+"."+bs[r.path],t.array,d,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),a.push(x)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Tf(t.constructor),i=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Yi?bf:Nh;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function h1(s,e,t){let n=e.attributes,i=new wn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(i.set(new U(l[0],l[1],l[2]),new U(c[0],c[1],c[2])),o.normalized){let h=Tf(la[o.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new U,l=new U;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){let x=Tf(la[d.componentType]);l.multiplyScalar(x)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;let a=new Rn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function k0(s,e,t){let n=e.attributes,i=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){s.setAttribute(o,l)})}for(let a in n){let o=wf[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(e.indices!==void 0&&!s.index){let a=t.getDependency("accessor",e.indices).then(function(o){s.setIndex(o)});i.push(a)}return ot.workingColorSpace!==jt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),Pi(s,e),h1(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?r1(s,e.targets,t):s})}var Af=new WeakMap,u1=new URL("../libs/draco/draco_decoder.wasm",location.href).toString(),d1=new URL("../libs/draco/draco_wasm_wrapper.js",location.href).toString(),f1=new URL("../libs/draco/draco_decoder.js",location.href).toString(),$E={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js",location.href).toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm",location.href).toString()},Fh=class extends Xn{constructor(e){super(e),this.decoderPaths={js:d1,wasm:u1,dep_js:f1},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=Bn.resolveURL("draco_wasm_wrapper.js",e),t.wasm=Bn.resolveURL("draco_decoder.wasm",e),t.dep_js=Bn.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new Zi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,It,n).catch(n)}decodeDracoFile(e,t,n,i,r=jt,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Af.has(e)){let l=Af.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(l=>(i=l,new Promise((c,h)=>{i._callbacks[r]={resolve:c,reject:h},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return o.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Af.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new dt;e.index&&t.setIndex(new pt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:i,array:r,itemSize:a,stride:o,vertexColorSpace:l}=e.attributes[n],c;if(a===o)c=new pt(r,a);else{let h=new Vi(r,o);c=new Si(h,a,0)}i==="color"&&(this._assignVertexColorSpace(c,l),c.normalized=!(r instanceof Float32Array)),t.setAttribute(i,c)}return t}_assignVertexColorSpace(e,t){if(t!==It)return;let n=new De;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i),ot.colorSpaceToWorking(n,It),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Zi(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(i=>{let r=i[0];e||(this.decoderConfig.wasmBinary=i[1]);let a=p1.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let a=r.data;switch(a.type){case"decode":i._callbacks[a.id].resolve(a);break;case"error":i._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function p1(){let s,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":s=o.decoderConfig,e=new Promise(function(h){s.onModuleLoaded=function(u){h({draco:u})},DracoDecoderModule(s)});break;case"decode":let l=o.buffer,c=o.taskConfig;e.then(h=>{let u=h.draco,d=new u.Decoder;try{let f=t(u,d,new Int8Array(l),c),p=f.attributes.map(x=>x.array.buffer);f.index&&p.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},p)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{u.destroy(d)}});break}};function t(a,o,l,c){let h=c.attributeIDs,u=c.attributeTypes,d,f,p=o.GetEncodedGeometryType(l);if(p===a.TRIANGULAR_MESH)d=new a.Mesh,f=o.DecodeArrayToMesh(l,l.byteLength,d);else if(p===a.POINT_CLOUD)d=new a.PointCloud,f=o.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let m in h){let g=self[u[m]],v,M;if(c.useUniqueIDs)M=h[m],v=o.GetAttributeByUniqueId(d,M);else{if(M=o.GetAttributeId(d,a[h[m]]),M===-1)continue;v=o.GetAttribute(d,M)}let y=i(a,o,d,m,g,v);m==="color"&&(y.vertexColorSpace=c.vertexColorSpace),x.attributes.push(y)}return p===a.TRIANGULAR_MESH&&(x.index=n(a,o,d)),a.destroy(d),x}function n(a,o,l){let h=l.num_faces()*3,u=h*4,d=a._malloc(u);o.GetTrianglesUInt32Array(l,u,d);let f=new Uint32Array(a.HEAPF32.buffer,d,h).slice();return a._free(d),{array:f,itemSize:1}}function i(a,o,l,c,h,u){let d=l.num_points(),f=u.num_components(),p=r(a,h),x=f*h.BYTES_PER_ELEMENT,m=Math.ceil(x/4)*4,g=m/h.BYTES_PER_ELEMENT,v=d*x,M=d*m,y=a._malloc(v);o.GetAttributeDataArrayForAllPoints(l,u,p,v,y);let w=new h(a.HEAPF32.buffer,y,v/h.BYTES_PER_ELEMENT),b;if(x===m)b=w.slice();else{b=new h(M/h.BYTES_PER_ELEMENT);let _=0;for(let S=0;S<d;S++){for(let A=0;A<f;A++)b[_+A]=w[S*f+A];_+=g}}return a._free(y),{name:c,count:d,itemSize:f,array:b,stride:g}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var G0={gt:[[0,.86,.34,.74,.76,.8,0,0],[.04,.95,.22,.84,.87,.85,0,0],[.15,1,.13,.9,.93,.86,0,0],[.3,.99,.12,.9,.99,.62,0,0],[.4,.97,.12,.85,1.14,.55,1,0],[.52,.96,.12,.8,1.19,.55,1,1],[.6,.96,.12,.78,1.16,.56,1,1],[.73,.97,.12,.74,.86,.66,1,0],[.84,.98,.13,.7,.73,.8,0,0],[.95,.93,.15,.58,.6,.8,0,0],[1,.78,.2,.44,.46,.7,0,0]],proto:[[0,.9,.3,.8,.82,.85,0,0],[.05,.98,.16,.84,.86,.9,0,0],[.2,1,.1,.8,.84,.72,0,0],[.33,.88,.08,.66,.86,.34,0,0],[.44,.84,.08,.62,1,.3,1,0],[.54,.84,.08,.6,1.05,.32,1,1],[.63,.88,.08,.6,.99,.33,1,0],[.73,.96,.08,.62,.72,.36,1,0],[.84,1,.08,.64,.66,.82,0,0],[.95,.95,.1,.42,.44,.85,0,0],[1,.85,.12,.26,.27,.8,0,0]],super:[[0,.9,.3,.72,.74,.85,0,0],[.08,.98,.18,.82,.86,.88,0,0],[.22,1,.12,.84,.88,.84,0,0],[.35,.98,.12,.82,1,.58,1,0],[.47,.96,.12,.78,1.13,.54,1,1],[.58,.96,.12,.74,1.12,.55,1,1],[.7,.97,.12,.7,.82,.64,1,0],[.82,.98,.12,.64,.66,.8,0,0],[.93,.93,.13,.5,.52,.82,0,0],[1,.8,.16,.36,.37,.75,0,0]],rally:[[0,.92,.3,.9,.94,.85,0,0],[.04,.98,.22,.98,1.2,.8,1,0],[.12,1,.16,1,1.38,.78,1,1],[.5,1,.16,.98,1.4,.78,1,1],[.62,1,.16,.96,1.32,.78,1,0],[.73,1,.16,.93,.98,.8,1,0],[.86,1,.18,.9,.92,.84,0,0],[.96,.96,.2,.78,.8,.85,0,0],[1,.86,.24,.66,.68,.8,0,0]],ev:[[0,.9,.3,.86,.88,.85,0,0],[.06,.98,.2,.94,.98,.84,0,0],[.18,1,.16,.96,1.06,.74,1,0],[.38,1,.16,.92,1.25,.66,1,1],[.55,1,.16,.88,1.27,.66,1,1],[.66,1,.16,.85,1.18,.68,1,0],[.77,1,.16,.82,.86,.76,1,0],[.88,.99,.17,.78,.8,.84,0,0],[1,.86,.22,.58,.6,.78,0,0]]};function m1(s,e){let t=0;for(;t<s.length-2&&s[t+1][0]<e;)t++;let n=s[t],i=s[t+1],r=Math.min(1,Math.max(0,(e-n[0])/(i[0]-n[0]))),a=r*r*(3-2*r),o=l=>n[l]+(i[l]-n[l])*a;return{w:o(1),ybC:o(2),belt:o(3),roof:o(4),cw:o(5),glass:n[6]&&i[6]&&r<1?1:r<.5?n[6]:i[6],roofPaint:r<.5?n[7]:i[7]}}function g1(s,e,t,n,i){let r=i*i,a=r*i;return[0,1].map(o=>.5*(2*e[o]+(-s[o]+t[o])*i+(2*s[o]-5*e[o]+4*t[o]-n[o])*r+(-s[o]+3*e[o]-3*t[o]+n[o])*a))}var Cf=3;function x1(s,e){let t=s.w*e/2,n=t*.56,i=Math.max(s.ybO,s.ybC+.005),r=Math.max(i+.08,s.ybO+(s.belt-s.ybO)*.5),a=[[0,s.ybC],[n,s.ybC],[n,i],[t*.965,i]],o=[[t,i+.05],[t,r],[t*.975,s.belt-.04],[t*.9,s.belt],[s.cw*e/2,s.belt+(s.roof-s.belt)*.45],[s.cw*e/2*.78,s.roof-.015],[0,s.roof]],l=a.slice();for(let c=0;c<o.length-1;c++){let h=o[Math.max(0,c-1)],u=o[c],d=o[c+1],f=o[Math.min(o.length-1,c+2)];for(let p=0;p<Cf;p++)l.push(g1(h,u,d,f,p/Cf))}return l.push(o[o.length-1]),l}function v1(s,e,t){if(s<=2)return 2;if(s===3)return 0;let n=Math.floor((s-4)/Cf),i=e.glass&&t.glass;return n>=3&&i?n===5&&e.roofPaint&&t.roofPaint?0:1:0}function _1(s,e){let t=G0[s.style]||G0.gt,n=s.dims.length,i=s.dims.width,r=s.dims.height,a=Math.max(...t.map(C=>C[4])),o=r/a,l=s.wheelbase*(1-s.frontWeight),c=s.wheelbase*s.frontWeight,h=(n-s.wheelbase)*.47,u=l+h,d=u-n,f=s.wheelRadius,p=f+.075,x=84,m=[];for(let C=0;C<=x;C++){let P=C/x,N=m1(t,P);N.ybC*=1,N.belt*=o,N.roof*=o,N.z=d+P*n;let k=0;for(let X of[l,-c]){let B=N.z-X;Math.abs(B)<p&&(k=Math.max(k,f+Math.sqrt(p*p-B*B)))}N.ybO=Math.max(N.ybC,k),N.belt<N.ybO+.12&&(N.belt=N.ybO+.12),N.roof<N.belt+.015&&(N.roof=N.belt+.015),N.t=P,m.push(N)}let g=m.map(C=>x1(C,i)),v=g[0].length,M=v*2-1,y=[],w=[];for(let C=0;C<=x;C++){let P=g[C],N=m[C].z;for(let k=0;k<M;k++){let X=k<v?P[k]:P[M-1-k],B=k<v?X[0]:-X[0];y.push(B,X[1],N),w.push(m[C].t,k/(M-1))}}let b=[[],[],[]];for(let C=0;C<x;C++)for(let P=0;P<M-1;P++){let N=P<v-1?P:M-2-P,k=v1(N,m[C],m[C+1]),X=C*M+P,B=X+1,W=X+M,$=W+1;b[k].push(X,B,W,B,$,W)}let _=C=>{let P=m[C];return y.push(0,(P.ybC+P.roof)/2,P.z),w.push(P.t,.5),y.length/3-1},S=_(0),A=_(x);for(let C=0;C<M-1;C++){b[0].push(S,C+1,C);let P=x*M;b[0].push(A,P+C,P+C+1)}let R=new dt;R.setAttribute("position",new it(y,3)),R.setAttribute("uv",new it(w,2));let D=[],F=0;b.forEach((C,P)=>{D.push(...C),R.addGroup(F,C.length,P),F+=C.length}),R.setIndex(D),R.computeVertexNormals();let G=new Ee(R,[e.paint,e.glass,e.dark]);return G.castShadow=!0,G.receiveShadow=!0,{mesh:G,sections:m,zF:u,zR:d,a:l,b:c,ys:o,sampleAt:C=>m[Math.round(Math.min(1,Math.max(0,C))*x)]}}function Jn(s,e,t,n,i,r,a,o,l=0){let c=new Ee(new vt(s,e,t),n);return c.position.set(i,r,a),c.rotation.x=l,c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function Rf(s,e,t,n){let i=new Wr;i.moveTo(0,0),i.bezierCurveTo(e*.1,t*1.2,e*.45,t*1.1,e,t*.15),i.lineTo(e,0),i.bezierCurveTo(e*.5,-t*.15,e*.15,-t*.5,0,0);let r=new ho(i,{depth:s,bevelEnabled:!1,curveSegments:10});r.translate(-e*.5,0,-s/2),r.rotateY(-Math.PI/2),r.rotateY(Math.PI);let a=new Ee(r,n);return a.castShadow=!0,a}function y1(s,e,t,n,i){let r=new ft,a=new ft;r.add(a);let o=s*.68,l=e/2,c=[],h=.05;c.push(new ie(o,-l*.92));for(let _=0;_<=6;_++){let S=-Math.PI/2+_/6*(Math.PI/2);c.push(new ie(s-h+Math.cos(S)*h,-l+h+Math.sin(S)*h))}for(let _=0;_<=6;_++){let S=_/6*(Math.PI/2);c.push(new ie(s-h+Math.cos(S)*h,l-h+Math.sin(S)*h))}c.push(new ie(o,l*.92));let u=new fo(c,48);u.rotateZ(Math.PI/2);let d=new Ee(u,n.tyre);d.castShadow=!0,d.receiveShadow=!0,a.add(d);let f=new Ee(new Un(o,o,e*.88,36,1,!0),n.rimInner);f.rotation.z=Math.PI/2,a.add(f);let p=t*l*.62,x=new ft;for(let _=0;_<10;_++){let S=new Ee(new vt(.03,o*.92,.045),n.rim),A=_/10*Math.PI*2+(_%2?.12:-.12);S.position.set(p,Math.cos(A)*o*.48,Math.sin(A)*o*.48),S.rotation.x=-A,S.castShadow=!0,x.add(S)}a.add(x);let m=new Ee(new po(o*.97,.018,8,40),n.rim);m.rotation.y=Math.PI/2,m.position.x=p+t*.02,a.add(m);let g=new Ee(new Un(o*.18,o*.2,.08,6),n.hub);g.rotation.z=Math.PI/2,g.position.x=p+t*.02,a.add(g);let v=new Oe({map:es("rgba(120,124,130,0.9)","rgba(60,62,66,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),M=new Ee(new wi(o*.97,32),v);M.rotation.y=t*Math.PI/2,M.position.x=p+t*.035,r.add(M);let y=new Oe({color:5593180,metalness:.9,roughness:.35,emissive:new De(16724736),emissiveIntensity:0}),w=new Ee(new Un(o*.82,o*.82,.032,32),y);w.rotation.z=Math.PI/2,w.position.x=-t*.02,a.add(w);let b=new Ee(new vt(.07,.16,.12),n.caliper);return b.position.set(t*.03,o*.62,-o*.25),b.rotation.x=.4,r.add(b),{pivot:r,spin:a,spokes:x,blur:M,discMat:y,tyre:d}}function M1(s,e,t,n={}){let i=new ft,r=new ft,a=new ft;i.add(r),r.add(a);let o=s.cgHeight;r.position.y=o,a.position.y=-o;let l=Kd(e.body,e.accent,t,s.style),c={paint:new Ut({map:l,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25}),glass:new Ut({color:658962,metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.8}),dark:new Oe({color:921618,roughness:.75,metalness:.15}),carbon:new Ut({map:b0(),roughness:.35,metalness:.35,clearcoat:.9,clearcoatRoughness:.1}),tyre:new Oe({color:1381911,roughness:.92,metalness:0}),rim:new Oe({color:s.style==="rally"?15263976:2763824,metalness:1,roughness:.28}),rimInner:new Oe({color:1710877,metalness:.8,roughness:.5,side:kt}),hub:new Oe({color:13214247,metalness:1,roughness:.3}),caliper:new Oe({color:new De(e.accent).getHex()===1119256?16765503:e.accent,metalness:.3,roughness:.4}),head:new Oe({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new Oe({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new Oe({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),chrome:new Oe({color:12567753,metalness:1,roughness:.15})},h=_1(s,c);a.add(h.mesh);let u=s.dims.width,d=P=>h.sampleAt(P);Jn(u*.62,.02,s.dims.length*.86,c.dark,0,.09,(h.zF+h.zR)/2,a);let f=d(.985);Jn(u*.86,.025,.32,c.carbon,0,.075,h.zF-.14,a);for(let P of[-.45,-.15,.15,.45])Jn(.012,.16,.5,c.carbon,P*u*.9,.16,h.zR+.26,a,-.25);let p=d(.7);for(let P of[1,-1])Jn(.03,.03,.12,c.dark,P*(p.w*u/2+.02),p.belt+.05,p.z,a),Jn(.16,.07,.1,c.paint,P*(p.w*u/2+.11),p.belt+.09,p.z-.02,a);let x=d(s.style==="proto"?.94:.92),m={head:[],tail:[],rain:null};for(let P of[1,-1]){let N=Jn(s.style==="proto"?.2:.32,s.style==="proto"?.045:.06,.2,c.head,P*x.w*u/2*.66,x.belt-.02,x.z,a);N.rotation.x=-.35,N.castShadow=!1,m.head.push(N)}let g=d(.02),v=Jn(g.w*u*.92,.05,.04,c.tail,0,g.belt-.06,h.zR+.035,a);if(v.castShadow=!1,m.tail.push(v),s.style==="ev"){let P=Jn(x.w*u*.8,.025,.04,c.head,0,x.belt+.02,x.z+.08,a);P.castShadow=!1,m.head.push(P)}(s.style==="gt"||s.style==="proto")&&(m.rain=Jn(.08,.08,.03,c.rain,0,.32,h.zR+.02,a));let M=null,y=null,w=.05+(n.rearWing??6)*.022;if(s.style==="gt"||s.style==="proto"){let P=s.style==="proto"?u*.96:u*.86,N=s.style==="proto"?1.02:1.24,k=h.zR+(s.style==="proto"?.32:.28);M=new ft,M.position.set(0,N,k);let X=Rf(P,.34,.05,c.carbon);X.rotation.x=w,M.add(X),y=new ft,y.position.set(0,.06,-.16);let B=Rf(P,.16,.025,c.carbon);y.add(B),y.rotation.x=w+.35,M.add(y);for(let W of[1,-1]){let $=new Ee(new vt(.012,.34,.5),c.paint);$.position.set(W*P/2,-.02,-.02),$.castShadow=!0,M.add($);let xe=new Ee(new vt(.02,N-d(.08).belt,.12),c.carbon);xe.position.set(W*P*.22,-(N-d(.08).belt)/2,.06),xe.castShadow=!0,M.add(xe)}if(a.add(M),s.style==="proto"){let W=new Ee(new vt(.02,.3,1.5),c.paint);W.position.set(0,d(.25).roof+.1,h.zR+1.15),W.castShadow=!0,a.add(W)}}else if(s.style==="super"){M=new ft;let P=d(.06);M.position.set(0,P.belt+.05,P.z);let N=Rf(u*.78,.26,.03,c.carbon);N.rotation.x=w*.6,M.add(N),a.add(M),y=M}else if(s.style==="rally"){let P=d(.06);Jn(u*.8,.04,.34,c.paint,0,P.roof+.05,P.z+.08,a,-.15);for(let N of[1,-1])for(let k of[h.a-.5,-h.b-.5])Jn(.3,.22,.01,c.dark,N*(s.trackR/2),.17,k,a)}else if(s.style==="ev"){let P=d(.03);Jn(u*.8,.02,.1,c.carbon,0,P.belt+.03,P.z+.06,a,-.2)}let b=[];if(s.engine.type!=="ev")for(let P of s.engine.cylinders>6?[1,-1]:[0]){let N=new Ee(new Un(.045,.05,.2,14,1,!0),c.chrome);N.rotation.x=Math.PI/2,N.position.set(P*.24,.3,h.zR+.02),a.add(N);let k=new kr(new ks({map:es("rgba(255,220,140,1)","rgba(255,80,0,0)",64),color:16756832,blending:qn,transparent:!0,depthWrite:!1,opacity:0}));k.position.set(P*.24,.3,h.zR-.18),k.scale.set(.35,.35,1),a.add(k),b.push(k)}let _=[],S=h.a,A=h.b,R=s.wheelRadius,D=[[s.trackF/2,S,!0],[-s.trackF/2,S,!0],[s.trackR/2,-A,!1],[-s.trackR/2,-A,!1]];for(let[P,N,k]of D){let B=y1(R,k?.29:.33,Math.sign(P),c,k);B.pivot.position.set(P,R,N),i.add(B.pivot),_.push(B)}let F=new Ee(new Kt(u*1.35,s.dims.length*1.18),new Ft({map:es("rgba(0,0,0,0.78)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));F.rotation.x=-Math.PI/2,F.position.y=.025,F.position.z=(h.zF+h.zR)/2,F.renderOrder=1,i.add(F);let G=null;n.headlight&&(G=new ms(16054015,0,140,.45,.55,1.4),G.position.set(0,.7,h.zF-.3),G.target.position.set(0,0,h.zF+25),i.add(G,G.target)),Ko(a,new Set([y].filter(Boolean)));for(let P of _)Ko(P.spokes);return{root:i,body:r,wheels:_,mats:c,lights:m,exhaust:b,wing:M,flap:y,headlight:G,bounds:{zF:h.zF,zR:h.zR},flame:0,wingAngle:w,update(P,N={}){r.rotation.x=P.susp.pitch,r.rotation.z=-P.susp.roll,r.position.y=o+P.susp.heave;for(let X=0;X<4;X++){let B=P.wheels[X],W=_[X];W.pivot.rotation.y=B.steer,W.pivot.position.y=R+(B.zRel||0),W.spin.rotation.x=B.rot;let $=Math.abs(B.omega),xe=Math.min(1,Math.max(0,($-25)/40));W.blur.material.opacity=xe*.85,W.spokes.visible=this.lod===0&&xe<.95;let se=P.brakeTemp[X<2?0:1];W.discMat.emissiveIntensity=Math.max(0,(se-420)/320)*2.5}let k=P.controls.brake>.05;c.tail.emissiveIntensity=k?7:N.night?2.2:1.1,c.head.emissiveIntensity=N.night||N.wet?5:.5,m.rain&&(c.rain.emissiveIntensity=N.wet?Math.sin(performance.now()*.025)>0?8:.2:0),G&&(G.intensity=N.night?260:N.wet?60:0),y&&y!==M&&(y.rotation.x+=((P.drsOpen?w-.05:w+.35)-y.rotation.x)*.25),N.flame&&(this.flame=Math.max(this.flame,N.flame)),this.flame*=.86;for(let X of b){X.material.opacity=Math.min(1,this.flame);let B=.25+this.flame*.45+Math.random()*.08;X.scale.set(B,B,1)}},lod:0,setDetail(P){if(P!==this.lod){this.lod=P;for(let N of _){for(let k of N.spin.children)k!==N.tyre&&(k.visible=P===0);N.blur.visible=P===0,N.pivot.traverse(k=>{k.isMesh&&(k.castShadow=P<2&&k===N.tyre)})}a.traverse(N=>{N.isMesh&&(N.castShadow=P<2)})}},dispose(){i.traverse(P=>{P.geometry&&P.geometry.dispose()}),l.dispose()}}}var ca=new Map,Uh=null;function S1(){let s=document.currentScript?.src||[...document.scripts].map(e=>e.src).find(e=>/\/dist\/[^/]+\.js/.test(e))||location.href;return new URL("../assets/",s.replace(/\/dist\/[^/]*$/,"/dist/x")).href}function Pf(s){if(location.protocol==="file:")return Promise.resolve(!1);let e=S1();if(!Uh){let n=new Fh;n.setDecoderPath(e+"draco/"),n.setDecoderConfig({type:"wasm"}),Uh=new Lh,Uh.setDRACOLoader(n)}let t=[...new Set(s)].filter(n=>!ca.has(n)).map(n=>{let i=Uh.loadAsync(`${e}cars/${n}.glb`).then(r=>{let a={};r.scene.traverse(o=>{o.isMesh&&(o.geometry.userData.shared=!0)});for(let o of r.scene.children)a[o.name]=o;return ca.set(n,a),!0}).catch(r=>(console.warn("car model",n,"not loaded:",r?.message||r),ca.set(n,null),!1));return ca.set(n,i),i});return Promise.all([...t,...[...new Set(s)].map(n=>ca.get(n)).filter(n=>n&&n.then)]).then(()=>!0)}function Oh(s,e,t,n={}){let i=ca.get(s.id);return i&&!i.then&&i.body?b1(s,i,e,t,n):M1(s,e,t,n)}function V0(s){let e=[];return s.traverse(t=>{t.isMesh&&e.push(t)}),e}function b1(s,e,t,n,i){let r=new ft,a=new ft,o=new ft;r.add(a),a.add(o);let l=s.cgHeight;a.position.y=l,o.position.y=-l;let c=s.style==="formula",h=new wn().setFromObject(e.body),u=h.max.z,d=h.min.z,f=u-d,p=c?.38:s.dims.height*.46,x=Kd(t.body,t.accent,n,s.style,{roundels:!1}),m=new De(t.accent).getHex(),g=new De(t.body).multiplyScalar(.8),v={paint:new Ut({map:x,metalness:.4,roughness:.28,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.35}),glass:new Ut({color:725272,metalness:.1,roughness:.02,clearcoat:1,envMapIntensity:2,transparent:!0,opacity:.55,depthWrite:!1}),dark:new Oe({color:789775,roughness:.8,metalness:.1}),black:new Oe({color:1513756,roughness:.5,metalness:.2}),interior:new Oe({color:1316120,roughness:.9,side:kt}),grille:new Oe({color:723982,roughness:.55,metalness:.5}),carbon:new Ut({color:1316377,roughness:.5,metalness:.15,clearcoat:.45,clearcoatRoughness:.2,envMapIntensity:.55}),tyre:new Oe({color:1579290,roughness:.9,metalness:0}),tyreband:new Oe({color:15909424,roughness:.55}),rim:new Oe({color:s.style==="rally"?14211805:2303530,metalness:1,roughness:.3}),caliper:new Oe({color:m===1119256?16765503:m,metalness:.3,roughness:.4}),chrome:new Oe({color:12896461,metalness:1,roughness:.14}),steel:new Oe({color:7172471,metalness:1,roughness:.35}),suit:new Oe({color:g,roughness:.75}),helmet:new Ut({color:m,metalness:.2,roughness:.2,clearcoat:1,clearcoatRoughness:.03}),visor:new Oe({color:723984,metalness:.9,roughness:.06,envMapIntensity:1.6}),glove:new Oe({color:1776671,roughness:.8}),head:new Oe({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new Oe({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new Oe({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),number:new Oe({map:C0(n,t.accent),roughness:.45,polygonOffset:!0,polygonOffsetFactor:-2})};v.accent=v.paint,v.disc=new Oe({color:5922145,metalness:.85,roughness:.4,emissive:new De(16724736),emissiveIntensity:0});let M=[x,v.number.map],y=se=>{if(se.userData.paintUV)return se.userData.paintUV;let V=se.clone(),ce=V.attributes.position,re=new Float32Array(ce.count*2);for(let oe=0;oe<ce.count;oe++){let ne=ce.getX(oe),_e=ce.getY(oe),Ne=ce.getZ(oe);re[oe*2]=(Ne-d)/f,re[oe*2+1]=.5+Math.atan2(-ne,_e-p)/(Math.PI*2)}return V.setAttribute("uv",new pt(re,2)),V.userData.shared=!0,se.userData.paintUV=V,V},w=se=>{if(se.userData.fixedUV)return se.userData.fixedUV;let V=se.clone(),ce=V.attributes.normal,re=V.attributes.uv;for(let oe=0;oe<re.count;oe++)(ce.getX(oe)>.5||ce.getY(oe)>.5)&&re.setX(oe,1-re.getX(oe)),re.setY(oe,1-re.getY(oe));return V.userData.shared=!0,se.userData.fixedUV=V,V},b=(se,V,{shadow:ce=!0}={})=>{let re=new ft;re.name=se.name,re.position.copy(se.position),re.quaternion.copy(se.quaternion),re.scale.copy(se.scale);for(let oe of V0(se)){let ne=(oe.material.name||"").replace(/\.\d+$/,""),_e=v[ne]||v.black,Ne=ne==="paint"?y(oe.geometry):ne==="number"?w(oe.geometry):oe.geometry,ue=new Ee(Ne,_e);oe!==se&&(ue.position.copy(oe.position),ue.quaternion.copy(oe.quaternion),ue.scale.copy(oe.scale)),ue.name=ne;let Se=ne==="head"||ne==="tail"||ne==="number"||ne==="glass";ue.castShadow=ce&&!Se,ue.receiveShadow=!Se,ne==="glass"&&(ue.renderOrder=2),re.add(ue)}return V.add(re),re};b(e.body,o),e.glass&&b(e.glass,o);let _={head:[],tail:[],rain:null};e.lights_head&&_.head.push(b(e.lights_head,o,{shadow:!1})),e.lights_tail&&_.tail.push(b(e.lights_tail,o,{shadow:!1})),e.number&&b(e.number,o,{shadow:!1});let S=e.steer?b(e.steer,o):null,A=e.flap?b(e.flap,o):null,R=.05+(i.rearWing??6)*.022,D=((i.rearWing??6)-6)*.03;A&&(A.rotation.x=D);let F=[];if(s.engine.type!=="ev")for(let se of s.engine.cylinders>6&&!c?[1,-1]:[0]){let V=new kr(new ks({map:es("rgba(255,220,140,1)","rgba(255,80,0,0)",64),color:16756832,blending:qn,transparent:!0,depthWrite:!1,opacity:0}));V.position.set(se*.24,c?.42:.3,d-.15),V.scale.set(.35,.35,1),o.add(V),F.push(V)}let G=[],C=s.wheelbase*(1-s.frontWeight),P=s.wheelbase*s.frontWeight,N=s.wheelRadius,k=[[s.trackF/2,C,!0],[-s.trackF/2,C,!0],[s.trackR/2,-P,!1],[-s.trackR/2,-P,!1]];for(let[se,V,ce]of k){let re=Math.sign(se),oe=new ft,ne=new ft;oe.add(ne),oe.position.set(se,N,V),re<0&&(oe.scale.x=-1);let _e=v.disc.clone();M.push(_e);let Ne=null,ue=new ft;for(let fe of V0(e[ce?"wheel_F":"wheel_R"])){let ae=(fe.material.name||"").replace(/\.\d+$/,""),pe=new Ee(fe.geometry,ae==="disc"?_e:v[ae]||v.rim);pe.castShadow=ae==="tyre",pe.receiveShadow=!0,ae==="tyre"&&(Ne=pe),ae==="rim"&&(ue=pe),ne.add(pe)}e[ce?"caliper_F":"caliper_R"]&&b(e[ce?"caliper_F":"caliper_R"],oe,{shadow:!1});let Se=N*(c?.72:.7),Ye=new Oe({map:es("rgba(120,124,130,0.9)","rgba(50,52,56,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),J=new Ee(new wi(Se*.97,32),Ye);J.rotation.y=Math.PI/2,J.position.x=(ce?.3:c?.4:.33)*.5*.55+.06,oe.add(J),r.add(oe),G.push({pivot:oe,spin:ne,spokes:ue,blur:J,discMat:_e,tyre:Ne||ne})}let X=s.dims.width,B=new Ee(new Kt(X*1.3,f*1.12),new Ft({map:es("rgba(0,0,0,0.8)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));B.rotation.x=-Math.PI/2,B.position.y=.025,B.position.z=(u+d)/2,B.renderOrder=1,r.add(B);let W=null;i.headlight&&(W=new ms(16054015,0,140,.45,.55,1.4),W.position.set(0,.7,u-.3),W.target.position.set(0,0,u+25),r.add(W,W.target));let $=c?4.2:6;return{root:r,body:a,wheels:G,mats:v,lights:_,exhaust:F,wing:A,flap:A,headlight:W,bounds:{zF:u,zR:d},flame:0,wingAngle:R,steerNode:S,detailed:!0,update(se,V={}){a.rotation.x=se.susp.pitch,a.rotation.z=-se.susp.roll,a.position.y=l+se.susp.heave;for(let re=0;re<4;re++){let oe=se.wheels[re],ne=G[re];ne.pivot.rotation.y=oe.steer,ne.pivot.position.y=N+(oe.zRel||0),ne.spin.rotation.x=oe.rot;let _e=Math.min(1,Math.max(0,(Math.abs(oe.omega||0)-25)/40));ne.blur.material.opacity=_e*.85,ne.spokes.visible=this.lod===0&&_e<.95;let Ne=se.brakeTemp[re<2?0:1];ne.discMat.emissiveIntensity=Math.max(0,(Ne-420)/320)*2.5}if(S){let re=(se.wheels[0].steer+se.wheels[1].steer)/2;S.rotation.z=-re*$}let ce=se.controls.brake>.05;v.tail.emissiveIntensity=ce?7:V.night?2.2:1.1,v.head.emissiveIntensity=V.night||V.wet?5:.6,W&&(W.intensity=V.night?260:V.wet?60:0),A&&(A.rotation.x+=((se.drsOpen?D-.5:D)-A.rotation.x)*.25),V.flame&&(this.flame=Math.max(this.flame,V.flame)),this.flame*=.86;for(let re of F){re.material.opacity=Math.min(1,this.flame);let oe=.25+this.flame*.45+Math.random()*.08;re.scale.set(oe,oe,1)}},lod:0,setDetail(se){if(se!==this.lod){this.lod=se;for(let V of G){for(let ce of V.spin.children)ce!==V.tyre&&(ce.visible=se===0);V.blur.visible=se===0,V.tyre.castShadow=se<2}S&&(S.visible=se<2),o.traverse(V=>{V.isMesh&&V.name!=="glass"&&V.name!=="head"&&V.name!=="tail"&&V.name!=="number"&&(V.castShadow=se<2)})}},dispose(){r.traverse(se=>{se.geometry&&!se.geometry.userData.shared&&se.geometry.dispose()});for(let se of M)se.dispose();for(let se of Object.values(v))se.dispose()}}}var Bh=class{constructor(e,t=4e3){this.max=t,this.pos=new Float32Array(t*4*3),this.col=new Float32Array(t*4*4);let n=new Uint32Array(t*6);for(let r=0;r<t;r++){let a=r*4;n.set([a,a+2,a+1,a+1,a+2,a+3],r*6)}let i=new dt;i.setAttribute("position",new pt(this.pos,3).setUsage(ji)),i.setAttribute("color",new pt(this.col,4).setUsage(ji)),i.setIndex(new pt(n,1)),this.geo=i,this.mesh=new Ee(i,new Ft({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,e.add(this.mesh),this.head=0,this.last=new Map}add(e,t,n,i,r,a,o,l=.3,c=[.03,.03,.035]){let h=this.last.get(e);if(o<.05){this.last.delete(e);return}let u=-a*l/2,d=r*l/2,f={x:t,y:n+.02,z:i,nx:u,nz:d,a:Math.min(.85,o)};if(h&&(t-h.x)**2+(i-h.z)**2>.16){if((t-h.x)**2+(i-h.z)**2<9){let p=this.head%this.max,x=p*4,m=this.pos,g=this.col,v=(M,y,w,b,_)=>{m[(x+M)*3]=y,m[(x+M)*3+1]=w,m[(x+M)*3+2]=b,g.set([c[0],c[1],c[2],_],(x+M)*4)};v(0,h.x-h.nx,h.y,h.z-h.nz,h.a),v(1,h.x+h.nx,h.y,h.z+h.nz,h.a),v(2,f.x-u,f.y,f.z-d,f.a),v(3,f.x+u,f.y,f.z+d,f.a),this.head++,this.dirty=!0}this.last.set(e,f)}else h||this.last.set(e,f)}flush(){this.dirty&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.dirty=!1)}},w1=`
  attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
  varying float vAlpha; varying vec3 vColor; uniform float uScale;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    float dist = -mv.z;
    // fade puffs that drift into the lens instead of letting one sprite fill the screen
    vAlpha = aAlpha * smoothstep(1.2, 5.0, dist); vColor = aColor;
    gl_PointSize = min(aSize * uScale / max(0.1, dist), 700.0);
    gl_Position = projectionMatrix * mv; }`,T1=`
  uniform sampler2D uMap; varying float vAlpha; varying vec3 vColor;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vColor, t.a * vAlpha); if (gl_FragColor.a < 0.01) discard; }`,E1=`
  varying float vAlpha; varying vec3 vColor;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vColor * (1.0 + a), a * vAlpha); }`,ha=class{constructor(e,t,n=!1){this.max=t,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.color=new Float32Array(t*3),this.life=new Float32Array(t),this.maxLife=new Float32Array(t),this.grow=new Float32Array(t),this.a0=new Float32Array(t);let i=new dt;i.setAttribute("position",new pt(this.p,3).setUsage(ji)),i.setAttribute("aSize",new pt(this.size,1).setUsage(ji)),i.setAttribute("aAlpha",new pt(this.alpha,1).setUsage(ji)),i.setAttribute("aColor",new pt(this.color,3).setUsage(ji)),this.geo=i;let r=new At({uniforms:{uMap:{value:S0()},uScale:{value:600}},vertexShader:w1,fragmentShader:n?E1:T1,transparent:!0,depthWrite:!1,blending:n?qn:xs});this.points=new Ws(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5,e.add(this.points),this.head=0,this.drag=n?.6:1.6,this.gravity=n?-9.8:.6}emit(e,t,n,i,r,a,o,l,c,h,u,d,f=2){let p=this.head++%this.max;this.p.set([e,t,n],p*3),this.v.set([i,r,a],p*3),this.size[p]=o,this.life[p]=l,this.maxLife[p]=l,this.alpha[p]=c,this.a0[p]=c,this.grow[p]=f,this.color.set([h,u,d],p*3)}update(e,t){this.points.material.uniforms.uScale.value=t;let n=Math.exp(-this.drag*e);for(let r=0;r<this.max;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=e;let a=Math.max(0,this.life[r]/this.maxLife[r]);this.v[r*3]*=n,this.v[r*3+1]=this.v[r*3+1]*n+this.gravity*e,this.v[r*3+2]*=n,this.p[r*3]+=this.v[r*3]*e,this.p[r*3+1]+=this.v[r*3+1]*e,this.p[r*3+2]+=this.v[r*3+2]*e,this.size[r]+=this.grow[r]*e,this.alpha[r]=this.a0[r]*a*Math.min(1,(1-a)*8)}let i=this.geo.attributes;i.position.needsUpdate=i.aSize.needsUpdate=i.aAlpha.needsUpdate=i.aColor.needsUpdate=!0}},zh=class{constructor(e,t=6e3){this.count=t;let n=new Float32Array(t*6);this.seed=new Float32Array(t*3);for(let r=0;r<t;r++)this.seed[r*3]=Math.random(),this.seed[r*3+1]=Math.random(),this.seed[r*3+2]=Math.random();let i=new dt;i.setAttribute("position",new pt(n,3).setUsage(ji)),this.geo=i,this.pos=n,this.lines=new Vs(i,new fs({color:11188164,transparent:!0,opacity:.45,depthWrite:!1})),this.lines.frustumCulled=!1,e.add(this.lines),this.t=0}update(e,t,n){this.t+=e;let i=60,r=40,a=this.pos,o=this.seed;for(let l=0;l<this.count;l++){let c=(o[l*3+1]*r+this.t*(22+o[l*3+2]*6))%r,h=t.x+(((o[l*3]*997+0)*i*2-t.x)%(i*2)+i*2)%(i*2)-i,u=t.z+((o[l*3+2]*991*i*2-t.z)%(i*2)+i*2)%(i*2)-i,d=t.y+r/2-c,f=-n.x*.025,p=-n.z*.025;a[l*6]=h,a[l*6+1]=d,a[l*6+2]=u,a[l*6+3]=h+f,a[l*6+4]=d-.7,a[l*6+5]=u+p}this.geo.attributes.position.needsUpdate=!0}};var ts=(s,e,t)=>s<e?e:s>t?t:s,$o=(s,e,t,n,i)=>e>s?Math.min(e,s+t*i):Math.max(e,s-n*i),kh=class{constructor(e){this.settings=e,this.keys=new Set,this.raw={throttle:0,brake:0,steer:0,handbrake:0},this.analog=!1,this.handlers={},this.padPrev=[],this.lookBack=!1,this.pad=null,this.axisMoved=new Set,this.rumbleUntil=0,window.addEventListener("keydown",t=>{let n=t.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(n)&&t.preventDefault(),t.repeat||this.action(n),this.keys.add(n),this.analog=!1}),window.addEventListener("keyup",t=>this.keys.delete(t.code)),window.addEventListener("blur",()=>this.keys.clear())}on(e,t){this.handlers[e]=t}emit(e){this.handlers[e]&&this.handlers[e]()}action(e){let t={KeyE:"shiftUp",ShiftRight:"shiftUp",KeyQ:"shiftDown",ControlRight:"shiftDown",ShiftLeft:"shiftUp",ControlLeft:"shiftDown",KeyC:"camera",Escape:"pause",KeyP:"pit",KeyR:"reset",KeyF:"drs",KeyM:"mute",Tab:"tower",KeyH:"help",KeyV:"camera"};t[e]&&this.emit(t[e])}has(...e){return e.some(t=>this.keys.has(t))}pedal(e,t,n){if(t&&t.kind==="axis"){let r=e.axes[t.index];if(r==null||(r!==0&&this.axisMoved.add(t.index),!this.axisMoved.has(t.index)))return 0;let a=(r-t.rest)/(t.full-t.rest||1);return ts((a-.03)/.95,0,1)}let i=t&&t.kind==="button"?t.index:n;return e.buttons[i]?e.buttons[i].value:0}rumble(e,t,n){let i=this.pad&&this.pad.vibrationActuator;if(!i||!i.playEffect||this.settings.rumble===!1)return;let r=performance.now();r<this.rumbleUntil&&e<.6||(this.rumbleUntil=r+n*.8,i.playEffect("dual-rumble",{duration:n,strongMagnitude:ts(e,0,1),weakMagnitude:ts(t,0,1)}).catch(()=>{}))}update(e,t){let n=this.settings,i=navigator.getGamepads?navigator.getGamepads():[],r=i&&Array.from(i).find(h=>h&&h.connected),a=0,o=0,l=0,c=0;if(this.pad=r||null,r){let h=n.bindings||{},u=n.deadzone??.08,d=h.steer||{index:0,invert:!1},f=r.axes[d.index]||0;d.invert&&(f=-f),f=Math.abs(f)<u?0:Math.sign(f)*(Math.abs(f)-u)/(1-u);let p=this.pedal(r,h.throttle,7),x=this.pedal(r,h.brake,6);(Math.abs(f)>0||p>.02||x>.02)&&(this.analog=!0),this.analog&&(l=-Math.sign(f)*Math.pow(Math.abs(f),n.steerCurve??1.5)*(n.sensitivity||1),a=p,o=x,c=r.buttons[1]?.pressed?1:0);let m=(g,v)=>{let M=!!r.buttons[g]?.pressed;M&&!this.padPrev[g]&&this.emit(v),this.padPrev[g]=M};m(5,"shiftUp"),m(4,"shiftDown"),m(3,"camera"),m(9,"pause"),m(8,"reset"),m(2,"drs"),m(0,"pit"),this.lookBack=!!r.buttons[10]?.pressed}if(!this.analog){let h=this.has("KeyW","ArrowUp"),u=this.has("KeyS","ArrowDown"),d=this.has("KeyA","ArrowLeft"),f=this.has("KeyD","ArrowRight"),p=this.raw;a=$o(p.throttle,h?1:0,4.5,9,e),o=$o(p.brake,u?1:0,6,10,e);let x=(d?1:0)-(f?1:0),m=ts(6-t*.03,4,6)*(n.sensitivity||1),g=6;l=x===0?$o(p.steer,0,g,g,e):Math.sign(x)!==Math.sign(p.steer)&&p.steer!==0?$o(p.steer,x,g+m,g+m,e):$o(p.steer,x,m,m,e),c=this.has("Space")?1:0,this.lookBack=this.has("KeyB")}return this.raw={throttle:a,brake:o,steer:l,handbrake:c},this.raw}};function W0(s,e,t,n,i){let r=s.controls,a=s.p,o=s.speed,l=e.steer;if(n.steeringAid){let h=a.steerLock,u=Math.max(Math.abs(s.u),1),d=Math.atan2(s.v+a.a*s.r,u);i.thF=(i.thF??d)+(d-(i.thF??d))*Math.min(1,t*25);let f=.5*1.225,p=a.compound.mu*a.gripScale*9.81*(1+f*s.clA*o*o/(s.mass*9.81)),x=Math.atan(a.wb*p*1.05/Math.max(o*o,1)),m=ts(x+.069,.12*h,h),g=.05,v=ts((o-6)/4,0,1),M=Math.min(h,Math.max(m,i.thF+g))*v+h*(1-v),y=Math.max(-h,Math.min(-m,i.thF-g))*v-h*(1-v),w=l>=0?l*M:-l*y,b=Math.atan2(s.v,u),_=1-ts(Math.abs(e.steer)/.3,0,1),S=o>6&&Math.abs(b)>.05?ts(i.thF*.75,-h*.6,h*.6):0;i.cs=(i.cs||0)+(S*_-(i.cs||0))*Math.min(1,t*12),w+=i.cs,l=w/h,r.counter=o>6&&Math.abs(b)>.05&&Math.abs(e.steer)>.25&&Math.sign(e.steer)===Math.sign(b)}else{let h=Math.atan2(s.v,Math.max(Math.abs(s.u),1));r.counter=o>6&&Math.abs(e.steer)>.25&&Math.sign(e.steer)===Math.sign(h)}r.steer=ts(l,-1,1);let c=n.autoGears;s.gear===-1?(r.throttle=e.brake,r.brake=e.throttle,e.throttle>.3&&o<1.5&&(s.gear=1)):(r.throttle=e.throttle,r.brake=e.brake,c&&o<.8&&e.brake>.6&&e.throttle<.05?(i.reverseHold=(i.reverseHold||0)+t,i.reverseHold>.6&&(s.gear=-1,s.shiftTimer=0,i.reverseHold=0)):i.reverseHold=0),r.handbrake=e.handbrake,c&&s.gear!==-1&&s.autoGearbox(t),!s.drsAvailable||r.brake>.05?s.drsOpen=!1:n.autoDrs&&r.throttle>.8&&(s.drsOpen=!0)}var Hh=["chase","far","bonnet","cockpit","tv"],A1={chase:"Chase",far:"Far chase",bonnet:"Bonnet",cockpit:"Cockpit",tv:"TV"},ns=(s,e,t,n)=>s+(e-s)*(1-Math.exp(-t*n));function X0(s,e,t,n){let i=e-s;for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return s+i*(1-Math.exp(-t*n))}var Gh=class{constructor(e,t){this.track=e,this.settings=t,this.camera=new $t(t.fov||62,1,.08,24e3),this.mode=Hh.includes(t.camera)?t.camera:"chase",this.pos=new U,this.look=new U,this.yaw=0,this.init=!1,this.shakeT=0,this.tv=[];for(let n=0;n<e.length;n+=170){let i=e.wrap(Math.round(n/e.ds)),r=e.curv[i]>0?-1:1,a=r>0?e.barL[i]:e.barR[i],o=e.pointAt(n,r*(a+6));this.tv.push({s:n,pos:new U(o.x,o.y+4.5+Math.random()*3,o.z)})}}get name(){return A1[this.mode]}next(){return this.mode=Hh[(Hh.indexOf(this.mode)+1)%Hh.length],this.init=!1,this.mode}update(e,t,n,i,r={}){let a=this.camera,o=Math.sin(n.yaw),l=Math.cos(n.yaw),c=t.speed,h=r.lookBack?Math.PI:0,u=this.settings.fov||62,d=(this.settings.shake??.6)*(Math.min(1,c/80)*.02+Math.abs(t.susp.bump)*.05);this.shakeT+=e*30;let f=p=>Math.sin(this.shakeT*(1.3+p)+p*7)*d;if(this.mode==="chase"||this.mode==="far"){let p=this.mode==="far",x=p?9.5:6.2,m=p?3:2,g=c>3?Math.atan2(t.vx,t.vz):n.yaw,v=X0(n.yaw,g,1,1)*.35+n.yaw*.65;this.init||(this.yaw=n.yaw,this.init=!0,this.pos.set(n.x-o*x,n.y+m,n.z-l*x)),this.yaw=X0(this.yaw,v+h,7.5,e);let M=x+Math.min(1.2,c*.012),y=new U(n.x-Math.sin(this.yaw)*M,n.y+m+t.susp.heave,n.z-Math.cos(this.yaw)*M);this.pos.x=ns(this.pos.x,y.x,18,e),this.pos.z=ns(this.pos.z,y.z,18,e),this.pos.y=ns(this.pos.y,y.y,6,e);let w=(r.groundAt?r.groundAt(this.pos.x,this.pos.z):n.y)+.6;this.pos.y<w&&(this.pos.y=w),this.look.set(n.x+Math.sin(this.yaw)*4,n.y+.9,n.z+Math.cos(this.yaw)*4),a.position.copy(this.pos),a.position.y+=f(1),a.position.x+=f(2)*.5,a.lookAt(this.look),a.fov=ns(a.fov,u+Math.min(14,c*.11),3,e)}else if(this.mode==="bonnet"||this.mode==="cockpit"){let p=this.mode==="cockpit",x=p?new U(.36,1.02*(t.car.dims.height/1.2),-.25):new U(0,t.car.dims.height*.82,i.bounds.zF-1.2);p&&(x.x+=-t.gLat*.035,x.z+=-t.gLong*.03,x.y+=-Math.abs(t.gLong)*.01),i.body.updateMatrixWorld();let m=x.clone().applyMatrix4(i.body.children[0].matrixWorld);a.position.copy(m);let g=new U(x.x*.2,x.y-(p?.25:.4),x.z+30*(h?-1:1)).applyMatrix4(i.body.children[0].matrixWorld);a.lookAt(g),a.position.y+=f(3)*.6,a.fov=ns(a.fov,(p?u+6:u)+Math.min(8,c*.06),3,e)}else{let p=t.q.s,x=this.tv[0],m=1/0;for(let v of this.tv){let M=v.s-p,y=this.track.length;M<-y/2&&(M+=y),M>y/2&&(M-=y);let w=M>-60&&M<120?Math.abs(M-30):1e9;w<m&&(m=w,x=v)}this.tvCam!==x&&(this.tvCam=x,a.position.copy(x.pos)),this.look.set(ns(this.look.x,n.x,10,e),ns(this.look.y,n.y+.6,10,e),ns(this.look.z,n.z,10,e)),this.init||(this.look.set(n.x,n.y,n.z),this.init=!0),a.lookAt(this.look);let g=a.position.distanceTo(this.look);a.fov=ns(a.fov,di.clamp(2*Math.atan(7/g)*180/Math.PI,8,60),4,e)}a.updateProjectionMatrix()}};var Vh=class{constructor(e){this.settings=e,this.ctx=null,this.muted=!1}start(e){if(this.ctx){this.ctx.resume();return}let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let n=this.ctx=new t;this.master=n.createGain(),this.master.gain.value=this.settings.volume??.8;let i=n.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,this.master.connect(i),i.connect(n.destination),this.noise=this.makeNoise(),this.engine=this.makeEngine(e,this.settings.engineVolume??.9),this.rival=this.makeEngine(e,0),this.squeal=this.noiseVoice("bandpass",950,9,0),this.squeal2=this.noiseVoice("bandpass",1500,12,0),this.wind=this.noiseVoice("lowpass",500,.7,0),this.gravel=this.noiseVoice("lowpass",1400,.8,0);let r=n.createOscillator();r.type="square",r.frequency.value=38;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=160,this.kerbGain=n.createGain(),this.kerbGain.gain.value=0,r.connect(a),a.connect(this.kerbGain),this.kerbGain.connect(this.master),r.start(),this.kerbOsc=r}makeNoise(){let e=this.ctx,t=e.sampleRate*2,n=e.createBuffer(1,t,e.sampleRate),i=n.getChannelData(0);for(let r=0;r<t;r++)i[r]=Math.random()*2-1;return n}noiseVoice(e,t,n,i){let r=this.ctx,a=r.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=r.createBiquadFilter();o.type=e,o.frequency.value=t,o.Q.value=n;let l=r.createGain();return l.gain.value=i,a.connect(o),o.connect(l),l.connect(this.master),a.start(),{src:a,f:o,g:l}}makeEngine(e,t){let n=this.ctx,i=e.engine.type==="ev",r=n.createGain();r.gain.value=0;let a=n.createStereoPanner?n.createStereoPanner():null,o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=1200,o.Q.value=.8;let l=n.createWaveShaper(),c=new Float32Array(1024);for(let x=0;x<1024;x++){let m=x/512-1;c[x]=Math.tanh(m*(i?1.2:2.6))}l.curve=c;let h=[],u=i?[["sine",1,.5],["triangle",2,.18],["sine",3.01,.08]]:[["sawtooth",1,.45],["square",.5,.35],["sawtooth",2.003,.18],["triangle",4.01,.08]];for(let[x,m,g]of u){let v=n.createOscillator();v.type=x;let M=n.createGain();M.gain.value=g,v.connect(M),M.connect(l),v.start(),h.push({o:v,mult:m})}let d=n.createBufferSource();d.buffer=this.noise,d.loop=!0;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=600,f.Q.value=1.2;let p=n.createGain();return p.gain.value=0,d.connect(f),f.connect(p),p.connect(o),d.start(),l.connect(o),o.connect(r),a?(r.connect(a),a.connect(this.master)):r.connect(this.master),{out:r,lp:o,oscs:h,ng:p,nf:f,pan:a,vol:t,ev:i,cyl:e.engine.cylinders||6}}setEngine(e,t,n,i,r){let a=this.ctx.currentTime,o=e.ev?Math.max(20,t/60*3.2):Math.max(25,t/60*(e.cyl/2)*.5);for(let{o:c,mult:h}of e.oscs)c.frequency.setTargetAtTime(o*h,a,.012);e.lp.frequency.setTargetAtTime((e.ev?900:500)+n*(e.ev?2600:4200)+t*.12,a,.04),e.ng.gain.setTargetAtTime(e.ev?.02:.05+n*.25,a,.05),e.nf.frequency.setTargetAtTime(300+t*.18,a,.05);let l=i&&Math.random()<.5?.35:1;e.out.gain.setTargetAtTime(r*(.35+n*.65)*l,a,.03)}update(e,t,n,i){if(!this.ctx||this.ctx.state!=="running")return;let r=t,a=this.ctx.currentTime,o=this.muted?0:1;this.master.gain.setTargetAtTime((this.settings.volume??.8)*o,a,.05),this.setEngine(this.engine,r.rpm,r.controls.throttle,r.limiter>0,(this.settings.engineVolume??.9)*.5);let l=0,c=0,h=0;for(let f of r.wheels){let p=Math.max(0,f.slip-.85)*Math.min(1,f.fz/3e3);l=Math.max(l,p),f.surface===1&&(c+=.25),(f.surface===3||f.surface===2)&&(h+=.25)}let u=this.settings.sfxVolume??.8,d=Math.min(.5,l*.6)*(r.speed>3?1:0)*u;if(this.squeal.g.gain.setTargetAtTime(d,a,.04),this.squeal2.g.gain.setTargetAtTime(d*.35,a,.04),this.squeal.f.frequency.setTargetAtTime(800+l*300,a,.05),this.wind.g.gain.setTargetAtTime(Math.min(.35,r.speed*r.speed*4e-5)*u,a,.1),this.wind.f.frequency.setTargetAtTime(300+r.speed*8,a,.1),this.kerbGain.gain.setTargetAtTime(c*Math.min(1,r.speed/15)*.25*u,a,.03),this.kerbOsc.frequency.setTargetAtTime(20+r.speed*.9,a,.05),this.gravel.g.gain.setTargetAtTime(h*Math.min(1,r.speed/10)*.4*u,a,.05),n){let f=n.x-i.x,p=n.z-i.z,x=Math.hypot(f,p),m=Math.max(0,1-x/90)**2*.35*(this.settings.engineVolume??.9);this.setEngine(this.rival,n.rpm,n.controls.throttle,n.limiter>0,m),this.rival.pan&&this.rival.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,(f*Math.cos(i.yaw)-p*Math.sin(i.yaw))/Math.max(x,1))),a,.05)}else this.rival.out.gain.setTargetAtTime(0,a,.1)}oneShot(e,t=1){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,r=this.settings.sfxVolume??.8;if(e==="beep"||e==="go"){let c=n.createOscillator(),h=n.createGain();c.type="sine",c.frequency.value=e==="go"?1320:880,h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(.25*r,i+.01),h.gain.exponentialRampToValueAtTime(1e-4,i+(e==="go"?.6:.25)),c.connect(h),h.connect(this.master),c.start(i),c.stop(i+.7);return}let a=n.createBufferSource();a.buffer=this.noise;let o=n.createBiquadFilter(),l=n.createGain();e==="impact"?(o.type="lowpass",o.frequency.value=500+t*40,l.gain.setValueAtTime(Math.min(1,.15+t*.05)*r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.35)):e==="pop"?(o.type="bandpass",o.frequency.value=180+Math.random()*120,o.Q.value=2,l.gain.setValueAtTime(.35*r*t,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.08)):e==="shift"&&(o.type="highpass",o.frequency.value=1800,l.gain.setValueAtTime(.05*r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.05)),a.connect(o),o.connect(l),l.connect(this.master),a.start(i,Math.random()),a.stop(i+.5)}toggleMute(){return this.muted=!this.muted,this.muted}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var is=(s,e)=>s.querySelector(e);function xt(s,e){s._t!==e&&(s._t=e,s.textContent=e)}function un(s,e){s._c!==e&&(s._c=e,s.className=e)}function R1(s,e,t){let n=s-e;return n<-t*2?"#3a7bff":n<-t?"#38c6ff":n<=t?"#38e07b":n<=t*2?"#ffb02e":"#ff3b2f"}var Wh=class{constructor(e,t,n){this.root=e,this.race=t,this.track=t.track,this.settings=n,this.t=0,this.slow=0,e.innerHTML=`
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
      <div id="fps" class="fps"></div>`,this.el={};for(let o of["lapCount","lapLabel","towerList","lapTime","delta","s0","s1","s2","lastLap","bestLap","flag","feed","startLights","banner","hint","compound","aDf","aBal","aBalT","aRide","aDrag","aTow","gLat","gLong","shift","speed","unit","gear","rpmFill","rpmRed","rpm","drs","abs","tc","pitLim","fuel","bb","camName","pen","dmg","fps","posBig"])this.el[o]=is(e,"#"+o);for(let o=0;o<4;o++)this.el["tf"+o]=is(e,"#tf"+o),this.el["tt"+o]=is(e,"#tt"+o),this.el["tw"+o]=is(e,"#tw"+o);this.el.bt0=is(e,"#bt0"),this.el.bt1=is(e,"#bt1"),this.shiftLeds=Array.from(this.el.shift.children),this.lightCols=Array.from(this.el.startLights.children),this.map=is(e,"#minimap"),this.g=is(e,"#gcanvas"),this.gTrail=[],this.msgSeen=0,this.bannerT=0,this.buildMap();let i=t.player.vehicle,r=i.p.engine.redline,a=i.p.engine.limiter;this.el.rpmRed.style.left=r/(a+300)*100+"%",xt(this.el.unit,n.units==="mph"?"MPH":"KM/H"),this.towerRows=[],t.timeTrial&&is(e,"#tower").classList.add("hidden")}buildMap(){let e=this.track,t=this.map,n=t.width,i=e.bounds,r=14,a=(n-r*2)/i.size;this.mx=u=>r+(i.cx-u)*a+(n-r*2)/2,this.mz=u=>r+(i.cz-u)*a+(n-r*2)/2;let o=document.createElement("canvas");o.width=n,o.height=n;let l=o.getContext("2d");l.lineJoin="round",l.lineCap="round";let c=u=>{l.beginPath();for(let d=0;d<=e.N;d+=2){let f=d%e.N,p=e.px[f]+e.nx[f]*u,x=e.pz[f]+e.nz[f]*u;d===0?l.moveTo(this.mx(p),this.mz(x)):l.lineTo(this.mx(p),this.mz(x))}l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=9,c(0),l.stroke(),l.strokeStyle="rgba(235,240,245,0.85)",l.lineWidth=4.5,c(0),l.stroke(),l.strokeStyle="#2ee6c5",l.lineWidth=4.5;for(let u of e.drsZones){l.beginPath();let d=Math.round(u.start/e.ds),f=Math.round((u.end-u.start+e.length)%e.length/e.ds);for(let p=0;p<=f;p+=2){let x=e.wrap(d+p),m=this.mx(e.px[x]),g=this.mz(e.pz[x]);p?l.lineTo(m,g):l.moveTo(m,g)}l.stroke()}let h=0;l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.moveTo(this.mx(e.px[h]+e.nx[h]*14),this.mz(e.pz[h]+e.nz[h]*14)),l.lineTo(this.mx(e.px[h]-e.nx[h]*14),this.mz(e.pz[h]-e.nz[h]*14)),l.stroke(),this.mapBg=o}drawMap(){let e=this.map,t=e.getContext("2d"),n=this.race,i=this.track;t.clearRect(0,0,e.width,e.height),t.drawImage(this.mapBg,0,0);for(let l=0;l<3;l++){if(n.sectorYellow[l]<=0)continue;t.strokeStyle="#ffd23f",t.lineWidth=4.5,t.beginPath();let c=Math.round(i.sectors[l]/i.ds),h=Math.round((l<2?i.sectors[l+1]:i.length)/i.ds);for(let u=c;u<=h;u+=2){let d=i.wrap(u),f=this.mx(i.px[d]),p=this.mz(i.pz[d]);u===c?t.moveTo(f,p):t.lineTo(f,p)}t.stroke()}for(let l of n.entries){if(l.isPlayer)continue;let c=l.vehicle;t.fillStyle=l.color,t.strokeStyle="rgba(0,0,0,0.8)",t.lineWidth=1.5,t.beginPath(),t.arc(this.mx(c.x),this.mz(c.z),3.6,0,Math.PI*2),t.fill(),t.stroke()}let r=n.player.vehicle,a=this.mx(r.x),o=this.mz(r.z);t.save(),t.translate(a,o),t.rotate(-r.yaw),t.fillStyle="#ff3b2f",t.strokeStyle="#fff",t.lineWidth=1.5,t.beginPath(),t.moveTo(0,-7),t.lineTo(5,5),t.lineTo(-5,5),t.closePath(),t.fill(),t.stroke(),t.restore()}drawG(e){let t=this.g,n=t.getContext("2d"),i=t.width,r=i/2-6;n.clearRect(0,0,i,i),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=1;for(let l of[1,2,3])n.beginPath(),n.arc(i/2,i/2,r*l/3,0,Math.PI*2),n.stroke();n.beginPath(),n.moveTo(i/2,4),n.lineTo(i/2,i-4),n.moveTo(4,i/2),n.lineTo(i-4,i/2),n.stroke();let a=i/2+Math.max(-3,Math.min(3,e.gLat))/3*r,o=i/2+Math.max(-3,Math.min(3,e.gLong))/3*r;this.gTrail.push([a,o]),this.gTrail.length>40&&this.gTrail.shift(),n.strokeStyle="rgba(46,230,197,0.35)",n.lineWidth=2,n.beginPath(),this.gTrail.forEach(([l,c],h)=>h?n.lineTo(l,c):n.moveTo(l,c)),n.stroke(),n.fillStyle="#2ee6c5",n.beginPath(),n.arc(a,o,5,0,Math.PI*2),n.fill()}delta(e){let t=e.bestTelemetry;if(!t||t.length<3)return null;let n=e.dist-(e.nextLine-this.track.length);if(n<0)return null;let i=Math.min(t.length-2,Math.max(0,Math.floor(n/10)));for(;i>0&&t[i][0]>n;)i--;for(;i<t.length-2&&t[i+1][0]<=n;)i++;let r=t[i],a=t[i+1],o=Math.max(0,Math.min(1,(n-r[0])/Math.max(1,a[0]-r[0]))),l=r[4]+(a[4]-r[4])*o;return this.race.time-e.lapStart-l}showBanner(e,t="",n=2.2){this.el.banner.innerHTML=e,un(this.el.banner,"banner show "+t),this.bannerT=n}update(e,t={}){let n=this.race,i=n.player,r=i.vehicle,a=this.settings;this.t+=e;let o=Math.round(s0(r.speed,a.units));xt(this.el.speed,String(o));let l=r.shiftTimer>0?r.targetGear:r.gear;xt(this.el.gear,l===-1?"R":l===0?"N":String(l));let c=r.p.engine,h=c.limiter+300;this.el.rpmFill.style.transform=`scaleX(${Math.min(1,r.rpm/h).toFixed(3)})`;let u=c.redline*(r.p.ev?.9:.8),d=(r.rpm-u)/(c.redline-u),f=r.p.ev?0:Math.round(Math.max(0,Math.min(1,d))*12),p=d>=1&&Math.floor(this.t*14)%2===0;this.shiftLeds.forEach((S,A)=>un(S,p?"on blue":A<f?A<4?"on green":A<8?"on red":"on blue":"")),un(this.el.gear,"gear"+(d>=1&&!r.p.ev?" shift":""));let x=n.phase==="green"||n.phase==="chequered"?Math.max(0,n.time-i.lapStart):0;if(xt(this.el.lapTime,i.finished?kn(i.lastLap):kn(x)),this.drawG(r),this.bannerT>0&&(this.bannerT-=e,this.bannerT<=0&&un(this.el.banner,"banner")),n.phase==="lights"||n.phase==="grid"?(un(this.el.startLights,"start-lights show"),this.lightCols.forEach((S,A)=>un(S,"sl-col"+(A<n.lights?" on":"")))):this.el.startLights._c==="start-lights show"&&(this.lightCols.forEach(S=>un(S,"sl-col")),this.lightsHide=(this.lightsHide||0)+e,this.lightsHide>.9&&(un(this.el.startLights,"start-lights"),this.lightsHide=0)),this.slow-=e,this.slow>0)return;this.slow=1/12,xt(this.el.rpm,String(Math.round(r.rpm/10)*10)),n.timeTrial?(xt(this.el.lapLabel,"LAP"),xt(this.el.lapCount,String(Math.max(1,i.lap+1)))):xt(this.el.lapCount,`${Math.min(n.laps,i.lap+1)}/${n.laps}`);let m=this.delta(i);m==null||n.phase!=="green"?(xt(this.el.delta,"--"),un(this.el.delta,"delta")):(xt(this.el.delta,(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2)),un(this.el.delta,"delta "+(m>=0?"slower":"faster")+(i.lapValid?"":" invalid")));for(let S=0;S<3;S++){let A=i.sectorColors&&(S<i.sector||i.sector===0&&i.lap>0&&n.time-i.lapStart<4);un(this.el["s"+S],A?i.sectorColors[S]||"yellow":S===i.sector?"live":"")}xt(this.el.lastLap,i.lastLap!=null?kn(i.lastLap):"--"),xt(this.el.bestLap,i.bestLap!=null?kn(i.bestLap):"--"),n.timeTrial?this.el.posBig.innerHTML=`<b>${i.lapValid?"VALID":"INVALID"}</b>`:this.el.posBig.innerHTML=`<b>P${i.position}</b><span>/${n.entries.length}</span>`,n.timeTrial||this.updateTower();let g="",v="flag";n.phase==="chequered"||i.finished?(g="CHEQUERED FLAG",v+=" show chequered"):i.yellow?(g="YELLOW \u2014 NO OVERTAKING",v+=" show yellow"):i.blue?(g="BLUE FLAG",v+=" show blue"):i.bwFlag&&n.wallTime-i.bwFlag<6?(g="TRACK LIMITS \u2014 FINAL WARNING",v+=" show bw"):i.pitState?(g=i.pitState==="stopped"?`PIT STOP ${Math.max(0,i.pitTimer).toFixed(1)}s`:"PIT LANE \u2014 80 KM/H",v+=" show pit"):i.pitRequested?(g="BOX THIS LAP",v+=" show pit"):n.phase==="grid"&&(g="FORMATION COMPLETE",v+=" show info"),xt(this.el.flag,g),un(this.el.flag,v),this.updateFeed();let M=r.p.compound;xt(this.el.compound,M.name[0]),this.el.compound.style.background=M.color,r.wheels.forEach((S,A)=>{this.el["tf"+A].style.background=R1(S.temp,M.tOpt,M.window),this.el["tf"+A].style.transform=`scaleY(${(1-S.wear*.9).toFixed(3)})`,xt(this.el["tt"+A],Math.round(S.temp)+"\xB0"),xt(this.el["tw"+A],Math.round((1-S.wear)*100)+"%")});for(let S=0;S<2;S++){let A=r.brakeTemp[S];xt(this.el["bt"+S],Math.round(A)+"\xB0"),this.el["bt"+S].style.color=A>780?"#ff3b2f":A>600?"#ffb02e":A<150?"#38c6ff":"#e8ecef"}let y=(r.downforceF+r.downforceR)/9.81;xt(this.el.aDf,`${Math.round(y)} kg`);let w=r.downforceF/Math.max(1,r.downforceF+r.downforceR);if(this.el.aBal.style.left=(w*100).toFixed(1)+"%",xt(this.el.aBalT,`F ${(w*100).toFixed(1)}%`),xt(this.el.aRide,`RH ${Math.round(r.rideHF*1e3)}/${Math.round(r.rideHR*1e3)} mm`),xt(this.el.aDrag,`${(r.drag/1e3).toFixed(2)} kN`),xt(this.el.aTow,`${Math.round(r.tow*100)}%`),xt(this.el.gLat,`LAT ${Math.abs(r.gLat).toFixed(2)}g`),xt(this.el.gLong,`LON ${r.gLong.toFixed(2)}g`),un(this.el.drs,"tag"+(r.drsOpen?" active":r.drsAvailable?" ready":i.drsEligible&&n.drsEnabled?" armed":"")),un(this.el.abs,"tag"+(r.opts.abs?r.absActive?" active-y":"":" off")),un(this.el.tc,"tag"+(!r.opts.tc&&!r.opts.esc?" off":r.tcActive||r.escActive?" active-y":"")),un(this.el.pitLim,"tag"+(i.pitState?" active-y":" hidden")),n.rules.fuel&&r.p.fuel0>0){let S=i.lap>0?(r.p.fuel0-r.fuel)/i.lap:null;xt(this.el.fuel,`${(r.fuel/.74).toFixed(1)} L${S>.05?` \xB7 ${(r.fuel/S).toFixed(1)} laps`:""}`)}else xt(this.el.fuel,"OFF");xt(this.el.bb,`${Math.round(r.p.bias*100)}%`),xt(this.el.camName,t.camera||""),xt(this.el.pen,i.penalties?`+${i.penalties}s PEN`:i.warnings?`TL ${Math.min(i.warnings,3)}/3`:"");let b=r.totalDamage();xt(this.el.dmg,b>.03?`DMG ${Math.round(b*100)}%`:""),xt(this.el.fps,a.showFps&&t.fps?`${t.fps} FPS \xB7 ${t.quality||""} ${t.res||100}%`:""),this.drawMap();let _="";n.phase==="grid"||n.phase==="lights"?_="Hold <kbd>S</kbd> brake + <kbd>W</kbd> throttle \xB7 release the brake when the lights go out":i.offExcursion&&(_="Four wheels off \u2014 rejoin safely"),this.el.hint._h!==_&&(this.el.hint._h=_,this.el.hint.innerHTML=_)}updateTower(){let e=this.race,t=this.el.towerList,n=e.order||e.entries;for(;this.towerRows.length<n.length;){let i=document.createElement("li");i.innerHTML='<span class="tw-pos"></span><i class="tw-col"></i><span class="tw-code"></span><span class="tw-tyre"></span><span class="tw-gap"></span>',t.appendChild(i),this.towerRows.push({li:i,p:i.children[0],c:i.children[1],code:i.children[2],tyre:i.children[3],gap:i.children[4]})}n.forEach((i,r)=>{let a=this.towerRows[r];xt(a.p,String(r+1)),a.c.style.background=i.color,xt(a.code,i.code);let o=Zn[i.compound];xt(a.tyre,o?o.name[0]:""),a.tyre._col!==i.compound&&(a.tyre._col=i.compound,a.tyre.style.borderColor=o?o.color:"#fff",a.tyre.style.color=o?o.color:"#fff");let l;if(r===0)l=i.finished?"FIN":"LEADER";else if(i.pitState)l="PIT";else{let c=n[r-1];c.lap>i.lap+(c.dist-i.dist>this.track.length?1:0)&&c.dist-i.dist>this.track.length?l="+1 LAP":l="+"+e.gapBetween(c,i).toFixed(1)}i.finished&&r>0&&(l=i.dnfTime?"DNF":"FIN"),xt(a.gap,l),un(a.li,(i.isPlayer?"me":"")+(e.bestLap&&e.bestLap.entry===i?" fl":"")+(i.penalties?" pen":""))})}updateFeed(){let e=this.race.messages,t=this.race.wallTime,i=e.filter(r=>t-r.t<6).slice(-4).map(r=>`<div class="msg ${r.type}">${r.text}</div>`).join("");this.el.feed._h!==i&&(this.el.feed._h=i,this.el.feed.innerHTML=i)}};var C1=typeof location<"u"&&/^https?:$/.test(location.protocol)&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);function Jo(s){return C1?s==="index"?"./":s:`${s}.html`}for(let s of document.querySelectorAll("a[data-page]"))s.setAttribute("href",Jo(s.dataset.page));var Nf=!1,Zh=!1,P1=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),ar=s=>(s&&performance.mark(`world: ${s}`),globalThis.scheduler?.yield?scheduler.yield():new Promise(e=>setTimeout(e,0))),fa=(s,e,t)=>s<e?e:s>t?t:s,I1=document.getElementById("loadBar"),J0=document.getElementById("loadText");async function ws(s,e){performance.mark(`load: ${s}`),J0.textContent=s,I1.style.transform=`scaleX(${e})`,await P1()}var Ts=ia(),Bt=Ts.settings,An=Ts.event,Dn=An.mode,j0=An.trackId,jo=Dn==="championship"?Ts.championship:null;if(Dn==="championship"){if(!jo||jo.round>=jo.tracks.length)throw location.href=Jo("events"),new Error("no championship");j0=jo.tracks[jo.round]}var ua=zd(j0),mi=uh(Ts.garage.carId),L1=Ts.garage.colors[mi.id]||{body:mi.color,accent:mi.accent},ga=i0(),$h=An.time==="auto"||!ys[An.time]?ua.defaultTime:An.time,gi=En[An.weather]?An.weather:"dry",Es=An.laps,Jh={...An.rules};Dn==="sprint"&&(Es=Math.min(Es,3));Dn==="endurance"&&(Es=Math.max(Es,10),Jh.tyreWear=!0,Jh.fuel=!0);Dn==="championship"&&(Es=ua.laps);gi==="rain"&&ga.compound!=="wet"&&(ga.compound="wet");var Q0={mode:Dn==="championship"?"grandprix":Dn,laps:Es,rules:Jh,weather:gi,time:$h,assists:{abs:Bt.abs,tc:Bt.tc,esc:Bt.stability!==!1},profile:Ts.profile,car:mi,setup:ga,colors:L1,opponents:Dn==="timetrial"?0:An.opponents,difficulty:An.difficulty,startPos:Dn==="championship"?"back":An.startPos,aiPace:An.aiPace||0,catchup:An.catchup||"off",handling:Bt.handling||"simulation",pitCompound:null},Rt,Le,at,or,Lt,Zt,Gn,lr,cr=new Map,Qo,xa,hr,va,da,fi=null,pa=null,pi=!1,Df=!1,Ii=!1,q0=!1,ma=0,D1={};async function N1(){document.getElementById("evTitle").textContent=`${ua.name} \xB7 ${dh[Dn].name}`,document.getElementById("evSub").textContent=`${mi.name} \xB7 ${Es} lap${Es>1?"s":""} \xB7 ${En[gi].name} \xB7 ${ys[$h].name}`,await ws("Surveying circuit\u2026",.1),Rt=new fh(ua),await ws("Gridding cars\u2026",.22),Le=new _h(Rt,Q0);for(let a of Le.entries)a.posHist=[a.position],a._lapSeen=0;await ws("Lighting the scene\u2026",.35);let s=document.getElementById("scene");at=new Ih(s,{...Bt,time:$h,weather:gi,theme:ua.theme});let e=at.night,t=En[gi].wet>0;await ws("Building terrain, barriers and grandstands\u2026",.5);let n=at.qualityName;or=await N0(at.scene,Rt,{theme:ua.theme,night:e,wet:t,quality:n,pause:ar}),await ws("Preparing cars\u2026",.7),await Pf(Le.entries.map(a=>a.car.id));for(let a of Le.entries){let o=Oh(a.car,{body:a.color,accent:a.accent},a.number,{rearWing:a.setup.rearWing,headlight:a.isPlayer&&(e||t)});o.root.rotation.order="YXZ",at.scene.add(o.root),cr.set(a,o)}await ws("Particles, skid marks and weather\u2026",.82);let i=Bt.particles!==!1;Qo=new Bh(at.scene,n==="low"?1500:4e3),xa=new ha(at.scene,i?900:120),hr=new ha(at.scene,i?400:80,!0),va=t?new ha(at.scene,i?1400:200):null,da=t?new zh(at.scene,n==="low"?2500:n==="medium"?4e3:6e3):null,da&&e&&(da.lines.material.color.setHex(4871526),da.lines.material.opacity=.35),eg(),Dn==="timetrial"&&Jh.ghost&&U1(),await ws("Calibrating controls\u2026",.94),Lt=new Gh(Rt,Bt),Zt=new kh(Bt),Gn=new Vh(Bt),lr=new Wh(document.getElementById("hud"),Le,Bt),B1(),Y0(),window.addEventListener("resize",Y0),Lt.update(.016,Le.player.vehicle,Ff(Le.player),cr.get(Le.player),{}),tg(0),at.applyEnv(),await ar("controls"),await F1(),window.__hr={race:Le,track:Rt,env:at,world:or,rig:Lt,models:cr,hud:lr,audio:Gn,input:Zt,settings:Bt,fx:{skids:Qo,smoke:xa,sparks:hr,spray:va},buildCar:Oh,loadCarModels:Pf,tick:(a,o=1/60)=>{for(let l=0;l<a;l+=o)rg(o)},sim:(a,o=1/60,l)=>{for(let c=0;c<a;c+=o)sg(o),l&&l(c)}},await ws("Ready",1),document.getElementById("loading").classList.add("done");let r=document.getElementById("btnStart");r.disabled=!1,r.innerHTML='Go to the grid <span class="arrow">\u2192</span>',Nf=!0,Zh=!0}async function F1(){let s=[];at.scene.traverse(o=>{o.visible||(s.push(o),o.visible=!0)});let e=[...cr.values()].find(o=>o!==cr.get(Le.player));e&&(e.mats.paint.transparent=!0,e.mats.paint.opacity=.55);let t=at.renderer,n=t.getRenderTarget();at.composer&&t.setRenderTarget(at.composer.readBuffer);let i;try{i=t.compileAsync(at.scene,Lt.camera)}catch{t.compile(at.scene,Lt.camera)}t.setRenderTarget(n);try{await i}catch{}await ar("shaders");let r=new Set;at.scene.traverse(o=>{for(let l of[].concat(o.material||[]))for(let c of["map","normalMap","roughnessMap","emissiveMap","alphaMap","metalnessMap"])l[c]?.isTexture&&r.add(l[c])});let a=0;for(let o of r)at.renderer.initTexture(o),++a%3===0&&await ar();if(await ar("textures"),at.composer){t.setRenderTarget(at.composer.readBuffer);let o=[];at.scene.traverse(u=>{(u.isMesh||u.isPoints||u.isLine)&&u.visible&&o.push(u)});let l=u=>u.geometry?.attributes?.position?.count||1,c=o.reduce((u,d)=>u+l(d),0),h=4;for(let u of o)u.visible=!1;t.render(at.scene,Lt.camera),t.setRenderTarget(n),await ar("render set-up"),t.setRenderTarget(at.composer.readBuffer);for(let u=0,d=0;u<h&&d<o.length;u++){let f=0,p=d;for(;p<o.length&&(f<c/h||u===h-1);)f+=l(o[p++]);for(let x=0;x<o.length;x++)o[x].visible=x>=d&&x<p;t.render(at.scene,Lt.camera),d=p,t.setRenderTarget(n),await ar(`scene slice ${u}`),t.setRenderTarget(at.composer.readBuffer)}for(let u of o)u.visible=!0;t.setRenderTarget(n)}at.render(Lt.camera,{}),e&&(e.mats.paint.transparent=!1,e.mats.paint.opacity=1);for(let o of s)o.visible=!1}function Y0(){Zh=!0;let s=window.innerWidth,e=window.innerHeight;at.resize(s,e,Lt.camera)}function Ff(s){let e=s.vehicle,t=s.prev||e,n=Le.alpha,i=e.yaw-t.yaw;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),{x:t.x+(e.x-t.x)*n,y:t.y+(e.y-t.y)*n,z:t.z+(e.z-t.z)*n,yaw:t.yaw+i*n}}function eg(){if(Bt.racingLine==="off")return;let s=Rt.N,e=xh(Rt,Le.player.vehicle,.97),t=[],n=[],i=[],r=.45;for(let o=0;o<=s;o++){let l=o%s,c=(l+1)%s,h=Rt.lineX[c]-Rt.lineX[l],u=Rt.lineZ[c]-Rt.lineZ[l],d=Math.hypot(h,u)||1,f=u/d*r,p=-h/d*r,x=Rt.py[l]+.045;t.push(Rt.lineX[l]+f,x,Rt.lineZ[l]+p,Rt.lineX[l]-f,x,Rt.lineZ[l]-p);let m=e[(l+8)%s],g=e[l],v=m<g-.4,M=Bt.racingLine==="full"&&Math.abs(Rt.lineCurv[l])>.012&&!v,y;if(v?y=[1,.16,.12,.75]:M?y=[1,.78,.15,.6]:y=Bt.racingLine==="full"?[.2,.9,.45,.45]:[.2,.9,.45,0],n.push(...y,...y),o<s){let w=o*2;i.push(w,w+1,w+2,w+1,w+3,w+2)}}let a=new dt;a.setAttribute("position",new it(t,3)),a.setAttribute("color",new it(n,4)),a.setIndex(i),pa=new Ee(a,new Ft({vertexColors:!0,transparent:!0,depthWrite:!1,side:kt,polygonOffset:!0,polygonOffsetFactor:-4})),pa.renderOrder=2,at.scene.add(pa)}function U1(){let s=Ts.ghosts[Gd(Rt.def.id,mi.id)];if(!s||!s.trace||s.trace.length<10)return;let e=Oh(mi,{body:"#9fe8ff",accent:"#ffffff"},Ts.profile.number,{rearWing:ga.rearWing});e.root.traverse(t=>{if(t.isMesh||t.isSprite){t.castShadow=!1;let n=Array.isArray(t.material)?t.material:[t.material];t.material=n.map(i=>{let r=i.clone();return r.transparent=!0,r.opacity=.28,r.depthWrite=!1,r}),t.material.length===1&&(t.material=t.material[0])}}),e.root.rotation.order="YXZ",at.scene.add(e.root),e.root.name="ghost",fi={model:e,trace:s.trace,time:s.time,k:0}}function O1(){if(!fi)return;let s=Le.player,e=Le.time-s.lapStart,t=fi.trace;if(s.lap===0&&s.nextLine===0){fi.model.root.visible=!1;return}e<fi.k&&fi.k>0&&(fi.k=0);let n=fi.k;for(;n<t.length-2&&t[n+1][0]<=e;)n++;if(e<t[0][0]||e>t[t.length-1][0]){fi.model.root.visible=!1;return}fi.k=n;let i=t[n],r=t[n+1],a=fa((e-i[0])/Math.max(.001,r[0]-i[0]),0,1),o=i[1]+(r[1]-i[1])*a,l=i[2]+(r[2]-i[2])*a,c=r[3]-i[3];c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2);let h=Rt.project(o,l,-1,{}),u=fi.model.root;u.visible=!0,u.position.set(o,h.y,l),u.rotation.y=i[3]+c*a}function B1(){let s=()=>Le.player.vehicle;Zt.on("shiftUp",()=>{(!Bt.autoGears||s().p.ev)&&s().shift(1)}),Zt.on("shiftDown",()=>{(!Bt.autoGears||s().p.ev)&&s().shift(-1)}),Zt.on("camera",()=>{Lt.next(),Bt.camera=Lt.mode,Xh()}),Zt.on("pause",()=>qh()),Zt.on("pit",()=>{let r=Le.player;Le.timeTrial||r.pitState||(r.pitRequested=!r.pitRequested,Le.message(r.pitRequested?"Box, box \u2014 pit this lap":"Pit request cancelled","info"))}),Zt.on("reset",()=>{let r=Le.player;Le.phase==="green"&&!r.pitState&&!r.finished&&r.vehicle.speed<8&&Le.recoverCar(r)}),Zt.on("drs",()=>{let r=s();r.drsAvailable&&(r.drsOpen=!r.drsOpen)}),Zt.on("mute",()=>{let r=Gn.toggleMute();Le.message(r?"Audio muted":"Audio on","info")}),Zt.on("tower",()=>document.getElementById("hud").classList.toggle("compact")),document.getElementById("btnStart").addEventListener("click",K0),document.addEventListener("keydown",r=>{!Ii&&Nf&&(r.code==="Enter"||r.code==="Space")&&document.getElementById("startCard").classList.contains("show")&&K0()}),document.getElementById("btnResume").addEventListener("click",()=>qh(!1)),document.getElementById("btnRestart").addEventListener("click",()=>location.reload()),document.getElementById("btnRetire").addEventListener("click",()=>{qh(!1),W1()}),document.getElementById("btnQuit").addEventListener("click",()=>{location.href=Jo("index")}),document.getElementById("btnResults").addEventListener("click",()=>{location.href=Jo("results")});let e=document.getElementById("pitCompound");e.innerHTML=Object.values(Zn).map(r=>`<option value="${r.id}">${r.name}</option>`).join(""),e.value=gi==="rain"?"wet":ga.compound==="soft"?"medium":ga.compound,Q0.pitCompound=e.value,e.addEventListener("change",()=>{Le.cfg.pitCompound=e.value});let t=document.getElementById("pauseCam");t.value=Lt.mode,t.addEventListener("change",()=>{Lt.mode=t.value,Lt.init=!1,Bt.camera=Lt.mode,Xh()});let n=document.getElementById("pauseLine");n.value=Bt.racingLine,n.addEventListener("change",()=>{Bt.racingLine=n.value,Xh(),pa&&(at.scene.remove(pa),pa=null),eg()});for(let r of["abs","tc"]){let a=document.getElementById("pause_"+r);a.checked=Bt[r],a.addEventListener("change",()=>{Bt[r]=a.checked,Le.player.vehicle.opts[r]=a.checked,Xh()})}document.getElementById("btnPit").addEventListener("click",()=>{let r=Le.player;!Le.timeTrial&&!r.pitState&&(r.pitRequested=!0,Le.message("Box, box \u2014 pit this lap","info")),qh(!1)})}function Xh(){let s=ia();s.settings=Bt,Hd(s)}function K0(){Ii||!Nf||(Ii=!0,document.getElementById("hud").classList.add("live"),document.getElementById("startCard").classList.remove("show"),Gn.start(mi),jh=performance.now())}function qh(s){!Ii||Df||(pi=s===void 0?!pi:s,document.getElementById("pause").classList.toggle("show",pi),document.getElementById("pauseInfo").innerHTML=z1(),pi?Gn.suspend():(Gn.resume(),jh=performance.now()))}function z1(){let s=Le.player,e=s.vehicle;return`<div><span>Position</span><b>${Le.timeTrial?"\u2014":"P"+s.position}</b></div>
    <div><span>Lap</span><b>${Math.min(Le.laps,s.lap+1)} / ${Le.laps}</b></div>
    <div><span>Best lap</span><b>${kn(s.bestLap)}</b></div>
    <div><span>Penalties</span><b>${s.penalties?"+"+s.penalties+"s":"None"}</b></div>
    <div><span>Track limits</span><b>${s.warnings} / 3</b></div>
    <div><span>Tyres</span><b>${Zn[s.compound].name} \xB7 ${Math.round((1-Math.max(...e.wheels.map(t=>t.wear)))*100)}%</b></div>`}var Yh=new U,If=0;function tg(s){let e=at.night,t=En[gi].wet>0;for(let n of Le.entries){let i=cr.get(n),r=n.vehicle,a=Ff(n);i.root.position.set(a.x,a.y,a.z),i.root.rotation.y=a.yaw;let o=Math.cos(a.yaw-Rt.heading[r.q.i>=0?r.q.i:0]);i.root.rotation.x=-Math.atan(r.q.grade*o),i.root.visible=!0;let l=0;for(let h of r.events){if(h.type==="shift"&&h.dir>0&&!r.p.ev&&(l=1,n.isPlayer&&Gn.oneShot("pop",.6)),h.type==="wall"&&h.speed>2.5)k1(n,h.speed,h.x,h.z),n.isPlayer&&Zt.rumble(Math.min(1,h.speed/12),.6,120+Math.min(300,h.speed*25));else if(h.type==="wall"&&h.scrape>5&&h.kind!=="tyres"&&Math.random()<.6){let u=Math.min(6,1+Math.round(h.scrape/8));for(let d=0;d<u;d++)hr.emit(h.x,r.y+.25,h.z,r.vx*.7+(Math.random()-.5)*3,Math.random()*2.5,r.vz*.7+(Math.random()-.5)*3,.14,.2+Math.random()*.3,1,1,.6,.22,0)}h.type==="shiftDenied"&&n.isPlayer&&Le.message("Downshift refused \u2014 over-rev protection","warn")}r.events.length=0,!r.p.ev&&r.limiter>.05&&(l=Math.max(l,.6)),!r.p.ev&&r.controls.throttle<.05&&r.rpm>r.p.engine.redline*.7&&Math.random()<.08&&(l=Math.max(l,.7),n.isPlayer&&Gn.oneShot("pop",.35));let c=el(a.x,a.z);i.setDetail(n.isPlayer||c<45?0:c<160?1:2),i.update(r,{night:e,wet:t,flame:l}),n.vehicle.ghost!==i._ghost&&(i._ghost=n.vehicle.ghost,i.mats.paint.transparent=i._ghost,i.mats.paint.opacity=i._ghost?.55:1)}}function k1(s,e,t,n){let i=s.vehicle.y+.4,r=Math.min(40,Math.round(e*2));for(let a=0;a<r;a++)hr.emit(t,i,n,(Math.random()-.5)*10+s.vehicle.vx*.4,Math.random()*6,(Math.random()-.5)*10+s.vehicle.vz*.4,.22,.25+Math.random()*.4,1,1,.55,.2,0);for(let a=0;a<6;a++)xa.emit(t,i,n,(Math.random()-.5)*2,1,(Math.random()-.5)*2,1.2,1.4,.35,.55,.55,.55,2.5);(s.isPlayer||el(t,n)<60)&&Gn.oneShot("impact",e),s.isPlayer&&(ma=Math.min(.5,e*.03))}function el(s,e){let t=Lt.camera.position;return Math.hypot(t.x-s,t.z-e)}var Z0={[_t.GRASS]:[.36,.34,.22],[_t.GRAVEL]:[.62,.56,.45],[_t.RUNOFF]:[.5,.5,.5]};function H1(s){let e=En[gi].wet>0,t=at.night?.2:En[gi].cloud>.7?.62:1;for(let n of Le.entries){let i=n.vehicle,r=el(i.x,i.z);if(r>220){for(let c=0;c<4;c++)Qo.add(n.id+c,0,0,0,0,0,0);continue}let a=Math.sin(i.yaw),o=Math.cos(i.yaw),l=i.mass*9.81/4;for(let c=0;c<4;c++){let h=i.wheels[c],u=i.x+a*h.pF+o*h.pL,d=i.z+o*h.pF-a*h.pL,f=Math.sin(i.yaw+h.steer),p=Math.cos(i.yaw+h.steer),x=h.surface===_t.GRASS||h.surface===_t.GRAVEL,m=fa((h.slip-.92)*1.6,0,1)*fa(h.fz/l,.3,1.4),g=h.omega===0&&i.speed>3?1:0,v=Math.max(m,g)*(i.speed>2?1:0);x&&i.speed>2&&(v=Math.max(v,.35));let M=x?Z0[h.surface]:[.03,.03,.035];if(Qo.add(n.id+c,u,i.y,d,f,p,v*(e&&!x?.4:1),.3,M),!x&&!e&&h.slipV>4&&h.slip>1.15&&Math.random()<.55){let w=fa((h.slipV-4)/12,.1,.55);xa.emit(u,i.y+.3,d,i.vx*.25+(Math.random()-.5),.6+Math.random()*.6,i.vz*.25+(Math.random()-.5),1,1.6+Math.random(),w,.86*t,.86*t,.88*t,3.2)}let y=h.surface===_t.GRAVEL;if(x&&i.speed>6&&Math.random()<(y?.45:.12)){let w=Z0[h.surface];xa.emit(u,i.y+.2,d,i.vx*.3+(Math.random()-.5)*2,.6+Math.random()*.8,i.vz*.3+(Math.random()-.5)*2,.8,y?1.4:.9,y?.32:.16,w[0]*t,w[1]*t,w[2]*t,y?2.4:1.6)}if(va&&!h.front&&i.speed>12&&r<160){let w=Math.min(3,Math.floor(i.speed/18));for(let b=0;b<w;b++)va.emit(u-a*.4,i.y+.25,d-o*.4,i.vx*.55+(Math.random()-.5)*3,.6+Math.random()*1.6,i.vz*.55+(Math.random()-.5)*3,.9,.7+Math.random()*.5,.1,.82*t,.85*t,.9*t,3.2)}}if(i.bottoming>.5&&i.speed>40&&Math.random()<.5)for(let c=0;c<4;c++)hr.emit(i.x-a*1.2,i.y+.05,i.z-o*1.2,i.vx*.6+(Math.random()-.5)*4,Math.random()*3,i.vz*.6+(Math.random()-.5)*4,.16,.2+Math.random()*.25,1,1,.62,.25,0)}Qo.flush()}function G1(){for(let s of Le.events)if(s.type==="light")Gn.oneShot("beep");else if(s.type==="go")Gn.oneShot("go"),lr.showBanner("GO GO GO","go",1.4);else if(s.type==="contact"&&s.speed>1.5){(s.player||el(s.x,s.z)<80)&&Gn.oneShot("impact",s.speed);for(let e=0;e<Math.min(20,s.speed*2);e++)hr.emit(s.x,.4+Rt.py[Rt.project(s.x,s.z,-1,{}).i],s.z,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.2,.3,1,1,.6,.2,0);s.player&&(ma=Math.min(.45,s.speed*.03))}else if(s.type==="penalty"){ma=.5;let e=Le.player.penaltyLog.at(-1);lr.showBanner(`+${e.seconds}s PENALTY<small>${e.reason}</small>`,"penalty",3)}else s.type==="bestLap"?lr.showBanner(`PERSONAL BEST<small>${kn(s.time)}</small>`,"best",2.5):s.type==="finish"&&V1();Le.events.length=0;for(let s of Le.entries)s.lap!==s._lapSeen&&(s._lapSeen=s.lap,s.posHist.push(s.position))}function V1(){let s=Le.player;lr.showBanner(Le.timeTrial?`SESSION COMPLETE<small>Best ${kn(s.bestLap)}</small>`:`P${s.position} \xB7 CHEQUERED FLAG`,"finish",6),Le.timeTrial&&(Le.done=!0)}function W1(){let s=Le.player;s.retired=!0,s.vehicle.retired=!0,Le.message("Retired from the session","warn");for(let e of Le.entries)e.finished||(e.finished=!0,e.finishTime=null,e.dnfTime=!0,Le.finishOrder.push(e));Le.done=!0}function X1(){if(Df)return;Df=!0;let s=Le.player,e=Le.classification(),t=e.find(c=>c.isPlayer),n={date:Date.now(),mode:Dn,trackId:Rt.def.id,carId:mi.id,laps:Le.laps,weather:gi,time:$h,difficulty:An.difficulty,trackLength:Rt.length,classification:e.map(c=>({...c,penaltyLog:c.penaltyLog})),player:{pos:t.pos,startPos:s.startPos,laps:s.laps,bestLap:s.bestLap,topSpeed:s.topSpeed,maxG:s.maxG,penalties:s.penalties,penaltyLog:s.penaltyLog,warnings:s.warnings,pitStops:s.pitStops,retired:!!s.retired,telemetry:s.bestTelemetry||s.lastTrace||[],damage:s.vehicle.totalDamage(),tyreWear:s.vehicle.wheels.map(c=>c.wear),fuelLeft:s.vehicle.fuel/.74},lapChart:Le.entries.map(c=>({code:c.code,color:c.color,isPlayer:c.isPlayer,positions:c.posHist})),fastest:Le.bestLap?{code:Le.bestLap.entry.code,name:Le.bestLap.entry.name,time:Le.bestLap.time,isPlayer:Le.bestLap.entry.isPlayer}:null},i=ia(),r=i.profile;Le.timeTrial||(r.races++,t.pos===1&&!s.retired&&r.wins++,t.pos<=3&&!s.retired&&r.podiums++,s.startPos===1&&r.poles++,n.fastest&&n.fastest.isPlayer&&r.fastestLaps++),r.distance+=Math.max(0,s.dist)/1e3,r.penalties+=s.penaltyLog.length;let a=Gd(Rt.def.id,mi.id);if(s.bestLap&&(!r.records[a]||s.bestLap<r.records[a].time)&&(r.records[a]={time:s.bestLap,date:Date.now(),weather:gi},n.newRecord=!0),Le.timeTrial&&s.bestTelemetry&&s.bestLap&&(!i.ghosts[a]||s.bestLap<i.ghosts[a].time)&&(i.ghosts[a]={time:s.bestLap,trace:s.bestTelemetry.map(c=>[c[4],c[6],c[7],c[8]])}),r.history.unshift({date:Date.now(),mode:Dn,trackId:Rt.def.id,carId:mi.id,pos:t.pos,field:e.length,bestLap:s.bestLap,penalties:s.penalties,retired:!!s.retired}),r.history=r.history.slice(0,40),Dn==="championship"&&i.championship){let c=i.championship,h=[];e.forEach((u,d)=>{let f=u.retired||u.total==null?0:Jm[d]||0;u.fastest&&d<10&&f>0&&(f+=1);let p=c.standings[u.code]||(c.standings[u.code]={name:u.name,code:u.code,color:u.color,isPlayer:u.isPlayer,points:0,wins:0,podiums:0});p.points+=f,d===0&&p.wins++,d<3&&p.podiums++,h.push({code:u.code,pts:f})}),c.results.push({trackId:Rt.def.id,awarded:h,pos:t.pos}),c.round++,n.championship={round:c.round,of:c.tracks.length,awarded:h}}i.lastResult=n,Hd(i);let o=document.getElementById("finish"),l=e.slice(0,10).map(c=>`<tr class="${c.isPlayer?"me":""}"><td>${c.pos}</td><td><i style="background:${c.color}"></i>${c.code}</td><td>${c.retired?"DNF":c.pos===1?kn(c.total):typeof c.gap=="number"?"+"+c.gap.toFixed(3):c.gap||"DNF"}</td><td>${kn(c.bestLap)}</td><td>${c.penalties?"+"+c.penalties+"s":""}</td></tr>`).join("");document.getElementById("finishTitle").textContent=s.retired?"RETIRED":Le.timeTrial?"SESSION COMPLETE":`P${t.pos}`,document.getElementById("finishSub").textContent=Le.timeTrial?`Best lap ${kn(s.bestLap)}${n.newRecord?" \xB7 NEW RECORD":""}`:`${Rt.def.name} \xB7 ${Le.laps} lap${Le.laps>1?"s":""}${n.newRecord?" \xB7 NEW LAP RECORD":""}`,document.getElementById("finishTable").innerHTML=Le.timeTrial?s.laps.map(c=>`<tr><td>${c.n}</td><td>Lap</td><td>${kn(c.time)}</td><td>${c.valid?"":"DELETED"}</td><td></td></tr>`).join(""):l,o.classList.add("show")}var jh=performance.now(),Kh=0,Lf=0,$0=0,ng=0;function ig(s){if(requestAnimationFrame(ig),!Le)return;let e=(s-jh)/1e3;if(jh=s,!Ii){if(!Zh)return;Zh=!1,e=0}Ii&&!pi&&document.visibilityState==="visible"&&(at.adapt(e*1e3,Bt.dynamicRes!==!1),at.downgraded&&!at._told&&(at._told=!0,Le.message("Graphics too heavy for this card \u2014 ambient occlusion switched off. Choose Auto in Settings for a smooth frame rate.","warn"))),rg(fa(e,0,.05),s)}function sg(s){let e=Le.player.vehicle;if(Zt.update(s,e.speed),Zt.analog&&Zt.pad){let n=0,i=0,r=0;for(let o of e.wheels)o.surface===1?n++:o.surface>=2&&o.surface<=3&&i++,r=Math.max(r,o.slip||0);let a=Math.min(1,e.speed/30);n?Zt.rumble(.25*a,.55*a,90):i?Zt.rumble(.35*a,.2*a,90):r>1.25&&e.speed>4&&Zt.rumble(0,Math.min(.5,(r-1.25)*.8),70)}let t=Zt.raw;Le.update(s,(n,i,r)=>{W0(n,t,i,Bt,D1),(r.phase==="grid"||r.phase==="lights")&&t.throttle<.05&&(n.controls.brake=Math.max(n.controls.brake,1))}),Le.frame(s),G1(),ng+=s,Le.done&&!q0&&(q0=!0,setTimeout(X1,Le.timeTrial?2500:1500))}function rg(s,e=performance.now()){Kh+=s,Lf++,Kh>.5&&($0=Math.round(Lf/Kh),Kh=0,Lf=0);let t=Le.player.vehicle;Ii&&!pi&&sg(s);let n=Le.player;tg(s),O1(),Ii&&!pi&&H1(s);let i=Ff(n);Lt.update(s,t,i,cr.get(n),{lookBack:Zt.lookBack,groundAt:or.heightFn});let r=window.innerHeight/(2*Math.tan(di.degToRad(Lt.camera.fov)/2));pi||(xa.update(s,r),hr.update(s,r),va&&va.update(s,r)),da&&!pi&&da.update(s,Lt.camera.position,{x:t.vx,z:t.vz}),or.update(ng),Yh.set(i.x,i.y,i.z),at.followShadow(Yh),If-=s,If<=0&&(If=.4,at.placeLamps(or.lamps,Lt.camera.position));let a=Le.phase==="lights"?Le.lights:0;or.startLights.forEach((l,c)=>{l.emissiveIntensity=c<a?6:0});for(let l of or.marshals){let c=Le.sectorOf(l.s),h=Le.sectorYellow[c]>0,u=Le.phase==="green"&&Le.time<12,d=h?16765503:Le.phase==="chequered"?16777215:u?3727483:0;l._c!==d?(l._c=d,l.mat.emissive.setHex(d||0),l.mat.emissiveIntensity=d?Math.sin(e*.012)>0?2.5:1.2:0):d&&(l.mat.emissiveIntensity=Math.sin(e*.012)>0?2.5:1.2)}if(Ii&&!pi){let l=null,c=1/0;for(let d of Le.entries){if(d.isPlayer)continue;let f=el(d.vehicle.x,d.vehicle.z);f<c&&(c=f,l=d.vehicle)}let h=Lt.camera,u=Math.atan2(h.getWorldDirection(Yh).x,Yh.z);Gn.update(s,t,l,{x:h.position.x,z:h.position.z,yaw:u})}Ii&&lr.update(pi?0:s,{camera:Lt.name,fps:$0,res:Math.round(at.scale*100),quality:at.qualityName}),ma=Math.max(0,ma-s*1.6);let o=Lt.mode==="chase"||Lt.mode==="far"||Lt.mode==="bonnet"||Lt.mode==="cockpit";at.render(Lt.camera,{speed:o?fa((t.speed-45)/45,0,1):0,flash:ma})}N1().then(()=>requestAnimationFrame(ig)).catch(s=>{console.error(s),J0.textContent="Could not start the race: "+s.message,document.getElementById("startCard").classList.add("error")});})();
