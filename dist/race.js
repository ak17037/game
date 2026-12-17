(()=>{var sf=0,su=1,rf=2;var ys=1,Vl=2,gr=3,$n=0,qe=1,ke=2,je=0,Jn=1,$i=2,ru=3,au=4,Wl=5;var Fi=100,af=101,of=102,lf=103,cf=104,Ms=200,hf=201,uf=202,df=203,ou=204,lu=205,Ga=206,ff=207,Va=208,pf=209,mf=210,gf=211,xf=212,vf=213,_f=214,sl=0,rl=1,al=2,er=3,ol=4,ll=5,cl=6,hl=7,cu=0,yf=1,Mf=2,Ui=0,hu=1,uu=2,du=3,Wa=4,fu=5,pu=6,mu=7;var gu=300,Ss=301,xr=302,Xl=303,ql=304,Di=1e3,vi=1001,ul=1002,Ue=1003,Sf=1004;var Xa=1005;var di=1006,Yl=1007;var Ji=1008;var oi=1009,xu=1010,vu=1011,vr=1012,Zl=1013,Ki=1014,Oi=1015,Oe=1016,$l=1017,Jl=1018,Rn=1020,_u=35902,yu=35899,Mu=1021,Su=1022,Ai=1023,bn=1026,ji=1027,Kl=1028,jl=1029,Kn=1030,Ql=1031;var tc=1033,qa=33776,Ya=33777,Za=33778,$a=33779,ec=35840,ic=35841,nc=35842,sc=35843,rc=36196,ac=37492,oc=37496,lc=37488,cc=37489,Ja=37490,hc=37491,uc=37808,dc=37809,fc=37810,pc=37811,mc=37812,gc=37813,xc=37814,vc=37815,_c=37816,yc=37817,Mc=37818,Sc=37819,bc=37820,wc=37821,Ec=36492,Tc=36494,Ac=36495,Rc=36283,Cc=36284,Ka=36285,Pc=36286;var sa=2300,dl=2301,il=2302,Wh=2303,Xh=2400,qh=2401,Yh=2402;var bf=3200;var ja=0,wf=1,Qi="",ti="srgb",ps="srgb-linear",ra="linear",ye="srgb";var nl=7680;var Ef=519,Tf=512,Af=513,Rf=514,bu=515,Cf=516,Pf=517,wu=518,Eu=519,Tu=35044,Cn=35048;var Au="300 es",Li=2e3,ir=2001;function wm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Em(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function aa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function If(){let s=aa("canvas");return s.style.display="block",s}var gd={},nr=null;function oa(...s){let t="THREE."+s.shift();nr?nr("log",t,...s):console.log(t,...s)}function Lf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=Lf(s);let t="THREE."+s.shift();if(nr)nr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Lf(s);let t="THREE."+s.shift();if(nr)nr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function fs(...s){let t=s.join(" ");t in gd||(gd[t]=!0,$t(...s))}function Df(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nf={[sl]:sl,[al]:cl,[ol]:ol,[er]:ll,[rl]:rl,[cl]:al,[hl]:hl,[ll]:er},ln=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=1234567,ta=Math.PI/180,ms=180/Math.PI;function Pn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[s&255]+ri[s>>8&255]+ri[s>>16&255]+ri[s>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function ae(s,t,e){return Math.max(t,Math.min(e,s))}function Ru(s,t){return(s%t+t)%t}function Tm(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Am(s,t,e){return s!==t?(e-s)/(t-s):0}function ea(s,t,e){return(1-e)*s+e*t}function Rm(s,t,e,i){return ea(s,t,1-Math.exp(-e*i))}function Cm(s,t=1){return t-Math.abs(Ru(s,t*2)-t)}function Pm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Im(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Lm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Dm(s,t){return s+Math.random()*(t-s)}function Nm(s){return s*(.5-Math.random())}function Fm(s){s!==void 0&&(xd=s);let t=xd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Um(s){return s*ta}function Om(s){return s*ms}function Bm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function zm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Cu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function km(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:$t("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Ic(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(s,t){if(t.constructor===Float32Array)return s;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Iu(s,t){if(t.constructor===Float32Array)return s;let e=Ic(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var In={DEG2RAD:ta,RAD2DEG:ms,generateUUID:Pn,clamp:ae,euclideanModulo:Ru,mapLinear:Tm,inverseLerp:Am,lerp:ea,damp:Rm,pingpong:Cm,smoothstep:Pm,smootherstep:Im,randInt:Lm,randFloat:Dm,randFloatSpread:Nm,seededRandom:Fm,degToRad:Um,radToDeg:Om,isPowerOfTwo:Bm,ceilPowerOfTwo:zm,floorPowerOfTwo:Cu,setQuaternionFromProperEuler:km,normalize:Iu,denormalize:Pu},Ou=class Ou{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ou.prototype.isVector2=!0;var et=Ou,bi=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let v=Math.acos(m),M=Math.sin(v);g=Math.sin(g*v)/M,o=Math.sin(o*v)/M,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bu=class Bu{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _h.copy(this).projectOnVector(t),this.sub(_h)}reflect(t){return this.sub(_h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bu.prototype.isVector3=!0;var U=Bu,_h=new U,vd=new bi,zu=class zu{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],x=n[0],m=n[3],g=n[6],v=n[1],M=n[4],_=n[7],w=n[2],b=n[5],y=n[8];return r[0]=a*x+o*v+l*w,r[3]=a*m+o*M+l*b,r[6]=a*g+o*_+l*y,r[1]=c*x+h*v+u*w,r[4]=c*m+h*M+u*b,r[7]=c*g+h*_+u*y,r[2]=d*x+f*v+p*w,r[5]=d*m+f*M+p*b,r[8]=d*g+f*_+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=d*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=f*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(yh.makeScale(t,e)),this}rotate(t){return fs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(yh.makeRotation(-t)),this}translate(t,e){return fs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};zu.prototype.isMatrix3=!0;var ie=zu,yh=new ie,_d=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yd=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hm(){let s={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(n.r=Sn(n.r),n.g=Sn(n.g),n.b=Sn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(n.r=tr(n.r),n.g=tr(n.g),n.b=tr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Qi?ra:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[ps]:{primaries:t,whitePoint:i,transfer:ra,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:i,transfer:ye,toXYZ:_d,fromXYZ:yd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),s}var he=Hm();function Sn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function tr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,fl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Us===void 0&&(Us=aa("canvas")),Us.width=t.width,Us.height=t.height;let n=Us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Sn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sn(e[i]/255)*255):e[i]=Sn(e[i]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gm=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Pn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Mh(n[a].image)):r.push(Mh(n[a]))}else r=Mh(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Mh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Vm=0,Sh=new U,fi=class s extends ln{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vi,n=vi,r=di,a=Ji,o=Ai,l=oi,c=s.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Pn(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Di:t.x=t.x-Math.floor(t.x);break;case vi:t.x=t.x<0?0:1;break;case ul:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Di:t.y=t.y-Math.floor(t.y);break;case vi:t.y=t.y<0?0:1;break;case ul:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=gu;fi.DEFAULT_ANISOTROPY=1;var ku=class ku{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,_=(f+1)/2,w=(g+1)/2,b=(h+d)/4,y=(u+x)/4,S=(p+m)/4;return M>_&&M>w?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=b/i,r=y/i):_>w?_<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(_),i=b/n,r=S/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=y/r,n=S/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(u-x)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ku.prototype.isVector4=!0;var Ie=ku,pl=class extends ln{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new fi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Le=class extends pl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},la=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ml=class extends fi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ue,this.minFilter=Ue,this.wrapR=vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Gl=class Gl{constructor(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,i,n,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wm,t,Xm)}lookAt(t,e,i){let n=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),zn.crossVectors(i,Mi),zn.lengthSq()===0&&(Math.abs(i.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),zn.crossVectors(i,Mi)),zn.normalize(),To.crossVectors(Mi,zn),n[0]=zn.x,n[4]=To.x,n[8]=Mi.x,n[1]=zn.y,n[5]=To.y,n[9]=Mi.y,n[2]=zn.z,n[6]=To.z,n[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],M=i[7],_=i[11],w=i[15],b=n[0],y=n[4],S=n[8],A=n[12],R=n[1],D=n[5],F=n[9],G=n[13],P=n[2],C=n[6],N=n[10],k=n[14],V=n[3],B=n[7],W=n[11],J=n[15];return r[0]=a*b+o*R+l*P+c*V,r[4]=a*y+o*D+l*C+c*B,r[8]=a*S+o*F+l*N+c*W,r[12]=a*A+o*G+l*k+c*J,r[1]=h*b+u*R+d*P+f*V,r[5]=h*y+u*D+d*C+f*B,r[9]=h*S+u*F+d*N+f*W,r[13]=h*A+u*G+d*k+f*J,r[2]=p*b+x*R+m*P+g*V,r[6]=p*y+x*D+m*C+g*B,r[10]=p*S+x*F+m*N+g*W,r[14]=p*A+x*G+m*k+g*J,r[3]=v*b+M*R+_*P+w*V,r[7]=v*y+M*D+_*C+w*B,r[11]=v*S+M*F+_*N+w*W,r[15]=v*A+M*G+_*k+w*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],v=l*f-c*d,M=o*f-c*u,_=o*d-l*u,w=a*f-c*h,b=a*d-l*h,y=a*u-o*h;return e*(x*v-m*M+g*_)-i*(p*v-m*w+g*b)+n*(p*M-x*w+g*y)-r*(p*_-x*b+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],v=e*o-i*a,M=e*l-n*a,_=e*c-r*a,w=i*l-n*o,b=i*c-r*o,y=n*c-r*l,S=h*x-u*p,A=h*m-d*p,R=h*g-f*p,D=u*m-d*x,F=u*g-f*x,G=d*g-f*m,P=v*G-M*F+_*D+w*R-b*A+y*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/P;return t[0]=(o*G-l*F+c*D)*C,t[1]=(n*F-i*G-r*D)*C,t[2]=(x*y-m*b+g*w)*C,t[3]=(d*b-u*y-f*w)*C,t[4]=(l*R-a*G-c*A)*C,t[5]=(e*G-n*R+r*A)*C,t[6]=(m*_-p*y-g*M)*C,t[7]=(h*y-d*_+f*M)*C,t[8]=(a*F-o*R+c*S)*C,t[9]=(i*R-e*F-r*S)*C,t[10]=(p*b-x*_+g*v)*C,t[11]=(u*_-h*b-f*v)*C,t[12]=(o*A-a*D-l*S)*C,t[13]=(e*D-i*A+n*S)*C,t[14]=(x*M-p*w-m*v)*C,t[15]=(h*w-u*M+d*v)*C,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,v=l*c,M=l*h,_=l*u,w=i.x,b=i.y,y=i.z;return n[0]=(1-(x+g))*w,n[1]=(f+_)*w,n[2]=(p-M)*w,n[3]=0,n[4]=(f-_)*b,n[5]=(1-(d+g))*b,n[6]=(m+v)*b,n[7]=0,n[8]=(p+M)*y,n[9]=(m-v)*y,n[10]=(1-(d+x))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Os.set(n[0],n[1],n[2]).length(),o=Os.set(n[4],n[5],n[6]).length(),l=Os.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Wi.copy(this);let c=1/a,h=1/o,u=1/l;return Wi.elements[0]*=c,Wi.elements[1]*=c,Wi.elements[2]*=c,Wi.elements[4]*=h,Wi.elements[5]*=h,Wi.elements[6]*=h,Wi.elements[8]*=u,Wi.elements[9]*=u,Wi.elements[10]*=u,e.setFromRotationMatrix(Wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=Li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Li)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===ir)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Li,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Li)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===ir)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Gl.prototype.isMatrix4=!0;var se=Gl,Os=new U,Wi=new se,Wm=new U(0,0,0),Xm=new U(1,1,1),zn=new U,To=new U,Mi=new U,Md=new se,Sd=new bi,wn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Md.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Md,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Sd.setFromEuler(this),this.setFromQuaternion(Sd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},qm=0,bd=new U,Bs=new bi,gn=new se,Ao=new U,Vr=new U,Ym=new U,Zm=new bi,wd=new U(1,0,0),Ed=new U(0,1,0),Td=new U(0,0,1),Ad={type:"added"},$m={type:"removed"},zs={type:"childadded",child:null},bh={type:"childremoved",child:null},ze=class s extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qm++}),this.uuid=Pn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new wn,i=new bi,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new se},normalMatrix:{value:new ie}}),this.matrix=new se,this.matrixWorld=new se,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(wd,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Td,t)}translateOnAxis(t,e){return bd.copy(t).applyQuaternion(this.quaternion),this.position.add(bd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wd,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Td,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ao.copy(t):Ao.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Vr,Ao,this.up):gn.lookAt(Ao,Vr,this.up),this.quaternion.setFromRotationMatrix(gn),n&&(gn.extractRotation(n.matrixWorld),Bs.setFromRotationMatrix(gn),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ad),zs.child=t,this.dispatchEvent(zs),zs.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($m),bh.child=t,this.dispatchEvent(bh),bh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ad),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,t,Ym),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vr,Zm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ze.DEFAULT_UP=new U(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Re=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jm={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jm)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ff={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function wh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=he.workingColorSpace){return this.r=t,this.g=e,this.b=i,he.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=he.workingColorSpace){if(t=Ru(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=wh(a,r,t+1/3),this.g=wh(a,r,t),this.b=wh(a,r,t-1/3)}return he.colorSpaceToWorking(this,n),this}setStyle(t,e=ti){function i(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let i=Ff[t.toLowerCase()];return i!==void 0?this.setHex(i,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sn(t.r),this.g=Sn(t.g),this.b=Sn(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return he.workingToColorSpace(ai.copy(this),t),Math.round(ae(ai.r*255,0,255))*65536+Math.round(ae(ai.g*255,0,255))*256+Math.round(ae(ai.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(ai.copy(this),e);let i=ai.r,n=ai.g,r=ai.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(ai.copy(this),e),t.r=ai.r,t.g=ai.g,t.b=ai.b,t}getStyle(t=ti){he.workingToColorSpace(ai.copy(this),t);let e=ai.r,i=ai.g,n=ai.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(kn),this.setHSL(kn.h+t,kn.s+e,kn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(kn),t.getHSL(Ro);let i=ea(kn.h,Ro.h,e),n=ea(kn.s,Ro.s,e),r=ea(kn.l,Ro.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new kt;kt.NAMES=Ff;var ha=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var gs=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new U,xn=new U,Eh=new U,vn=new U,ks=new U,Hs=new U,Rd=new U,Th=new U,Ah=new U,Rh=new U,Ch=new Ie,Ph=new Ie,Ih=new Ie,Mn=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Xi.subVectors(t,e),n.cross(Xi);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Xi.subVectors(n,e),xn.subVectors(i,e),Eh.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(xn),l=Xi.dot(Eh),c=xn.dot(xn),h=xn.dot(Eh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Ch.setScalar(0),Ph.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(t,e),Ph.fromBufferAttribute(t,i),Ih.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(t,e,i,n){return Xi.subVectors(i,e),xn.subVectors(t,e),Xi.cross(xn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Xi.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;ks.subVectors(n,i),Hs.subVectors(r,i),Th.subVectors(t,i);let l=ks.dot(Th),c=Hs.dot(Th);if(l<=0&&c<=0)return e.copy(i);Ah.subVectors(t,n);let h=ks.dot(Ah),u=Hs.dot(Ah);if(h>=0&&u<=h)return e.copy(n);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(ks,a);Rh.subVectors(t,r);let f=ks.dot(Rh),p=Hs.dot(Rh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(Hs,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Rd.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Rd,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(i).addScaledVector(ks,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},cn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Co.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Co.copy(i.boundingBox)),Co.applyMatrix4(t.matrixWorld),this.union(Co)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wr),Po.subVectors(this.max,Wr),Gs.subVectors(t.a,Wr),Vs.subVectors(t.b,Wr),Ws.subVectors(t.c,Wr),Hn.subVectors(Vs,Gs),Gn.subVectors(Ws,Vs),ls.subVectors(Gs,Ws);let e=[0,-Hn.z,Hn.y,0,-Gn.z,Gn.y,0,-ls.z,ls.y,Hn.z,0,-Hn.x,Gn.z,0,-Gn.x,ls.z,0,-ls.x,-Hn.y,Hn.x,0,-Gn.y,Gn.x,0,-ls.y,ls.x,0];return!Lh(e,Gs,Vs,Ws,Po)||(e=[1,0,0,0,1,0,0,0,1],!Lh(e,Gs,Vs,Ws,Po))?!1:(Io.crossVectors(Hn,Gn),e=[Io.x,Io.y,Io.z],Lh(e,Gs,Vs,Ws,Po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_n=[new U,new U,new U,new U,new U,new U,new U,new U],qi=new U,Co=new cn,Gs=new U,Vs=new U,Ws=new U,Hn=new U,Gn=new U,ls=new U,Wr=new U,Po=new U,Io=new U,cs=new U;function Lh(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){cs.fromArray(s,r);let o=n.x*Math.abs(cs.x)+n.y*Math.abs(cs.y)+n.z*Math.abs(cs.z),l=t.dot(cs),c=e.dot(cs),h=i.dot(cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ge=new U,Lo=new et,Km=0,be=class extends ln{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Km++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Tu,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?Ic(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.array)}};var ua=class extends be{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var da=class extends be{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ee=class extends be{constructor(t,e,i){super(new Float32Array(t),e,i)}},jm=new cn,Xr=new U,Dh=new U,hn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jm.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xr.subVectors(t,this.center);let e=Xr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Xr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xr.copy(t.center).add(Dh)),this.expandByPoint(Xr.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qm=0,Ii=new se,Nh=new ze,Xs=new U,Si=new cn,qr=new cn,Ke=new U,ge=class s extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Pn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?da:ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,i){return Ii.makeTranslation(t,e,i),this.applyMatrix4(Ii),this}scale(t,e,i){return Ii.makeScale(t,e,i),this.applyMatrix4(Ii),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Si.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Si.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Si.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Si.min),this.boundingBox.expandByPoint(Si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Si.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(Si.min,qr.min),Si.expandByPoint(Ke),Ke.addVectors(Si.max,qr.max),Si.expandByPoint(Ke)):(Si.expandByPoint(qr.min),Si.expandByPoint(qr.max))}Si.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),Ke.add(Xs)),n=Math.max(n,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new be(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)o[A]=new U,l[A]=new U;let h=new U,u=new U,d=new U,f=new et,p=new et,x=new et,m=new U,g=new U;function v(A,R,D){c[A]=c[R]=c[D]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let F=1/(p.x*x.y-x.x*p.y);isFinite(F)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(F),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(F),o[A].add(m),o[R].add(m),o[D].add(m),l[A].add(g),l[R].add(g),l[D].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,R=M.length;A<R;++A){let D=M[A],F=D.start,G=D.count;for(let P=F,C=F+G;P<C;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let _=new U,w=new U,b=new U,y=new U;function S(A){b.fromBufferAttribute(n,A),y.copy(b);let R=o[A];_.copy(R),_.sub(b.multiplyScalar(b.dot(R))).normalize(),w.crossVectors(y,R);let F=w.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,F)}for(let A=0,R=i.count;A<R;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new be(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new be(d,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},fa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tu,this.updateRanges=[],this.version=0,this.uuid=Pn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Pn()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ui=new U,ar=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Ic(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){oa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new be(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){oa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Iu(t,this.data.array)}},Fh=new U,t0=new U,e0=new ie,Yi=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Fh.subVectors(i,e).cross(t0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Fh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||e0.getNormalMatrix(t),n=this.coplanarPoint(Fh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},i0=0,Ni=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=Pn(),this.name="",this.type="Material",this.blending=Jn,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ou,this.blendDst=lu,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nl,this.stencilZFail=nl,this.stencilZPass=nl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Yi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Yr=new U,Ys=new U,Zs=new U,$s=new et,Zr=new et,Uf=new se,Do=new U,$r=new U,No=new U,Pd=new et,Uh=new et,Id=new et,pa=class extends ze{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new ge;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fa(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new ar(i,3,0,!1)),qs.setAttribute("uv",new ar(i,2,3,!1))}this.geometry=qs,this.material=t,this.center=new et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Uf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Fo(Do.set(-.5,-.5,0),Zs,a,Ys,n,r),Fo($r.set(.5,-.5,0),Zs,a,Ys,n,r),Fo(No.set(.5,.5,0),Zs,a,Ys,n,r),Pd.set(0,0),Uh.set(1,0),Id.set(1,1);let o=t.ray.intersectTriangle(Do,$r,No,!1,Yr);if(o===null&&(Fo($r.set(-.5,.5,0),Zs,a,Ys,n,r),Uh.set(0,1),o=t.ray.intersectTriangle(Do,No,$r,!1,Yr),o===null))return;let l=t.ray.origin.distanceTo(Yr);l<t.near||l>t.far||e.push({distance:l,point:Yr.clone(),uv:Mn.getInterpolation(Yr,Do,$r,No,Pd,Uh,Id,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Fo(s,t,e,i,n,r){$s.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Zr.x=r*$s.x-n*$s.y,Zr.y=n*$s.x+r*$s.y):Zr.copy($s),s.copy(t),s.x+=Zr.x,s.y+=Zr.y,s.applyMatrix4(Uf)}var yn=new U,Oh=new U,Uo=new U,Oo=new U,lr=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yn.copy(this.origin).addScaledVector(this.direction,e),yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Oh.copy(t).add(e).multiplyScalar(.5),Uo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(Oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Uo),o=Oo.dot(this.direction),l=-Oo.dot(Uo),c=Oo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Oh).addScaledVector(Uo,d),f}intersectSphere(t,e){if(t.radius<0)return null;yn.subVectors(t.center,this.origin);let i=yn.dot(this.direction),n=yn.dot(yn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,yn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=i.x-a.x,v=i.y-a.y,M=i.z-a.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,S,A,R,D,F,G,P,C,N,k,V;if(_>=w&&_>=b?(A=l,F=u,C=p,V=g,l>=0?(y=c,S=h,R=d,D=f,G=x,P=m,N=v,k=M):(y=h,S=c,R=f,D=d,G=m,P=x,N=M,k=v)):w>=b?(A=c,F=d,C=x,V=v,c>=0?(y=h,S=l,R=f,D=u,G=m,P=p,N=M,k=g):(y=l,S=h,R=u,D=f,G=p,P=m,N=g,k=M)):(A=h,F=f,C=m,V=M,h>=0?(y=l,S=c,R=u,D=d,G=p,P=x,N=g,k=v):(y=c,S=l,R=d,D=u,G=x,P=p,N=v,k=g)),A===0)return null;let B=y/A,W=S/A,J=1/A,ft=R-B*F,Lt=D-W*F,Y=G-B*C,pt=P-W*C,_t=N-B*V,Pt=k-W*V,ct=_t*pt-Pt*Y,gt=ft*Pt-Lt*_t,jt=Y*Lt-pt*ft;if(n){if(ct<0||gt<0||jt<0)return null}else if((ct<0||gt<0||jt<0)&&(ct>0||gt>0||jt>0))return null;let dt=ct+gt+jt;if(dt===0)return null;let wt=J*(ct*F+gt*C+jt*V);return(dt>0?wt<0:wt>0)?null:this.at(wt/dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ld=new se,hs=new lr,Bo=new hn,Dd=new U,zo=new U,ko=new U,Ho=new U,Bh=new U,Go=new U,Nd=new U,Vo=new U,At=class extends ze{constructor(t=new ge,e=new We){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Bh.fromBufferAttribute(u,t),a?Go.addScaledVector(Bh,h):Go.addScaledVector(Bh.sub(e),h))}e.add(Go)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Bo.copy(i.boundingSphere),Bo.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!(Bo.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Bo,Dd)===null||hs.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Ld.copy(r).invert(),hs.copy(t.ray).applyMatrix4(Ld),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=M;_<w;_+=3){let b=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);n=Wo(this,g,t,i,c,h,u,b,y,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);n=Wo(this,a,t,i,c,h,u,v,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],v=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=v,w=M;_<w;_+=3){let b=_,y=_+1,S=_+2;n=Wo(this,g,t,i,c,h,u,b,y,S),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let v=m,M=m+1,_=m+2;n=Wo(this,a,t,i,c,h,u,v,M,_),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function n0(s,t,e,i,n,r,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===$n,o),l===null)return null;Vo.copy(o),Vo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Vo);return c<e.near||c>e.far?null:{distance:c,point:Vo.clone(),object:s}}function Wo(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,zo),s.getVertexPosition(l,ko),s.getVertexPosition(c,Ho);let h=n0(s,t,e,i,zo,ko,Ho,Nd);if(h){let u=new U;Mn.getBarycoord(Nd,zo,ko,Ho,u),n&&(h.uv=Mn.getInterpolatedAttribute(n,o,l,c,u,new et)),r&&(h.uv1=Mn.getInterpolatedAttribute(r,o,l,c,u,new et)),a&&(h.normal=Mn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Mn.getNormal(zo,ko,Ho,d.normal),h.face=d,h.barycoord=u}return h}var En=class extends fi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Ue,h=Ue,u,d){super(null,a,o,l,c,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cr=class extends be{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Js=new se,Fd=new se,Xo=[],Ud=new cn,s0=new se,Jr=new At,Kr=new hn,Tn=class extends At{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,s0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Ud.copy(t.boundingBox).applyMatrix4(Js),this.boundingBox.union(Ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Js),Kr.copy(t.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,Js),Fd.multiplyMatrices(i,Js),Jr.matrixWorld=Fd,Jr.raycast(t,Xo);for(let a=0,o=Xo.length;a<o;a++){let l=Xo[a];l.instanceId=r,l.object=this,e.push(l)}Xo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new En(new Float32Array(n*this.count),n,this.count,Kl,Oi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},us=new hn,r0=new et(.5,.5),qo=new U,Wn=class{constructor(t=new Yi,e=new Yi,i=new Yi,n=new Yi,r=new Yi,a=new Yi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Li,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],v=r[12],M=r[13],_=r[14],w=r[15];if(n[0].setComponents(c-a,f-h,g-p,w-v).normalize(),n[1].setComponents(c+a,f+h,g+p,w+v).normalize(),n[2].setComponents(c+o,f+u,g+x,w+M).normalize(),n[3].setComponents(c-o,f-u,g-x,w-M).normalize(),i)n[4].setComponents(l,d,m,_).normalize(),n[5].setComponents(c-l,f-d,g-m,w-_).normalize();else if(n[4].setComponents(c-l,f-d,g-m,w-_).normalize(),e===Li)n[5].setComponents(c+l,f+d,g+m,w+_).normalize();else if(e===ir)n[5].setComponents(l,d,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){us.center.set(0,0,0);let e=r0.distanceTo(t.center);return us.radius=.7071067811865476+e,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(qo.x=n.normal.x>0?t.max.x:t.min.x,qo.y=n.normal.y>0?t.max.y:t.min.y,qo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(qo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Od=new se,gl=class s{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Od.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new Wn),i[n].setFromProjectionMatrix(Od,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new Wn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var hr=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},xl=new U,vl=new U,Bd=new se,jr=new lr,Yo=new hn,zh=new U,zd=new U,_l=class extends ze{constructor(t=new ge,e=new hr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)xl.fromBufferAttribute(e,n-1),vl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=xl.distanceTo(vl);t.setAttribute("lineDistance",new ee(i,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(n),Yo.radius+=r,t.ray.intersectsSphere(Yo)===!1)return;Bd.copy(n).invert(),jr.copy(t.ray).applyMatrix4(Bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),v=h.getX(x+1),M=Zo(this,t,jr,l,g,v,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Zo(this,t,jr,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Zo(this,t,jr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Zo(this,t,jr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zo(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(xl.fromBufferAttribute(o,n),vl.fromBufferAttribute(o,r),e.distanceSqToSegment(xl,vl,zh,zd)>i)return;zh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(zh);if(!(c<t.near||c>t.far))return{distance:c,point:zd.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var kd=new U,Hd=new U,ma=class extends _l{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)kd.fromBufferAttribute(e,n),Hd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+kd.distanceTo(Hd);t.setAttribute("lineDistance",new ee(i,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yl=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gd=new se,Zh=new lr,$o=new hn,Jo=new U,ga=class extends ze{constructor(t=new ge,e=new yl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$o.copy(i.boundingSphere),$o.applyMatrix4(n),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;Gd.copy(n).invert(),Zh.copy(t.ray).applyMatrix4(Gd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Jo.fromBufferAttribute(u,m),Vd(Jo,m,l,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Jo.fromBufferAttribute(u,p),Vd(Jo,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vd(s,t,e,i,n,r,a){let o=Zh.distanceSqToPoint(s);if(o<e){let l=new U;Zh.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xa=class extends fi{constructor(t=[],e=Ss,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},va=class extends fi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends fi{constructor(t,e,i=Ki,n,r,a,o=Ue,l=Ue,c,h=bn,u=1){if(h!==bn&&h!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_a=class extends Zi{constructor(t,e=Ki,i=Ss,n,r,a=Ue,o=Ue,l,c=bn){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ya=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},de=class s extends ge{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2));function p(x,m,g,v,M,_,w,b,y,S,A){let R=_/y,D=w/S,F=_/2,G=w/2,P=b/2,C=y+1,N=S+1,k=0,V=0,B=new U;for(let W=0;W<N;W++){let J=W*D-G;for(let ft=0;ft<C;ft++){let Lt=ft*R-F;B[x]=Lt*v,B[m]=J*M,B[g]=P,c.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[g]=b>0?1:-1,h.push(B.x,B.y,B.z),u.push(ft/y),u.push(1-W/S),k+=1}}for(let W=0;W<S;W++)for(let J=0;J<y;J++){let ft=d+J+C*W,Lt=d+J+C*(W+1),Y=d+(J+1)+C*(W+1),pt=d+(J+1)+C*W;l.push(ft,Lt,pt),l.push(Lt,Y,pt),V+=6}o.addGroup(f,V,A),f+=V,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var An=class s extends ge{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,h=new et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},wi=class s extends ge{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=i/2,g=0;v(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(f,2));function v(){let _=new U,w=new U,b=0,y=(e-t)/i;for(let S=0;S<=r;S++){let A=[],R=S/r,D=R*(e-t)+t;for(let F=0;F<=n;F++){let G=F/n,P=G*l+o,C=Math.sin(P),N=Math.cos(P);w.x=D*C,w.y=-R*i+m,w.z=D*N,u.push(w.x,w.y,w.z),_.set(C,y,N).normalize(),d.push(_.x,_.y,_.z),f.push(G,1-R),A.push(p++)}x.push(A)}for(let S=0;S<n;S++)for(let A=0;A<r;A++){let R=x[A][S],D=x[A+1][S],F=x[A+1][S+1],G=x[A][S+1];(t>0||A!==0)&&(h.push(R,D,G),b+=3),(e>0||A!==r-1)&&(h.push(D,F,G),b+=3)}c.addGroup(g,b,0),g+=b}function M(_){let w=p,b=new et,y=new U,S=0,A=_===!0?t:e,R=_===!0?1:-1;for(let F=1;F<=n;F++)u.push(0,m*R,0),d.push(0,R,0),f.push(.5,.5),p++;let D=p;for(let F=0;F<=n;F++){let P=F/n*l+o,C=Math.cos(P),N=Math.sin(P);y.x=A*N,y.y=m*R,y.z=A*C,u.push(y.x,y.y,y.z),d.push(0,R,0),b.x=C*.5+.5,b.y=N*.5*R+.5,f.push(b.x,b.y),p++}for(let F=0;F<n;F++){let G=w+F,P=D+F;_===!0?h.push(P,P+1,G):h.push(P+1,P,G),S+=3}c.addGroup(g,S,_===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ma=class s extends wi{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ml=class s extends ge{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let M=new U,_=new U,w=new U;for(let b=0;b<e.length;b+=3)f(e[b+0],M),f(e[b+1],_),f(e[b+2],w),l(M,_,w,v)}function l(v,M,_,w){let b=w+1,y=[];for(let S=0;S<=b;S++){y[S]=[];let A=v.clone().lerp(_,S/b),R=M.clone().lerp(_,S/b),D=b-S;for(let F=0;F<=D;F++)F===0&&S===b?y[S][F]=A:y[S][F]=A.clone().lerp(R,F/D)}for(let S=0;S<b;S++)for(let A=0;A<2*(b-S)-1;A++){let R=Math.floor(A/2);A%2===0?(d(y[S][R+1]),d(y[S+1][R]),d(y[S][R])):(d(y[S][R+1]),d(y[S+1][R+1]),d(y[S+1][R]))}}function c(v){let M=new U;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(v),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){let v=new U;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let _=m(v)/2/Math.PI+.5,w=g(v)/Math.PI+.5;a.push(_,1-w)}p(),u()}function u(){for(let v=0;v<a.length;v+=6){let M=a[v+0],_=a[v+2],w=a[v+4],b=Math.max(M,_,w),y=Math.min(M,_,w);b>.9&&y<.1&&(M<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function f(v,M){let _=v*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function p(){let v=new U,M=new U,_=new U,w=new U,b=new et,y=new et,S=new et;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),_.set(r[A+6],r[A+7],r[A+8]),b.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),S.set(a[R+4],a[R+5]),w.copy(v).add(M).add(_).divideScalar(3);let D=m(w);x(b,R+0,v,D),x(y,R+2,M,D),x(S,R+4,_,D)}}function x(v,M,_,w){w<0&&v.x===1&&(a[M]=v.x-1),_.x===0&&_.z===0&&(a[M]=w/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),c=i[n]-a,c<0)o=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new et:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,n=[],r=[],a=[],o=new U,l=new se;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ae(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends Ei{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new et){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Sl=class extends ur{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lu(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){n(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Wd=new U,Xd=new U,kh=new Lu,Hh=new Lu,Gh=new Lu,bl=class extends Ei{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new U){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=n[(o-1)%r]:(Xd.subVectors(n[0],n[1]).add(n[0]),c=Xd);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Wd.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Wd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),kh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Hh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Gh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Hh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Gh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(kh.calc(l),Hh.calc(l),Gh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new U().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qd(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function a0(s,t){let e=1-s;return e*e*t}function o0(s,t){return 2*(1-s)*s*t}function l0(s,t){return s*s*t}function ia(s,t,e,i){return a0(s,t)+o0(s,e)+l0(s,i)}function c0(s,t){let e=1-s;return e*e*e*t}function h0(s,t){let e=1-s;return 3*e*e*s*t}function u0(s,t){return 3*(1-s)*s*s*t}function d0(s,t){return s*s*s*t}function na(s,t,e,i,n){return c0(s,t)+h0(s,e)+u0(s,i)+d0(s,n)}var Sa=class extends Ei{constructor(t=new et,e=new et,i=new et,n=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new et){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,n.x,r.x,a.x,o.x),na(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends Ei{constructor(t=new U,e=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new U){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(t,n.x,r.x,a.x,o.x),na(t,n.y,r.y,a.y,o.y),na(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ba=class extends Ei{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},El=class extends Ei{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wa=class extends Ei{constructor(t=new et,e=new et,i=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new et){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ia(t,n.x,r.x,a.x),ia(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends Ei{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(ia(t,n.x,r.x,a.x),ia(t,n.y,r.y,a.y),ia(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ea=class extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],c=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(qd(o,l.x,c.x,h.x,u.x),qd(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new et().fromArray(n))}return this}},$h=Object.freeze({__proto__:null,ArcCurve:Sl,CatmullRomCurve3:bl,CubicBezierCurve:Sa,CubicBezierCurve3:wl,EllipseCurve:ur,LineCurve:ba,LineCurve3:El,QuadraticBezierCurve:wa,QuadraticBezierCurve3:Tl,SplineCurve:Ea}),Al=class extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $h[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new $h[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Ta=class extends Al{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ba(this.currentPoint.clone(),new et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new wa(this.currentPoint.clone(),new et(t,e),new et(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Sa(this.currentPoint.clone(),new et(t,e),new et(i,n),new et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ea(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let c=new ur(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},dr=class extends Ta{constructor(t){super(t),this.uuid=Pn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Ta().fromJSON(n))}return this}};function f0(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Of(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=v0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Aa(r,a,e,o,l,c,0),a}function Of(s,t,e,i,n){let r;if(n===C0(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Yd(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Yd(a/i|0,s[a],s[a+1],r);return r&&fr(r,r.next)&&(Ca(r),r=r.next),r}function xs(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(fr(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Ca(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Aa(s,t,e,i,n,r,a){if(!s)return;!a&&r&&b0(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?m0(s,i,n,r):p0(s)){t.push(l.i,s.i,c.i),Ca(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=g0(xs(s),t),Aa(s,t,e,i,n,r,2)):a===2&&x0(s,t,e,i,n,r):Aa(xs(s),t,e,i,n,r,1);break}}}function p0(s){let t=s.prev,e=s,i=s.next;if(Fe(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(n,r,a),u=Math.min(o,l,c),d=Math.max(n,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Qr(n,o,r,l,a,c,p.x,p.y)&&Fe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m0(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Fe(n,r,a)>=0)return!1;let o=n.x,l=r.x,c=a.x,h=n.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Jh(f,p,t,e,i),v=Jh(x,m,t,e,i),M=s.prevZ,_=s.nextZ;for(;M&&M.z>=g&&_&&_.z<=v;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Qr(o,h,l,u,c,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Qr(o,h,l,u,c,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=g;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==n&&M!==a&&Qr(o,h,l,u,c,d,M.x,M.y)&&Fe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=v;){if(_.x>=f&&_.x<=x&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&Qr(o,h,l,u,c,d,_.x,_.y)&&Fe(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function g0(s,t){let e=s;do{let i=e.prev,n=e.next.next;!fr(i,n)&&zf(i,e,e.next,n)&&Ra(i,n)&&Ra(n,i)&&(t.push(i.i,e.i,n.i),Ca(e),Ca(e.next),e=s=n),e=e.next}while(e!==s);return xs(e)}function x0(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&T0(a,o)){let l=kf(a,o);a=xs(a,a.next),l=xs(l,l.next),Aa(a,t,e,i,n,r,0),Aa(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function v0(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,c=Of(s,o,l,i,!1);c===c.next&&(c.steiner=!0),n.push(E0(c))}n.sort(_0);for(let r=0;r<n.length;r++)e=y0(n[r],e);return e}function _0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function y0(s,t){let e=M0(s,t);if(!e)return t;let i=kf(e,s);return xs(i,i.next),xs(e,e.next)}function M0(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(fr(s,e))return e;do{if(fr(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Bf(n<c?i:r,n,l,c,n<c?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);Ra(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&S0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function S0(s,t){return Fe(s.prev,s,t.prev)<0&&Fe(t.next,s,s.next)<0}function b0(s,t,e,i){let n=s;do n.z===0&&(n.z=Jh(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,w0(n)}function w0(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Jh(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function E0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Bf(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function Qr(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Bf(s,t,e,i,n,r,a,o)}function T0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!A0(s,t)&&(Ra(s,t)&&Ra(t,s)&&R0(s,t)&&(Fe(s.prev,s,t.prev)||Fe(s,t.prev,t))||fr(s,t)&&Fe(s.prev,s,s.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function fr(s,t){return s.x===t.x&&s.y===t.y}function zf(s,t,e,i){let n=jo(Fe(s,t,e)),r=jo(Fe(s,t,i)),a=jo(Fe(e,i,s)),o=jo(Fe(e,i,t));return!!(n!==r&&a!==o||n===0&&Ko(s,e,t)||r===0&&Ko(s,i,t)||a===0&&Ko(e,s,i)||o===0&&Ko(e,t,i))}function Ko(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function jo(s){return s>0?1:s<0?-1:0}function A0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&zf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ra(s,t){return Fe(s.prev,s,s.next)<0?Fe(s,t,s.next)>=0&&Fe(s,s.prev,t)>=0:Fe(s,t,s.prev)<0||Fe(s,s.next,t)<0}function R0(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function kf(s,t){let e=Kh(s.i,s.x,s.y),i=Kh(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Yd(s,t,e,i){let n=Kh(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ca(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Kh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C0(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var jh=class{static triangulate(t,e,i=2){return f0(t,e,i)}},ds=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Zd(t),$d(i,t);let a=t.length;e.forEach(Zd);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,$d(i,e[l]);let o=jh.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Zd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function $d(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Pa=class s extends ge{constructor(t=new dr([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(n,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:P0,M,_=!1,w,b,y,S;if(g){M=g.getSpacedPoints(h),_=!0,d=!1;let j=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,j),b=new U,y=new U,S=new U}d||(m=0,f=0,p=0,x=0);let A=o.extractPoints(c),R=A.shape,D=A.holes;if(!ds.isClockWise(R)){R=R.reverse();for(let j=0,lt=D.length;j<lt;j++){let nt=D[j];ds.isClockWise(nt)&&(D[j]=nt.reverse())}}function G(j){let nt=10000000000000001e-36,ht=j[0];for(let ut=1;ut<=j.length;ut++){let st=ut%j.length,at=j[st],bt=at.x-ht.x,It=at.y-ht.y,Ot=bt*bt+It*It,O=Math.max(Math.abs(at.x),Math.abs(at.y),Math.abs(ht.x),Math.abs(ht.y)),re=nt*O*O;if(Ot<=re){j.splice(st,1),ut--;continue}ht=at}}G(R),D.forEach(G);let P=D.length,C=R;for(let j=0;j<P;j++){let lt=D[j];R=R.concat(lt)}function N(j,lt,nt){return lt||Qt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(lt,nt)}let k=R.length;function V(j,lt,nt){let ht,ut,st,at=j.x-lt.x,bt=j.y-lt.y,It=nt.x-j.x,Ot=nt.y-j.y,O=at*at+bt*bt,re=at*Ot-bt*It;if(Math.abs(re)>Number.EPSILON){let Xt=Math.sqrt(O),Zt=Math.sqrt(It*It+Ot*Ot),mt=lt.x-bt/Xt,pe=lt.y+at/Xt,Ht=nt.x-Ot/Zt,Yt=nt.y+It/Zt,I=((Ht-mt)*Ot-(Yt-pe)*It)/(at*Ot-bt*It);ht=mt+at*I-j.x,ut=pe+bt*I-j.y;let E=ht*ht+ut*ut;if(E<=2)return new et(ht,ut);st=Math.sqrt(E/2)}else{let Xt=!1;at>Number.EPSILON?It>Number.EPSILON&&(Xt=!0):at<-Number.EPSILON?It<-Number.EPSILON&&(Xt=!0):Math.sign(bt)===Math.sign(Ot)&&(Xt=!0),Xt?(ht=-bt,ut=at,st=Math.sqrt(O)):(ht=at,ut=bt,st=Math.sqrt(O/2))}return new et(ht/st,ut/st)}let B=[];for(let j=0,lt=C.length,nt=lt-1,ht=j+1;j<lt;j++,nt++,ht++)nt===lt&&(nt=0),ht===lt&&(ht=0),B[j]=V(C[j],C[nt],C[ht]);let W=[],J,ft=B.concat();for(let j=0,lt=P;j<lt;j++){let nt=D[j];J=[];for(let ht=0,ut=nt.length,st=ut-1,at=ht+1;ht<ut;ht++,st++,at++)st===ut&&(st=0),at===ut&&(at=0),J[ht]=V(nt[ht],nt[st],nt[at]);W.push(J),ft=ft.concat(J)}let Lt;if(m===0)Lt=ds.triangulateShape(C,D);else{let j=[],lt=[];for(let nt=0;nt<m;nt++){let ht=nt/m,ut=f*Math.cos(ht*Math.PI/2),st=p*Math.sin(ht*Math.PI/2)+x;for(let at=0,bt=C.length;at<bt;at++){let It=N(C[at],B[at],st);gt(It.x,It.y,-ut),ht===0&&j.push(It)}for(let at=0,bt=P;at<bt;at++){let It=D[at];J=W[at];let Ot=[];for(let O=0,re=It.length;O<re;O++){let Xt=N(It[O],J[O],st);gt(Xt.x,Xt.y,-ut),ht===0&&Ot.push(Xt)}ht===0&&lt.push(Ot)}}Lt=ds.triangulateShape(j,lt)}let Y=Lt.length,pt=p+x;for(let j=0;j<k;j++){let lt=d?N(R[j],ft[j],pt):R[j];_?(y.copy(w.normals[0]).multiplyScalar(lt.x),b.copy(w.binormals[0]).multiplyScalar(lt.y),S.copy(M[0]).add(y).add(b),gt(S.x,S.y,S.z)):gt(lt.x,lt.y,0)}for(let j=1;j<=h;j++)for(let lt=0;lt<k;lt++){let nt=d?N(R[lt],ft[lt],pt):R[lt];_?(y.copy(w.normals[j]).multiplyScalar(nt.x),b.copy(w.binormals[j]).multiplyScalar(nt.y),S.copy(M[j]).add(y).add(b),gt(S.x,S.y,S.z)):gt(nt.x,nt.y,u/h*j)}for(let j=m-1;j>=0;j--){let lt=j/m,nt=f*Math.cos(lt*Math.PI/2),ht=p*Math.sin(lt*Math.PI/2)+x;for(let ut=0,st=C.length;ut<st;ut++){let at=N(C[ut],B[ut],ht);gt(at.x,at.y,u+nt)}for(let ut=0,st=D.length;ut<st;ut++){let at=D[ut];J=W[ut];for(let bt=0,It=at.length;bt<It;bt++){let Ot=N(at[bt],J[bt],ht);_?gt(Ot.x,Ot.y+M[h-1].y,M[h-1].x+nt):gt(Ot.x,Ot.y,u+nt)}}}_t(),Pt();function _t(){let j=n.length/3;if(d){let lt=0,nt=k*lt;for(let ht=0;ht<Y;ht++){let ut=Lt[ht];jt(ut[2]+nt,ut[1]+nt,ut[0]+nt)}lt=h+m*2,nt=k*lt;for(let ht=0;ht<Y;ht++){let ut=Lt[ht];jt(ut[0]+nt,ut[1]+nt,ut[2]+nt)}}else{for(let lt=0;lt<Y;lt++){let nt=Lt[lt];jt(nt[2],nt[1],nt[0])}for(let lt=0;lt<Y;lt++){let nt=Lt[lt];jt(nt[0]+k*h,nt[1]+k*h,nt[2]+k*h)}}i.addGroup(j,n.length/3-j,0)}function Pt(){let j=n.length/3,lt=0;ct(C,lt),lt+=C.length;for(let nt=0,ht=D.length;nt<ht;nt++){let ut=D[nt];ct(ut,lt),lt+=ut.length}i.addGroup(j,n.length/3-j,1)}function ct(j,lt){let nt=j.length;for(;--nt>=0;){let ht=nt,ut=nt-1;ut<0&&(ut=j.length-1);for(let st=0,at=h+m*2;st<at;st++){let bt=k*st,It=k*(st+1),Ot=lt+ht+bt,O=lt+ut+bt,re=lt+ut+It,Xt=lt+ht+It;dt(Ot,O,re,Xt)}}}function gt(j,lt,nt){l.push(j),l.push(lt),l.push(nt)}function jt(j,lt,nt){wt(j),wt(lt),wt(nt);let ht=n.length/3,ut=v.generateTopUV(i,n,ht-3,ht-2,ht-1);qt(ut[0]),qt(ut[1]),qt(ut[2])}function dt(j,lt,nt,ht){wt(j),wt(lt),wt(ht),wt(lt),wt(nt),wt(ht);let ut=n.length/3,st=v.generateSideWallUV(i,n,ut-6,ut-3,ut-2,ut-1);qt(st[0]),qt(st[1]),qt(st[3]),qt(st[1]),qt(st[2]),qt(st[3])}function wt(j){n.push(l[j*3+0]),n.push(l[j*3+1]),n.push(l[j*3+2])}function qt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return I0(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new $h[n.type]().fromJSON(n)),new s(i,t.options)}},P0={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[n*3],h=t[n*3+1];return[new et(r,a),new et(o,l),new et(c,h)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new et(a,1-l),new et(c,1-u),new et(d,1-p),new et(x,1-g)]:[new et(o,1-l),new et(h,1-u),new et(f,1-p),new et(m,1-g)]}};function I0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ia=class s extends Ml{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},La=class s extends ge{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=ae(n,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new U,d=new et,f=new U,p=new U,x=new U,m=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let v=0;v<=e;v++){let M=i+v*h*n,_=Math.sin(M),w=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*_,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),d.x=v/e,d.y=b/(t.length-1),o.push(d.x,d.y);let y=l[3*b+0]*_,S=l[3*b+1],A=l[3*b+0]*w;c.push(y,S,A)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let _=M+v*t.length,w=_,b=_+t.length,y=_+t.length+1,S=_+1;r.push(w,b,S),r.push(y,S,b)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Xe=class s extends ge{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let v=g*d-a;for(let M=0;M<c;M++){let _=M*u-r;p.push(_,-v,0),x.push(0,0,1),m.push(M/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<o;v++){let M=v+c*g,_=v+c*(g+1),w=v+1+c*(g+1),b=v+1+c*g;f.push(M,_,b),f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var pr=class s extends ge{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],M=g/i,_=a+M*o,w=t*Math.cos(_),b=Math.sqrt(t*t-w*w),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let A=S/e,R=n+A*r;u.x=-b*Math.cos(R),u.y=w,u.z=b*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+y,1-M),v.push(c++)}h.push(v)}for(let g=0;g<i;g++)for(let v=0;v<e;v++){let M=h[g][v+1],_=h[g][v],w=h[g+1][v],b=h[g+1][v+1];(g!==0||a>0)&&f.push(M,_,b),(g!==i-1||l<Math.PI)&&f.push(_,w,b)}this.setIndex(f),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(x,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Da=class s extends ge{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=i;x++){let m=a+x/i*o;for(let g=0;g<=n;g++){let v=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(v),f.y=(t+e*Math.cos(m))*Math.sin(v),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/n),u.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=n;m++){let g=(n+1)*x+m-1,v=(n+1)*(x-1)+m-1,M=(n+1)*(x-1)+m,_=(n+1)*x+m;l.push(g,v,_),l.push(v,M,_)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function bs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Jd(n))n.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Jd(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function li(s){let t={};for(let e=0;e<s.length;e++){let i=bs(s[e]);for(let n in i)t[n]=i[n]}return t}function Jd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function L0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Du(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var pi={clone:bs,merge:li},D0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,we=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=D0,this.fragmentShader=N0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bs(t.uniforms),this.uniformsGroups=L0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new kt().setHex(n.value);break;case"v2":this.uniforms[i].value=new et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new se().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Rl=class extends we{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Jt=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},un=class extends Jt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ae(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){fs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Na=class extends Ni{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ja,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}};var Cl=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Pl=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Xn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Il=class extends Xn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xh,endingEnd:Xh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case qh:r=t,o=2*e-i;break;case Yh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case qh:a=t,l=2*i-e;break;case Yh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,M=(-1-f)*m+(1.5+f)*x+.5*p,_=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+v*a[c+w]+M*a[l+w]+_*a[u+w];return r}},Ll=class extends Xn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Dl=class extends Xn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Nl=class extends Xn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,v=u[g],M=u[g+1],_=t*d+p*2,w=h[_],b=h[_+1],y=U0(i,e,v,w,n);r[p]=Hf(y,x,M,b,m)}return r}};function Hf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function F0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function U0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Hf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=F0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ti=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Qo(t.settings)&&(i.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case dl:e=this.InterpolantFactoryMethodLinear;break;case il:e=this.InterpolantFactoryMethodSmooth;break;case Wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $t("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return dl;case this.InterpolantFactoryMethodSmooth:return il;case this.InterpolantFactoryMethodBezier:return Wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Qo(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Qo(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Em(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===il,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Qo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Kd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function jd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ti.prototype.ValueTypeName="";Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=dl;var qn=class extends Ti{constructor(t,e,i){super(t,e,i)}};qn.prototype.ValueTypeName="bool";qn.prototype.ValueBufferType=Array;qn.prototype.DefaultInterpolation=sa;qn.prototype.InterpolantFactoryMethodLinear=void 0;qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};Fl.prototype.ValueTypeName="color";var Ul=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};Ul.prototype.ValueTypeName="number";var Ol=class extends Xn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)bi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Fa=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ol(this.times,this.values,this.getValueSize(),t)}};Fa.prototype.ValueTypeName="quaternion";Fa.prototype.InterpolantFactoryMethodSmooth=void 0;var Yn=class extends Ti{constructor(t,e,i){super(t,e,i)}};Yn.prototype.ValueTypeName="string";Yn.prototype.ValueBufferType=Array;Yn.prototype.DefaultInterpolation=sa;Yn.prototype.InterpolantFactoryMethodLinear=void 0;Yn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bl=class extends Ti{constructor(t,e,i,n){super(t,e,i,n)}};Bl.prototype.ValueTypeName="vector";var zl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gf=new zl,kl=class{constructor(t){this.manager=t!==void 0?t:Gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=class extends ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ua=class extends vs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Vh=new se,Qd=new U,tf=new U,mr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wn,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qd),tf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Vh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Vh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Vh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tl=new U,el=new bi,on=new U,Oa=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new se,this.projectionMatrix=new se,this.projectionMatrixInverse=new se,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tl,el,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,on.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(tl,el,on),on.x===1&&on.y===1&&on.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tl,el,on.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Vn=new U,ef=new et,nf=new et,ei=class extends Oa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-t/Vn.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Qh=class extends mr{constructor(){super(new ei(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ms*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ba=class extends vs{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},tu=class extends mr{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}},za=class extends vs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},_s=class extends Oa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends mr{constructor(){super(new _s(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ka=class extends vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,Qs=1,Zn=class extends ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new ei(js,Qs,t,e);n.layers=this.layers,this.add(n);let r=new ei(js,Qs,t,e);r.layers=this.layers,this.add(r);let a=new ei(js,Qs,t,e);a.layers=this.layers,this.add(a);let o=new ei(js,Qs,t,e);o.layers=this.layers,this.add(o);let l=new ei(js,Qs,t,e);l.layers=this.layers,this.add(l);let c=new ei(js,Qs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Li)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Hl=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ha=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=O0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function O0(){this._document.hidden===!1&&this.reset()}var Nu="\\[\\]\\.:\\/",B0=new RegExp("["+Nu+"]","g"),Fu="[^"+Nu+"]",z0="[^"+Nu.replace("\\.","")+"]",k0=/((?:WC+[\/:])*)/.source.replace("WC",Fu),H0=/(WCOD+)?/.source.replace("WCOD",z0),G0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fu),V0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fu),W0=new RegExp("^"+k0+H0+G0+V0+"$"),X0=["material","materials","bones","map"],iu=class{constructor(t,e,i){let n=i||Ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ce=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(B0,"")}static parseTrackName(t){let e=W0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);X0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ce.Composite=iu;Ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ce.prototype.GetterByBindingType=[Ce.prototype._getValue_direct,Ce.prototype._getValue_array,Ce.prototype._getValue_arrayElement,Ce.prototype._getValue_toArray];Ce.prototype.SetterByBindingTypeAndVersioning=[[Ce.prototype._setValue_direct,Ce.prototype._setValue_direct_setNeedsUpdate,Ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_array,Ce.prototype._setValue_array_setNeedsUpdate,Ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_arrayElement,Ce.prototype._setValue_arrayElement_setNeedsUpdate,Ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ce.prototype._setValue_fromArray,Ce.prototype._setValue_fromArray_setNeedsUpdate,Ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WM=new Float32Array(1);var Hu=class Hu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Hu.prototype.isMatrix2=!0;var nu=Hu;function Uu(s,t,e,i){let n=q0(i);switch(e){case Mu:return s*t;case Kl:return s*t/n.components*n.byteLength;case jl:return s*t/n.components*n.byteLength;case Kn:return s*t*2/n.components*n.byteLength;case Ql:return s*t*2/n.components*n.byteLength;case Su:return s*t*3/n.components*n.byteLength;case Ai:return s*t*4/n.components*n.byteLength;case tc:return s*t*4/n.components*n.byteLength;case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Za:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:case sc:return Math.max(s,16)*Math.max(t,8)/4;case ec:case nc:return Math.max(s,8)*Math.max(t,8)/2;case rc:case ac:case lc:case cc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oc:case Ja:case hc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case dc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case xc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case _c:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ec:case Tc:case Ac:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Rc:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ka:case Pc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function q0(s){switch(s){case oi:case xu:return{byteLength:1,components:1};case vr:case vu:case Oe:return{byteLength:2,components:1};case $l:case Jl:return{byteLength:2,components:4};case Ki:case Zl:case Oi:return{byteLength:4,components:1};case _u:case yu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function hp(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function K0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var j0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Q0=`#ifdef USE_ALPHAHASH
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
#endif`,tg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ig=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ng=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sg=`#ifdef USE_AOMAP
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
#endif`,rg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ag=`#ifdef USE_BATCHING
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
#endif`,og=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ug=`#ifdef USE_IRIDESCENCE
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
#endif`,dg=`#ifdef USE_BUMPMAP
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
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,vg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,_g=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Mg=`#define PI 3.141592653589793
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
} // validated`,Sg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ag="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ig=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dg=`#ifdef USE_ENVMAP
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
#endif`,Ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Og=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Bg=`#ifdef USE_GRADIENTMAP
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
}`,zg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,$g=`uniform sampler2D dfgLUT;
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
}`,Jg=`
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,jg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ox=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,cx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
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
#endif`,dx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fx=`#ifdef USE_MORPHTARGETS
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
#endif`,px=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_x=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Px=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ix=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ux=`float getShadowMask() {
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
}`,Ox=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bx=`#ifdef USE_SKINNING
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
#endif`,zx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xx=`#ifdef USE_TRANSMISSION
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
#endif`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Kx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jx=`uniform sampler2D t2D;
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
}`,Qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tv=`uniform float backgroundBlurriness;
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
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`#include <common>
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
}`,sv=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#define LAMBERT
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define MATCAP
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
}`,gv=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,vv=`#define NORMAL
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
}`,_v=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,wv=`#define TOON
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
}`,Ev=`uniform float size;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Av=`#include <common>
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
}`,Rv=`uniform vec3 color;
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
}`,Cv=`uniform float rotation;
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
}`,Pv=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:j0,alphahash_pars_fragment:Q0,alphamap_fragment:tg,alphamap_pars_fragment:eg,alphatest_fragment:ig,alphatest_pars_fragment:ng,aomap_fragment:sg,aomap_pars_fragment:rg,batching_pars_vertex:ag,batching_vertex:og,begin_vertex:lg,beginnormal_vertex:cg,bsdfs:hg,iridescence_fragment:ug,bumpmap_pars_fragment:dg,clipping_planes_fragment:fg,clipping_planes_pars_fragment:pg,clipping_planes_pars_vertex:mg,clipping_planes_vertex:gg,color_fragment:xg,color_pars_fragment:vg,color_pars_vertex:_g,color_vertex:yg,common:Mg,defaultnormal_vertex:Sg,displacementmap_pars_vertex:bg,displacementmap_vertex:wg,emissivemap_fragment:Eg,emissivemap_pars_fragment:Tg,colorspace_fragment:Ag,colorspace_pars_fragment:Rg,envmap_fragment:Cg,envmap_common_pars_fragment:Pg,envmap_pars_fragment:Ig,envmap_pars_vertex:Lg,envmap_physical_pars_fragment:Vg,envmap_vertex:Dg,fog_vertex:Ng,fog_pars_vertex:Fg,fog_fragment:Ug,fog_pars_fragment:Og,gradientmap_pars_fragment:Bg,lightmap_pars_fragment:zg,lights_lambert_fragment:kg,lights_lambert_pars_fragment:Hg,lights_pars_begin:Gg,lights_toon_fragment:Wg,lights_toon_pars_fragment:Xg,lights_phong_fragment:qg,lights_phong_pars_fragment:Yg,lights_physical_fragment:Zg,lights_physical_pars_fragment:$g,lights_fragment_begin:Jg,lights_fragment_maps:Kg,lights_fragment_end:jg,lightprobes_pars_fragment:Qg,logdepthbuf_fragment:tx,logdepthbuf_pars_fragment:ex,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:nx,map_fragment:sx,map_pars_fragment:rx,map_particle_fragment:ax,map_particle_pars_fragment:ox,metalnessmap_fragment:lx,metalnessmap_pars_fragment:cx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:dx,morphtarget_pars_vertex:fx,morphtarget_vertex:px,normal_fragment_begin:mx,normal_fragment_maps:gx,normal_pars_fragment:xx,normal_pars_vertex:vx,normal_vertex:_x,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:wx,opaque_fragment:Ex,packing:Tx,premultiplied_alpha_fragment:Ax,project_vertex:Rx,dithering_fragment:Cx,dithering_pars_fragment:Px,roughnessmap_fragment:Ix,roughnessmap_pars_fragment:Lx,shadowmap_pars_fragment:Dx,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ux,skinbase_vertex:Ox,skinning_pars_vertex:Bx,skinning_vertex:zx,skinnormal_vertex:kx,specularmap_fragment:Hx,specularmap_pars_fragment:Gx,tonemapping_fragment:Vx,tonemapping_pars_fragment:Wx,transmission_fragment:Xx,transmission_pars_fragment:qx,uv_pars_fragment:Yx,uv_pars_vertex:Zx,uv_vertex:$x,worldpos_vertex:Jx,background_vert:Kx,background_frag:jx,backgroundCube_vert:Qx,backgroundCube_frag:tv,cube_vert:ev,cube_frag:iv,depth_vert:nv,depth_frag:sv,distance_vert:rv,distance_frag:av,equirect_vert:ov,equirect_frag:lv,linedashed_vert:cv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:dv,meshlambert_vert:fv,meshlambert_frag:pv,meshmatcap_vert:mv,meshmatcap_frag:gv,meshnormal_vert:xv,meshnormal_frag:vv,meshphong_vert:_v,meshphong_frag:yv,meshphysical_vert:Mv,meshphysical_frag:Sv,meshtoon_vert:bv,meshtoon_frag:wv,points_vert:Ev,points_frag:Tv,shadow_vert:Av,shadow_frag:Rv,sprite_vert:Cv,sprite_frag:Pv},Ut={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},fn={basic:{uniforms:li([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:li([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:li([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:li([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:li([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new kt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:li([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:li([Ut.points,Ut.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:li([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:li([Ut.common,Ut.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:li([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:li([Ut.sprite,Ut.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distance:{uniforms:li([Ut.common,Ut.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distance_vert,fragmentShader:oe.distance_frag},shadow:{uniforms:li([Ut.lights,Ut.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};fn.physical={uniforms:li([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Lc={r:0,b:0,g:0},Iv=new se,up=new ie;up.set(-1,0,0,0,1,0,0,0,1);function Lv(s,t,e,i,n,r){let a=new kt(0),o=n===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let _=v.backgroundBlurriness>0;M=t.get(M,_)}return M}function p(v){let M=!1,_=f(v);_===null?m(a,o):_&&_.isColor&&(m(_,1),M=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,M){let _=f(M);_&&_.isCubeTexture?(c===void 0&&(c=new At(new de(1,1,1),new we({name:"BackgroundCubeMaterial",uniforms:bs(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(up),c.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,(h!==_||u!==_.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new At(new Xe(2,2),new we({name:"BackgroundMaterial",uniforms:bs(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=he.getTransfer(_.colorSpace)!==ye,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,M){v.getRGB(Lc,Du(s)),e.buffers.color.setClear(Lc.r,Lc.g,Lc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,M=1){a.set(v),o=M,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:p,addToRenderList:x,dispose:g}}function Dv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(D,F,G,P,C){let N=!1,k=u(D,P,G,F);r!==k&&(r=k,c(r.object)),N=f(D,P,G,C),N&&p(D,P,G,C),C!==null&&t.update(C,s.ELEMENT_ARRAY_BUFFER),(N||a)&&(a=!1,_(D,F,G,P),C!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function l(){return s.createVertexArray()}function c(D){return s.bindVertexArray(D)}function h(D){return s.deleteVertexArray(D)}function u(D,F,G,P){let C=P.wireframe===!0,N=i[F.id];N===void 0&&(N={},i[F.id]=N);let k=D.isInstancedMesh===!0?D.id:0,V=N[k];V===void 0&&(V={},N[k]=V);let B=V[G.id];B===void 0&&(B={},V[G.id]=B);let W=B[C];return W===void 0&&(W=d(l()),B[C]=W),W}function d(D){let F=[],G=[],P=[];for(let C=0;C<e;C++)F[C]=0,G[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:P,object:D,attributes:{},index:null}}function f(D,F,G,P){let C=r.attributes,N=F.attributes,k=0,V=G.getAttributes();for(let B in V)if(V[B].location>=0){let J=C[B],ft=N[B];if(ft===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(ft=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(ft=D.instanceColor)),J===void 0||J.attribute!==ft||ft&&J.data!==ft.data)return!0;k++}return r.attributesNum!==k||r.index!==P}function p(D,F,G,P){let C={},N=F.attributes,k=0,V=G.getAttributes();for(let B in V)if(V[B].location>=0){let J=N[B];J===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(J=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(J=D.instanceColor));let ft={};ft.attribute=J,J&&J.data&&(ft.data=J.data),C[B]=ft,k++}r.attributes=C,r.attributesNum=k,r.index=P}function x(){let D=r.newAttributes;for(let F=0,G=D.length;F<G;F++)D[F]=0}function m(D){g(D,0)}function g(D,F){let G=r.newAttributes,P=r.enabledAttributes,C=r.attributeDivisors;G[D]=1,P[D]===0&&(s.enableVertexAttribArray(D),P[D]=1),C[D]!==F&&(s.vertexAttribDivisor(D,F),C[D]=F)}function v(){let D=r.newAttributes,F=r.enabledAttributes;for(let G=0,P=F.length;G<P;G++)F[G]!==D[G]&&(s.disableVertexAttribArray(G),F[G]=0)}function M(D,F,G,P,C,N,k){k===!0?s.vertexAttribIPointer(D,F,G,C,N):s.vertexAttribPointer(D,F,G,P,C,N)}function _(D,F,G,P){x();let C=P.attributes,N=G.getAttributes(),k=F.defaultAttributeValues;for(let V in N){let B=N[V];if(B.location>=0){let W=C[V];if(W===void 0&&(V==="instanceMatrix"&&D.instanceMatrix&&(W=D.instanceMatrix),V==="instanceColor"&&D.instanceColor&&(W=D.instanceColor)),W!==void 0){let J=W.normalized,ft=W.itemSize,Lt=t.get(W);if(Lt===void 0)continue;let Y=Lt.buffer,pt=Lt.type,_t=Lt.bytesPerElement,Pt=pt===s.INT||pt===s.UNSIGNED_INT||W.gpuType===Zl;if(W.isInterleavedBufferAttribute){let ct=W.data,gt=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,jt=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let dt=0;dt<B.locationSize;dt++)g(B.location+dt,ct.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let dt=0;dt<B.locationSize;dt++)m(B.location+dt);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let dt=0;dt<B.locationSize;dt++)M(B.location+dt,ft/B.locationSize,pt,J,gt*_t,(jt+ft/B.locationSize*dt)*_t,Pt)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<B.locationSize;ct++)g(B.location+ct,W.meshPerAttribute);D.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<B.locationSize;ct++)m(B.location+ct);s.bindBuffer(s.ARRAY_BUFFER,Y);for(let ct=0;ct<B.locationSize;ct++)M(B.location+ct,ft/B.locationSize,pt,J,ft*_t,ft/B.locationSize*ct*_t,Pt)}}else if(k!==void 0){let J=k[V];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(B.location,J);break;case 3:s.vertexAttrib3fv(B.location,J);break;case 4:s.vertexAttrib4fv(B.location,J);break;default:s.vertexAttrib1fv(B.location,J)}}}}v()}function w(){A();for(let D in i){let F=i[D];for(let G in F){let P=F[G];for(let C in P){let N=P[C];for(let k in N)h(N[k].object),delete N[k];delete P[C]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let F=i[D.id];for(let G in F){let P=F[G];for(let C in P){let N=P[C];for(let k in N)h(N[k].object),delete N[k];delete P[C]}}delete i[D.id]}function y(D){for(let F in i){let G=i[F];for(let P in G){let C=G[P];if(C[D.id]===void 0)continue;let N=C[D.id];for(let k in N)h(N[k].object),delete N[k];delete C[D.id]}}}function S(D){for(let F in i){let G=i[F],P=D.isInstancedMesh===!0?D.id:0,C=G[P];if(C!==void 0){for(let N in C){let k=C[N];for(let V in k)h(k[V].object),delete k[V];delete C[N]}delete G[P],Object.keys(G).length===0&&delete i[F]}}}function A(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Nv(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Fv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Ai&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===Oe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==oi&&y!==Oi&&!S&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:_,maxSamples:w,samples:b}}function Uv(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Yi,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,M=v*4,_=g.clippingState||null;l.value=_,_=h(p,d,M,f);for(let w=0;w!==M;++w)_[w]=e[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,_=f;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var ws=class extends Le{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new xa(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new de(5,5,5),r=new we({name:"CubemapFromEquirect",uniforms:bs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:je});r.uniforms.tEquirect.value=e;let a=new At(n,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=di),new Zn(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Vf=256,Ov=3,Bv=20,dp=256,fp=16,zv=3,kv=new U,Hv=new kt,yr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zn(1,10,null),this._boxMesh=new At(new de(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=kv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Hv));let m=new Zn(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Vf,Cu(t))}_fromTexture(t,e){t.mapping===Ss||t.mapping===xr?this._setSize(t.image.length===0?Vf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Wf(t,!1,!1),i=Math.log2(t)-Ov;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ss||t.mapping===xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Gv(),this._integrationMaterial=Vv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fp);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-zv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(dp*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Wv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Wf(s,t,e){return new ws(s,{minFilter:Ji,generateMipmaps:t,type:Oe,colorSpace:ps,depthBuffer:e})}function eo(s,t,e){return new we({name:s,uniforms:t,vertexShader:oe.cube_vert,fragmentShader:e,side:qe,blending:je,depthTest:!1,depthWrite:!1})}function Gv(){return eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dp}u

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
	`)}function Vv(){return eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function Wv(){return eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Bv}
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
	`)}function Xf(){return eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qf(){return eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Xv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Xl||f===ql)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new ws(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Xl||f===ql,x=f===Ss||f===xr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new yr(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new yr(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Xl?d.mapping=Ss:f===ql&&(d.mapping=xr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function qv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&fs("WebGLRenderer: "+i+" extension not supported."),n}}}function Yv(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.array.length:m.array.length/3-1,M=m.count>=65535?da:ua,_=new M(Math.ceil(v/3)*6,1),w=_.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,A=0;S<v;S+=3){let R=y[S+0],D=y[S+1],F=y[S+2];w[A++]=R,w[A++]=D,w[A++]=D,w[A++]=F,w[A++]=F,w[A++]=R}}else{g=m.version;for(let y=0,S=0;y<v;y+=3){let A=y+0,R=y+1,D=y+2;w[S++]=A,w[S++]=R,w[S++]=R,w[S++]=D,w[S++]=D,w[S++]=A}}_.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,_)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let x=n[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function Zv(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function $v(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Qt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function Jv(s,t,e){let i=new WeakMap,n=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let A=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",A)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],M=0;f===!0&&(M=1),p===!0&&(M=2),x===!0&&(M=3);let _=o.attributes.position.count*M,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*w*4*u),y=new la(b,_,w,u);y.type=Oi,y.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let D=m[R],F=g[R],G=v[R],P=_*w*4*R;for(let C=0;C<D.count;C++){let N=C*S;f===!0&&(n.fromBufferAttribute(D,C),b[P+N+0]=n.x,b[P+N+1]=n.y,b[P+N+2]=n.z,b[P+N+3]=0),p===!0&&(n.fromBufferAttribute(F,C),b[P+N+4]=n.x,b[P+N+5]=n.y,b[P+N+6]=n.z,b[P+N+7]=0),x===!0&&(n.fromBufferAttribute(G,C),b[P+N+8]=n.x,b[P+N+9]=n.y,b[P+N+10]=n.z,b[P+N+11]=G.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new et(_,w)},i.set(o,d),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Kv(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var jv={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[du]:"CINEON_TONE_MAPPING",[Wa]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[fu]:"CUSTOM_TONE_MAPPING"};function Qv(s,t,e,i,n,r){let a=new Le(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ge;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let u=new Rl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new At(h,u),f=new _s(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,M=[],_=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let y=0;y<M.length;y++){let S=M[y];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){M=w,_=M.length>0&&M[0].isRenderPass===!0;let b=a.width,y=a.height;M.length>0&&o===null&&(o=new Le(b,y,{type:Oe,depthBuffer:!1,stencilBuffer:!1}),l=new Le(b,y,{type:Oe,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&M.some(A=>A.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Zi(b,y),r===!0&&(c.format=ji,c.type=Rn)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(b,y),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===Ui&&M.length===0)return!1;if(v=b,b!==null){let y=b.width,S=b.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=Ui,!0},this.hasRenderPass=function(){return _},this.end=function(w,b){w.toneMapping=g,m=!0;let y=a,S=o;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(w,S,y,b),R.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},he.getTransfer(p)===ye&&(u.defines.SRGB_TRANSFER="");let A=jv[x];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(v),w.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var pp=new fi,mp=new Zi(1,1),gp=new _a(1),xp=new la,vp=new ml,_p=new xa,Yf=[],Zf=[],$f=new Float32Array(16),Jf=new Float32Array(9),Kf=new Float32Array(4);function Mr(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Yf[n];if(r===void 0&&(r=new Float32Array(n),Yf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ye(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ze(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Fc(s,t){let e=Zf[t];e===void 0&&(e=new Int32Array(t),Zf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function t_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function e_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2fv(this.addr,t),Ze(e,t)}}function i_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;s.uniform3fv(this.addr,t),Ze(e,t)}}function n_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4fv(this.addr,t),Ze(e,t)}}function s_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Kf.set(i),s.uniformMatrix2fv(this.addr,!1,Kf),Ze(e,i)}}function r_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;Jf.set(i),s.uniformMatrix3fv(this.addr,!1,Jf),Ze(e,i)}}function a_(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(Ye(e,i))return;$f.set(i),s.uniformMatrix4fv(this.addr,!1,$f),Ze(e,i)}}function o_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2iv(this.addr,t),Ze(e,t)}}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3iv(this.addr,t),Ze(e,t)}}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4iv(this.addr,t),Ze(e,t)}}function u_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function d_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;s.uniform2uiv(this.addr,t),Ze(e,t)}}function f_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;s.uniform3uiv(this.addr,t),Ze(e,t)}}function p_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;s.uniform4uiv(this.addr,t),Ze(e,t)}}function Uc(s){return s.version===0&&(s.compareFunction=Eu,s.needsUpdate=!0),s}function m_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Uc(mp):r=pp,e.setTexture2D(t||r,n)}function g_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||vp,n)}function x_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Uc(gp):r=_p,e.setTextureCube(t||r,n)}function v_(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||xp,n)}function __(s){switch(s){case 5126:return t_;case 35664:return e_;case 35665:return i_;case 35666:return n_;case 35674:return s_;case 35675:return r_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return l_;case 35668:case 35672:return c_;case 35669:case 35673:return h_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return x_;case 36289:case 36303:case 36311:case 36292:return v_}}function y_(s,t){s.uniform1fv(this.addr,t)}function M_(s,t){let e=Mr(t,this.size,2);s.uniform2fv(this.addr,e)}function S_(s,t){let e=Mr(t,this.size,3);s.uniform3fv(this.addr,e)}function b_(s,t){let e=Mr(t,this.size,4);s.uniform4fv(this.addr,e)}function w_(s,t){let e=Mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function E_(s,t){let e=Mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function T_(s,t){let e=Mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function A_(s,t){s.uniform1iv(this.addr,t)}function R_(s,t){s.uniform2iv(this.addr,t)}function C_(s,t){s.uniform3iv(this.addr,t)}function P_(s,t){s.uniform4iv(this.addr,t)}function I_(s,t){s.uniform1uiv(this.addr,t)}function L_(s,t){s.uniform2uiv(this.addr,t)}function D_(s,t){s.uniform3uiv(this.addr,t)}function N_(s,t){s.uniform4uiv(this.addr,t)}function F_(s,t,e){let i=this.cache,n=t.length,r=Fc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Uc(mp):a=pp;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function U_(s,t,e){let i=this.cache,n=t.length,r=Fc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||vp,r[a])}function O_(s,t,e){let i=this.cache,n=t.length,r=Fc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Uc(gp):a=_p;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function B_(s,t,e){let i=this.cache,n=t.length,r=Fc(e,n);Ye(i,r)||(s.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||xp,r[a])}function z_(s){switch(s){case 5126:return y_;case 35664:return M_;case 35665:return S_;case 35666:return b_;case 35674:return w_;case 35675:return E_;case 35676:return T_;case 5124:case 35670:return A_;case 35667:case 35671:return R_;case 35668:case 35672:return C_;case 35669:case 35673:return P_;case 5125:return I_;case 36294:return L_;case 36295:return D_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return F_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return B_}}var Wu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},Xu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=z_(e.type)}},qu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Gu=/(\w+)(\])?(\[|\.)?/g;function jf(s,t){s.seq.push(t),s.map[t.id]=t}function k_(s,t,e){let i=s.name,n=i.length;for(Gu.lastIndex=0;;){let r=Gu.exec(i),a=Gu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){jf(e,c===void 0?new Wu(o,s,t):new Xu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new qu(o),jf(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);k_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Qf(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var H_=37297,G_=0;function V_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var tp=new ie;function W_(s){he._getMatrix(tp,he.workingColorSpace,s);let t=`mat3( ${tp.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(s)){case ra:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ep(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V_(s.getShaderSource(t),o)}else return r}function X_(s,t){let e=W_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var q_={[hu]:"Linear",[uu]:"Reinhard",[du]:"Cineon",[Wa]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[fu]:"Custom"};function Y_(s,t){let e=q_[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Dc=new U;function Z_(){he.getLuminanceCoefficients(Dc);let s=Dc.x.toFixed(4),t=Dc.y.toFixed(4),e=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function $_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(to).join(`
`)}function J_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function K_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function to(s){return s!==""}function ip(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function np(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yu(s){return s.replace(j_,Q_)}function Q_(s,t){let e=oe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Yu(e)}var ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sp(s){return s.replace(ty,ey)}function ey(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function rp(s){let t=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var iy={[ys]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function ny(s){return iy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sy={[xr]:"ENVMAP_MODE_REFRACTION"};function ry(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":sy[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ay={[cu]:"ENVMAP_BLENDING_MULTIPLY",[yf]:"ENVMAP_BLENDING_MIX",[Mf]:"ENVMAP_BLENDING_ADD"};function oy(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":ay[s.combine]||"ENVMAP_BLENDING_NONE"}function ly(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ny(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ry(e),u=oy(e),d=$_(e),f=J_(r),p=n.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(to).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(to).join(`
`),m.length>0&&(m+=`
`)):(x=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(to).join(`
`),m=[rp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?oe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?Y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,X_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(to).join(`
`)),a=Yu(a),a=ip(a,e),a=np(a,e),o=Yu(o),o=ip(o,e),o=np(o,e),a=sp(a),o=sp(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+a,M=g+m+o,_=Qf(n,n.VERTEX_SHADER,v),w=Qf(n,n.FRAGMENT_SHADER,M);n.attachShader(p,_),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function b(R){if(s.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",F=n.getShaderInfoLog(_)||"",G=n.getShaderInfoLog(w)||"",P=D.trim(),C=F.trim(),N=G.trim(),k=!0,V=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,_,w);else{let B=ep(n,_,"vertex"),W=ep(n,w,"fragment");Qt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+B+`
`+W)}else P!==""?$t("WebGLProgram: Program Info Log:",P):(C===""||N==="")&&(V=!1);V&&(R.diagnostics={runnable:k,programLog:P,vertexShader:{log:C,prefix:x},fragmentShader:{log:N,prefix:m}})}n.deleteShader(_),n.deleteShader(w),y=new _r(n,p),S=K_(n,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(p,H_)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=G_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var cy=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $u(t),e.set(t,i)),i}},$u=class{constructor(t){this.id=cy++,this.code=t,this.usedTimes=0}};function hy(s){return s===Kn||s===Ja||s===Ka}function uy(s,t,e,i,n,r){let a=new ca,o=new Zu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,A,R,D,F){let G=R.fog,P=D.geometry,C=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,N=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,k=t.get(y.envMap||C,N),V=d[y.type],B=i.precision;y.precision!==null&&(B=i.getMaxPrecision(y.precision),B!==y.precision&&$t("WebGLProgram.getParameters:",y.precision,"not supported, using",B,"instead."));let W=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,J=W!==void 0?W.length:0,ft=0;P.morphAttributes.position!==void 0&&(ft=1),P.morphAttributes.normal!==void 0&&(ft=2),P.morphAttributes.color!==void 0&&(ft=3);let Lt,Y,pt,_t;if(V){let Rt=fn[V];Lt=Rt.vertexShader,Y=Rt.fragmentShader}else{Lt=y.vertexShader,Y=y.fragmentShader;let Rt=o.getVertexShaderStage(y),ve=o.getFragmentShaderStage(y);o.update(y,Rt,ve),pt=Rt.id,_t=ve.id}let Pt=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),gt=D.isInstancedMesh===!0,jt=D.isBatchedMesh===!0,dt=!!y.map,wt=!!y.matcap,qt=!!k,j=qt&&k.isPMREMTexture===!0,lt=!!y.aoMap,nt=!!y.lightMap,ht=!!y.bumpMap&&y.wireframe===!1,ut=!!y.normalMap,st=!!y.displacementMap,at=!!y.emissiveMap,bt=!!y.metalnessMap,It=!!y.roughnessMap,Ot=y.anisotropy>0,O=y.clearcoat>0,re=y.diffuseRoughness>0,Xt=y.dispersion>0,Zt=y.retroreflectivity>0,mt=y.iridescence>0,pe=y.sheen>0,Ht=y.transmission>0,Yt=Ot&&!!y.anisotropyMap,I=O&&!!y.clearcoatMap,E=O&&!!y.clearcoatNormalMap,X=O&&!!y.clearcoatRoughnessMap,xt=re&&!!y.diffuseRoughnessMap,it=mt&&!!y.iridescenceMap,Mt=mt&&!!y.iridescenceThicknessMap,Et=pe&&!!y.sheenColorMap,Q=pe&&!!y.sheenRoughnessMap,tt=!!y.specularMap,St=!!y.specularColorMap,L=!!y.specularIntensityMap,z=Ht&&!!y.transmissionMap,$=Ht&&!!y.thicknessMap,rt=!!y.gradientMap,ot=!!y.alphaMap,yt=y.alphaTest>0,Nt=!!y.alphaHash,Kt=!!y.extensions,vt=Ui;y.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(vt=s.toneMapping);let zt=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,te={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Lt,fragmentShader:Y,defines:y.defines,customVertexShaderID:pt,customFragmentShaderID:_t,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:B,batching:jt,batchingColor:jt&&D._colorsTexture!==null,instancing:gt,instancingColor:gt&&D.instanceColor!==null,instancingMorph:gt&&D.morphTexture!==null,outputColorSpace:Pt===null?s.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:he.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:dt,matcap:wt,envMap:qt,envMapMode:qt&&k.mapping,envMapPMREM:j,envMapMaxLod:j?zt.length-1:null,envMapSize:j?zt[0].width:null,aoMap:lt,lightMap:nt,bumpMap:ht,normalMap:ut,displacementMap:st,emissiveMap:at,normalMapObjectSpace:ut&&y.normalMapType===wf,normalMapTangentSpace:ut&&y.normalMapType===ja,packedNormalMap:ut&&y.normalMapType===ja&&hy(y.normalMap.format),metalnessMap:bt,roughnessMap:It,anisotropy:Ot,anisotropyMap:Yt,clearcoat:O,clearcoatMap:I,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:re,diffuseRoughnessMap:xt,dispersion:Xt,retroreflection:Zt,iridescence:mt,iridescenceMap:it,iridescenceThicknessMap:Mt,sheen:pe,sheenColorMap:Et,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:St,specularIntensityMap:L,transmission:Ht,transmissionMap:z,thicknessMap:$,gradientMap:rt,opaque:y.transparent===!1&&y.blending===Jn&&y.alphaToCoverage===!1,alphaMap:ot,alphaTest:yt,alphaHash:Nt,combine:y.combine,mapUv:dt&&f(y.map.channel),aoMapUv:lt&&f(y.aoMap.channel),lightMapUv:nt&&f(y.lightMap.channel),bumpMapUv:ht&&f(y.bumpMap.channel),normalMapUv:ut&&f(y.normalMap.channel),displacementMapUv:st&&f(y.displacementMap.channel),emissiveMapUv:at&&f(y.emissiveMap.channel),metalnessMapUv:bt&&f(y.metalnessMap.channel),roughnessMapUv:It&&f(y.roughnessMap.channel),anisotropyMapUv:Yt&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:it&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:tt&&f(y.specularMap.channel),specularColorMapUv:St&&f(y.specularColorMap.channel),specularIntensityMapUv:L&&f(y.specularIntensityMap.channel),transmissionMapUv:z&&f(y.transmissionMap.channel),thicknessMapUv:$&&f(y.thicknessMap.channel),alphaMapUv:ot&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ut||Ot),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!P.attributes.uv&&(dt||ot),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ut===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:ft,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:F.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:vt,decodeVideoTexture:dt&&y.map.isVideoTexture===!0&&he.getTransfer(y.map.colorSpace)===ye,decodeVideoTextureEmissive:at&&y.emissiveMap.isVideoTexture===!0&&he.getTransfer(y.emissiveMap.colorSpace)===ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ke,flipSided:y.side===qe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Kt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&y.extensions.multiDraw===!0||jt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return te.vertexUv1s=l.has(1),te.vertexUv2s=l.has(2),te.vertexUv3s=l.has(3),l.clear(),te}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let A in y.defines)S.push(A),S.push(y.defines[A]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function v(y){let S=d[y.type],A;if(S){let R=fn[S];A=pi.clone(R.uniforms)}else A=y.uniforms;return A}function M(y,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new ly(s,S,y,n),c.push(A),h.set(S,A)),A}function _(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:M,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function dy(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function fy(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function ap(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function op(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let v=s[t];return v===void 0?(v={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=p,v.materialVariant=a(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),t++,v}function l(d,f,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let M=o(d,f,p,x,m,g);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(d,f,p,x,m,g){let v=o(d,f,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(d,f){e.length>1&&e.sort(d||fy),i.length>1&&i.sort(f||ap),n.length>1&&n.sort(f||ap)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function py(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new op,s.set(i,[a])):n>=r.length?(a=new op,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function my(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new kt};break;case"SpotLight":e={position:new U,direction:new U,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function gy(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var xy=0;function vy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _y(s){let t=new my,e=gy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new se,a=new se;function o(c){let h=0,u=0,d=0;for(let F=0;F<9;F++)i.probe[F].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,v=0,M=0,_=0,w=0,b=0,y=0,S=0,A=0,R=0;c.sort(vy);for(let F=0,G=c.length;F<G;F++){let P=c[F],C=P.color,N=P.intensity,k=P.distance,V=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Kn?V=P.shadow.map.texture:V=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=C.r*N,u+=C.g*N,d+=C.b*N;else if(P.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(P.sh.coefficients[B],N);R++}else if(P.isSunLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[p]=J,i.sunShadowMap[p]=V;let ft=W.getViewportCount();for(let Lt=0;Lt<ft;Lt++)i.sunShadowMatrix[x+Lt]=W.getMatrix(Lt),i.sunShadowCascade[x+Lt]=W._cascadeData[Lt];x+=ft,p++}i.sun[f]=B,f++}else if(P.isDirectionalLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let W=P.shadow,J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.directionalShadow[m]=J,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=B,m++}else if(P.isSpotLight){let B=t.get(P);B.position.setFromMatrixPosition(P.matrixWorld),B.color.copy(C).multiplyScalar(N),B.distance=k,B.coneCos=Math.cos(P.angle),B.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),B.decay=P.decay,i.spot[v]=B;let W=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,W.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=W.matrix,P.castShadow){let J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,i.spotShadow[v]=J,i.spotShadowMap[v]=V,y++}v++}else if(P.isRectAreaLight){let B=t.get(P);B.color.copy(C).multiplyScalar(N),B.halfWidth.set(P.width*.5,0,0),B.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=B,M++}else if(P.isPointLight){let B=t.get(P);if(B.color.copy(P.color).multiplyScalar(P.intensity),B.distance=P.distance,B.decay=P.decay,P.castShadow){let W=P.shadow,J=e.get(P);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,i.pointShadow[g]=J,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=P.shadow.matrix,b++}i.point[g]=B,g++}else if(P.isHemisphereLight){let B=t.get(P);B.skyColor.copy(P.color).multiplyScalar(N),B.groundColor.copy(P.groundColor).multiplyScalar(N),i.hemi[_]=B,_++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let D=i.hash;(D.sunLength!==f||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==v||D.rectAreaLength!==M||D.hemiLength!==_||D.numSunShadows!==p||D.numDirectionalShadows!==w||D.numPointShadows!==b||D.numSpotShadows!==y||D.numSpotMaps!==S||D.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=M,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,D.sunLength=f,D.directionalLength=m,D.pointLength=g,D.spotLength=v,D.rectAreaLength=M,D.hemiLength=_,D.numSunShadows=p,D.numDirectionalShadows=w,D.numPointShadows=b,D.numSpotShadows=y,D.numSpotMaps=S,D.numLightProbes=R,i.version=xy++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let _=c[v];if(_.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),u++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function lp(s){let t=new _y(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function yy(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new lp(s),t.set(n,[o])):r>=a.length?(o=new lp(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var My=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sy=`uniform sampler2D shadow_pass;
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
}`,by=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],wy=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],cp=new se,Qa=new U,Vu=new U;function Ey(s,t,e){let i=new Wn,n=new et,r=new et,a=new Ie,o=new Cl,l=new Pl,c={},h=e.maxTextureSize,u={[$n]:qe,[qe]:$n,[ke]:ke},d=new we({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:My,fragmentShader:Sy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new ge;p.setAttribute("position",new be(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new At(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ys;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Vl&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ys);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),F=s.state;F.setBlending(je),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=g!==this.type;G&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(C=>C.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,C=b.length;P<C;P++){let N=b[P],k=N.shadow;if(k===void 0){$t("WebGLShadowMap:",N,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let V=k.getFrameExtents();n.multiply(V),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/V.x),n.x=r.x*V.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/V.y),n.y=r.y*V.y,k.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=B,k.map===null||G===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===gr){if(N.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Le(n.x,n.y,{format:Kn,type:Oe,minFilter:di,magFilter:di,generateMipmaps:!1}),k.map.texture.name=N.name+".shadowMap",k.map.depthTexture=new Zi(n.x,n.y,Oi),k.map.depthTexture.name=N.name+".shadowMapDepth",k.map.depthTexture.format=bn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ue,k.map.depthTexture.magFilter=Ue}else N.isPointLight?(k.map=new ws(n.x),k.map.depthTexture=new _a(n.x,Ki)):(k.map=new Le(n.x,n.y),k.map.depthTexture=new Zi(n.x,n.y,Ki)),k.map.depthTexture.name=N.name+".shadowMap",k.map.depthTexture.format=bn,this.type===ys?(k.map.depthTexture.compareFunction=B?wu:bu,k.map.depthTexture.minFilter=di,k.map.depthTexture.magFilter=di):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Ue,k.map.depthTexture.magFilter=Ue);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==n.x||k.map.height!==n.y)&&k.map.setSize(n.x,n.y);let W=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();N.isPointLight!==!0&&k.updateMatrices(N,S);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:S.layers;for(let ft=0;ft<W;ft++){let Lt=k.getCamera(ft);if(N.isPointLight){let Y=k.camera,pt=k.matrix,_t=N.distance||Y.far;_t!==Y.far&&(Y.far=_t,Y.updateProjectionMatrix()),Qa.setFromMatrixPosition(N.matrixWorld),Y.position.copy(Qa),Vu.copy(Y.position),Vu.add(by[ft]),Y.up.copy(wy[ft]),Y.lookAt(Vu),Y.updateMatrixWorld(),pt.makeTranslation(-Qa.x,-Qa.y,-Qa.z),cp.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),k._frustum.setFromProjectionMatrix(cp,Y.coordinateSystem,Y.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,ft),s.clear();else{ft===0&&(s.setRenderTarget(k.map),s.clear());let Y=k.getViewport(ft);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),F.viewport(a)}i=k.getFrustum(ft),_(y,S,Lt,N,J,this.type)}k.isPointLightShadow!==!0&&this.type===gr&&v(k,S),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(A,R,D)};function v(b,y){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Le(n.x,n.y,{format:Kn,type:Oe}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,S,f,x,null)}function M(b,y,S,A){let R=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,G=y.uuid,P=c[F];P===void 0&&(P={},c[F]=P);let C=P[G];C===void 0&&(C=R.clone(),P[G]=C,y.addEventListener("dispose",w)),R=C}if(R.visible=y.visible,R.wireframe=y.wireframe,A===gr?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:u[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=s.properties.get(R);F.light=S}return R}function _(b,y,S,A,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===gr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let P=t.update(b),C=b.material;if(Array.isArray(C)){let N=P.groups;for(let k=0,V=N.length;k<V;k++){let B=N[k],W=C[B.materialIndex];if(W&&W.visible){let J=M(b,W,A,D);b.onBeforeShadow(s,b,y,S,P,J,B),s.renderBufferDirect(S,null,P,J,b,B),b.onAfterShadow(s,b,y,S,P,J,B)}}}else if(C.visible){let N=M(b,C,A,D);b.onBeforeShadow(s,b,y,S,P,N,null),s.renderBufferDirect(S,null,P,N,b,null),b.onAfterShadow(s,b,y,S,P,N,null)}}let G=b.children;for(let P=0,C=G.length;P<C;P++)_(G[P],y,S,A,R,D)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let A=c[S],R=b.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function Ty(s,t){function e(){let L=!1,z=new Ie,$=null,rt=new Ie(0,0,0,0);return{setMask:function(ot){$!==ot&&!L&&(s.colorMask(ot,ot,ot,ot),$=ot)},setLocked:function(ot){L=ot},setClear:function(ot,yt,Nt,Kt,vt){vt===!0&&(ot*=Kt,yt*=Kt,Nt*=Kt),z.set(ot,yt,Nt,Kt),rt.equals(z)===!1&&(s.clearColor(ot,yt,Nt,Kt),rt.copy(z))},reset:function(){L=!1,$=null,rt.set(-1,0,0,0)}}}function i(){let L=!1,z=!1,$=null,rt=null,ot=null;return{setReversed:function(yt){if(z!==yt){let Nt=t.get("EXT_clip_control");yt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),z=yt;let Kt=ot;ot=null,this.setClear(Kt)}},getReversed:function(){return z},setTest:function(yt){yt?ct(s.DEPTH_TEST):gt(s.DEPTH_TEST)},setMask:function(yt){$!==yt&&!L&&(s.depthMask(yt),$=yt)},setFunc:function(yt){if(z&&(yt=Nf[yt]),rt!==yt){switch(yt){case sl:s.depthFunc(s.NEVER);break;case rl:s.depthFunc(s.ALWAYS);break;case al:s.depthFunc(s.LESS);break;case er:s.depthFunc(s.LEQUAL);break;case ol:s.depthFunc(s.EQUAL);break;case ll:s.depthFunc(s.GEQUAL);break;case cl:s.depthFunc(s.GREATER);break;case hl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=yt}},setLocked:function(yt){L=yt},setClear:function(yt){ot!==yt&&(ot=yt,z&&(yt=1-yt),s.clearDepth(yt))},reset:function(){L=!1,$=null,rt=null,ot=null,z=!1}}}function n(){let L=!1,z=null,$=null,rt=null,ot=null,yt=null,Nt=null,Kt=null,vt=null;return{setTest:function(zt){L||(zt?ct(s.STENCIL_TEST):gt(s.STENCIL_TEST))},setMask:function(zt){z!==zt&&!L&&(s.stencilMask(zt),z=zt)},setFunc:function(zt,te,Rt){($!==zt||rt!==te||ot!==Rt)&&(s.stencilFunc(zt,te,Rt),$=zt,rt=te,ot=Rt)},setOp:function(zt,te,Rt){(yt!==zt||Nt!==te||Kt!==Rt)&&(s.stencilOp(zt,te,Rt),yt=zt,Nt=te,Kt=Rt)},setLocked:function(zt){L=zt},setClear:function(zt){vt!==zt&&(s.clearStencil(zt),vt=zt)},reset:function(){L=!1,z=null,$=null,rt=null,ot=null,yt=null,Nt=null,Kt=null,vt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,b=null,y=null,S=new kt(0,0,0),A=0,R=!1,D=null,F=null,G=null,P=null,C=null,N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=V>=2);let W=null,J={},ft=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Y=new Ie().fromArray(ft),pt=new Ie().fromArray(Lt);function _t(L,z,$,rt){let ot=new Uint8Array(4),yt=s.createTexture();s.bindTexture(L,yt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Nt=0;Nt<$;Nt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(z,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,ot):s.texImage2D(z+Nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ot);return yt}let Pt={};Pt[s.TEXTURE_2D]=_t(s.TEXTURE_2D,s.TEXTURE_2D,1),Pt[s.TEXTURE_CUBE_MAP]=_t(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[s.TEXTURE_2D_ARRAY]=_t(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pt[s.TEXTURE_3D]=_t(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(s.DEPTH_TEST),a.setFunc(er),ht(!1),ut(su),ct(s.CULL_FACE),lt(je);function ct(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function gt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function jt(L,z){return d[L]!==z?(s.bindFramebuffer(L,z),d[L]=z,L===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=z),L===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=z),!0):!1}function dt(L,z){let $=p,rt=!1;if(L){$=f.get(z),$===void 0&&($=[],f.set(z,$));let ot=L.textures;if($.length!==ot.length||$[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,Nt=ot.length;yt<Nt;yt++)$[yt]=s.COLOR_ATTACHMENT0+yt;$.length=ot.length,rt=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,rt=!0);rt&&s.drawBuffers($)}function wt(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let qt={[Fi]:s.FUNC_ADD,[af]:s.FUNC_SUBTRACT,[of]:s.FUNC_REVERSE_SUBTRACT};qt[lf]=s.MIN,qt[cf]=s.MAX;let j={[Ms]:s.ZERO,[hf]:s.ONE,[uf]:s.SRC_COLOR,[ou]:s.SRC_ALPHA,[mf]:s.SRC_ALPHA_SATURATE,[Va]:s.DST_COLOR,[Ga]:s.DST_ALPHA,[df]:s.ONE_MINUS_SRC_COLOR,[lu]:s.ONE_MINUS_SRC_ALPHA,[pf]:s.ONE_MINUS_DST_COLOR,[ff]:s.ONE_MINUS_DST_ALPHA,[gf]:s.CONSTANT_COLOR,[xf]:s.ONE_MINUS_CONSTANT_COLOR,[vf]:s.CONSTANT_ALPHA,[_f]:s.ONE_MINUS_CONSTANT_ALPHA};function lt(L,z,$,rt,ot,yt,Nt,Kt,vt,zt){if(L===je){m===!0&&(gt(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),L!==Wl){if(L!==g||zt!==R){if((v!==Fi||w!==Fi)&&(s.blendEquation(s.FUNC_ADD),v=Fi,w=Fi),zt)switch(L){case Jn:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFunc(s.ONE,s.ONE);break;case ru:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case au:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",L);break}else switch(L){case Jn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $i:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ru:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case au:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",L);break}M=null,_=null,b=null,y=null,S.set(0,0,0),A=0,g=L,R=zt}return}ot=ot||z,yt=yt||$,Nt=Nt||rt,(z!==v||ot!==w)&&(s.blendEquationSeparate(qt[z],qt[ot]),v=z,w=ot),($!==M||rt!==_||yt!==b||Nt!==y)&&(s.blendFuncSeparate(j[$],j[rt],j[yt],j[Nt]),M=$,_=rt,b=yt,y=Nt),(Kt.equals(S)===!1||vt!==A)&&(s.blendColor(Kt.r,Kt.g,Kt.b,vt),S.copy(Kt),A=vt),g=L,R=!1}function nt(L,z){L.side===ke?gt(s.CULL_FACE):ct(s.CULL_FACE);let $=L.side===qe;z&&($=!$),ht($),L.blending===Jn&&L.transparent===!1?lt(je):lt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),at(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):gt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ht(L){D!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),D=L)}function ut(L){L!==sf?(ct(s.CULL_FACE),L!==F&&(L===su?s.cullFace(s.BACK):L===rf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):gt(s.CULL_FACE),F=L}function st(L){L!==G&&(k&&s.lineWidth(L),G=L)}function at(L,z,$){L?(ct(s.POLYGON_OFFSET_FILL),(P!==z||C!==$)&&(P=z,C=$,a.getReversed()&&(z=-z,$=-$),s.polygonOffset(z,$))):gt(s.POLYGON_OFFSET_FILL)}function bt(L){L?ct(s.SCISSOR_TEST):gt(s.SCISSOR_TEST)}function It(L){L===void 0&&(L=s.TEXTURE0+N-1),W!==L&&(s.activeTexture(L),W=L)}function Ot(L,z,$){$===void 0&&(W===null?$=s.TEXTURE0+N-1:$=W);let rt=J[$];rt===void 0&&(rt={type:void 0,texture:void 0},J[$]=rt),(rt.type!==L||rt.texture!==z)&&(W!==$&&(s.activeTexture($),W=$),s.bindTexture(L,z||Pt[L]),rt.type=L,rt.texture=z)}function O(){let L=J[W];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function re(){try{s.compressedTexImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Xt(){try{s.compressedTexImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Zt(){try{s.texSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function mt(){try{s.texSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function pe(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Ht(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function Yt(){try{s.texStorage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function I(){try{s.texStorage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function E(){try{s.texImage2D(...arguments)}catch(L){Qt("WebGLState:",L)}}function X(){try{s.texImage3D(...arguments)}catch(L){Qt("WebGLState:",L)}}function xt(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function it(L,z){u[L]!==z&&(s.pixelStorei(L,z),u[L]=z)}function Mt(L){Y.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),Y.copy(L))}function Et(L){pt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),pt.copy(L))}function Q(L,z){let $=c.get(z);$===void 0&&($=new WeakMap,c.set(z,$));let rt=$.get(L);rt===void 0&&(rt=s.getUniformBlockIndex(z,L.name),s.uniformBlockBinding(z,rt,rt),$.set(L,rt))}function tt(L,z,$){let ot=c.get(z).get(L);l[ot]!==$&&(s.bindBufferBase(s.UNIFORM_BUFFER,ot,$),l[ot]=$)}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,J={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,v=null,M=null,_=null,w=null,b=null,y=null,S=new kt(0,0,0),A=0,R=!1,D=null,F=null,G=null,P=null,C=null,Y.set(0,0,s.canvas.width,s.canvas.height),pt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:gt,bindFramebuffer:jt,drawBuffers:dt,useProgram:wt,setBlending:lt,setMaterial:nt,setFlipSided:ht,setCullFace:ut,setLineWidth:st,setPolygonOffset:at,setScissorTest:bt,activeTexture:It,bindTexture:Ot,unbindTexture:O,compressedTexImage2D:re,compressedTexImage3D:Xt,texImage2D:E,texImage3D:X,pixelStorei:it,getParameter:xt,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:Yt,texStorage3D:I,texSubImage2D:Zt,texSubImage3D:mt,compressedTexSubImage2D:pe,compressedTexSubImage3D:Ht,scissor:Mt,viewport:Et,reset:St}}function Ay(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new et,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,E){return m?new OffscreenCanvas(I,E):aa("canvas")}function v(I,E,X){let xt=1,it=Yt(I);if((it.width>X||it.height>X)&&(xt=X/Math.max(it.width,it.height)),xt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Mt=Math.floor(xt*it.width),Et=Math.floor(xt*it.height);d===void 0&&(d=g(Mt,Et));let Q=E?g(Mt,Et):d;return Q.width=Mt,Q.height=Et,Q.getContext("2d").drawImage(I,0,0,Mt,Et),$t("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+Mt+"x"+Et+")."),Q}else return"data"in I&&$t("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),I;return I}function M(I){return I.generateMipmaps}function _(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,E,X,xt,it,Mt=!1){if(I!==null){if(s[I]!==void 0)return s[I];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Et;xt&&(Et=t.get("EXT_texture_norm16"),Et||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===s.RED&&(X===s.FLOAT&&(Q=s.R32F),X===s.HALF_FLOAT&&(Q=s.R16F),X===s.UNSIGNED_BYTE&&(Q=s.R8),X===s.UNSIGNED_SHORT&&Et&&(Q=Et.R16_EXT),X===s.SHORT&&Et&&(Q=Et.R16_SNORM_EXT)),E===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.R8UI),X===s.UNSIGNED_SHORT&&(Q=s.R16UI),X===s.UNSIGNED_INT&&(Q=s.R32UI),X===s.BYTE&&(Q=s.R8I),X===s.SHORT&&(Q=s.R16I),X===s.INT&&(Q=s.R32I)),E===s.RG&&(X===s.FLOAT&&(Q=s.RG32F),X===s.HALF_FLOAT&&(Q=s.RG16F),X===s.UNSIGNED_BYTE&&(Q=s.RG8),X===s.UNSIGNED_SHORT&&Et&&(Q=Et.RG16_EXT),X===s.SHORT&&Et&&(Q=Et.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RG8UI),X===s.UNSIGNED_SHORT&&(Q=s.RG16UI),X===s.UNSIGNED_INT&&(Q=s.RG32UI),X===s.BYTE&&(Q=s.RG8I),X===s.SHORT&&(Q=s.RG16I),X===s.INT&&(Q=s.RG32I)),E===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),X===s.UNSIGNED_INT&&(Q=s.RGB32UI),X===s.BYTE&&(Q=s.RGB8I),X===s.SHORT&&(Q=s.RGB16I),X===s.INT&&(Q=s.RGB32I)),E===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),X===s.UNSIGNED_INT&&(Q=s.RGBA32UI),X===s.BYTE&&(Q=s.RGBA8I),X===s.SHORT&&(Q=s.RGBA16I),X===s.INT&&(Q=s.RGBA32I)),E===s.RGB&&(X===s.UNSIGNED_SHORT&&Et&&(Q=Et.RGB16_EXT),X===s.SHORT&&Et&&(Q=Et.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),E===s.RGBA){let tt=Mt?ra:he.getTransfer(it);X===s.FLOAT&&(Q=s.RGBA32F),X===s.HALF_FLOAT&&(Q=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Q=tt===ye?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&Et&&(Q=Et.RGBA16_EXT),X===s.SHORT&&Et&&(Q=Et.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(I,E){let X;return I?E===null||E===Ki||E===Rn?X=s.DEPTH24_STENCIL8:E===Oi?X=s.DEPTH32F_STENCIL8:E===vr&&(X=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ki||E===Rn?X=s.DEPTH_COMPONENT24:E===Oi?X=s.DEPTH_COMPONENT32F:E===vr&&(X=s.DEPTH_COMPONENT16),X}function S(I,E){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ue&&I.minFilter!==di?Math.log2(Math.max(E.width,E.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?E.mipmaps.length:1}function A(I){let E=new WeakRef(I);i.get(I).__ref=E,p.add(E),x.register(I,E,E)}function R(I){let E=i.get(I).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function D(I){G(I.target)}function F(I){P(I.target)}function G(I){I.removeEventListener("dispose",D),R(I),N(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",F),R(I),V(I)}function C(){for(let I of p){let E=I.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):G(E))}p.clear(),u.clear()}function N(I){let E=i.get(I);if(E.__webglInit===void 0)return;let X=I.source,xt=f.get(X);if(xt){let it=xt[E.__cacheKey];it.usedTimes--,it.usedTimes===0&&k(I),Object.keys(xt).length===0&&f.delete(X)}i.remove(I)}function k(I){let E=i.get(I);s.deleteTexture(E.__webglTexture);let X=I.source,xt=f.get(X);delete xt[E.__cacheKey],a.memory.textures--}function V(I){let E=i.get(I);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&G(X),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let Mt=0;Mt<E.__webglFramebuffer[it].length;Mt++)s.deleteFramebuffer(E.__webglFramebuffer[it][Mt]);else s.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)s.deleteFramebuffer(E.__webglFramebuffer[it]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let xt=I.textures;for(let it=0,Mt=xt.length;it<Mt;it++){let Et=i.get(xt[it]);Et.__webglTexture&&(s.deleteTexture(Et.__webglTexture),a.memory.textures--),i.remove(xt[it])}i.remove(I)}let B=0;function W(){B=0}function J(){return B}function ft(I){B=I}function Lt(){let I=B;return I>=n.maxTextures&&$t("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),B+=1,I}function Y(I){let E=[];return E.push(I.wrapS),E.push(I.wrapT),E.push(I.wrapR||0),E.push(I.magFilter),E.push(I.minFilter),E.push(I.anisotropy),E.push(I.internalFormat),E.push(I.format),E.push(I.type),E.push(I.generateMipmaps),E.push(I.mipmapsAutoUpdate),E.push(I.premultiplyAlpha),E.push(I.flipY),E.push(I.unpackAlignment),E.push(I.colorSpace),E.join()}function pt(I,E){let X=i.get(I);if(I.isVideoTexture&&pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let xt=I.image;if(xt===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(X,I,E);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+E)}function _t(I,E){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){nt(X,I,E);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+E)}function Pt(I,E){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){nt(X,I,E);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+E)}function ct(I,E){let X=i.get(I);if(I.version>0&&X.__version!==I.version){ht(X,I,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+E)}let gt={[Di]:s.REPEAT,[vi]:s.CLAMP_TO_EDGE,[ul]:s.MIRRORED_REPEAT},jt={[Ue]:s.NEAREST,[Sf]:s.NEAREST_MIPMAP_NEAREST,[Xa]:s.NEAREST_MIPMAP_LINEAR,[di]:s.LINEAR,[Yl]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},dt={[Tf]:s.NEVER,[Eu]:s.ALWAYS,[Af]:s.LESS,[bu]:s.LEQUAL,[Rf]:s.EQUAL,[wu]:s.GEQUAL,[Cf]:s.GREATER,[Pf]:s.NOTEQUAL};function wt(I,E){if(E.type===Oi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===di||E.magFilter===Yl||E.magFilter===Xa||E.magFilter===Ji||E.minFilter===di||E.minFilter===Yl||E.minFilter===Xa||E.minFilter===Ji)&&$t("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,gt[E.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,gt[E.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,gt[E.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,jt[E.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,jt[E.minFilter]),E.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,dt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ue||E.minFilter!==Xa&&E.minFilter!==Ji||E.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function qt(I,E){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,E.addEventListener("dispose",D),A(E));let xt=E.source,it=f.get(xt);it===void 0&&(it={},f.set(xt,it));let Mt=Y(E);if(Mt!==I.__cacheKey){it[Mt]===void 0&&(it[Mt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),it[Mt].usedTimes++;let Et=it[I.__cacheKey];Et!==void 0&&(it[I.__cacheKey].usedTimes--,Et.usedTimes===0&&k(E)),I.__cacheKey=Mt,I.__webglTexture=it[Mt].texture}return X}function j(I,E,X){return Math.floor(Math.floor(I/X)/E)}function lt(I,E,X,xt){let Mt=I.updateRanges;if(Mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,X,xt,E.data);else{Mt.sort((L,z)=>L.start-z.start);let Et=0;for(let L=1;L<Mt.length;L++){let z=Mt[Et],$=Mt[L],rt=z.start+z.count,ot=j($.start,E.width,4),yt=j(z.start,E.width,4);$.start<=rt+1&&ot===yt&&j($.start+$.count-1,E.width,4)===ot?z.count=Math.max(z.count,$.start+$.count-z.start):(++Et,Mt[Et]=$)}Mt.length=Et+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),St=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let L=0,z=Mt.length;L<z;L++){let $=Mt[L],rt=Math.floor($.start/4),ot=Math.ceil($.count/4),yt=rt%E.width,Nt=Math.floor(rt/E.width),Kt=ot,vt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(s.TEXTURE_2D,0,yt,Nt,Kt,vt,X,xt,E.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,St)}}function nt(I,E,X){let xt=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(xt=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(xt=s.TEXTURE_3D);let it=qt(I,E),Mt=E.source;e.bindTexture(xt,I.__webglTexture,s.TEXTURE0+X);let Et=i.get(Mt);if(Mt.version!==Et.__version||it===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let vt=he.getPrimaries(he.workingColorSpace),zt=E.colorSpace===Qi?null:he.getPrimaries(E.colorSpace),te=E.colorSpace===Qi||vt===zt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let tt=v(E.image,!1,n.maxTextureSize);tt=Ht(E,tt);let St=r.convert(E.format,E.colorSpace),L=r.convert(E.type),z=b(E.internalFormat,St,L,E.normalized,E.colorSpace,E.isVideoTexture);wt(xt,E);let $,rt=E.mipmaps,ot=E.isVideoTexture!==!0,yt=Et.__version===void 0||it===!0,Nt=Mt.dataReady,Kt=S(E,tt);if(E.isDepthTexture)z=y(E.format===ji,E.type),yt&&(ot?e.texStorage2D(s.TEXTURE_2D,1,z,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,z,tt.width,tt.height,0,St,L,null));else if(E.isDataTexture)if(rt.length>0){ot&&yt&&e.texStorage2D(s.TEXTURE_2D,Kt,z,rt[0].width,rt[0].height);for(let vt=0,zt=rt.length;vt<zt;vt++)$=rt[vt],ot?Nt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,$.width,$.height,St,L,$.data):e.texImage2D(s.TEXTURE_2D,vt,z,$.width,$.height,0,St,L,$.data);E.generateMipmaps=!1}else ot?(yt&&e.texStorage2D(s.TEXTURE_2D,Kt,z,tt.width,tt.height),Nt&&lt(E,tt,St,L)):e.texImage2D(s.TEXTURE_2D,0,z,tt.width,tt.height,0,St,L,tt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ot&&yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,z,rt[0].width,rt[0].height,tt.depth);for(let vt=0,zt=rt.length;vt<zt;vt++)if($=rt[vt],E.format!==Ai)if(St!==null)if(ot){if(Nt)if(E.layerUpdates.size>0){let te=Uu($.width,$.height,E.format,E.type);for(let Rt of E.layerUpdates){let ve=$.data.subarray(Rt*te/$.data.BYTES_PER_ELEMENT,(Rt+1)*te/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,Rt,$.width,$.height,1,St,ve)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,$.width,$.height,tt.depth,St,$.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,vt,z,$.width,$.height,tt.depth,0,$.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ot?Nt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,vt,0,0,0,$.width,$.height,tt.depth,St,L,$.data):e.texImage3D(s.TEXTURE_2D_ARRAY,vt,z,$.width,$.height,tt.depth,0,St,L,$.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ot&&yt&&e.texStorage2D(s.TEXTURE_2D,Kt,z,rt[0].width,rt[0].height);for(let vt=0,zt=rt.length;vt<zt;vt++)$=rt[vt],E.format!==Ai?St!==null?ot?Nt&&e.compressedTexSubImage2D(s.TEXTURE_2D,vt,0,0,$.width,$.height,St,$.data):e.compressedTexImage2D(s.TEXTURE_2D,vt,z,$.width,$.height,0,$.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ot?Nt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,$.width,$.height,St,L,$.data):e.texImage2D(s.TEXTURE_2D,vt,z,$.width,$.height,0,St,L,$.data)}else if(E.isDataArrayTexture)if(ot){if(yt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,z,tt.width,tt.height,tt.depth),Nt)if(E.layerUpdates.size>0){let vt=Uu(tt.width,tt.height,E.format,E.type);for(let zt of E.layerUpdates){let te=tt.data.subarray(zt*vt/tt.data.BYTES_PER_ELEMENT,(zt+1)*vt/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,zt,tt.width,tt.height,1,St,L,te)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,St,L,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,z,tt.width,tt.height,tt.depth,0,St,L,tt.data);else if(E.isData3DTexture)ot?(yt&&e.texStorage3D(s.TEXTURE_3D,Kt,z,tt.width,tt.height,tt.depth),Nt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,St,L,tt.data)):e.texImage3D(s.TEXTURE_3D,0,z,tt.width,tt.height,tt.depth,0,St,L,tt.data);else if(E.isFramebufferTexture){if(yt)if(ot)e.texStorage2D(s.TEXTURE_2D,Kt,z,tt.width,tt.height);else{let vt=tt.width,zt=tt.height;for(let te=0;te<Kt;te++)e.texImage2D(s.TEXTURE_2D,te,z,vt,zt,0,St,L,null),vt>>=1,zt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let vt=s.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),tt.parentNode!==vt){vt.appendChild(tt),u.add(E),vt.onpaint=zt=>{let te=zt.changedElements;for(let Rt of u)te.includes(Rt.image)&&(Rt.needsUpdate=!0)},vt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let te=s.RGBA,Rt=s.RGBA,ve=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,te,Rt,ve,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(rt.length>0){if(ot&&yt){let vt=Yt(rt[0]);e.texStorage2D(s.TEXTURE_2D,Kt,z,vt.width,vt.height)}for(let vt=0,zt=rt.length;vt<zt;vt++)$=rt[vt],ot?Nt&&e.texSubImage2D(s.TEXTURE_2D,vt,0,0,St,L,$):e.texImage2D(s.TEXTURE_2D,vt,z,St,L,$);E.generateMipmaps=!1}else if(ot){if(yt){let vt=Yt(tt);e.texStorage2D(s.TEXTURE_2D,Kt,z,vt.width,vt.height)}Nt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,St,L,tt)}else e.texImage2D(s.TEXTURE_2D,0,z,St,L,tt);M(E)&&E.mipmapsAutoUpdate===!0&&_(xt),Et.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ht(I,E,X){if(E.image.length!==6)return;let xt=qt(I,E),it=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);let Mt=i.get(it);if(it.version!==Mt.__version||xt===!0){e.activeTexture(s.TEXTURE0+X);let Et=he.getPrimaries(he.workingColorSpace),Q=E.colorSpace===Qi?null:he.getPrimaries(E.colorSpace),tt=E.colorSpace===Qi||Et===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let St=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,z=[];for(let Rt=0;Rt<6;Rt++)!St&&!L?z[Rt]=v(E.image[Rt],!0,n.maxCubemapSize):z[Rt]=L?E.image[Rt].image:E.image[Rt],z[Rt]=Ht(E,z[Rt]);let $=z[0],rt=r.convert(E.format,E.colorSpace),ot=r.convert(E.type),yt=b(E.internalFormat,rt,ot,E.normalized,E.colorSpace),Nt=E.isVideoTexture!==!0,Kt=Mt.__version===void 0||xt===!0,vt=it.dataReady,zt=S(E,$);wt(s.TEXTURE_CUBE_MAP,E);let te;if(E.isDepthTexture){if(yt=y(E.format===ji,E.type),Kt)if(Nt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,yt,$.width,$.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,yt,$.width,$.height,0,rt,ot,null)}else if(St){Nt&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,yt,$.width,$.height);for(let Rt=0;Rt<6;Rt++){te=z[Rt].mipmaps;for(let ve=0;ve<te.length;ve++){let Be=te[ve];E.format!==Ai?rt!==null?Nt?vt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve,0,0,Be.width,Be.height,rt,Be.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve,yt,Be.width,Be.height,0,Be.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve,0,0,Be.width,Be.height,rt,ot,Be.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve,yt,Be.width,Be.height,0,rt,ot,Be.data)}}}else{if(te=E.mipmaps,Nt&&Kt){te.length>0&&zt++;let Rt=Yt(z[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,zt,yt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(L){Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,z[Rt].width,z[Rt].height,rt,ot,z[Rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,yt,z[Rt].width,z[Rt].height,0,rt,ot,z[Rt].data);for(let ve=0;ve<te.length;ve++){let rn=te[ve].image[Rt].image;Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve+1,0,0,rn.width,rn.height,rt,ot,rn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve+1,yt,rn.width,rn.height,0,rt,ot,rn.data)}}else{Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,rt,ot,z[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,yt,rt,ot,z[Rt]);for(let ve=0;ve<te.length;ve++){let Be=te[ve];Nt?vt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve+1,0,0,rt,ot,Be.image[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,ve+1,yt,rt,ot,Be.image[Rt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&_(s.TEXTURE_CUBE_MAP),Mt.__version=it.version,E.onUpdate&&E.onUpdate(E)}I.__version=E.version}function ut(I,E,X,xt,it,Mt){let Et=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),tt=b(X.internalFormat,Et,Q,X.normalized,X.colorSpace),St=i.get(E),L=i.get(X);if(L.__renderTarget=E,!St.__hasExternalTextures){let z=Math.max(1,E.width>>Mt),$=Math.max(1,E.height>>Mt);it===s.TEXTURE_3D||it===s.TEXTURE_2D_ARRAY?e.texImage3D(it,Mt,tt,z,$,E.depth,0,Et,Q,null):e.texImage2D(it,Mt,tt,z,$,0,Et,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),mt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,it,L.__webglTexture,0,Zt(E)):(it===s.TEXTURE_2D||it>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,xt,it,L.__webglTexture,Mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(I,E,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),E.depthBuffer){let xt=E.depthTexture,it=xt&&xt.isDepthTexture?xt.type:null,Mt=y(E.stencilBuffer,it),Et=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt(E),Mt,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt(E),Mt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,Mt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Et,s.RENDERBUFFER,I)}else{let xt=E.textures;for(let it=0;it<xt.length;it++){let Mt=xt[it],Et=r.convert(Mt.format,Mt.colorSpace),Q=r.convert(Mt.type),tt=b(Mt.internalFormat,Et,Q,Mt.normalized,Mt.colorSpace);mt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt(E),tt,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt(E),tt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,tt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function at(I,E,X){let xt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(E.depthTexture);it.__renderTarget=E;let Mt=xt?E.depthTexture.image[0]:E.depthTexture.image;(!it.__webglTexture||Mt.width!==E.width||Mt.height!==E.height)&&(Mt.width=E.width,Mt.height=E.height,E.depthTexture.needsUpdate=!0),xt?ct(E.depthTexture,0):pt(E.depthTexture,0);let Et=it.__webglTexture,Q=Zt(E),tt=xt?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,St=E.depthTexture.format===ji?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===bn)mt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,St,tt,Et,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,St,tt,Et,0);else if(E.depthTexture.format===ji)mt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,St,tt,Et,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,St,tt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(I){let E=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==I.depthTexture){let xt=I.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),xt){let it=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,xt.removeEventListener("dispose",it)};xt.addEventListener("dispose",it),E.__depthDisposeCallback=it}E.__boundDepthTexture=xt}if(I.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let xt=0;xt<6;xt++)at(E.__webglFramebuffer[xt],I,xt);else I.texture.mipmaps.length>0?at(E.__webglFramebuffer[0],I,0):at(E.__webglFramebuffer,I,0);else if(X){E.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[xt]),E.__webglDepthbuffer[xt]===void 0)E.__webglDepthbuffer[xt]=s.createRenderbuffer(),st(E.__webglDepthbuffer[xt],I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer[xt];s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Mt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),st(E.__webglDepthbuffer,I,!1);else{let it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,Mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function It(I,E,X){let xt=i.get(I);E!==void 0&&ut(xt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&bt(I)}function Ot(I){let E=I.texture,X=i.get(I),xt=i.get(E);I.addEventListener("dispose",F),A(I);let it=I.textures,Mt=I.isWebGLCubeRenderTarget===!0,Et=it.length>1;if(Et||(xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture()),xt.__version=E.version,a.memory.textures++),Mt){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let tt=0;tt<E.mipmaps.length;tt++)X.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else X.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)X.__webglFramebuffer[Q]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Et)for(let Q=0,tt=it.length;Q<tt;Q++){let St=i.get(it[Q]);St.__webglTexture===void 0&&(St.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&mt(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<it.length;Q++){let tt=it[Q];X.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);let St=r.convert(tt.format,tt.colorSpace),L=r.convert(tt.type),z=b(tt.internalFormat,St,L,tt.normalized,tt.colorSpace,I.isXRRenderTarget===!0),$=Zt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,$,z,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),st(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Mt){e.bindTexture(s.TEXTURE_CUBE_MAP,xt.__webglTexture),wt(s.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)ut(X.__webglFramebuffer[Q][tt],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else ut(X.__webglFramebuffer[Q],I,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);M(E)?_(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let Q=0,tt=it.length;Q<tt;Q++){let St=it[Q],L=i.get(St),z=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(z,L.__webglTexture),wt(z,St),ut(X.__webglFramebuffer,I,St,s.COLOR_ATTACHMENT0+Q,z,0),M(St)&&_(z)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Q=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,xt.__webglTexture),wt(Q,E),E.mipmaps.length>0)for(let tt=0;tt<E.mipmaps.length;tt++)ut(X.__webglFramebuffer[tt],I,E,s.COLOR_ATTACHMENT0,Q,tt);else ut(X.__webglFramebuffer,I,E,s.COLOR_ATTACHMENT0,Q,0);M(E)?_(Q):E.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&bt(I)}function O(I){let E=I.textures;for(let X=0,xt=E.length;X<xt;X++){let it=E[X];if(M(it)&&it.mipmapsAutoUpdate===!0){let Mt=w(I),Et=i.get(it).__webglTexture;e.bindTexture(Mt,Et),_(Mt),e.unbindTexture()}}}let re=[];function Xt(I){if(I.samples>0){if(mt(I)===!1){let E=I.textures,X=I.width,xt=I.height,it=s.COLOR_BUFFER_BIT,Mt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=i.get(I),Q=E.length>1;if(Q)for(let St=0;St<E.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<E.length;St++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(it|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(it|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let L=i.get(E[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,X,xt,0,0,X,xt,it,s.NEAREST),l===!0&&(re.length=0,re.push(s.COLOR_ATTACHMENT0+St),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&re.push(Mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let St=0;St<E.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let L=i.get(E[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Et.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let E=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Zt(I){return Math.min(n.maxSamples,I.samples)}function mt(I){let E=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function pe(I){let E=a.render.frame;h.get(I)!==E&&(h.set(I,E),I.update())}function Ht(I,E){let X=I.colorSpace,xt=I.format,it=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==ps&&X!==Qi&&(he.getTransfer(X)===ye?(xt!==Ai||it!==oi)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",X)),E}function Yt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Lt,this.resetTextureUnits=W,this.getTextureUnits=J,this.setTextureUnits=ft,this.setTexture2D=pt,this.setTexture2DArray=_t,this.setTexture3D=Pt,this.setTextureCube=ct,this.rebindTextures=It,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Xt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=mt,this.dispose=C}function Ry(s,t){function e(i,n=Qi){let r,a=he.getTransfer(n);if(i===oi)return s.UNSIGNED_BYTE;if(i===$l)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Jl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yu)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===xu)return s.BYTE;if(i===vu)return s.SHORT;if(i===vr)return s.UNSIGNED_SHORT;if(i===Zl)return s.INT;if(i===Ki)return s.UNSIGNED_INT;if(i===Oi)return s.FLOAT;if(i===Oe)return s.HALF_FLOAT;if(i===Mu)return s.ALPHA;if(i===Su)return s.RGB;if(i===Ai)return s.RGBA;if(i===bn)return s.DEPTH_COMPONENT;if(i===ji)return s.DEPTH_STENCIL;if(i===Kl)return s.RED;if(i===jl)return s.RED_INTEGER;if(i===Kn)return s.RG;if(i===Ql)return s.RG_INTEGER;if(i===tc)return s.RGBA_INTEGER;if(i===qa||i===Ya||i===Za||i===$a)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Za)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ec||i===ic||i===nc||i===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===rc||i===ac||i===oc||i===lc||i===cc||i===Ja||i===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===rc||i===ac)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===lc)return r.COMPRESSED_R11_EAC;if(i===cc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ja)return r.COMPRESSED_RG11_EAC;if(i===hc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc||i===_c||i===yc||i===Mc||i===Sc||i===bc||i===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===pc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_c)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Sc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wc)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ec||i===Tc||i===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ec)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rc||i===Cc||i===Ka||i===Pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Rn?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Cy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Py=`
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

}`,Ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ya(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new we({vertexShader:Cy,fragmentShader:Py,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new Xe(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ku=class extends ln{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ju,g={},v=e.getContextAttributes(),M=null,_=null,w=[],b=[],y=new et,S=null,A=null,R=new ei;R.viewport=new Ie;let D=new ei;D.viewport=new Ie;let F=[R,D],G=new Hl,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let pt=w[Y];return pt===void 0&&(pt=new rr,w[Y]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Y){let pt=w[Y];return pt===void 0&&(pt=new rr,w[Y]=pt),pt.getGripSpace()},this.getHand=function(Y){let pt=w[Y];return pt===void 0&&(pt=new rr,w[Y]=pt),pt.getHandSpace()};function N(Y){let pt=b.indexOf(Y.inputSource);if(pt===-1)return;let _t=w[pt];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||a),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function k(){n.removeEventListener("select",N),n.removeEventListener("selectstart",N),n.removeEventListener("selectend",N),n.removeEventListener("squeeze",N),n.removeEventListener("squeezestart",N),n.removeEventListener("squeezeend",N),n.removeEventListener("end",k),n.removeEventListener("inputsourceschange",V);for(let Y=0;Y<w.length;Y++){let pt=b[Y];pt!==null&&(b[Y]=null,w[Y].disconnect(pt))}P=null,C=null,m.reset();for(let Y in g)delete g[Y];if(t.setRenderTarget(M),f=null,d=null,u=null,n=null,_=null,Lt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),A!==null){let Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",N),n.addEventListener("selectstart",N),n.addEventListener("selectend",N),n.addEventListener("squeeze",N),n.addEventListener("squeezestart",N),n.addEventListener("squeezeend",N),n.addEventListener("end",k),n.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Pt=null,ct=null;v.depth&&(ct=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=v.stencil?ji:bn,Pt=v.stencil?Rn:Ki);let gt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(gt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new Le(d.textureWidth,d.textureHeight,{format:Ai,type:oi,depthTexture:new Zi(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,_t),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Le(f.framebufferWidth,f.framebufferHeight,{format:Ai,type:oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),Lt.setContext(n),Lt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(Y){for(let pt=0;pt<Y.removed.length;pt++){let _t=Y.removed[pt],Pt=b.indexOf(_t);Pt>=0&&(b[Pt]=null,w[Pt].disconnect(_t))}for(let pt=0;pt<Y.added.length;pt++){let _t=Y.added[pt],Pt=b.indexOf(_t);if(Pt===-1){for(let gt=0;gt<w.length;gt++)if(gt>=b.length){b.push(_t),Pt=gt;break}else if(b[gt]===null){b[gt]=_t,Pt=gt;break}if(Pt===-1)break}let ct=w[Pt];ct&&ct.connect(_t)}}function B(Y,pt){pt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(pt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let pt=Y.near,_t=Y.far;m.texture!==null&&(m.depthNear>0&&(pt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),G.near=D.near=R.near=pt,G.far=D.far=R.far=_t,(P!==G.near||C!==G.far)&&(n.updateRenderState({depthNear:G.near,depthFar:G.far}),P=G.near,C=G.far),G.layers.mask=Y.layers.mask|6,R.layers.mask=G.layers.mask&-5,D.layers.mask=G.layers.mask&-3;let Pt=Y.parent,ct=G.cameras;B(G,Pt);for(let gt=0;gt<ct.length;gt++)B(ct[gt],Pt);G.projectionMatrix.copy(R.projectionMatrix),G.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),W(Y,G,Pt)};function W(Y,pt,_t){_t===null?Y.matrix.copy(pt.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(pt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(pt.projectionMatrix),Y.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ms*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(Y){return g[Y]};let J=null;function ft(Y,pt){if(h=pt.getViewerPose(c||a),p=pt,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(_,f.framebuffer),t.setRenderTarget(_));let Pt=!1;_t.length!==G.cameras.length&&(G.cameras.length=0,Pt=!0);for(let dt=0;dt<_t.length;dt++){let wt=_t[dt],qt=null;if(f!==null)qt=f.getViewport(wt);else{let lt=u.getViewSubImage(d,wt);qt=lt.viewport,dt===0&&(t.setRenderTargetTextures(_,lt.colorTexture,lt.depthStencilTexture),t.setRenderTarget(_))}let j=F[dt];j===void 0&&(j=new ei,j.layers.enable(dt),j.viewport=new Ie,F[dt]=j),j.matrix.fromArray(wt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(wt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(qt.x,qt.y,qt.width,qt.height),dt===0&&(G.matrix.copy(j.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pt===!0&&G.cameras.push(j)}let ct=n.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){u=i.getBinding();let dt=u.getDepthInformation(_t[0]);dt&&dt.isValid&&dt.texture&&m.init(dt,n.renderState)}if(ct&&ct.includes("camera-access")&&x){t.state.unbindTexture(),u=i.getBinding();for(let dt=0;dt<_t.length;dt++){let wt=_t[dt].camera;if(wt){let qt=g[wt];qt||(qt=new ya,g[wt]=qt);let j=u.getCameraImage(wt);qt.sourceTexture=j}}}}for(let _t=0;_t<w.length;_t++){let Pt=b[_t],ct=w[_t];Pt!==null&&ct!==void 0&&ct.update(Pt,pt,c||a)}J&&J(Y,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),p=null}let Lt=new hp;Lt.setAnimationLoop(ft),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},Iy=new se,yp=new ie;yp.set(-1,0,0,0,1,0,0,0,1);function Ly(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Du(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,v,M,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,_)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,v,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===qe&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===qe&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=t.get(g),M=v.envMap,_=v.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(Iy.makeRotationFromEuler(_)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(yp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=M*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qe&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Dy(s,t,e,i){let n={},r={};function a(v,M){let _=M.program;i.uniformBlockBinding(v,_,n[v.id])}function o(v,M){let _=n[v.id];_===void 0&&(p(v),_=l(v),n[v.id]=_,v.addEventListener("dispose",m));let w=M.program;i.updateUBOMapping(v,w);let b=t.render.frame;r[v.id]!==b&&(c(v),r[v.id]=b)}function l(v){let M=s.createBuffer(),_=v.__size,w=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,_,w),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=n[v.id],_=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,y=_.length;b<y;b++){let S=_[b];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)h(S[A],b,A,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,_,w){if(d(v,M,_,w)===!0){let b=v.__offset,y=v.value;if(Array.isArray(y)){let S=0;for(let A=0;A<y.length;A++){let R=y[A],D=x(R,!0);u(R,v.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,v.__data)}}function u(v,M,_){typeof v=="number"||typeof v=="boolean"?M[_]=v:v.isMatrix3?(M[_]=v.elements[0],M[_+1]=v.elements[1],M[_+2]=v.elements[2],M[_+3]=0,M[_+4]=v.elements[3],M[_+5]=v.elements[4],M[_+6]=v.elements[5],M[_+7]=0,M[_+8]=v.elements[6],M[_+9]=v.elements[7],M[_+10]=v.elements[8],M[_+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-_),_):v.toArray(M,_)}function d(v,M,_,w){let b=v.value,y=M+"_"+_;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],A=!1;for(let R=0;R<b.length;R++)f(b[R],S,R)===!0&&(A=!0);return A}return f(b,w,y)}function f(v,M,_){if(M[_]===void 0)return typeof v=="number"||typeof v=="boolean"?M[_]=v:ArrayBuffer.isView(v)?M[_]=v.slice():M[_]=v.clone(),!0;{let w=M[_];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return M[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(w.equals(v)===!1)return w.copy(v),!0}}return!1}function p(v){let M=v.uniforms,_=0,w=16;for(let y=0,S=M.length;y<S;y++){let A=Array.isArray(M[y])?M[y]:[M[y]];for(let R=0,D=A.length;R<D;R++){let F=A[R],G=Array.isArray(F.value)?F.value:[F.value],P=Array.isArray(M[y])||Array.isArray(F.value),C=_;for(let k=0,V=G.length;k<V;k++){let B=G[k],W=x(B,P),J=_%w,ft=J%W.boundary,Lt=J+ft;_+=ft,Lt!==0&&w-Lt<W.storage&&(_+=w-Lt),k===0&&(C=_),_+=W.storage}let N=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new N((_-C)/Float32Array.BYTES_PER_ELEMENT),F.__offset=C}}let b=_%w;return b>0&&(_+=w-b),v.__size=_,v.__cache={},this}function x(v,M){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let M=v.target;M.removeEventListener("dispose",m),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function g(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:g}}var Ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),dn=null;function Fy(){return dn===null&&(dn=new En(Ny,16,16,Kn,Oe),dn.name="DFG_LUT",dn.minFilter=di,dn.magFilter=di,dn.wrapS=vi,dn.wrapT=vi,dn.generateMipmaps=!1,dn.needsUpdate=!0),dn}var Nc=class{constructor(t={}){let{canvas:e=If(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=f,m=new Set([tc,Ql,jl]),g=new Set([oi,Ki,vr,Rn,$l,Jl]),v=new Uint32Array(4),M=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]},w=null,b=null,y=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,G=null,P=null,C=null;this._outputColorSpace=ti;let N=0,k=0,V=null,B=-1,W=null,J=new Ie,ft=new Ie,Lt=null,Y=new kt(0),pt=0,_t=e.width,Pt=e.height,ct=1,gt=null,jt=null,dt=new Ie(0,0,_t,Pt),wt=new Ie(0,0,_t,Pt),qt=!1,j=new Wn,lt=new gl,nt=!1,ht=!1,ut=new se,st=new U,at=new Ie,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},It=!1;function Ot(){return V===null?ct:1}let O=i;function re(T,H){return e.getContext(T,H)}let Xt,Zt,mt,pe,Ht,Yt,I,E,X,xt,it,Mt,Et,Q,tt,St,L,z,$,rt,ot,yt,Nt;try{let T={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",te,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),O===null){let H="webgl2";if(O=re(H,T),O===null)throw re(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(T){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Qt("WebGLRenderer: "+T.message),T}function Kt(){Xt=new qv(O),Xt.init(),ot=new Ry(O,Xt),Zt=new Fv(O,Xt,t,ot),mt=new Ty(O,Xt),Zt.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),G=O.createFramebuffer(),P=O.createFramebuffer(),C=O.createFramebuffer(),pe=new $v(O),Ht=new dy,Yt=new Ay(O,Xt,mt,Ht,Zt,ot,pe),I=new Xv(R),E=new K0(O),yt=new Dv(O,E),X=new Yv(O,E,pe,yt),xt=new Kv(O,X,E,yt,pe),z=new Jv(O,Zt,Yt),tt=new Uv(Ht),it=new uy(R,I,Xt,Zt,yt,tt),Mt=new Ly(R,Ht),Et=new py,Q=new yy(Xt),L=new Lv(R,I,mt,xt,p,l),St=new Ey(R,xt,Zt),Nt=new Dy(O,pe,Zt,mt),$=new Nv(O,Xt,pe),rt=new Zv(O,Xt,pe),pe.programs=it.programs,R.capabilities=Zt,R.extensions=Xt,R.properties=Ht,R.renderLists=Et,R.shadowMap=St,R.state=mt,R.info=pe}x!==oi&&(A=new Qv(x,e.width,e.height,o,n,r));let vt=new Ku(R,O);this.xr=vt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(T){T!==void 0&&(ct=T,this.setSize(_t,Pt,!1))},this.getSize=function(T){return T.set(_t,Pt)},this.setSize=function(T,H,K=!0){if(vt.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=T,Pt=H,e.width=Math.floor(T*ct),e.height=Math.floor(H*ct),K===!0&&(e.style.width=T+"px",e.style.height=H+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(_t*ct,Pt*ct).floor()},this.setDrawingBufferSize=function(T,H,K){_t=T,Pt=H,ct=K,e.width=Math.floor(T*K),e.height=Math.floor(H*K),this.setViewport(0,0,T,H)},this.setEffects=function(T){if(x===oi){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let H=0;H<T.length;H++)if(T[H].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(J)},this.getViewport=function(T){return T.copy(dt)},this.setViewport=function(T,H,K,q){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,H,K,q),mt.viewport(J.copy(dt).multiplyScalar(Ot()).round())},this.getScissor=function(T){return T.copy(wt)},this.setScissor=function(T,H,K,q){T.isVector4?wt.set(T.x,T.y,T.z,T.w):wt.set(T,H,K,q),mt.scissor(ft.copy(wt).multiplyScalar(Ot()).round())},this.getScissorTest=function(){return qt},this.setScissorTest=function(T){mt.setScissorTest(qt=T)},this.setOpaqueSort=function(T){gt=T},this.setTransparentSort=function(T){jt=T},this.getClearColor=function(T){return T.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(T=!0,H=!0,K=!0){let q=0;if(T){let Z=!1;if(V!==null){let Tt=V.texture.format;Z=m.has(Tt)}if(Z){let Tt=V.texture.type,Bt=g.has(Tt),Ct=L.getClearColor(),Ft=L.getClearAlpha(),Gt=Ct.r,ne=Ct.g,le=Ct.b;Bt?(v[0]=Gt,v[1]=ne,v[2]=le,v[3]=Ft,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=Gt,M[1]=ne,M[2]=le,M[3]=Ft,O.clearBufferiv(O.COLOR,0,M))}else q|=O.COLOR_BUFFER_BIT}H&&(q|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),F=T},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",te,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),L.dispose(),Et.dispose(),Q.dispose(),Yt.dispose(),Ht.dispose(),I.dispose(),xt.dispose(),X.dispose(),yt.dispose(),Nt.dispose(),it.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Mo),vt.removeEventListener("sessionend",kr),ki.stop()};function zt(T){T.preventDefault(),oa("WebGLRenderer: Context Lost."),D=!0}function te(){oa("WebGLRenderer: Context Restored."),D=!1;let T=pe.autoReset,H=St.enabled,K=St.autoUpdate,q=St.needsUpdate,Z=St.type;Kt(),pe.autoReset=T,St.enabled=H,St.autoUpdate=K,St.needsUpdate=q,St.type=Z}function Rt(T){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ve(T){let H=T.target;H.removeEventListener("dispose",ve),Be(H)}function Be(T){rn(T),Ht.remove(T)}function rn(T){let H=Ht.get(T).programs;H!==void 0&&(H.forEach(function(K){it.releaseProgram(K)}),T.isShaderMaterial&&it.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,K,q,Z,Tt){H===null&&(H=bt);let Bt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Ct=vh(T,H,K,q,Z);mt.setMaterial(q,Bt);let Ft=K.index,Gt=1;if(q.wireframe===!0){if(Ft=X.getWireframeAttribute(K),Ft===void 0)return;Gt=2}let ne=K.drawRange,le=K.attributes.position,Vt=ne.start*Gt,ce=(ne.start+ne.count)*Gt;Tt!==null&&(Vt=Math.max(Vt,Tt.start*Gt),ce=Math.min(ce,(Tt.start+Tt.count)*Gt)),Ft!==null?(Vt=Math.max(Vt,0),ce=Math.min(ce,Ft.count)):le!=null&&(Vt=Math.max(Vt,0),ce=Math.min(ce,le.count));let He=ce-Vt;if(He<0||He===1/0)return;yt.setup(Z,q,Ct,K,Ft);let Ae,Te=$;if(Ft!==null&&(Ae=E.get(Ft),Te=rt,Te.setIndex(Ae)),Z.isMesh)q.wireframe===!0?(mt.setLineWidth(q.wireframeLinewidth*Ot()),Te.setMode(O.LINES)):Te.setMode(O.TRIANGLES);else if(Z.isLine){let ni=q.linewidth;ni===void 0&&(ni=1),mt.setLineWidth(ni*Ot()),Z.isLineSegments?Te.setMode(O.LINES):Z.isLineLoop?Te.setMode(O.LINE_LOOP):Te.setMode(O.LINE_STRIP)}else Z.isPoints?Te.setMode(O.POINTS):Z.isSprite&&Te.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Xt.get("WEBGL_multi_draw"))Te.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ni=Z._multiDrawStarts,Wt=Z._multiDrawCounts,hi=Z._multiDrawCount,_e=Ft?E.get(Ft).bytesPerElement:1,as=Ht.get(q).currentProgram.getUniforms();for(let si=0;si<hi;si++)as.setValue(O,"_gl_DrawID",si),Te.render(ni[si]/_e,Wt[si])}else if(Z.isInstancedMesh)Te.renderInstances(Vt,He,Z.count);else if(K.isInstancedBufferGeometry){let ni=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Wt=Math.min(K.instanceCount,ni);Te.renderInstances(Vt,He,Wt)}else Te.render(Vt,He)};function yo(T,H,K,q){F!==null&&T.isNodeMaterial&&F.setObject(q,T),nt===!0&&tt.setState(T,K,!1),T.transparent===!0&&T.side===ke&&T.forceSinglePass===!1?(T.side=qe,T.needsUpdate=!0,On(T,H,q),T.side=$n,T.needsUpdate=!0,On(T,H,q),T.side=ke):On(T,H,q)}this.compile=function(T,H,K=null){K===null&&(K=T),F!==null&&F.renderStart(T,H,K),b=Q.get(K),b.init(H),S.push(b),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),T!==K&&T.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,ht),nt===!0&&tt.setGlobalState(this.clippingPlanes,H),F!==null&&St.render(b.state.shadowsArray,K,H);let q=new Set;return T.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){let Ct=Tt[Bt];yo(Ct,K,H,Z),q.add(Ct)}else yo(Tt,K,H,Z),q.add(Tt)}),b=S.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(T,H,K=null){let q=this.compile(T,H,K);return new Promise(Z=>{function Tt(){if(q.forEach(function(Bt){let Ft=Ht.get(Bt).currentProgram;(Ft===void 0||Ft.isReady())&&q.delete(Bt)}),q.size===0){Z(T);return}setTimeout(Tt,10)}Xt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Br=null;function zr(T){Br&&Br(T)}function Mo(){ki.stop()}function kr(){ki.start()}let ki=new hp;ki.setAnimationLoop(zr),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(T){Br=T,vt.setAnimationLoop(T),T===null?ki.stop():ki.start()},vt.addEventListener("sessionstart",Mo),vt.addEventListener("sessionend",kr),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(T,H);let K=vt.enabled===!0&&vt.isPresenting===!0,q=A!==null&&(V===null||K)&&A.begin(R,V);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(H),H=vt.getCamera()),T.isScene===!0&&T.onBeforeRender(R,T,H,V),b=Q.get(T,S.length),b.init(H),b.state.textureUnits=Yt.getTextureUnits(),S.push(b),ut.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?lt.setFromArrayCamera(H):j.setFromProjectionMatrix(ut,Li,H.reversedDepth),ht=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,ht),w=Et.get(T,y.length),w.init(),y.push(w),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Bt=R.xr.getDepthSensingMesh();Bt!==null&&Ds(Bt,H,-1/0,R.sortObjects)}Ds(T,H,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(gt,jt),It=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,It&&L.addToRenderList(w,T),this.info.autoReset===!0&&this.info.reset(),nt===!0&&tt.beginShadows();let Z=b.state.shadowsArray;if(St.render(Z,T,H),nt===!0&&tt.endShadows(),(q&&A.hasRenderPass())===!1){let Bt=w.opaque,Ct=w.transmissive;if(b.setupLights(),H.isArrayCamera){let Ft=H.cameras;if(Ct.length>0)for(let Gt=0,ne=Ft.length;Gt<ne;Gt++){let le=Ft[Gt];So(Bt,Ct,T,le)}It&&L.render(T);for(let Gt=0,ne=Ft.length;Gt<ne;Gt++){let le=Ft[Gt];Ns(w,T,le,le.viewport)}}else Ct.length>0&&So(Bt,Ct,T,H),It&&L.render(T),Ns(w,T,H)}V!==null&&k===0&&(Yt.updateMultisampleRenderTarget(V),Yt.updateRenderTargetMipmap(V)),q&&A.end(R),T.isScene===!0&&T.onAfterRender(R,T,H),yt.resetDefaultState(),B=-1,W=null,S.pop(),S.length>0?(b=S[S.length-1],Yt.setTextureUnits(b.state.textureUnits),nt===!0&&tt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,F!==null&&F.renderEnd()};function Ds(T,H,K,q){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)K=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Bt=H.isArrayCamera?lt:j;if(!T.frustumCulled||T.intersectsFrustum(Bt)){q&&at.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ut);let Ct=xt.update(T),Ft=T.material;Ft.visible&&w.push(T,Ct,Ft,K,at.z,null,H)}}else if(T.isMesh||T.isLine||T.isPoints){let Bt=H.isArrayCamera?lt:j;if(!T.frustumCulled||T.intersectsFrustum(Bt)){let Ct=xt.update(T),Ft=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),at.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),at.copy(Ct.boundingSphere.center)),at.applyMatrix4(T.matrixWorld).applyMatrix4(ut)),Array.isArray(Ft)){let Gt=Ct.groups;for(let ne=0,le=Gt.length;ne<le;ne++){let Vt=Gt[ne],ce=Ft[Vt.materialIndex];ce&&ce.visible&&w.push(T,Ct,ce,K,at.z,Vt,H)}}else Ft.visible&&w.push(T,Ct,Ft,K,at.z,null,H)}}}let Tt=T.children;for(let Bt=0,Ct=Tt.length;Bt<Ct;Bt++)Ds(Tt[Bt],H,K,q)}function Ns(T,H,K,q){let{opaque:Z,transmissive:Tt,transparent:Bt}=T;b.setupLightsView(K),nt===!0&&tt.setGlobalState(R.clippingPlanes,K),q&&mt.viewport(J.copy(q)),Z.length>0&&Hi(Z,H,K),Tt.length>0&&Hi(Tt,H,K),Bt.length>0&&Hi(Bt,H,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function So(T,H,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[q.id]===void 0){let Vt=Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[q.id]=new Le(1,1,{generateMipmaps:!0,type:Vt?Oe:oi,minFilter:Ji,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:he.workingColorSpace})}let Tt=b.state.transmissionRenderTarget[q.id],Bt=q.viewport||J;Tt.setSize(Bt.z*R.transmissionResolutionScale,Bt.w*R.transmissionResolutionScale);let Ct=R.getRenderTarget(),Ft=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();R.setRenderTarget(Tt),R.getClearColor(Y),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),It&&L.render(K);let ne=R.toneMapping;R.toneMapping=Ui;let le=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),b.setupLightsView(q),nt===!0&&tt.setGlobalState(R.clippingPlanes,q),Hi(T,K,q),Yt.updateMultisampleRenderTarget(Tt),Yt.updateRenderTargetMipmap(Tt),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ce=0,He=H.length;ce<He;ce++){let Ae=H[ce],{object:Te,geometry:ni,material:Wt,group:hi}=Ae;if(Wt.side===ke&&Te.layers.test(q.layers)){let _e=Wt.side;Wt.side=qe,Wt.needsUpdate=!0,an(Te,K,q,ni,Wt,hi),Wt.side=_e,Wt.needsUpdate=!0,Vt=!0}}Vt===!0&&(Yt.updateMultisampleRenderTarget(Tt),Yt.updateRenderTargetMipmap(Tt))}R.setRenderTarget(Ct,Ft,Gt),R.setClearColor(Y,pt),le!==void 0&&(q.viewport=le),R.toneMapping=ne}function Hi(T,H,K){let q=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Tt=T.length;Z<Tt;Z++){let Bt=T[Z],{object:Ct,geometry:Ft,group:Gt}=Bt,ne=Bt.material;ne.allowOverride===!0&&q!==null&&(ne=q),Ct.layers.test(K.layers)&&an(Ct,H,K,Ft,ne,Gt)}}function an(T,H,K,q,Z,Tt){F!==null&&Z.isNodeMaterial&&F.setObject(T,Z),T.onBeforeRender(R,H,K,q,Z,Tt),T.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Z.onBeforeRender(R,H,K,q,T,Tt),Z.transparent===!0&&Z.side===ke&&Z.forceSinglePass===!1?(Z.side=qe,Z.needsUpdate=!0,R.renderBufferDirect(K,H,q,Z,T,Tt),Z.side=$n,Z.needsUpdate=!0,R.renderBufferDirect(K,H,q,Z,T,Tt),Z.side=ke):R.renderBufferDirect(K,H,q,Z,T,Tt),T.onAfterRender(R,H,K,q,Z,Tt)}function Gi(T){let H=0;for(let K of T)K.texture!==null&&H++;return H}function On(T,H,K){H.isScene!==!0&&(H=bt);let q=Ht.get(T),Z=b.state.lights,Tt=b.state.shadowsArray,Bt=Z.state.version,Ct=it.getParameters(T,Z.state,Tt,H,K,b.state.lightProbeGridArray),Ft=it.getProgramCacheKey(Ct),Gt=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?H.environment:null,q.fog=H.fog;let ne=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=I.get(T.envMap||q.environment,ne),q.envMapRotation=q.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",ve),Gt=new Map,q.programs=Gt,q.programVariants=new Map);let le=Gt.get(Ft);if(le!==void 0){if(q.currentProgram===le&&q.lightsStateVersion===Bt)return bo(T,Ct),le}else Ct.uniforms=it.getUniforms(T),F!==null&&T.isNodeMaterial&&F.build(T,K,Ct),T.onBeforeCompile(Ct,R),le=it.acquireProgram(Ct,Ft),Gt.set(Ft,le),q.uniforms=Ct.uniforms;let Vt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Vt.clippingPlanes=tt.uniform),bo(T,Ct),q.needsLights=wo(T),q.lightsStateVersion=Bt,q.needsLights&&(Vt.ambientLightColor.value=Z.state.ambient,Vt.lightProbe.value=Z.state.probe,Vt.sunLights.value=Z.state.sun,Vt.sunLightShadows.value=Z.state.sunShadow,Vt.directionalLights.value=Z.state.directional,Vt.directionalLightShadows.value=Z.state.directionalShadow,Vt.spotLights.value=Z.state.spot,Vt.spotLightShadows.value=Z.state.spotShadow,Vt.rectAreaLights.value=Z.state.rectArea,Vt.ltc_1.value=Z.state.rectAreaLTC1,Vt.ltc_2.value=Z.state.rectAreaLTC2,Vt.pointLights.value=Z.state.point,Vt.pointLightShadows.value=Z.state.pointShadow,Vt.hemisphereLights.value=Z.state.hemi,Vt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Vt.sunShadowCascade.value=Z.state.sunShadowCascade,Vt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Vt.spotLightMatrix.value=Z.state.spotLightMatrix,Vt.spotLightMap.value=Z.state.spotLightMap,Vt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Gi(b.state.lightProbeGridArray),q.currentProgram=le,q.uniformsList=null,le}function Hr(T,H,K,q,Z){let Tt=Ht.get(T),Bt=Tt.currentProgram.id+","+q+","+Z,Ct=Tt.programVariants.get(Bt);return Ct===void 0?(Ct=On(T,H,K),Tt.programVariants.set(Bt,Ct)):(Tt.currentProgram=Ct,Tt.uniformsList=null,Tt.outputColorSpace=q,Tt.toneMapping=Z),Ct}function Fs(T){if(T.uniformsList===null){let H=T.currentProgram.getUniforms();T.uniformsList=_r.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function bo(T,H){let K=Ht.get(T);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.batchingColor=H.batchingColor,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function vh(T,H,K,q,Z){H.isScene!==!0&&(H=bt),Yt.resetTextureUnits();let Tt=H.fog,Bt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?H.environment:null,Ct=V===null?R.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:he.workingColorSpace,Ft=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Gt=I.get(q.envMap||Bt,Ft),ne=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,le=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Vt=!!K.morphAttributes.position,ce=!!K.morphAttributes.normal,He=!!K.morphAttributes.color,Ae=Ui;q.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Ae=R.toneMapping);let Te=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ni=Te!==void 0?Te.length:0,Wt=Ht.get(q),hi=b.state.lights;if(nt===!0&&(ht===!0||T!==W)){let Ne=T===W&&q.id===B;tt.setState(q,T,Ne)}let _e=!1,as=!1;q.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==hi.state.version||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==Gt||q.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==tt.numPlanes||Wt.numIntersection!==tt.numIntersection)||Wt.vertexAlphas!==ne||Wt.vertexTangents!==le||Wt.morphTargets!==Vt||Wt.morphNormals!==ce||Wt.morphColors!==He||Wt.morphTargetsCount!==ni||Wt.numLightProbeGrids!==Gi(b.state.lightProbeGridArray)?_e=!0:(Wt.outputColorSpace!==Ct||Wt.toneMapping!==Ae)&&(as=!0):(_e=!0,Wt.__version=q.version);let si=Wt.currentProgram;(_e===!0||as===!0)&&(si=as===!0?Hr(q,H,Z,Ct,Ae):On(q,H,Z),F&&q.isNodeMaterial&&F.onUpdateProgram(q,si,Wt));let Eo=!1,Bn=!1,os=!1,me=si.getUniforms(),Qe=Wt.uniforms;if(mt.useProgram(si.program)&&(Eo=!0,Bn=!0,os=!0),q.id!==B&&(B=q.id,Bn=!0),Eo||W!==T){mt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),me.setValue(O,"projectionMatrix",T.projectionMatrix),me.setValue(O,"viewMatrix",T.matrixWorldInverse);let Je=me.map.cameraPosition;Je!==void 0&&Je.setValue(O,st.setFromMatrixPosition(T.matrixWorld)),Zt.logarithmicDepthBuffer&&me.setValue(O,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(O,"isOrthographic",T.isOrthographicCamera===!0),W!==T&&(W=T,Bn=!0,os=!0)}if(Wt.needsLights&&(hi.state.sunShadowMap.length>0&&me.setValue(O,"sunShadowMap",hi.state.sunShadowMap,Yt),hi.state.directionalShadowMap.length>0&&me.setValue(O,"directionalShadowMap",hi.state.directionalShadowMap,Yt),hi.state.spotShadowMap.length>0&&me.setValue(O,"spotShadowMap",hi.state.spotShadowMap,Yt),hi.state.pointShadowMap.length>0&&me.setValue(O,"pointShadowMap",hi.state.pointShadowMap,Yt)),Z.isSkinnedMesh){me.setOptional(O,Z,"bindMatrix"),me.setOptional(O,Z,"bindMatrixInverse");let Ne=Z.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),me.setValue(O,"boneTexture",Ne.boneTexture,Yt))}Z.isBatchedMesh&&(me.setOptional(O,Z,"batchingTexture"),me.setValue(O,"batchingTexture",Z._matricesTexture,Yt),me.setOptional(O,Z,"batchingIdTexture"),me.setValue(O,"batchingIdTexture",Z._indirectTexture,Yt),me.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&me.setValue(O,"batchingColorTexture",Z._colorsTexture,Yt));let Vi=K.morphAttributes;if((Vi.position!==void 0||Vi.normal!==void 0||Vi.color!==void 0)&&z.update(Z,K,si),(Bn||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,me.setValue(O,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&H.environment!==null&&(Qe.envMapIntensity.value=H.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Fy()),Bn){if(me.setValue(O,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&Gr(Qe,os),Tt&&q.fog===!0&&Mt.refreshFogUniforms(Qe,Tt),Mt.refreshMaterialUniforms(Qe,q,ct,Pt,b.state.transmissionRenderTarget[T.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ne=_,Je=0;for(let mn of b.state.lightProbeGridArray)mn.texture!==null&&(Ne.textures[Je]=mn.texture,Ne.min[Je]=mn.boundingBox.min,Ne.max[Je]=mn.boundingBox.max,Ne.resolution[Je]=mn.resolution,Je++);for(let mn in Ne)Ne[mn].length=Je;Qe.probesSH.value=Ne.textures,Qe.probesMin.value=Ne.min,Qe.probesMax.value=Ne.max,Qe.probesResolution.value=Ne.resolution}_r.upload(O,Fs(Wt),Qe,Yt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(_r.upload(O,Fs(Wt),Qe,Yt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(O,"center",Z.center),me.setValue(O,"modelViewMatrix",Z.modelViewMatrix),me.setValue(O,"normalMatrix",Z.normalMatrix),me.setValue(O,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Ne=q.uniformsGroups;for(let Je=0,mn=Ne.length;Je<mn;Je++){let md=Ne[Je];Nt.update(md,si),Nt.bind(md,si)}}return si}function Gr(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.sunLights.needsUpdate=H,T.sunLightShadows.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function wo(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(T,H,K){let q=Ht.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ht.get(T.texture).__webglTexture=H,Ht.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,H){let K=Ht.get(T);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,K=0){V=T,N=H,k=K;let q=null,Z=!1,Tt=!1;if(T){let Ct=Ht.get(T);if(Ct.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,Ct.__webglFramebuffer),J.copy(T.viewport),ft.copy(T.scissor),Lt=T.scissorTest,mt.viewport(J),mt.scissor(ft),mt.setScissorTest(Lt),B=-1;return}else if(Ct.__webglFramebuffer===void 0)Yt.setupRenderTarget(T);else if(Ct.__hasExternalTextures)Yt.rebindTextures(T,Ht.get(T.texture).__webglTexture,Ht.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ne=T.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&Ht.has(ne)&&(T.width!==ne.image.width||T.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Yt.setupDepthRenderbuffer(T)}}let Ft=T.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(Tt=!0);let Gt=Ht.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Gt[H])?q=Gt[H][K]:q=Gt[H],Z=!0):T.samples>0&&Yt.useMultisampledRTT(T)===!1?q=Ht.get(T).__webglMultisampledFramebuffer:Array.isArray(Gt)?q=Gt[K]:q=Gt,J.copy(T.viewport),ft.copy(T.scissor),Lt=T.scissorTest}else J.copy(dt).multiplyScalar(ct).floor(),ft.copy(wt).multiplyScalar(ct).floor(),Lt=qt;if(K!==0&&(q=G),mt.bindFramebuffer(O.FRAMEBUFFER,q)&&mt.drawBuffers(T,q),mt.viewport(J),mt.scissor(ft),mt.setScissorTest(Lt),Z){let Ct=Ht.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,K)}else if(Tt){let Ct=H;for(let Ft=0;Ft<T.textures.length;Ft++){let Gt=Ht.get(T.textures[Ft]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Ft,Gt.__webglTexture,K,Ct)}}else if(T!==null&&K!==0){let Ct=Ht.get(T.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ct.__webglTexture,K)}B=-1};function rs(T){let H=Ht.get(T);return(H.__readFormat!==T.format||H.__readType!==T.type)&&(H.__readFormat=T.format,H.__readType=T.type,H.__formatReadable=Zt.textureFormatReadable(T.format),H.__typeReadable=Zt.textureTypeReadable(T.type)),H}this.readRenderTargetPixels=function(T,H,K,q,Z,Tt,Bt,Ct=0){if(!(T&&T.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft){mt.bindFramebuffer(O.FRAMEBUFFER,Ft);try{let Gt=T.textures[Ct],ne=Gt.format,le=Gt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let Vt=rs(Gt);if(Vt.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-q&&K>=0&&K<=T.height-Z&&O.readPixels(H,K,q,Z,ot.convert(ne),ot.convert(le),Tt)}finally{let Gt=V!==null?Ht.get(V).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(T,H,K,q,Z,Tt,Bt,Ct=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=Ht.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Bt!==void 0&&(Ft=Ft[Bt],Array.isArray(Ft)&&(Ft=Ft[0])),Ft)if(H>=0&&H<=T.width-q&&K>=0&&K<=T.height-Z){mt.bindFramebuffer(O.FRAMEBUFFER,Ft);let Gt=T.textures[Ct],ne=Gt.format,le=Gt.type;T.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Ct);let Vt=rs(Gt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.bufferData(O.PIXEL_PACK_BUFFER,Tt.byteLength,O.STREAM_READ),O.readPixels(H,K,q,Z,ot.convert(ne),ot.convert(le),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let He=V!==null?Ht.get(V).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,He);let Ae=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Df(O,Ae,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,ce),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,Tt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(ce),O.deleteSync(Ae),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,H=null,K=0){let q=Math.pow(2,-K),Z=Math.floor(T.image.width*q),Tt=Math.floor(T.image.height*q),Bt=H!==null?H.x:0,Ct=H!==null?H.y:0;Yt.setTexture2D(T,0),O.copyTexSubImage2D(O.TEXTURE_2D,K,0,0,Bt,Ct,Z,Tt),mt.unbindTexture()},this.copyTextureToTexture=function(T,H,K=null,q=null,Z=0,Tt=0){let Bt,Ct,Ft,Gt,ne,le,Vt,ce,He,Ae=T.isCompressedTexture?T.mipmaps[Tt]:T.image;if(K!==null)Bt=K.max.x-K.min.x,Ct=K.max.y-K.min.y,Ft=K.isBox3?K.max.z-K.min.z:1,Gt=K.min.x,ne=K.min.y,le=K.isBox3?K.min.z:0;else{let me=Math.pow(2,-Z);Bt=Math.floor(Ae.width*me),Ct=Math.floor(Ae.height*me),T.isDataArrayTexture?Ft=Ae.depth:T.isData3DTexture?Ft=Math.floor(Ae.depth*me):Ft=1,Gt=0,ne=0,le=0}q!==null?(Vt=q.x,ce=q.y,He=q.z):(Vt=0,ce=0,He=0);let Te=ot.convert(H.format),ni=ot.convert(H.type),Wt;H.isData3DTexture?(Yt.setTexture3D(H,0),Wt=O.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Yt.setTexture2DArray(H,0),Wt=O.TEXTURE_2D_ARRAY):(Yt.setTexture2D(H,0),Wt=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,H.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,H.unpackAlignment);let hi=mt.getParameter(O.UNPACK_ROW_LENGTH),_e=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),as=mt.getParameter(O.UNPACK_SKIP_PIXELS),si=mt.getParameter(O.UNPACK_SKIP_ROWS),Eo=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,Ae.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ae.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Gt),mt.pixelStorei(O.UNPACK_SKIP_ROWS,ne),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,le);let Bn=T.isDataArrayTexture||T.isData3DTexture,os=H.isDataArrayTexture||H.isData3DTexture;if(T.isDepthTexture){let me=Ht.get(T),Qe=Ht.get(H),Vi=Ht.get(me.__renderTarget),Ne=Ht.get(Qe.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,Vi.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Je=0;Je<Ft;Je++)Bn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(T).__webglTexture,Z,le+Je),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ht.get(H).__webglTexture,Tt,He+Je)),O.blitFramebuffer(Gt,ne,Gt+Bt,ne+Ct,Vt,ce,Vt+Bt,ce+Ct,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||T.isRenderTargetTexture||Ht.has(T)){let me=Ht.get(T),Qe=Ht.get(H);mt.bindFramebuffer(O.READ_FRAMEBUFFER,P),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,C);for(let Vi=0;Vi<Ft;Vi++)Bn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,me.__webglTexture,Z,le+Vi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,Z),os?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qe.__webglTexture,Tt,He+Vi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qe.__webglTexture,Tt),Z!==0?O.blitFramebuffer(Gt,ne,Gt+Bt,ne+Ct,Vt,ce,Vt+Bt,ce+Ct,O.COLOR_BUFFER_BIT,O.NEAREST):os?O.copyTexSubImage3D(Wt,Tt,Vt,ce,He+Vi,Gt,ne,Bt,Ct):O.copyTexSubImage2D(Wt,Tt,Vt,ce,Gt,ne,Bt,Ct);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else os?T.isDataTexture||T.isData3DTexture?O.texSubImage3D(Wt,Tt,Vt,ce,He,Bt,Ct,Ft,Te,ni,Ae.data):H.isCompressedArrayTexture?O.compressedTexSubImage3D(Wt,Tt,Vt,ce,He,Bt,Ct,Ft,Te,Ae.data):O.texSubImage3D(Wt,Tt,Vt,ce,He,Bt,Ct,Ft,Te,ni,Ae):T.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,Tt,Vt,ce,Bt,Ct,Te,ni,Ae.data):T.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,Tt,Vt,ce,Ae.width,Ae.height,Te,Ae.data):O.texSubImage2D(O.TEXTURE_2D,Tt,Vt,ce,Bt,Ct,Te,ni,Ae);mt.pixelStorei(O.UNPACK_ROW_LENGTH,hi),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,as),mt.pixelStorei(O.UNPACK_SKIP_ROWS,si),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Eo),Tt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&O.generateMipmap(Wt),mt.unbindTexture()},this.initRenderTarget=function(T){Ht.get(T).__webglFramebuffer===void 0&&Yt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Yt.setTextureCube(T,0):T.isData3DTexture?Yt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Yt.setTexture2DArray(T,0):Yt.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){N=0,k=0,V=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var Es=[{id:"apex",name:"APEX R",class:"GT3",style:"gt",number:7,tagline:"Mid-engine GT racer. Balanced, communicative, built for long stints.",drivetrain:"RWD",layout:"Mid-engine",powerKw:405,mass:1290,cgHeight:.43,wheelbase:2.63,trackF:1.67,trackR:1.63,frontWeight:.45,yawRadius:1.18,wheelRadius:.335,wheelInertia:1.5,gripScale:1,engine:{type:"ice",cylinders:8,idle:1200,redline:8600,limiter:8900,inertia:.2,brake:55,torque:[[1e3,330],[2500,420],[4e3,505],[5500,560],[6800,575],[7800,548],[8900,470]],fuelRate:.046},gears:[3.1,2.3,1.82,1.49,1.25,1.07],finalDrive:3.6,shiftTime:.075,efficiency:.9,aero:{cd0:.8,clF0:.55,clR0:.55,kF:.085,kR:.11,kdF:.006,kdR:.016,floor:.55,hOpt:.055,drsDrag:.1},brakeTorque:13200,brakeBias:.57,fuelCapacity:110,fuelDefault:45,springs:[120,130],susp:{unsprung:42,rcF:.05,rcR:.06,antiDive:.25,antiSquat:.3,camberGain:.55,bumpTravel:.045,droop:.07},dims:{length:4.62,width:2.02,height:1.19},color:"#e8ecef",accent:"#ff3b2f"},{id:"proto",name:"PROTO LM",class:"LMP",style:"proto",number:11,tagline:"Closed-cockpit prototype. Huge downforce, ruthless on the brakes.",drivetrain:"RWD",layout:"Mid-engine",powerKw:500,mass:960,cgHeight:.33,wheelbase:3.01,trackF:1.62,trackR:1.58,frontWeight:.44,yawRadius:1.25,wheelRadius:.34,wheelInertia:1.3,gripScale:1.04,engine:{type:"ice",cylinders:6,idle:2e3,redline:9600,limiter:9800,inertia:.14,brake:50,torque:[[2e3,360],[4e3,470],[5500,540],[7e3,560],[8500,540],[9800,470]],fuelRate:.05},gears:[2.95,2.25,1.82,1.53,1.32,1.16,1.04],finalDrive:3.55,shiftTime:.04,efficiency:.92,aero:{cd0:.82,clF0:1.15,clR0:1.05,kF:.13,kR:.16,kdF:.008,kdR:.02,floor:1.45,hOpt:.045,drsDrag:.12},brakeTorque:12500,brakeBias:.56,fuelCapacity:75,fuelDefault:35,springs:[170,180],susp:{unsprung:36,rcF:.03,rcR:.045,antiDive:.3,antiSquat:.35,camberGain:.65,bumpTravel:.035,droop:.06},dims:{length:4.75,width:1.98,height:1.05},color:"#121417",accent:"#2ee6c5"},{id:"nightfall",name:"NIGHTFALL V12",class:"HYPER",style:"super",number:12,tagline:"Road-legal hypercar. Low drag, enormous top end, handles with respect.",drivetrain:"RWD",layout:"Mid-engine V12",powerKw:560,mass:1495,cgHeight:.46,wheelbase:2.7,trackF:1.7,trackR:1.66,frontWeight:.42,yawRadius:1.25,wheelRadius:.345,wheelInertia:1.7,gripScale:.93,engine:{type:"ice",cylinders:12,idle:1e3,redline:8900,limiter:9200,inertia:.26,brake:60,torque:[[1e3,420],[2500,560],[4e3,650],[5500,700],[7e3,690],[8200,640],[9200,560]],fuelRate:.06},gears:[3.3,2.4,1.86,1.5,1.24,1.04,.88],finalDrive:3.35,shiftTime:.09,efficiency:.88,aero:{cd0:.7,clF0:.3,clR0:.35,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.35,hOpt:.07,drsDrag:.06},brakeTorque:13e3,brakeBias:.6,fuelCapacity:90,fuelDefault:45,springs:[95,105],susp:{unsprung:45,rcF:.06,rcR:.075,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.055,droop:.08},dims:{length:4.7,width:2.04,height:1.14},color:"#6a2bd6",accent:"#ffb020"},{id:"rally",name:"RALLY XR",class:"TCR",style:"rally",number:33,tagline:"All-wheel-drive hot hatch. Short gears, forgiving, loves kerbs.",drivetrain:"AWD",layout:"Front-engine",powerKw:290,awdFront:.42,mass:1230,cgHeight:.5,wheelbase:2.58,trackF:1.6,trackR:1.58,frontWeight:.58,yawRadius:1.12,wheelRadius:.33,wheelInertia:1.3,gripScale:.97,engine:{type:"ice",cylinders:4,idle:1e3,redline:7400,limiter:7600,inertia:.17,brake:40,torque:[[1e3,260],[2200,420],[3500,470],[5e3,470],[6200,430],[7600,360]],fuelRate:.035},gears:[3.4,2.42,1.85,1.48,1.2,1],finalDrive:4.1,shiftTime:.07,efficiency:.86,aero:{cd0:.74,clF0:.35,clR0:.4,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.25,hOpt:.08,drsDrag:.07},brakeTorque:10500,brakeBias:.64,fuelCapacity:70,fuelDefault:35,springs:[80,70],susp:{unsprung:40,rcF:.09,rcR:.1,antiDive:.15,antiSquat:.15,camberGain:.35,bumpTravel:.07,droop:.1},dims:{length:4.3,width:1.9,height:1.4},color:"#ff6a1a",accent:"#111418"},{id:"volt",name:"VOLT GT-E",class:"E-GT",style:"ev",number:1,tagline:"Twin-motor electric grand tourer. Instant torque, heavy, single speed.",drivetrain:"AWD",layout:"Twin motor",powerKw:520,awdFront:.4,mass:1840,cgHeight:.4,wheelbase:2.9,trackF:1.68,trackR:1.66,frontWeight:.49,yawRadius:1.32,wheelRadius:.345,wheelInertia:1.8,gripScale:.95,engine:{type:"ev",idle:0,redline:16e3,limiter:16500,inertia:.08,brake:45,maxTorque:1050,fuelRate:0},gears:[1],finalDrive:8.6,shiftTime:0,efficiency:.94,aero:{cd0:.64,clF0:.25,clR0:.3,kF:.045,kR:.07,kdF:.004,kdR:.011,floor:.3,hOpt:.07,drsDrag:.05},brakeTorque:14500,brakeBias:.6,fuelCapacity:0,fuelDefault:0,springs:[110,115],susp:{unsprung:48,rcF:.06,rcR:.07,antiDive:.2,antiSquat:.25,camberGain:.5,bumpTravel:.05,droop:.08},dims:{length:4.95,width:2,height:1.28},color:"#1fb7c7",accent:"#e8ecef"}],Oc=s=>Es.find(t=>t.id===s)||Es[0],Bi={soft:{id:"soft",name:"Soft",color:"#ff3b3b",mu:1.78,wetMu:.82,tOpt:92,window:14,wear:1.7,heat:1.15},medium:{id:"medium",name:"Medium",color:"#ffd23f",mu:1.7,wetMu:.8,tOpt:98,window:16,wear:1,heat:1},hard:{id:"hard",name:"Hard",color:"#f2f2f2",mu:1.62,wetMu:.76,tOpt:106,window:18,wear:.6,heat:.88},wet:{id:"wet",name:"Wet",color:"#3aa0ff",mu:1.42,wetMu:1.36,tOpt:62,window:16,wear:2.4,heat:1.25}},Sp={asphalt:{mu:1,crr:.013,drag:0,bump:0},kerb:{mu:.9,crr:.018,drag:0,bump:1},runoff:{mu:.94,crr:.016,drag:0,bump:0},grass:{mu:.58,crr:.045,drag:.0034,bump:.35},gravel:{mu:.48,crr:.16,drag:.016,bump:.7}};function Uy(s){let t=[],e=s.length;for(let i=0;i<e;i++){let n=s[(i-1+e)%e],r=s[i],a=s[(i+1)%e],o=r[3]||25,l=Mp(r[0]-n[0],r[1]-n[1]),c=Mp(a[0]-r[0],a[1]-r[1]),h=[r[0]-l[0]*o,r[1]-l[1]*o],u=[r[0]+c[0]*o,r[1]+c[1]*o];for(let d of[0,.5,1]){let f=1-d;t.push([f*f*h[0]+2*f*d*r[0]+d*d*u[0],f*f*h[1]+2*f*d*r[1]+d*d*u[1],r[2]||0])}}return t}function Mp(s,t){let e=Math.hypot(s,t)||1;return[s/e,t/e]}var io=[{id:"suncoast",name:"Suncoast Ring",country:"Pacific Coast",theme:"coast",description:"A fast coastal circuit: a 650 m main straight, a technical clifftop complex and a long sweeping back section where aero balance decides the lap.",width:14,barrier:16,hills:.7,defaultTime:"golden",laps:5,startIndex:0,points:[[0,-150,0],[0,100,0],[0,330,.5],[-10,430,1],[-55,495,2],[-130,512,3],[-230,497,4],[-300,522,6],[-360,590,8],[-440,620,10],[-520,592,11],[-560,520,11],[-552,430,10],[-600,362,9],[-680,332,8],[-740,262,7],[-748,150,6],[-702,60,5],[-690,-60,4],[-722,-170,3],[-692,-262,2],[-612,-302,2],[-522,-272,1],[-452,-322,1],[-352,-382,.5],[-222,-402,0],[-112,-420,0],[-32,-392,0],[0,-310,0]]},{id:"ironwood",name:"Ironwood Park",country:"Northern Highlands",theme:"forest",description:"Old-school parkland circuit carved through pine forest. Big elevation change, blind crests and a plunging downhill section that punishes cold brakes.",width:12.5,barrier:13,hills:1.8,defaultTime:"morning",laps:5,startIndex:0,points:[[0,0,10],[0,200,11],[0,400,13],[25,490,15],[100,535,17],[195,520,19],[255,465,22],[275,380,24],[340,305,26],[445,290,27],[540,325,29],[615,400,31],[640,500,33],[605,590,35],[520,635,36],[430,640,37],[370,705,38],[260,760,38],[120,770,36],[-20,720,33],[-120,630,30],[-160,500,26],[-140,380,22],[-190,250,18],[-260,150,15],[-270,30,12],[-210,-80,10],[-120,-140,9],[-40,-120,9],[0,-60,10]]},{id:"harbour",name:"Neon Harbour",country:"Port District",theme:"city",description:"A night street race between dockside warehouses. Ninety-degree corners, walls on every exit and a 700 m blast along the waterfront.",width:11.5,barrier:3.2,hills:0,defaultTime:"night",laps:6,startIndex:0,street:!0,points:Uy([[0,420,0,32],[-180,420,0,24],[-180,560,0,24],[-420,560,0,30],[-420,300,0,22],[-300,300,0,22],[-300,120,0,30],[-520,120,0,34],[-520,-180,0,40],[-250,-260,0,30],[-120,-180,0,20],[0,-260,0,28]])}],ju=s=>io.find(t=>t.id===s)||io[0],Qn={morning:{id:"morning",name:"Morning",sunElevation:18,sunAzimuth:110,exposure:.68},noon:{id:"noon",name:"Midday",sunElevation:58,sunAzimuth:165,exposure:.5},golden:{id:"golden",name:"Golden hour",sunElevation:11,sunAzimuth:250,exposure:.74},night:{id:"night",name:"Night",sunElevation:-12,sunAzimuth:250,exposure:.85}},mi={dry:{id:"dry",name:"Dry",wet:0,cloud:.1,ambient:24},overcast:{id:"overcast",name:"Overcast",wet:0,cloud:.8,ambient:17},rain:{id:"rain",name:"Rain",wet:1,cloud:1,ambient:13}},Bc={grandprix:{id:"grandprix",name:"Grand Prix",blurb:"Standing start, full field, flags, penalties and DRS.",ai:!0},sprint:{id:"sprint",name:"Sprint",blurb:"Three-lap dash. Grid order reversed, no DRS for the first lap.",ai:!0},endurance:{id:"endurance",name:"Endurance",blurb:"Long race with tyre wear, fuel load and one mandatory pit stop.",ai:!0},timetrial:{id:"timetrial",name:"Time Trial",blurb:"Solo running against the clock and your ghost. Track limits delete laps.",ai:!1},championship:{id:"championship",name:"Championship",blurb:"Three rounds, one per circuit. 25-18-15-12-10-8-6-4 points plus fastest lap.",ai:!0}},bp=[25,18,15,12,10,8,6,4,2,1],wp=[{name:"L. Moreau",code:"MOR",skill:.985,aggression:.7},{name:"K. Tanaka",code:"TAN",skill:.975,aggression:.5},{name:"A. Okafor",code:"OKA",skill:.97,aggression:.65},{name:"S. Lindqvist",code:"LIN",skill:.962,aggression:.45},{name:"R. Duarte",code:"DUA",skill:.955,aggression:.8},{name:"M. Petrova",code:"PET",skill:.95,aggression:.55},{name:"J. Whitlock",code:"WHI",skill:.945,aggression:.6},{name:"D. Castell",code:"CAS",skill:.94,aggression:.5},{name:"E. Novak",code:"NOV",skill:.935,aggression:.4}],no=["#e8ecef","#121417","#ff3b2f","#ff6a1a","#ffd23f","#38e07b","#1fb7c7","#2f6bff","#6a2bd6","#ff4fa3","#8a96a3","#c9fb61"],Qu={simulation:{id:"simulation",name:"Simulation",grip:1},sport:{id:"sport",name:"Sport",grip:1.12},arcade:{id:"arcade",name:"Arcade",grip:1.26}},so={rookie:{id:"rookie",name:"Rookie",pace:.9},club:{id:"club",name:"Club",pace:.96},pro:{id:"pro",name:"Pro",pace:1},alien:{id:"alien",name:"Alien",pace:1.035}};var Ep="horizon-run-save-v2";function Tp(s){return{frontWing:5,rearWing:6,rideF:Math.round(s.aero.hOpt*1e3+5),rideR:Math.round(s.aero.hOpt*1e3+15),springF:s.springs[0],springR:s.springs[1],arbF:6,arbR:5,bumpF:6,bumpR:6,reboundF:7,reboundR:7,brakeBias:Math.round(s.brakeBias*100),brakePressure:100,diffPower:55,diffCoast:35,preload:80,finalDrive:0,compound:"medium",pressureF:24.5,pressureR:24,camberF:-3,camberR:-2,fuel:s.fuelDefault}}function Ap(){let s={};for(let e of Es)s[e.id]=Tp(e);let t={};for(let e of Es)t[e.id]={body:e.color,accent:e.accent};return{version:2,profile:{name:"Driver",code:"YOU",number:17,created:Date.now(),races:0,wins:0,podiums:0,poles:0,fastestLaps:0,distance:0,penalties:0,records:{},history:[]},garage:{carId:"apex",colors:t},setups:s,event:{mode:"grandprix",trackId:"suncoast",laps:5,opponents:7,difficulty:"club",aiPace:0,catchup:"light",weather:"dry",time:"golden",startPos:"back",rules:{damage:!0,tyreWear:!0,fuel:!0,penalties:!0,flags:!0,drs:!0,ghost:!0}},championship:null,settings:{quality:"auto",gpu:"auto",ao:!0,gfxRev:2,dynamicRes:!0,resolution:1,shadows:!0,bloom:!0,motionBlur:!1,particles:!0,camera:"chase",fov:62,shake:.6,units:"kmh",handling:"sport",abs:!0,tc:!0,stability:!0,steeringAid:!0,autoGears:!0,racingLine:"braking",autoDrs:!1,volume:.8,engineVolume:.9,sfxVolume:.8,showFps:!1,sensitivity:1,deadzone:.08,steerCurve:1.5,rumble:!0,bindings:{}},lastResult:null,ghosts:{}}}function Rp(s,t){if(!t||typeof t!="object"||Array.isArray(t))return t===void 0?s:t;let e={...s};for(let i of Object.keys(t))e[i]=s&&typeof s[i]=="object"&&!Array.isArray(s[i])&&s[i]!==null?Rp(s[i],t[i]):t[i];return e}function Oy(s){let t=Ap(),e=s.event,i=(a,o)=>Object.prototype.hasOwnProperty.call(o,a);i(e.mode,Bc)||(e.mode=t.event.mode),io.some(a=>a.id===e.trackId)||(e.trackId=t.event.trackId),i(e.weather,mi)||(e.weather=t.event.weather),e.time!=="auto"&&!i(e.time,Qn)&&(e.time=t.event.time),i(e.difficulty,so)||(e.difficulty=t.event.difficulty),["pole","middle","back","random"].includes(e.startPos)||(e.startPos=t.event.startPos),["off","light","strong"].includes(e.catchup)||(e.catchup=t.event.catchup),e.aiPace=Math.min(10,Math.max(-10,Math.round(+e.aiPace)||0)),e.laps=Math.min(30,Math.max(1,Math.round(+e.laps)||t.event.laps)),e.opponents=Math.min(9,Math.max(1,Math.round(+e.opponents)||t.event.opponents)),Es.some(a=>a.id===s.garage.carId)||(s.garage.carId=t.garage.carId);for(let a of Es)(!s.setups[a.id]||typeof s.setups[a.id]!="object")&&(s.setups[a.id]=t.setups[a.id]),s.garage.colors[a.id]||(s.garage.colors[a.id]=t.garage.colors[a.id]);let n=s.settings;n.gfxRev>=2||(n.quality="auto",n.gfxRev=2),["auto","low","medium","high","ultra"].includes(n.quality)||(n.quality="auto"),["auto","integrated","dedicated"].includes(n.gpu)||(n.gpu="auto"),["simulation","sport","arcade"].includes(n.handling)||(n.handling="sport");let r=s.championship;return r&&(!Array.isArray(r.tracks)||!r.tracks.every(a=>io.some(o=>o.id===a))||typeof r.standings!="object")&&(s.championship=null),s}var Sr=null;function br(){if(Sr)return Sr;let s=null;try{s=JSON.parse(localStorage.getItem(Ep)||"null")}catch{s=null}return Sr=Oy(Rp(Ap(),s||{})),Sr}function td(s=Sr){Sr=s;try{localStorage.setItem(Ep,JSON.stringify(s))}catch{}}var By=()=>Oc(br().garage.carId),Cp=()=>{let s=br(),t=By();return{...Tp(t),...s.setups[t.id]||{}}};function ed(s,t){return`${s}|${t}`}function Ri(s,t=!1){if(s==null||!isFinite(s))return"--:--.---";let e=s<0?"-":t?"+":"";s=Math.abs(s);let i=Math.floor(s/60),n=s-i*60;return i>0?`${e}${i}:${n.toFixed(3).padStart(6,"0")}`:`${e}${n.toFixed(3)}`}function Pp(s,t){return t==="mph"?s*2.23694:s*3.6}var fe={ASPHALT:0,KERB:1,GRASS:2,GRAVEL:3,RUNOFF:4},Lp=["asphalt","kerb","grass","gravel","runoff"],zy=2,Ip=4;function ky(s,t,e,i,n,r){let a=(d,f)=>Math.pow(Math.hypot(f[0]-d[0],f[1]-d[1],(f[2]-d[2])*2)||1e-4,.5),l=0+a(s,t),c=l+a(t,e),h=c+a(e,i),u=l+(c-l)*n;for(let d=0;d<3;d++){let f=(l-u)/(l-0)*s[d]+(u-0)/(l-0)*t[d],p=(c-u)/(c-l)*t[d]+(u-l)/(c-l)*e[d],x=(h-u)/(h-c)*e[d]+(u-c)/(h-c)*i[d],m=(c-u)/(c-0)*f+(u-0)/(c-0)*p,g=(h-u)/(h-l)*p+(u-l)/(h-l)*x;r[d]=(c-u)/(c-l)*m+(u-l)/(c-l)*g}return r}var zc=class{constructor(t){this.def=t,this.width=t.width,this.halfW=t.width/2,this.street=!!t.street,this.build()}build(){let t=this.def.points,e=t.length,i=[],n=[0,0,0];for(let _=0;_<e;_++){let w=t[(_-1+e)%e],b=t[_],y=t[(_+1)%e],S=t[(_+2)%e],A=Math.max(8,Math.ceil(Math.hypot(y[0]-b[0],y[1]-b[1])/1));for(let R=0;R<A;R++)ky(w,b,y,S,R/A,n),i.push([n[0],n[1],n[2]])}let r=[0];for(let _=1;_<=i.length;_++){let w=i[_-1],b=i[_%i.length];r.push(r[_-1]+Math.hypot(b[0]-w[0],b[1]-w[1]))}let a=r[r.length-1],o=Math.round(a/zy);this.N=o,this.length=a,this.ds=a/o;let l=this.px=new Float32Array(o),c=this.pz=new Float32Array(o),h=this.py=new Float32Array(o),u=0;for(let _=0;_<o;_++){let w=_*this.ds;for(;r[u+1]<w;)u++;let b=(w-r[u])/(r[u+1]-r[u]||1),y=i[u],S=i[(u+1)%i.length];l[_]=y[0]+(S[0]-y[0])*b,c[_]=y[1]+(S[1]-y[1])*b,h[_]=y[2]+(S[2]-y[2])*b}for(let _=0;_<6;_++){let w=h.slice();for(let b=0;b<o;b++){let y=0;for(let S=-6;S<=6;S++)y+=w[(b+S+o)%o];h[b]=y/13}}let d=this.tx=new Float32Array(o),f=this.tz=new Float32Array(o),p=this.nx=new Float32Array(o),x=this.nz=new Float32Array(o),m=this.heading=new Float32Array(o),g=this.grade=new Float32Array(o);for(let _=0;_<o;_++){let w=(_-1+o)%o,b=(_+1)%o,y=l[b]-l[w],S=c[b]-c[w],A=Math.hypot(y,S)||1;y/=A,S/=A,d[_]=y,f[_]=S,p[_]=S,x[_]=-y,m[_]=Math.atan2(y,S),g[_]=(h[b]-h[w])/(2*this.ds)}let v=this.curv=new Float32Array(o);for(let _=0;_<o;_++){let w=(_-2+o)%o,b=(_+2)%o,y=m[b]-m[w];for(;y>Math.PI;)y-=2*Math.PI;for(;y<-Math.PI;)y+=2*Math.PI;v[_]=y/(4*this.ds)}ro(v,4,3);let M=this.vcurv=new Float32Array(o);for(let _=0;_<o;_++){let w=(_-3+o)%o,b=(_+3)%o;M[_]=(h[b]-2*h[_]+h[w])/(9*this.ds*this.ds)}ro(M,4,3),this.buildHash(),this.buildSides(),this.buildSectorsAndZones(),this.buildRacingLine(),this.buildCorners(),this.buildPit()}buildHash(){this.cell=40,this.hash=new Map;for(let r=0;r<this.N;r++){let a=this.key(Math.floor(this.px[r]/this.cell),Math.floor(this.pz[r]/this.cell)),o=this.hash.get(a);o||this.hash.set(a,o=[]),o.push(r)}let t=1/0,e=-1/0,i=1/0,n=-1/0;for(let r=0;r<this.N;r++)t=Math.min(t,this.px[r]),e=Math.max(e,this.px[r]),i=Math.min(i,this.pz[r]),n=Math.max(n,this.pz[r]);this.bounds={minX:t,maxX:e,minZ:i,maxZ:n,cx:(t+e)/2,cz:(i+n)/2,size:Math.max(e-t,n-i)}}key(t,e){return t*73856093^e*19349663}globalNearest(t,e,i=1,n=null){let r=Math.floor(t/this.cell),a=Math.floor(e/this.cell),o=-1,l=1/0;for(let c=i;c<=40;c=c*2+1){for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++){let d=this.hash.get(this.key(r+h,a+u));if(d)for(let f of d){if(n&&n(f))continue;let p=(this.px[f]-t)**2+(this.pz[f]-e)**2;p<l&&(l=p,o=f)}}if(o>=0)break}return{i:o,d:Math.sqrt(l)}}buildSides(){let t=this.N,e=this.halfW;this.kerbL=new Uint8Array(t),this.kerbR=new Uint8Array(t),this.runL=new Uint8Array(t),this.runR=new Uint8Array(t),this.barL=new Float32Array(t),this.barR=new Float32Array(t);let i=[];for(let l=0;l<t;l++)Math.abs(this.curv[l])>.0075&&i.push(l);let n=Math.round(22/this.ds);for(let l of i)for(let c=-n;c<=n;c++){let h=(l+c+t)%t;this.kerbL[h]=1,this.kerbR[h]=1}let r=Math.round(70/this.ds);for(let l=0;l<t;l++)this.runL[l]=this.street?fe.RUNOFF:fe.GRASS,this.runR[l]=this.runL[l];if(!this.street)for(let l=0;l<t;l++){let c=this.curv[l];if(!(Math.abs(c)<.011))for(let h=-r/3;h<=r;h++){let u=(l+Math.round(h)+t)%t;c>0?this.runR[u]=fe.GRAVEL:this.runL[u]=fe.GRAVEL}}let a=this.def.barrier;for(let l=0;l<t;l++){let c=e+a,h=e+a;this.runL[l]===fe.GRAVEL&&(c+=14),this.runR[l]===fe.GRAVEL&&(h+=14),this.street&&Math.abs(this.curv[l])>.01&&(this.curv[l]>0?h+=7:c+=7),this.barL[l]=c,this.barR[l]=h}let o=Math.round(160/this.ds);for(let l=0;l<t;l++)for(let c of[1,-1]){let h=c>0?this.barL:this.barR,u=h[l];for(let d=e+2;d<=u+e+4;d+=3){let f=this.px[l]+this.nx[l]*d*c,p=this.pz[l]+this.nz[l]*d*c,x=this.globalNearest(f,p,1,m=>{let g=Math.abs(m-l);return g=Math.min(g,t-g),g<o});if(x.i>=0&&x.d<e+3){h[l]=Math.max(e+2,Math.min(u,(d+(e-x.d))/2+e*.5));break}}}ro(this.barL,3,2,Math.min),ro(this.barR,3,2,Math.min);for(let l=0;l<40;l++){let c=!1;for(let h of[1,-1]){let u=h>0?this.barL:this.barR;for(let d=0;d<t;d++){let f=(d+1)%t,p=u[d]*h,x=u[f]*h,m=this.px[f]+this.nx[f]*x-(this.px[d]+this.nx[d]*p),g=this.pz[f]+this.nz[f]*x-(this.pz[d]+this.nz[d]*p);if(m*this.tx[d]+g*this.tz[d]<.4*this.ds)for(let v of[d,f,(d-1+t)%t,(f+1)%t])u[v]>e+1.6&&(u[v]=Math.max(e+1.6,u[v]-.25),c=!0)}}if(!c)break}}buildSectorsAndZones(){let t=this.length;this.sectors=[0,t/3,2*t/3];let e=this.N,i=new Uint8Array(e);for(let l=0;l<e;l++)i[l]=Math.abs(this.curv[l])<.0028?1:0;let n=0;for(;i[n]&&n<e-1;)n++;let r=[],a=n,o=0;for(let l=0;l<=e;l++){let c=(n+l)%e;i[c]&&l<e?(o||(a=c),o++):o&&(r.push({from:a,len:o}),o=0)}r.sort((l,c)=>c.len-l.len),this.drsZones=[];for(let l of r.slice(0,2)){let c=l.len*this.ds;if(c<380)continue;let h=(l.from*this.ds+70)%t,u=(l.from*this.ds+c-110)%t;this.drsZones.push({detect:(h-130+t)%t,start:h,end:u,length:c-180})}this.straights=r.filter(l=>l.len*this.ds>160).map(l=>({from:l.from*this.ds,len:l.len*this.ds}))}buildRacingLine(){let t=this.N,e=this.halfW-1.3,i=new Float32Array(t),n=new Float32Array(t),r=new Float32Array(t);(()=>{for(let c=0;c<t;c++)n[c]=this.px[c]+this.nx[c]*i[c],r[c]=this.pz[c]+this.nz[c]*i[c]})();for(let c of[24,12,6,3])for(let h=0;h<70;h++)for(let u=0;u<t;u++){let d=(u-c+t)%t,f=(u+c)%t,p=(n[d]+n[f])/2,x=(r[d]+r[f])/2,m=(p-this.px[u])*this.nx[u]+(x-this.pz[u])*this.nz[u];m=i[u]+(m-i[u])*.6,i[u]=Math.max(-e,Math.min(e,m)),n[u]=this.px[u]+this.nx[u]*i[u],r[u]=this.pz[u]+this.nz[u]*i[u]}this.lineOff=i,this.lineX=n,this.lineZ=r;let o=this.lineCurv=new Float32Array(t),l=this.lineDs=new Float32Array(t);for(let c=0;c<t;c++){let h=(c-3+t)%t,u=(c+3)%t,d=n[c]-n[h],f=r[c]-r[h],p=n[u]-n[c],x=r[u]-r[c],m=d*x-f*p,g=Math.hypot(d,f),v=Math.hypot(p,x),M=Math.hypot(n[u]-n[h],r[u]-r[h]);o[c]=-2*m/(g*v*M||1);let _=(c+1)%t;l[c]=Math.hypot(n[_]-n[c],r[_]-r[c])}ro(o,3,2)}buildCorners(){let t=this.N,e=this.curv,i=[],n=Math.round(30/this.ds);for(let a=0;a<t;a++){let o=Math.abs(e[a]);if(o<.009)continue;let l=!0;for(let c=-n;c<=n&&l;c++)Math.abs(e[(a+c+t)%t])>o&&(l=!1);l&&i.push(a)}let r=[];for(let a of i){let o=r[r.length-1];if(o&&(a-o.i)*this.ds<70&&Math.sign(e[a])===Math.sign(e[o.i])){Math.abs(e[a])>Math.abs(e[o.i])&&(o.i=a);continue}r.push({i:a})}this.corners=r.map((a,o)=>{let l=a.i;for(let h=0;h<120;h++){let u=(a.i-h+t)%t;if(Math.abs(e[u])<.003){l=u;break}}let c=0;for(let h=1;h<300;h++){let u=(l-h+t)%t;if(Math.abs(e[u])>.004)break;c++}return{number:o+1,i:a.i,s:a.i*this.ds,entry:l,entryS:l*this.ds,dir:e[a.i]>0?"L":"R",radius:1/Math.abs(e[a.i]),straightBefore:c*this.ds}})}buildPit(){let t=this.halfW,e=this.pit={entry:-170,exit:230,offset:-(t+10),boxStart:10,boxGap:9,limit:80/3.6,wallFrom:-100,wallTo:160,wallLat:-(t+Ip)};this.pitWall=new Uint8Array(this.N);for(let i=e.entry-20;i<=e.exit+20;i+=this.ds){let n=this.wrap(Math.round(this.wrapS(i)/this.ds));this.barR[n]=Math.max(this.barR[n],t+16),this.runR[n]=fe.RUNOFF,this.kerbR[n]=0,i>=e.wallFrom&&i<=e.wallTo&&(this.pitWall[n]=1)}}wrap(t){let e=this.N;return(t%e+e)%e}wrapS(t){let e=this.length;return(t%e+e)%e}project(t,e,i,n){let r=this.N,a=i,o=1/0;if(i<0)a=this.globalNearest(t,e).i;else{for(let m=-24;m<=24;m++){let g=(i+m+r)%r,v=(this.px[g]-t)**2+(this.pz[g]-e)**2;v<o&&(o=v,a=g)}o>3600&&(a=this.globalNearest(t,e).i)}let l=a,c=((t-this.px[l])*this.tx[l]+(e-this.pz[l])*this.tz[l])/this.ds,h=l;c<0&&(h=(a-1+r)%r,c=1+c),c=Math.max(0,Math.min(1,c));let u=(h+1)%r,d=this.px[h]+(this.px[u]-this.px[h])*c,f=this.pz[h]+(this.pz[u]-this.pz[h])*c,p=this.nx[h]+(this.nx[u]-this.nx[h])*c,x=this.nz[h]+(this.nz[u]-this.nz[h])*c;return n.i=h,n.t=c,n.s=(h+c)*this.ds,n.lat=(t-d)*p+(e-f)*x,n.y=this.py[h]+(this.py[u]-this.py[h])*c,n.grade=this.grade[h],n}pointAt(t,e=0,i={}){let n=this.wrapS(t)/this.ds,r=Math.floor(n)%this.N,a=(r+1)%this.N,o=n-Math.floor(n),l=this.nx[r]+(this.nx[a]-this.nx[r])*o,c=this.nz[r]+(this.nz[a]-this.nz[r])*o;i.x=this.px[r]+(this.px[a]-this.px[r])*o+l*e,i.z=this.pz[r]+(this.pz[a]-this.pz[r])*o+c*e,i.y=this.py[r]+(this.py[a]-this.py[r])*o;let h=this.heading[a]-this.heading[r];return h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),i.heading=this.heading[r]+h*o,i.i=r,i}surfaceAt(t,e){let i=this.halfW,n=Math.abs(e);if(n<=i)return fe.ASPHALT;let r=e>0;return(r?this.kerbL[t]:this.kerbR[t])&&n<=i+1.3?fe.KERB:n<=i+1.8?(this.street,fe.RUNOFF):r?this.runL[t]:this.runR[t]}barrierAt(t,e,i=!1){return e>0?this.barL[t]:this.pitWall[t]&&!i?Math.min(this.barR[t],this.halfW+Ip):this.barR[t]}barrierFace(t,e,i=!1){return e>0?this.barL[t]:-this.barrierAt(t,-1,i)}barrierKind(t,e){return e<0&&this.pitWall[t]||this.street?"concrete":(e>0?this.runL[t]:this.runR[t])===fe.GRAVEL?"tyres":"armco"}vcurvAt(t){let e=this.wrapS(t)/this.ds,i=Math.floor(e)%this.N,n=(i+1)%this.N,r=e-Math.floor(e);return this.vcurv[i]+(this.vcurv[n]-this.vcurv[i])*r}surfaceHeight(t,e,i){let n=Math.abs(i);switch(t){case fe.KERB:{let r=Math.min(1,Math.max(0,(n-this.halfW)/1.3));return .004+Math.sin(r*Math.PI*.9)*.05+.005*Math.sin(e*3.2)}case fe.ASPHALT:return 7e-4*Math.sin(e*.83+i*.61)+2e-4*Math.sin(e*2.1+1.3)+.0014*Math.sin(e*.21-i*.5);case fe.GRASS:return-.008+.003*Math.sin(e*.52+i*.9)+.0015*Math.sin(e*1.13-i*.6);case fe.GRAVEL:return-.03+.004*Math.sin(e*.71+i*1.3)+.0025*Math.sin(e*1.6-i*.9);default:return 0}}terrainHeight(t,e){let i=this.globalNearest(t,e,2),n=i.i>=0?this.py[i.i]:0,r=i.i>=0?i.d:500,a=Hy(this.halfW+30,this.halfW+180,r),o=(Math.sin(t*.0061)*Math.cos(e*.0047)*18+Math.sin(t*.017+e*.011)*5+Math.sin(e*.0023+1)*10)*(this.def.hills??1),l=r<this.halfW+2?-.06:-.12;return n+l+a*o}};function Hy(s,t,e){let i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)}function ro(s,t,e,i=null){let n=s.length;for(let r=0;r<e;r++){let a=s.slice();for(let o=0;o<n;o++)if(i){let l=a[o];for(let c=-t;c<=t;c++)l=i(l,a[(o+c+n)%n]);s[o]=l}else{let l=0;for(let c=-t;c<=t;c++)l+=a[(o+c+n)%n];s[o]=l/(2*t+1)}}}var Hc=1.45,id=Math.tan(Math.PI/(2*Hc)),Ln=.11,Gy=Math.tan(.12),Vy=Math.tan(.095),Dp=.74,xe=(s,t,e)=>s<t?t:s>e?e:s,Ts=(s,t,e)=>s+(t-s)*e;function Fp(s){return Math.sin(Hc*Math.atan(id*s))}function Wy(s,t){if(t<=s[0][0])return s[0][1]*Math.max(.3,t/s[0][0]);for(let e=1;e<s.length;e++)if(t<=s[e][0]){let i=s[e-1],n=s[e];return i[1]+(n[1]-i[1])*(t-i[0])/(n[0]-i[0])}return s[s.length-1][1]}function Np(s,t){if(s<t*.45)return xe(.55+s/(t*.45)*.35,.45,.9);let e=(s-t)/t;return e<0?1-e*e*.6:Math.exp(-e*e*.55)}function Xy(s,t){let e={};e.car=s,e.massDry=s.mass,e.wb=s.wheelbase,e.fw=s.frontWeight,e.a=e.wb*(1-e.fw),e.b=e.wb*e.fw,e.trackF=s.trackF,e.trackR=s.trackR,e.R=s.wheelRadius,e.Iw=s.wheelInertia,e.yawRadius=s.yawRadius;let i=(t.rideF+t.rideR)/2e3;e.cgH=s.cgHeight+(i-s.aero.hOpt)*.9,e.rideF=t.rideF/1e3,e.rideR=t.rideR/1e3,e.springF=t.springF,e.springR=t.springR;let n=(t.arbF*9+t.springF*.5)*s.trackF**2,r=(t.arbR*7.5+t.springR*.5)*s.trackR**2;e.rsdF=xe(n/(n+r),.3,.75);let a=s.aero;e.aero=a,e.frontWing=t.frontWing,e.rearWing=t.rearWing,e.clF=a.clF0+a.kF*t.frontWing,e.clRwing=a.kR*t.rearWing,e.clR=a.clR0+e.clRwing,e.cdA=a.cd0+a.kdF*t.frontWing+a.kdR*t.rearWing,e.floor=a.floor,e.hOpt=a.hOpt,e.engine=s.engine,e.ev=s.engine.type==="ev",e.final=s.finalDrive*(1+(t.finalDrive||0)/100),e.gears=s.gears.slice(),e.shiftTime=s.shiftTime,e.eff=s.efficiency,e.drive=s.drivetrain,e.frontSplit=s.drivetrain==="AWD"?s.awdFront:s.drivetrain==="FWD"?1:0,e.diffPower=t.diffPower/100,e.diffCoast=t.diffCoast/100,e.preload=t.preload,e.powerW=s.powerKw*1e3,e.brakeTorque=s.brakeTorque*t.brakePressure/100,e.bias=t.brakeBias/100,e.compound=Bi[t.compound]||Bi.medium,e.gripScale=s.gripScale;let o=x=>xe(1-.011*(x-24.5)**2,.85,1);e.pressF=o(t.pressureF),e.pressR=o(t.pressureR),e.pressHeatF=1+(24.5-t.pressureF)*.03,e.pressHeatR=1+(24.5-t.pressureR)*.03;let l=x=>.965+.022*Math.min(Math.abs(x),3.5)-.045*Math.max(0,Math.abs(x)-3.5),c=x=>1.02-.012*Math.abs(x);e.camLatF=l(t.camberF),e.camLatR=l(t.camberR),e.camLongF=c(t.camberF),e.camLongR=c(t.camberR),e.camWearF=1+.07*(Math.abs(t.camberF)-2),e.camWearR=1+.07*(Math.abs(t.camberR)-2),e.camF=Math.abs(t.camberF),e.camR=Math.abs(t.camberR);let h=s.susp||{};e.mu=h.unsprung??42,e.kF=t.springF*1e3,e.kR=t.springR*1e3,e.karbF=t.arbF*9e3,e.karbR=t.arbR*7500,e.kt=32e4,e.ct=400,e.rcF=h.rcF??.05,e.rcR=h.rcR??.08,e.antiDive=h.antiDive??.25,e.antiSquat=h.antiSquat??.3,e.camberGain=h.camberGain??.55,e.bumpTravel=h.bumpTravel??.045,e.droop=h.droop??.07;let u=s.mass+(t.fuel||0)*Dp-4*e.mu,d=u*e.fw/2,f=u*(1-e.fw)/2,p=(x,m)=>2*Math.sqrt(x*m);return e.cbF=p(e.kF,d)*.055*(t.bumpF??6),e.cbR=p(e.kR,f)*.055*(t.bumpR??6),e.crF=p(e.kF,d)*.09*(t.reboundF??7),e.crR=p(e.kR,f)*.09*(t.reboundR??7),e.fuel0=(t.fuel||0)*Dp,e.steerLock=.42,e.rearGrip=s.rearGrip||(s.drivetrain==="AWD"&&s.frontWeight>.5?1.02:1.07),e}var qy=["FL","FR","RL","RR"],Yy=[1,1,1,-1,-1,1,-1,-1,1,0,-1,0,.45,1,.45,-1,-.45,1,-.45,-1],Gc=class{constructor(t,e,i={}){this.car=t,this.setup=e,this.p=Xy(t,e),this.opts={abs:!0,tc:!0,esc:!1,wet:0,ambient:22,damage:!0,tyreWear:!0,fuel:!0,...i};let n=this.p;this.x=0,this.z=0,this.y=0,this.yaw=0,this.vx=0,this.vz=0,this.r=0,this.u=0,this.v=0,this.speed=0,this.axF=0,this.ayL=0,this.gLong=0,this.gLat=0,this.controls={throttle:0,brake:0,steer:0,handbrake:0},this.steerAngle=0,this.gear=1,this.targetGear=1,this.shiftTimer=0,this.rpm=n.ev?0:n.engine.idle,this.limiter=0,this.engineTorque=0,this.power=0,this.powerBoost=1,this.fuel=(this.opts.fuel,n.fuel0),this.damage={front:0,rear:0,engine:0,susp:0},this.damagePull=0,this.tow=0,this.drsOpen=!1,this.drsAvailable=!1,this.downforceF=0,this.downforceR=0,this.drag=0,this.cdA=n.cdA,this.clA=0,this.rideHF=n.rideF,this.rideHR=n.rideR,this.bottoming=0,this.brakeTemp=[this.opts.ambient+200,this.opts.ambient+200],this.absActive=!1,this.tcActive=!1,this.escActive=!1,this.wheels=[0,1,2,3].map(r=>({name:qy[r],front:r<2,left:r%2===0,pF:r<2?n.a:-n.b,pL:(r%2===0?1:-1)*(r<2?n.trackF:n.trackR)/2,omega:0,angle:0,steer:0,fz:0,fx:0,fy:0,kappa:0,alpha:0,slip:0,slipPower:0,temp:82,core:82,wear:0,surface:fe.ASPHALT,absScale:1,rot:0,lat:0,offTrack:!1,zRel:0,travel:0,camber:0,roadRate:0})),this.tcScale=1,this.q={i:-1,t:0,s:0,lat:0,y:0,grade:0},this.trackIdx=-1,this.susp={pitch:0,roll:0,heave:0,bump:0},this.vs={h:0,vh:0,th:0,vth:0,ph:0,vph:0,zw:[0,0,0,0],vzw:[0,0,0,0],road:[0,0,0,0],curve:[0,0,0,0],ft:[0,0,0,0],fs:[0,0,0,0],xs:[0,0,0,0],init:!1},this.plankDrag=0,this.events=[],this.lastImpact=0,this.time=0,this.ghost=!1,this.retired=!1,this.reverseHold=0}get mass(){return this.p.massDry+this.fuel}ratioOf(t){let e=this.p;return t===0?0:t<0?-(e.ev?1:3.1)*e.final:e.gears[t-1]*e.final}get gearRatio(){return this.ratioOf(this.gear)}place(t,e,i,n=0){this.x=t,this.z=e,this.yaw=i,this.y=n,this.vx=this.vz=this.r=0;for(let a of this.wheels)a.omega=0;this.trackIdx=-1;let r=this.vs;r.h=r.vh=r.th=r.vth=r.ph=r.vph=0;for(let a=0;a<4;a++)r.zw[a]=r.vzw[a]=0,r.road[a]=0;r.init=!1,this.aySm=this.axSm=0}shift(t){let e=this.p;if(e.ev){t<0&&this.speed<1?this.gear=this.gear===1?-1:this.gear:t>0&&this.gear===-1&&(this.gear=1);return}let i=this.shiftTimer>0?this.targetGear:this.gear,n=xe(i+t,-1,e.gears.length);if(n!==i&&!(n===-1&&this.u>1)){if(t<0&&n>0){let r=e.gears[n-1]*e.final;if(Math.abs(this.avgDrivenOmega())*r*60/(2*Math.PI)>e.engine.limiter*1.02){this.events.push({type:"shiftDenied"});return}}this.targetGear=n,this.shiftTimer=n===0||i===0?.02:e.shiftTime,this.events.push({type:"shift",dir:t})}}avgDrivenOmega(){let t=this.wheels,e=this.p.frontSplit,i=(t[0].omega+t[1].omega)/2,n=(t[2].omega+t[3].omega)/2;return e>=1?i:e<=0?n:i*e+n*(1-e)}autoGearbox(t){let e=this.p,i=this.controls;if(e.ev||this.shiftTimer>0)return;let n=e.engine.redline;if(this.gear>0){let r=this.p.frontSplit>0?.25:.12,a=this.wheels.some((o,l)=>(e.frontSplit>0||l>1)&&o.kappa>r*2.4);if(this.rpm>n*.975&&this.gear<e.gears.length&&!a)this.shift(1);else if(this.gear>1){let o=Math.abs(this.u)/e.R*e.gears[this.gear-1]*e.final*60/(2*Math.PI),l=Math.max(this.rpm,o)*e.gears[this.gear-2]/e.gears[this.gear-1];(l<n*.82&&Math.max(this.rpm,o)<n*.5||i.brake>.2&&l<n*.9)&&this.shift(-1)}}this.gear===0&&this.shift(1)}step(t,e){let i=this.p,n=this.controls,r=this.opts;this.time+=t;let a=e.project(this.x,this.z,this.trackIdx,this.q);this.trackIdx=a.i;let o=this.mass,l=o*i.yawRadius*i.yawRadius,c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=c,d=h,f=h,p=-c,x=this.vx*u+this.vz*d,m=this.vx*f+this.vz*p,g=Math.hypot(this.vx,this.vz);this.u=x,this.v=m,this.speed=g;let v=xe(n.steer,-1,1)*i.steerLock+this.damage.susp*.005*this.damagePull,M=3.2*t;this.steerAngle+=xe(v-this.steerAngle,-M,M);let _=this.steerAngle,w=.1*Math.abs(_);this.wheels[0].steer=_>0?_+w:_+w*.6,this.wheels[1].steer=_<0?_-w:_-w*.6,this.wheels[2].steer=0,this.wheels[3].steer=0;let b=.5*1.225*g*g,y=i.aero,S=this.rideHF,A=this.rideHR,R=Np(S,i.hOpt),D=Np(A,i.hOpt),G=.42+xe((A-S)*3.5,-.08,.1),P=this.drsOpen?1:0,C=i.clF+i.floor*G*R,N=i.clR-P*(i.clRwing*.8)+i.floor*(1-G)*D,k=i.cdA-P*(y.kdR*i.rearWing*.75+y.drsDrag);C*=1-.45*this.damage.front,N*=1-.3*this.damage.rear,k*=1+.12*(this.damage.front+this.damage.rear);let V=this.tow;k*=1-.3*V,C*=1-.28*V,N*=1-.12*V,g>1&&(k*=1+1.4*(m/g)**2),k*=1+this.bottoming*.05,this.cdA=k,this.clA=C+N,this.downforceF=Ts(this.downforceF,b*C,.5),this.downforceR=Ts(this.downforceR,b*N,.5),this.drag=b*k;let B=this.wheels,W=this.vs,J=e.nx[a.i],ft=e.nz[a.i],Lt=e.tx[a.i],Y=e.tz[a.i],pt=e.vcurvAt(a.s),_t=0;for(let L=0;L<4;L++){let z=B[L],$=u*z.pF+f*z.pL,rt=d*z.pF+p*z.pL,ot=a.lat+$*J+rt*ft,yt=$*Lt+rt*Y;z.lat=ot,z.surface=e.surfaceAt(a.i,ot),z.offTrack=Math.abs(ot)>e.halfW+.1;let Nt=.5*pt*yt*yt,Kt=Nt+e.surfaceHeight(z.surface,a.s+yt,ot);z.roadRate=W.init?xe((Kt-W.road[L])/t,-2.5,2.5):0,W.road[L]=Kt,W.curve[L]=Nt,z.surface!==fe.ASPHALT&&(_t+=Math.abs(z.roadRate))}W.init=!0,this.susp.bump=Math.min(1.5,_t*.25);let Pt=this.vx*Lt+this.vz*Y;this.suspend(t,o,Pt*Pt*pt);let ct=o*9.81/4;this.shiftTimer>0&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.gear=this.targetGear,this.shiftTimer=0));let gt=this.gearRatio,jt=this.avgDrivenOmega(),dt=xe(n.throttle,0,1);(this.retired||r.fuel&&i.fuel0>0&&this.fuel<=0)&&(dt=0);let wt=0,qt=-1,j=1;if(this.escActive=!1,r.esc&&x>6){let L=i.compound.mu*i.gripScale*9.81*(1+this.clA*.5*1.225*x*x/(o*9.81)),z=L/x;j=1-.45*xe((Math.abs(x*this.r)/L-.25)/.6,0,1);let $=xe(x*this.steerAngle/i.wb,-z*1.1,z*1.1),rt=this.r-$,ot=Math.atan2(m,Math.abs(x)),yt=(ot-(this._betaPrev??ot))/t;this._betaPrev=ot,this._betaRate=(this._betaRate??0)+(yt-(this._betaRate??0))*xe(t/.05,0,1);let Nt=(this.wheels[0].slip+this.wheels[1].slip)/2,Kt=(this.wheels[2].slip+this.wheels[3].slip)/2,vt=Kt>1.02&&Kt>Nt+.06,zt=Math.sign(this._betaRate)===Math.sign(ot)&&Math.abs(this._betaRate)>.06,te=Math.abs(ot)>.07||Math.abs(this.r)>z*1.25||vt&&zt&&Math.abs(ot)>.03;if(r.escDrift&&(this._hbRecent=n.handbrake>.3?.8:Math.max(0,(this._hbRecent||0)-t),!!n.counter||this._hbRecent>0?te=Math.abs(ot)>i.steerLock*.9||Math.abs(ot)>i.steerLock*.62&&zt:te=Math.abs(ot)>.11||Math.abs(this.r)>z*1.35&&zt&&Math.abs(ot)>.03||vt&&zt&&Math.abs(ot)>.05),te&&Math.abs(rt)>.04&&Math.sign(rt)===Math.sign(this.r)){let Rt=xe((Math.abs(rt)-.04)*3+Math.max(0,Math.abs(ot)-.04)*4+(vt?(Kt-1)*1.2:0),0,1);qt=rt>0?1:0,wt=Rt*i.brakeTorque*(r.escDrift&&Math.abs(ot)>i.steerLock*.62?.5:.35),j*=1-.85*Rt,dt*=1-.7*Rt,this.escActive=Rt>.05}}let lt=0,nt=i.engine;if(i.ev){let L=Math.abs(jt*gt);this.rpm=L*60/(2*Math.PI);let z=Math.min(nt.maxTorque,i.powerW/Math.max(L,1)),$=dt*z*(1-this.damage.engine*.4)*this.powerBoost;dt<.05&&this.u>3&&this.gear>0&&($=-Math.min(nt.maxTorque*.22,i.powerW*.18/Math.max(L,1))),this.rpm>nt.limiter&&($=Math.min($,0)),this.engineTorque=$,lt=$*gt*i.eff,this.power=Math.max(0,$*L)}else{let L=Math.abs(jt*gt)*60/(2*Math.PI),z,$=!1;if(this.gear===0||this.shiftTimer>0){let ot=nt.idle+dt*(nt.redline-nt.idle),yt=this.ratioOf(this.targetGear),Nt=this.shiftTimer>0&&yt>0?Math.abs(jt*yt)*60/(2*Math.PI):ot;z=Ts(this.rpm,Nt,xe(t*(this.shiftTimer>0?28:6),0,1))}else{let ot=nt.idle+2600+dt*1500;L<nt.idle*1.15+dt*2600?($=!0,z=Math.max(L,Ts(this.rpm,nt.idle+dt*(ot-nt.idle),xe(t*8,0,1)))):z=L}z>=nt.limiter&&(this.limiter=.07),this.limiter>0&&(this.limiter-=t),this.rpm=xe(z,nt.idle*.8,nt.limiter+150);let rt=Wy(nt.torque,this.rpm)*dt*(1-this.damage.engine*.45)*this.powerBoost;rt-=(1-dt)*nt.brake*(this.rpm/nt.redline),this.limiter>0&&(rt=-nt.brake*.6),(this.gear===0||this.shiftTimer>0)&&(rt=0),$&&dt<.05&&(rt=Math.max(rt,0)+(this.gear>0?18:0)),this.engineTorque=rt,lt=rt*gt*i.eff,this.power=Math.max(0,rt*this.rpm*2*Math.PI/60),r.fuel&&i.fuel0>0&&(this.fuel=Math.max(0,this.fuel-nt.fuelRate*(.08+dt*this.rpm/nt.redline)*t))}if(this.tcActive=!1,r.tc&&lt>0){let L=0;for(let rt=0;rt<4;rt++)(i.frontSplit>0||rt>1)&&(L=Math.max(L,B[rt].kappa));let z=0;for(let rt=0;rt<4;rt++)(i.frontSplit>0||rt>1)&&B[rt].kappa>.03&&(z=Math.max(z,B[rt].slip));let $=r.escDrift?Ln*(n.counter?2.2:1.5):Ln*1.15;L>$||!r.escDrift&&z>1.12?(this.tcScale=Math.max(.15,this.tcScale-t*9),this.tcActive=!0):this.tcScale=Math.min(1,this.tcScale+t*3),lt*=this.tcScale}else this.tcScale=1;if(n.handbrake>.3&&(lt*=1-xe(n.handbrake,0,1)*(1-i.frontSplit)),lt<0&&(r.tc||r.esc)){let L=0;for(let z=0;z<4;z++)(i.frontSplit>0||z>1)&&(L=Math.min(L,B[z].kappa));L<-Ln*.8&&(lt*=xe(1-(-L-Ln*.8)/(Ln*.6),0,1))}let ht=[0,0,0,0],ut=i.frontSplit,st=(L,z,$)=>{let rt=i.preload+(L>=0?i.diffPower:i.diffCoast)*Math.abs(L),ot=xe(160*(B[z].omega-B[$].omega),-rt,rt);ht[z]+=L/2-ot/2,ht[$]+=L/2+ot/2};ut>0&&st(lt*ut,0,1),ut<1&&st(lt*(1-ut),2,3);let at=this.gear!==0&&this.shiftTimer<=0?(nt.inertia||.1)*gt*gt:0,bt=xe(n.brake,0,1),It=this.brakeTemp,Ot=It[0]>780?Math.max(.6,1-(It[0]-780)*.0011):It[0]<120?.92:1,O=It[1]>780?Math.max(.6,1-(It[1]-780)*.0011):It[1]<120?.92:1,re=[bt*i.brakeTorque*i.bias/2*Ot,bt*i.brakeTorque*i.bias/2*Ot,bt*i.brakeTorque*(1-i.bias)/2*O*j,bt*i.brakeTorque*(1-i.bias)/2*O*j],Xt=xe(n.handbrake,0,1)*4200;qt>=0&&(re[qt]+=wt);let Zt=i.compound,mt=r.wet,pe=Ts(Zt.mu,Zt.wetMu,mt)*i.gripScale,Ht=0,Yt=0,I=0,E=0;this.absActive=!1;for(let L=0;L<4;L++){let z=B[L],$=Math.cos(z.steer),rt=Math.sin(z.steer),ot=x-this.r*z.pL,yt=m+this.r*z.pF,Nt=ot*$+yt*rt,Kt=-ot*rt+yt*$,vt=Math.max(Math.abs(Nt),3),zt=(z.omega*i.R-Nt)/vt,te=Kt/Math.max(Math.abs(Nt),.8),Rt=Sp[Lp[z.surface]],ve=Math.abs(z.temp-Zt.tOpt),Be=ve<=Zt.window?1:Math.max(.74,1-(ve-Zt.window)*.0055);z.temp<45&&(Be*=.94);let rn=1-.32*Math.pow(z.wear,1.6),yo=xe(1-.11*(z.fz/ct-1),.72,1.12),Br=z.front?i.pressF:i.pressR*i.rearGrip,zr=pe*Rt.mu*Be*rn*yo*Br*(z.surface===fe.KERB?Ts(1,.8,mt):1)*(1-mt*.04),Mo=z.front?i.camLongF:i.camLongR,kr=zt/Ln,ki=te/(z.front?Gy:Vy),Ds=(z.left?-1:1)*(z.front?i.camF:i.camR)-W.ph*57.2958*(1-i.camberGain);z.camber=Ds;let Ns=Ds*xe(-ki*3,-1,1),So=Ns>=0?Math.max(.9,1.04-.0028*(Ns-3.2)**2):Math.max(.9,1.0113+.006*Ns),Hi=Math.hypot(kr,ki),an=0,Gi=0;if(Hi>1e-6&&z.fz>0){let Gt=zr*z.fz*Fp(Hi);an=Gt*(kr/Hi)*Mo,Gi=-Gt*(ki/Hi)*So}let On=o/4*Math.abs(Kt)/t*.9;Math.abs(Gi)>On&&(Gi=Math.sign(Gi)*On);let Hr=0;Math.abs(Nt)>.05&&(Hr=Math.sign(Nt)*Math.min((Rt.crr+Rt.drag*Math.abs(Nt))*Math.max(z.fz,ct*.6),o/4*Math.abs(Nt)/t*.5)),z.kappa=zt,z.alpha=Math.atan(te),z.fx=an,z.fy=Gi,z.slip=Hi;let Fs=Math.abs(zt)>1e-4?Math.abs(an/zt):zr*z.fz*Hc*id/Ln;Fs=Math.min(Fs,zr*z.fz*Hc*id/Ln);let bo=Fs*i.R/vt,vh=L<2&&ut>0||L>=2&&ut<1,Gr=i.Iw+(vh?at*(L<2?ut:1-ut)/2:0),wo=1+t*bo*i.R/Gr;z.omega+=t*(ht[L]-an*i.R)/Gr/wo;let rs=re[L],T=L>1?Xt:0;r.abs&&rs>0&&g>3?(zt<-Ln*1.05||Hi>1.08&&zt<-.025?(z.absScale=Math.max(z.fz<ct*.25?0:.15,z.absScale-t*16),this.absActive=!0):z.absScale=Math.min(1,z.absScale+t*7),rs*=z.absScale):z.absScale=1,rs+=T;let H=rs*t/(Gr*wo);Math.abs(z.omega)<=H?z.omega=0:z.omega-=Math.sign(z.omega)*H,z.rot+=z.omega*t;let K=(an-Hr)*$-Gi*rt,q=(an-Hr)*rt+Gi*$;Ht+=K,Yt+=q,I+=z.pF*q-z.pL*K;let Z=Math.hypot(z.omega*i.R-Nt,Kt),Tt=Math.abs(an)*Math.abs(z.omega*i.R-Nt)+Math.abs(Gi)*Math.abs(Kt);z.slipPower=Tt,z.slipV=Z,E+=Tt;let Bt=Zt.heat*(z.front?i.pressHeatF:i.pressHeatR),Ct=Tt*1e-4*Bt+z.fz*Math.abs(Nt)*23e-7*Bt,Ft=(z.temp-r.ambient)*(.006+34e-5*g)*(1+mt*1.8);z.temp+=(Ct-Ft)*t,z.temp+=(It[L<2?0:1]-z.temp)*.0018*t,r.tyreWear&&(z.wear=Math.min(1,z.wear+Tt*1e-7*Zt.wear*(z.front?i.camWearF:i.camWearR)*(z.surface===fe.GRAVEL?3:1)*t))}this.slipEnergy=E;for(let L=0;L<2;L++){let z=L*2,$=(re[z]*B[z].absScale*Math.abs(B[z].omega)+re[z+1]*B[z+1].absScale*Math.abs(B[z+1].omega))/2;It[L]+=($*46e-5*(L===0?1:1.25)-(It[L]-r.ambient)*(.01+.0012*g))*t}let X=Ht*u+Yt*f,xt=Ht*d+Yt*p;if(g>.01){let L=this.drag+this.plankDrag;X-=L*this.vx/g,xt-=L*this.vz/g}X-=o*9.81*a.grade*e.tx[a.i],xt-=o*9.81*a.grade*e.tz[a.i];let it=X/o,Mt=xt/o;this.vx+=it*t,this.vz+=Mt*t,this.r+=I/l*t,g<.4&&bt>.2&&dt<.05&&(this.vx*=.8,this.vz*=.8,this.r*=.8),this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.r*t,this.y=Ts(this.y,a.y,xe(t*20,0,1));let Et=it*u+Mt*d,Q=it*f+Mt*p,tt=xe(t/.015,0,1);this.axF+=(xe(Et,-60,60)-this.axF)*tt,this.ayL+=(xe(Q,-60,60)-this.ayL)*tt,this.gLong=this.axF/9.81,this.gLat=this.ayL/9.81;let St=this.susp;St.pitch=-W.th,St.roll=-W.ph,St.heave=W.h;for(let L=0;L<4;L++)B[L].zRel=W.zw[L],B[L].travel=W.xs[L];this.collideBarriers(e,a)}suspend(t,e,i){let n=this.p,r=this.vs,a=this.wheels,o=n.mu,l=e-4*o,c=9.81+i,h=(e*n.cgH-4*o*n.R)/l,u=(n.trackF+n.trackR)/2,d=l*(.36*u)**2,f=l*(.5*n.wb)**2,p=this.axF,x=this.ayL;this.aySm=(this.aySm??0)+(x-(this.aySm??0))*xe(t/.03,0,1),this.axSm=(this.axSm??0)+(p-(this.axSm??0))*xe(t/.03,0,1);let m=p<0?n.antiDive:n.antiSquat,g=(n.rcF*n.b+n.rcR*n.a)/n.wb,v=l*x*(h-g),M=(1-m)*l*p*h,_=l*9.81*n.fw/2,w=l*9.81*(1-n.fw)/2,b=this.downforceF,y=this.downforceR,S=r.fs,A=r.xs,R=r.ft,D=this._tyreF||(this._tyreF=[0,0,0,0]);D[0]=D[1]=D[2]=D[3]=0;let F=0,G=2,P=t/G;for(let ft=0;ft<G;ft++){for(let wt=0;wt<4;wt++){let qt=a[wt],j=wt<2,lt=r.h+r.th*qt.pF+r.ph*qt.pL,nt=r.vh+r.vth*qt.pF+r.vph*qt.pL,ht=r.zw[wt]-lt,ut=r.vzw[wt]-nt,st=Math.max(0,(j?_:w)+(j?n.kF:n.kR)*ht),at=ht-n.bumpTravel;at>0&&(st+=4e5*at+3e7*at*at),ht<-n.droop&&(st+=3e5*(ht+n.droop));let bt=ut>0?j?n.cbF:n.cbR:j?n.crF:n.crR,It=Math.abs(ut);st+=Math.sign(ut)*(It<.1?bt*It:bt*.1+bt*.45*(It-.1)),S[wt]=st,A[wt]=ht}let Lt=n.karbF*(A[0]-A[1]),Y=n.karbR*(A[2]-A[3]);S[0]+=Lt,S[1]-=Lt,S[2]+=Y,S[3]-=Y;let pt=0,_t=0,Pt=0;for(let wt=0;wt<4;wt++){let qt=a[wt],j=((wt<2?_:w)+o*9.81)/n.kt,lt=r.road[wt]-r.zw[wt]+j,nt=0;lt>0&&(nt=Math.max(0,n.kt*lt+n.ct*(qt.roadRate-r.vzw[wt]))),R[wt]=nt,D[wt]+=nt/G,r.vzw[wt]+=((nt-S[wt])/o-c)*P,r.zw[wt]+=r.vzw[wt]*P,pt+=S[wt],_t+=S[wt]*qt.pF,Pt+=S[wt]*qt.pL}let ct=n.rideF+r.h+r.th*n.a-(r.curve[0]+r.curve[1])/2,gt=n.rideR+r.h-r.th*n.b-(r.curve[2]+r.curve[3])/2,jt=0,dt=0;ct<.004&&(jt=6e5*(.004-ct)+Math.max(0,-(r.vh+r.vth*n.a))*4e3),gt<.004&&(dt=6e5*(.004-gt)+Math.max(0,-(r.vh-r.vth*n.b))*4e3),pt+=jt+dt,_t+=jt*n.a-dt*n.b,F+=(jt+dt)/G,r.vh+=((pt-b-y)/l-c)*P,r.vth+=(_t-b*n.a+y*n.b+M)/f*P,r.vph+=(Pt+v)/d*P,r.h+=r.vh*P,r.th+=r.vth*P,r.ph+=r.vph*P}r.h=xe(r.h,-.2,1.2),r.th=xe(r.th,-.35,.35),r.ph=xe(r.ph,-.35,.35),this.plankDrag=F*.35,this.rideHF=n.rideF+r.h+r.th*n.a-(r.curve[0]+r.curve[1])/2,this.rideHR=n.rideR+r.h-r.th*n.b-(r.curve[2]+r.curve[3])/2,this.bottoming=Math.max(0,.012-Math.min(this.rideHF,this.rideHR))/.012;let C=(m*l*h+4*o*n.R)*this.axSm/n.wb,N=(l*n.fw*n.rcF+2*o*n.R)*this.aySm/n.trackF,k=(l*(1-n.fw)*n.rcR+2*o*n.R)*this.aySm/n.trackR,V=-C/2-N,B=-C/2+N,W=C/2-k,J=C/2+k;a[0].fz=D[0]>0?Math.max(0,D[0]+V):0,a[1].fz=D[1]>0?Math.max(0,D[1]+B):0,a[2].fz=D[2]>0?Math.max(0,D[2]+W):0,a[3].fz=D[3]>0?Math.max(0,D[3]+J):0}collideBarriers(t,e){if(e.i<0)return;let i=this.p,n=this.car,r=n.dims.length/2,a=n.dims.width/2,o=Math.sin(this.yaw),l=Math.cos(this.yaw),c=o,h=l,u=l,d=-o,f=this.x,p=this.z,x=t.N,m=this._contacts||(this._contacts=[]);m.length=0;let g=this._barPts||(this._barPts={x:new Float64Array(12),z:new Float64Array(12),i:new Int32Array(12)}),v=Yy;for(let C of[1,-1]){for(let V=0;V<12;V++){let B=(e.i-5+V+x)%x,W=t.barrierFace(B,C,this.inPit);g.x[V]=t.px[B]+t.nx[B]*W,g.z[V]=t.pz[B]+t.nz[B]*W,g.i[V]=B}let k=this._segOk||(this._segOk=new Uint8Array(12));for(let V=0;V<11;V++){let B=g.i[V];k[V]=(g.x[V+1]-g.x[V])*t.tx[B]+(g.z[V+1]-g.z[V])*t.tz[B]>.05?1:0}for(let V=0;V<v.length;V+=2){let B=v[V]*r,W=v[V+1]*a,J=f+c*B+u*W,ft=p+h*B+d*W,Lt=1/0,Y=-1,pt=0,_t=0,Pt=0;for(let ht=0;ht<11;ht++){if(!k[ht])continue;let ut=g.x[ht],st=g.z[ht],at=g.x[ht+1]-ut,bt=g.z[ht+1]-st,It=at*at+bt*bt||1e-9,Ot=((J-ut)*at+(ft-st)*bt)/It;Ot=Ot<0?0:Ot>1?1:Ot;let O=ut+at*Ot,re=st+bt*Ot,Xt=(J-O)**2+(ft-re)**2;Xt<Lt&&(Lt=Xt,Y=ht,pt=Ot,_t=O,Pt=re)}if(Y<0)continue;let ct=0,gt=0,jt=ht=>{let ut=g.x[ht+1]-g.x[ht],st=g.z[ht+1]-g.z[ht],at=Math.hypot(ut,st)||1;return C>0?[-st/at,ut/at]:[st/at,-ut/at]},dt=jt(Y);if(ct=dt[0],gt=dt[1],pt<=0&&Y>0&&k[Y-1]){let ht=jt(Y-1);ct+=ht[0],gt+=ht[1]}else if(pt>=1&&Y<10&&k[Y+1]){let ht=jt(Y+1);ct+=ht[0],gt+=ht[1]}let wt=Math.hypot(ct,gt)||1;if(ct/=wt,gt/=wt,(J-_t)*ct+(ft-Pt)*gt>=0)continue;let j=Math.sqrt(Lt);if(j>2.5)continue;let lt=ct,nt=gt;j>1e-4&&(lt=(_t-J)/j,nt=(Pt-ft)/j),m.push({x:J,z:ft,nx:lt,nz:nt,depth:j,i:g.i[Y],side:C})}for(let V=1;V<11;V++){if(!k[V-1]&&!k[V])continue;let B=g.x[V]-f,W=g.z[V]-p,J=B*c+W*h,ft=B*u+W*d;if(Math.abs(J)>=r||Math.abs(ft)>=a)continue;let Lt=[r-J,r+J,a-ft,a+ft],Y=0;for(let _t=1;_t<4;_t++)Lt[_t]<Lt[Y]&&(Y=_t);let pt=Y===0?[-c,-h]:Y===1?[c,h]:Y===2?[-u,-d]:[u,d];m.push({x:g.x[V],z:g.z[V],nx:pt[0],nz:pt[1],depth:Lt[Y],i:g.i[V],side:C})}}if(!m.length)return;let M=0,_=0;for(let C=0;C<3;C++)for(let N of m){let k=N.depth-(M*N.nx+_*N.nz);k>0&&(M+=N.nx*k,_+=N.nz*k)}this.x+=M,this.z+=_;let w=this.mass,b=w*i.yawRadius*i.yawRadius,y=0,S=0,A=m[0],R=0,D=0;for(let C of m){C.rx=C.x-f,C.rz=C.z-p,C.tx=-C.nz,C.tz=C.nx;let N=C.rz*C.nx-C.rx*C.nz,k=C.rz*C.tx-C.rx*C.tz;C.kn=1/w+N*N/b,C.kt=1/w+k*k/b;let V=(this.vx+this.r*C.rz)*C.nx+(this.vz-this.r*C.rx)*C.nz,B=t.barrierKind(C.i,C.side),W=Math.max(0,-V);C.e=B==="tyres"?.06+.2*Math.exp(-W/4):B==="armco"?.12+.33*Math.exp(-W/6):.1+.3*Math.exp(-W/5),C.mu=B==="tyres"?.7:B==="armco"?.35:.5,C.target=W>.5?C.e*W:0,C.jn=0,C.jt=0,W>y&&(y=W,A=C)}for(let C=0;C<6;C++)for(let N of m){let k=(this.vx+this.r*N.rz)*N.nx+(this.vz-this.r*N.rx)*N.nz,V=(N.target-k)/N.kn,B=Math.max(0,N.jn+V);V=B-N.jn,N.jn=B,this.applyImpulse(N,N.nx*V,N.nz*V,w,b),R+=N.nx*V,D+=N.nz*V;let W=(this.vx+this.r*N.rz)*N.tx+(this.vz-this.r*N.rx)*N.tz,J=-W/N.kt,ft=xe(N.jt+J,-N.mu*N.jn,N.mu*N.jn);J=ft-N.jt,N.jt=ft,this.applyImpulse(N,N.tx*J,N.tz*J,w,b),R+=N.tx*J,D+=N.tz*J,C===0&&(S=Math.max(S,Math.abs(W)))}let F=R*c+D*h,G=R*u+D*d,P=w-4*i.mu;if(this.vs.vph+=G*.06/(P*(.36*(i.trackF+i.trackR)/2)**2),this.vs.vth+=F*.05/(P*(.5*i.wb)**2),y>1.5){let C=A.rx*u+A.rz*d;this.applyDamage(y,A.rx*c+A.rz*h>0,Math.sign(C)||1)}this.events.push({type:"wall",speed:y,scrape:S,kind:t.barrierKind(A.i,A.side),x:A.x,z:A.z})}applyImpulse(t,e,i,n,r){this.vx+=e/n,this.vz+=i/n,this.r+=(t.rz*e-t.rx*i)/r}applyDamage(t,e,i=0){if(!this.opts.damage)return;let n=Math.max(0,t-6),r=Math.min(.35,n*n*.0012);r<=0||(e?this.damage.front=Math.min(1,this.damage.front+r):this.damage.rear=Math.min(1,this.damage.rear+r),this.damage.susp=Math.min(1,this.damage.susp+r*.35),i&&(this.damagePull=i),t>20&&(this.damage.engine=Math.min(.6,this.damage.engine+r*.4)))}totalDamage(){let t=this.damage;return Math.min(1,(t.front+t.rear+t.engine+t.susp)/2.2)}recover(t,e,i=0){let n=t.pointAt(e,i);this.place(n.x,n.z,n.heading,n.y),this.steerAngle=0,this.axF=this.ayL=0,this.p.ev||(this.gear=1)}};var _i=(s,t,e)=>s<t?t:s>e?e:s;function Vc(s,t,e=1){let i=t.p,n=s.N,r=t.mass,a=i.compound.mu*i.gripScale*.9*e*(1-t.opts.wet*.3),o=i.clF+i.clR+i.floor*.85,l=i.cdA,c=.5*1.225,h=i.ev?i.final:i.gears[i.gears.length-1]*i.final,u=i.engine.limiter*.98*2*Math.PI/60/h*i.R,d=Math.cbrt(i.powerW*i.eff/(c*l)),f=Math.min(u,d),p=new Float32Array(n);for(let g=0;g<n;g++){let v=Math.abs(s.lineCurv[g]);if(v<1e-4){p[g]=f;continue}let M=r*v-a*c*o;p[g]=M<=0?f:Math.min(f,Math.sqrt(a*r*9.81/M))}let x=g=>a*(9.81+c*o*g*g/r),m=(g,v)=>{let M=g*g*Math.abs(s.lineCurv[v]),_=Math.min(1,M/x(g));return Math.sqrt(Math.max(.05,1-_*_))};for(let g=0;g<2;g++){for(let v=0;v<n;v++){let M=v%n,_=(v+1)%n,w=Math.max(p[M],3),b=a*9.81*(i.frontSplit>0?1:1-i.fw+.08),y=i.powerW*i.eff*.92/(r*w),S=Math.min(y,b*m(w,M))-c*l*w*w/r-.015*9.81,A=s.lineDs[M];p[_]=Math.min(p[_],Math.sqrt(Math.max(0,p[M]*p[M]+2*S*A)))}for(let v=n*2;v>0;v--){let M=v%n,_=(v+1)%n,w=p[_],b=x(w)*.92*m(w,_)+c*l*w*w/r,y=s.lineDs[M];p[M]=Math.min(p[M],Math.sqrt(w*w+2*b*y))}}return p.vTop=f,p}var Up={off:{power:0,corner:0,ease:0,easeCorner:0},light:{power:.14,corner:.01,ease:.04,easeCorner:.015},strong:{power:.28,corner:.018,ease:.08,easeCorner:.03}},ao=class{constructor(t,e,i,n,r={}){this.vehicle=t,this.track=e,this.info=i,this.pace=i.skill*n*(1+(r.paceBias||0)),this.catchup=Up[r.catchup]||Up.off,this.band=0,this.grip=1,this.profile=Vc(e,t,this.pace),this.offset=0,this.offsetTarget=0,this.mistake=0,this.stuck=0,this.wantPit=!1}latCap(t){let e=t.p,i=.5*1.225;return e.compound.mu*e.gripScale*.95*(1+i*(e.clF+e.clR+e.floor*.85)*t.speed*t.speed/(t.mass*9.81))}refreshProfile(){this.profile=Vc(this.track,this.vehicle,this.pace)}drive(t,e,i,n){let r=this.vehicle,a=this.track,o=r.controls,l=a.N,c=r.trackIdx<0?0:r.trackIdx,h=r.speed,u=a.halfW-1.4,d=1/0;this.offsetTarget*=Math.pow(.4,t);for(let dt of i){if(dt===e||dt.finished&&dt.vehicle.speed<1||dt.inPit)continue;let wt=dt.dist-e.dist;if(Math.abs(wt)>40)continue;let qt=r.q.lat,j=dt.vehicle.q.lat,lt=j-qt;if(wt>0&&wt<32&&Math.abs(lt)<2.6){if(h-dt.vehicle.speed>-1){let ht=u-j,ut=j+u,st=ht>ut?1:-1;this.offsetTarget=_i(j+st*3-a.lineOff[c],-u*2,u*2)}wt<14&&Math.abs(lt)<2.1&&(d=Math.min(d,dt.vehicle.speed+(wt-7)*.8))}else Math.abs(wt)<6&&Math.abs(lt)<2.6&&(this.offsetTarget+=-Math.sign(lt||1)*(2.6-Math.abs(lt))*1.5);wt<0&&wt>-40&&dt.lap>e.lap&&n.rules.flags&&(this.offsetTarget=_i(this.offsetTarget-3*Math.sign(a.lineOff[c]||1),-u*2,u*2),d=Math.min(d,h-1.5))}this.offset+=_i(this.offsetTarget-this.offset,-2.6*t,2.6*t);let f=null,p=1/0;if(e.pitState){let dt=n.pitTarget(e);f=dt.lat,p=dt.speed}let x=_i(5+h*.42,7,38),m=(c+Math.round(x/a.ds))%l,g=f!=null?n.pitLatAt(e,m*a.ds):_i(a.lineOff[m]+this.offset,-u,u),v=a.px[m]+a.nx[m]*g,M=a.pz[m]+a.nz[m]*g,_=Math.sin(r.yaw),w=Math.cos(r.yaw),b=v-r.x,y=M-r.z,S=b*_+y*w,A=b*w-y*_,R=2*A/(S*S+A*A+.001),D=Math.atan(r.p.wb*R),F=h>5?Math.atan2(r.v,Math.abs(r.u)):0;D+=F*.6,o.steer=_i(D/r.p.steerLock,-1,1);let G=this.catchup,P=n.player,C=0;if(G.power>0&&P&&P!==e&&n.phase==="green"&&!P.finished&&!e.pitState){let dt=P.dist-e.dist;C=dt>0?_i((dt-25)/200,0,1):-_i((-dt-60)/260,0,1)}this.band+=(C-this.band)*Math.min(1,t*.8);let N=this.band;r.powerBoost=N>=0?1+N*G.power:1+N*G.ease;let k=r.p.compound,V=dt=>{let wt=Math.abs(dt.temp-k.tOpt);return(wt<=k.window?1:Math.max(.74,1-(wt-k.window)*.0055))*(1-.32*Math.pow(dt.wear,1.6))},B=r.wheels,W=Math.min((V(B[0])+V(B[1]))/2,(V(B[2])+V(B[3]))/2);this.grip+=(Math.min(1,W/.97)-this.grip)*Math.min(1,t*.5);let J=(N>=0?1+N*G.corner:1+N*G.easeCorner)*Math.sqrt(this.grip),ft=Math.round((h*.3+4)/a.ds),Lt=this.profile,Y=Lt.vTop||90,pt=dt=>Lt[dt]>=Y*.985?Y*1.3:Lt[dt]*J,_t=Math.min(pt((c+ft)%l),pt((c+ft*2)%l)*1.05);this.mistake>0?(this.mistake-=t,_t*=.9):Math.random()<t*.004*(1.02-this.pace)&&(this.mistake=.6+Math.random()),_t=Math.min(_t,d,p),Math.abs(this.offset)>1.5&&(_t*=.985),n.phase!=="green"&&(_t=n.phase==="grid"||n.phase==="lights"?0:_t);let Pt=_t-h,ct=_i(Math.abs(r.gLat)/(this.latCap(r)||1.5),0,1),gt=Math.sqrt(Math.max(.08,1-ct*ct));if(Pt>0){o.throttle=_i(.55+Pt*.6,0,1)*_i(gt*1.25,.25,1)*(1-Math.min(.7,Math.abs(F)*5));let dt=(r.wheels[2].slip+r.wheels[3].slip)/2;dt>.95&&(o.throttle*=_i(1-(dt-.95)*2.5,.3,1)),o.brake=0}else{o.throttle=Pt>-.6?.2:0;let dt=Pt<-.6?Math.min(-Pt*3.2,45)*gt:0;o.brake=_i(dt*r.mass*r.p.R/r.p.brakeTorque,0,1),Math.abs(F)>.06&&(o.brake*=_i(1-(Math.abs(F)-.06)*6,.2,1))}(n.phase==="grid"||n.phase==="lights")&&(o.throttle=0,o.brake=1),(e.pitState==="stopped"||e.finishedStop)&&(o.throttle=0,o.brake=1),o.handbrake=0,r.autoGearbox(t);let jt=Math.cos(r.yaw-a.heading[c])<-.2;n.phase==="green"&&!e.pitState&&!e.finished&&(h<2||jt)?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t),this.stuck>3.5&&(this.stuck=0,n.recoverCar(e))}};var wr=(s,t,e)=>s<t?t:s>e?e:s,Wc=1/240,nd=5,Xc=class{constructor(t,e){this.track=t,this.cfg=e,this.mode=e.mode,this.timeTrial=e.mode==="timetrial",this.laps=e.laps,this.rules={...e.rules};let i=mi[e.weather]||mi.dry;this.weather=i,this.wet=i.wet,this.ambient=i.ambient+(e.time==="night"?-6:e.time==="noon"?4:0),this.phase="grid",this.phaseTime=0,this.time=0,this.wallTime=0,this.lights=0,this.lightsOutAt=0,this.messages=[],this.events=[],this.sectorYellow=[0,0,0],this.bestLap=null,this.bestSectors=[1/0,1/0,1/0],this.drsEnabled=!1,this.chequered=!1,this.leaderFinished=!1,this.finishOrder=[],this.acc=0,this.entries=[],this.buildGrid()}buildGrid(){let t=this.track,e=this.cfg,i={abs:e.assists.abs,tc:e.assists.tc,esc:e.assists.esc,wet:this.wet,ambient:this.ambient,damage:this.rules.damage,tyreWear:this.rules.tyreWear,fuel:this.rules.fuel},n={id:"player",isPlayer:!0,name:e.profile.name,code:e.profile.code||"YOU",number:e.profile.number,car:e.car,setup:e.setup,color:e.colors.body,accent:e.colors.accent},r=[];this.timeTrial||wp.slice().sort((u,d)=>d.skill-u.skill).slice(0,e.opponents).forEach((u,d)=>{let f=no[(d*5+3)%no.length],p=no[(d*7+8)%no.length];r.push({id:"ai"+d,isPlayer:!1,name:u.name,code:u.code,number:2+(d*7+3)%90,driver:u,car:e.car,setup:{...e.setup,compound:this.wet?"wet":e.setup.compound==="wet"?"medium":e.setup.compound},color:f===e.colors.body?"#8a96a3":f,accent:p===f?"#111418":p})});let a=r.slice(),o=e.startPos,l=o==="pole"?0:o==="middle"?Math.floor(a.length/2):o==="random"?Math.floor(Math.random()*(a.length+1)):a.length;this.mode==="sprint"&&a.reverse(),a.splice(l,0,n);let c=Math.ceil(((this.laps+2)*t.length+600)/nd);a.forEach((h,u)=>{let d=new Gc(h.car,h.setup,{...i,abs:h.isPlayer?i.abs:!0,tc:h.isPlayer?i.tc:!0,esc:h.isPlayer?i.esc:!0,escDrift:!!h.isPlayer}),f={...h,vehicle:d,grid:u,dist:0,lastS:0,lap:0,nextLine:this.timeTrial?0:t.length,lapStart:0,sectorStart:0,sector:0,sectorTimes:[null,null,null],lastLap:null,bestLap:null,laps:[],bestSectors:[1/0,1/0,1/0],lapValid:!0,warnings:0,offExcursion:!1,offTime:0,penalties:0,penaltyLog:[],finished:!1,finishTime:null,retired:!1,pitState:null,pitRequested:!1,pitStops:0,pitTimer:0,compound:h.setup.compound,drsEligible:!1,inDrs:!1,hist:new Float32Array(c).fill(-1),histBase:-600,position:u+1,startPos:u+1,topSpeed:0,maxG:0,ghostTimer:0,blueTime:0,yellowCheck:null,telemetry:[],bestTelemetry:null,currentTrace:[]};h.isPlayer&&(d.p.gripScale*=(Qu[e.handling]||Qu.simulation).grip),h.isPlayer||(f.ai=new ao(d,t,h.driver,(so[e.difficulty]||so.club).pace,{paceBias:(e.aiPace||0)/100,catchup:e.catchup||"off"}));let p,x;if(this.timeTrial?(p=-260,x=t.lineOff[t.wrap(Math.round(t.wrapS(-260)/t.ds))]):(p=-10-u*8,x=(u%2===0?1:-1)*t.halfW*.38),d.recover(t,p,x),f.dist=p,f.lastS=t.wrapS(p),f.gridDist=p,this.timeTrial){let m=t.pointAt(p);d.vx=Math.sin(m.heading)*32,d.vz=Math.cos(m.heading)*32;for(let g of d.wheels)g.omega=32/d.p.R;d.gear=Math.min(3,d.p.gears.length)}for(let m of d.wheels)m.temp=this.rules.tyreWear?75:Bi[h.setup.compound]?.tOpt||90;this.entries.push(f)}),this.player=this.entries.find(h=>h.isPlayer),this.timeTrial&&(this.phase="green",this.time=0,this.message("Time trial \u2014 flying lap starts at the line","info"))}message(t,e="info",i=null){i&&!i.isPlayer&&e!=="flag"&&e!=="record"||(this.messages.push({text:t,type:e,t:this.wallTime}),this.messages.length>30&&this.messages.shift())}update(t,e){this.acc=Math.min(this.acc+t,.1);let i=0;for(;this.acc>=Wc;)this.acc-=Wc,this.fixedStep(Wc,e),i++;return i}get alpha(){return this.acc/Wc}fixedStep(t,e){for(let i of this.entries){let n=i.vehicle,r=i.prev||(i.prev={});r.x=n.x,r.y=n.y,r.z=n.z,r.yaw=n.yaw}if(this.wallTime+=t,this.phaseTime+=t,this.phase==="grid"&&this.phaseTime>2.2&&(this.phase="lights",this.phaseTime=0,this.lights=0,this.lightsOutAt=4.6+.3+Math.random()*2.2),this.phase==="lights"){let i=Math.min(5,Math.floor(this.phaseTime/.9)+1);if(i!==this.lights&&(this.lights=i,this.events.push({type:"light",n:i})),this.phaseTime>=this.lightsOutAt){this.phase="green",this.phaseTime=0,this.lights=0,this.time=0,this.events.push({type:"go"}),this.message("LIGHTS OUT \u2014 GO!","flag");let n=this.player;n&&Math.abs(n.dist-n.gridDist)>.8&&this.rules.penalties&&this.penalize(n,5,"Jump start")}}(this.phase==="green"||this.phase==="chequered")&&(this.time+=t);for(let i of this.entries){let n=i.vehicle;i.ai?i.ai.drive(t,i,this.entries,this):i.pitState?this.autopilot(i,t):i.finished?(n.controls.throttle=0,n.controls.brake=.35,n.controls.steer=0):e(n,t,this),this.phase==="grid"&&!i.isPlayer&&(n.controls.throttle=0,n.controls.brake=1)}this.aeroInteraction();for(let i of this.entries)i.vehicle.step(t,this.track);this.collisions();for(let i of this.entries)this.score(i,t),this.pitLogic(i,t),i.vehicle.inPit=!!i.pitState;this.updateFlags(t),this.updatePositions()}aeroInteraction(){let t=this.track,e=t.length;for(let i of this.entries){let n=i.vehicle,r=0;for(let u of this.entries){if(u===i||u.pitState)continue;let d=u.dist-i.dist;if(d<=2||d>55)continue;let f=Math.abs(u.vehicle.q.lat-n.q.lat);f>2.4||(r=Math.max(r,Math.pow(1-d/55,1.15)*(1-f/2.4)))}r*=wr((n.speed-12)/25,0,1),n.tow+=(r-n.tow)*.05;let a=t.wrapS(i.dist),o=!1,l=null;for(let u of t.drsZones)sd(a,u.start,u.end,e)&&(o=!0),sd(a,u.detect,(u.detect+6)%e,e)&&(l=u);let c=this.sectorYellow[this.sectorOf(a)]>0,h=this.rules.drs&&!this.wet&&!i.pitState&&(this.timeTrial||this.drsEnabled&&this.phase==="green");if(l&&!this.timeTrial){let u=this.carAhead(i);i.drsEligible=!!u&&this.gapBetween(u,i)<1}this.timeTrial&&(i.drsEligible=!0),n.drsAvailable=h&&o&&i.drsEligible&&!c,!n.drsAvailable||n.controls.brake>.05?n.drsOpen=!1:i.ai&&n.controls.brake===0&&(n.drsOpen=!0),!o&&!this.timeTrial&&(l||(i._leftZone=!0)),!o&&i._wasInZone&&(i.drsEligible=this.timeTrial),i._wasInZone=o,i.inDrs=o}}carAhead(t){let e=null,i=1/0;for(let n of this.entries){if(n===t||n.pitState||n.finished)continue;let r=n.dist-t.dist;r>0&&r<i&&(i=r,e=n)}return e}sectorOf(t){return t<this.track.sectors[1]?0:t<this.track.sectors[2]?1:2}gapBetween(t,e){let i=Math.floor((e.dist-t.histBase)/nd);return i<0||i>=t.hist.length||t.hist[i]<0?Math.max(0,(t.dist-e.dist)/Math.max(e.vehicle.speed,10)):Math.max(0,this.time-t.hist[i])}collisions(){let t=this.entries;for(let e=0;e<t.length;e++)for(let i=e+1;i<t.length;i++){let n=t[e].vehicle,r=t[i].vehicle;if(n.ghost||r.ghost)continue;let a=r.x-n.x,o=r.z-n.z;if(a*a+o*o>49)continue;let l=Zy(n,r);if(!l)continue;$y(n,r,l),n.collideBarriers(this.track,n.q),r.collideBarriers(this.track,r.q);let c=l.impact;if(c>.8){this.events.push({type:"contact",speed:c,x:l.cx,z:l.cz,player:t[e].isPlayer||t[i].isPlayer}),c>2&&(n.applyDamage(c*.8,l.frontA),r.applyDamage(c*.8,l.frontB));for(let[h,u,d,f]of[[t[e],t[i],l.frontA,l.frontB],[t[i],t[e],l.frontB,l.frontA]])h.isPlayer&&d&&!f&&c>6&&this.rules.penalties&&this.phase==="green"&&this.wallTime-(h.lastCollisionPen||-99)>8&&(h.lastCollisionPen=this.wallTime,this.penalize(h,5,`Causing a collision with #${u.number}`))}}}score(t,e){let i=this.track,n=i.length,r=t.vehicle,a=r.q.s-t.lastS;if(a>n/2?a-=n:a<-n/2&&(a+=n),t.lastS=r.q.s,this.phase==="grid"||this.phase==="lights"){t.dist+=a;return}t.dist+=a;let o=Math.floor((t.dist-t.histBase)/nd);if(o>=0&&o<t.hist.length&&t.hist[o]<0&&(t.hist[o]=this.time),t.topSpeed=Math.max(t.topSpeed,r.speed),t.maxG=Math.max(t.maxG,Math.hypot(r.gLat,r.gLong)),t.finished)return;let l=t.dist-(t.nextLine-n);if(t.nextLine>0||this.timeTrial){let c=wr(Math.floor(l/(n/3)),0,2);if(c>t.sector&&l>=0){let h=this.time-t.sectorStart;this.closeSector(t,t.sector,h),t.sector=c,t.sectorStart=this.time}}if(t.isPlayer&&l>=0){let c=t.currentTrace;(!c.length||l-c[c.length-1][0]>=10)&&c.push([Math.round(l),Math.round(r.speed*36)/10,Math.round(r.controls.throttle*100),Math.round(r.controls.brake*100),+(this.time-t.lapStart).toFixed(3),r.gear,Math.round(r.x*10)/10,Math.round(r.z*10)/10,+r.yaw.toFixed(3)])}if(!t.pitState){let c=r.wheels.every(h=>h.offTrack);c&&r.speed>4?(t.offTime+=e,t.offTime>.15&&!t.offExcursion&&(t.offExcursion=!0,t.lapValid=!1)):c||(t.offExcursion&&(t.offExcursion=!1,t.warnings++,this.rules.penalties&&!this.timeTrial?t.warnings===3?(this.message("BLACK & WHITE FLAG \u2014 Track limits, final warning","warn",t),t.bwFlag=this.wallTime):t.warnings>3?this.penalize(t,5,"Track limits"):this.message(`Track limits warning ${t.warnings}/3 \u2014 lap time deleted`,"warn",t):t.isPlayer&&this.message("Track limits \u2014 lap invalidated","warn",t)),t.offTime=0)}if(t.pitRequested&&!t.pitState&&this.phase==="green"){let c=i.wrapS(t.dist);sd(c,i.wrapS(i.pit.entry-25),i.wrapS(i.pit.entry),n)&&(t.pitState="entering",t.pitRequested=!1,t.vehicle.ghost=!1,t.pitLapBase=t.dist-i.wrapS(t.dist-i.pit.entry),this.message("Pit entry \u2014 limiter on, 80 km/h","info",t))}t.dist>=t.nextLine&&(this.timeTrial&&t.nextLine===0?(t.lapStart=this.time,t.sector=0,t.sectorStart=this.time,t.lapValid=!0,t.currentTrace=[]):this.completeLap(t),t.nextLine+=n)}closeSector(t,e,i){t.sectorTimes[e]=i;let n="yellow";t.lapValid&&i<t.bestSectors[e]&&(t.bestSectors[e]=i,n="green"),t.lapValid&&i<this.bestSectors[e]&&(this.bestSectors[e]=i,n="purple"),t.sectorColors=t.sectorColors||[],t.sectorColors[e]=n}completeLap(t){let e=this.time-t.lapStart;this.closeSector(t,2,this.time-t.sectorStart),t.lap++;let i={n:t.lap,time:e,sectors:t.sectorTimes.slice(),valid:t.lapValid,compound:t.compound,pit:!!t.pitLap};if(t.laps.push(i),t.lastLap=e,t.lapValid&&(!t.bestLap||e<t.bestLap)&&(t.bestLap=e,t.isPlayer&&(t.bestTelemetry=t.currentTrace.slice(),this.events.push({type:"bestLap",time:e})),!this.bestLap||e<this.bestLap.time)){let n=!this.bestLap;this.bestLap={time:e,entry:t},(!n||this.timeTrial)&&this.message(`Fastest lap: #${t.number} ${t.code} ${Op(e)}`,"record",t)}if(t.isPlayer&&this.message(`Lap ${t.lap}: ${Op(e)}${t.lapValid?"":" (deleted)"}`,t.lapValid?"lap":"warn"),t.lastTrace=t.currentTrace,t.currentTrace=[],t.lapStart=this.time,t.sectorStart=this.time,t.sector=0,t.sectorTimes=[null,null,null],t.lapValid=!0,t.pitLap=!1,!this.drsEnabled&&t.position===1&&t.lap>=2&&this.rules.drs&&!this.wet&&this.mode!=="timetrial"&&(this.drsEnabled=!0,this.message("DRS ENABLED","flag")),this.timeTrial?t.lap>=this.laps&&this.finishEntry(t):(!this.chequered&&t.lap>=this.laps&&(this.chequered=!0,this.phase="chequered",this.message("CHEQUERED FLAG","flag")),this.chequered&&this.finishEntry(t)),t.ai&&this.rules.tyreWear){let n=Math.max(...t.vehicle.wheels.map(a=>a.wear)),r=this.mode==="endurance"&&t.pitStops===0&&t.lap>=Math.floor(this.laps/2);(n>.62||r)&&t.lap<this.laps-1&&(t.pitRequested=!0)}}finishEntry(t){t.finished||(t.finished=!0,t.finishTime=this.time,this.mode==="endurance"&&t.pitStops===0&&this.rules.penalties&&!t.retired&&this.penalize(t,30,"Mandatory pit stop not served"),this.finishOrder.push(t),t.isPlayer&&(this.events.push({type:"finish"}),this.playerFinishedAt=this.wallTime))}penalize(t,e,i){t.penalties+=e,t.penaltyLog.push({seconds:e,reason:i,lap:t.lap+1,t:this.time}),this.message(`${e}s TIME PENALTY \u2014 ${i}`,"penalty",t),t.isPlayer&&this.events.push({type:"penalty"})}updateFlags(t){for(let a=0;a<3;a++)this.sectorYellow[a]=Math.max(0,this.sectorYellow[a]-t);if(!this.rules.flags)return;let e=this.track;for(let a of this.entries){if(this.phase!=="green"&&this.phase!=="chequered")break;if(a.pitState||a.finished||this.time<5)continue;let o=a.vehicle,l=Math.abs(o.q.lat)>e.halfW+3;if(o.speed<12&&l||o.speed<4){let c=this.sectorOf(e.wrapS(a.dist));this.sectorYellow[c]<=0&&this.message(`YELLOW FLAG \u2014 Sector ${c+1}`,"flag"),this.sectorYellow[c]=5}}let i=this.player;if(!i||i.finished)return;let n=this.sectorOf(e.wrapS(i.dist));if(i.yellow=this.sectorYellow[n]>0,i.yellow&&this.rules.penalties&&this.phase==="green"){i.yellowCheck||(i.yellowCheck=new Set(this.entries.filter(a=>a!==i&&a.dist>i.dist&&!a.pitState).map(a=>a.id)));for(let a of this.entries)i.yellowCheck.has(a.id)&&a.dist<i.dist-3&&a.vehicle.speed>20&&(i.yellowCheck.delete(a.id),this.penalize(i,5,`Overtaking under yellow (#${a.number})`))}else i.yellowCheck=null;let r=!1;for(let a of this.entries)a===i||a.pitState||a.lap>i.lap&&a.dist<i.dist&&i.dist-a.dist<50&&(r=!0);r&&this.rules.flags?(i.blue||this.message("BLUE FLAG \u2014 let the faster car through","flag"),i.blueTime+=t,i.blueTime>10&&this.rules.penalties&&(i.blueTime=0,this.penalize(i,5,"Ignoring blue flags"))):i.blueTime=Math.max(0,i.blueTime-t),i.blue=r}updatePositions(){let t=this.entries.slice().sort((e,i)=>{if(e.retired!==i.retired)return e.retired?1:-1;if(e.finished&&i.finished)return this.finishOrder.indexOf(e)-this.finishOrder.indexOf(i);if(e.finished!==i.finished){let n=e.finished?e:i;return(e.finished?i:e).lap>=n.lap?e.finished?1:-1:e.finished?-1:1}return i.dist-e.dist});t.forEach((e,i)=>{e.position=i+1}),this.order=t}pitBoxRel(t){let e=this.track;return e.pit.boxStart+t.grid*e.pit.boxGap-e.pit.entry}pitLatAt(t,e){let i=this.track,n=i.pit,r=i.length,a=i.wrapS(e-n.entry),o=n.exit-n.entry,l=-(i.halfW-1.2),c=h=>h*h*(3-2*h);return a>o+80?l:a<70?l+(n.offset-l)*c(wr(a/70,0,1)):a<o-70?n.offset:n.offset+(l-n.offset)*c(wr((a-(o-70))/70,0,1))}pitTarget(t){let e=this.track,i=e.pit,n=e.wrapS(t.dist-i.entry),r=this.pitBoxRel(t),a=i.limit;return n<60&&(a=Math.max(i.limit,60-n*.6)),(t.pitState==="entering"||t.pitState==="lane")&&(a=Math.min(a,Math.sqrt(Math.max(0,14*(r-n)))+.3)),{lat:this.pitLatAt(t,t.dist),speed:a}}autopilot(t,e){t._pilot||(t._pilot=new ao(t.vehicle,this.track,{skill:.95},1)),t._pilot.drive(e,t,this.entries,this)}service(t){let e=t.vehicle,i=2.4,n=t.isPlayer?this.cfg.pitCompound||(this.wet?"wet":t.compound):this.wet?"wet":t.compound==="soft"?"medium":"hard";e.p.compound=Bi[n],t.compound=n;for(let r of e.wheels)r.wear=0,r.temp=70;if(this.rules.fuel&&e.p.fuel0>0){let r=Math.max(0,e.p.fuel0-e.fuel);i+=r*.2,e.fuel+=r}return(e.damage.front>.15||e.damage.rear>.15)&&(i+=6,e.damage.front=0,e.damage.rear=0),t.ai&&t.ai.refreshProfile(),i}pitLogic(t,e){if(!t.pitState)return;let i=this.track,n=i.pit,r=i.wrapS(t.dist-n.entry),a=n.exit-n.entry,o=this.pitBoxRel(t),l=t.vehicle;t.pitState==="entering"&&r>70&&(t.pitState="lane"),t.pitState==="lane"&&r>=o-1.2&&l.speed<1.2&&(t.pitState="stopped",t.pitTimer=this.service(t),t.pitLap=!0,this.message(`Pit stop \u2014 ${Bi[t.compound].name} tyres`,"info",t)),t.pitState==="lane"&&r>o+4&&(t.pitState="stopped",t.pitTimer=this.service(t)),t.pitState==="stopped"&&(t.pitTimer-=e,t.pitTimer<=0&&(t.pitState="exiting",t.pitStops++,this.message("Released \u2014 go go go!","info",t))),t.pitState==="exiting"&&r>a+60&&r<a+400&&(t.pitState=null,t._pilot&&(t._pilot=null))}recoverCar(t){let e=this.track,i=t.vehicle,n=e.wrapS(t.dist),r=wr(i.q.lat,-e.halfW+2,e.halfW-2);i.recover(e,n,r),i.ghost=!0,t.ghostTimer=3,t.lapValid=!1,t.isPlayer&&this.message("Car recovered to the track \u2014 lap invalidated","warn",t)}frame(t){for(let e of this.entries)e.ghostTimer>0&&(e.ghostTimer-=t,e.ghostTimer<=0&&(e.vehicle.ghost=!1)),e.pitState?e.vehicle.ghost=!0:e.ghostTimer<=0&&(e.vehicle.ghost=!1);if(this.playerFinishedAt!=null&&!this.done){let e=this.entries.filter(i=>!i.finished&&!i.retired);if(!e.length||this.wallTime-this.playerFinishedAt>40){for(let i of e)i.finished=!0,i.dnfTime=!0,i.finishTime=null,this.finishOrder.push(i);this.done=!0}}}classification(){let t=this.track.length,e=this.entries.map(n=>{let r=n.finishTime!=null?n.finishTime+n.penalties:null;return{e:n,laps:n.lap,total:r,dist:n.dist}});e.sort((n,r)=>n.e.retired!==r.e.retired?n.e.retired?1:-1:n.laps!==r.laps?r.laps-n.laps:n.total!=null&&r.total!=null?n.total-r.total:n.total!=null?-1:r.total!=null?1:r.dist-n.dist);let i=e[0];return e.map((n,r)=>({pos:r+1,id:n.e.id,name:n.e.name,code:n.e.code,number:n.e.number,isPlayer:n.e.isPlayer,color:n.e.color,laps:n.laps,total:n.total,gap:r===0?null:n.laps<i.laps?`+${i.laps-n.laps} LAP${i.laps-n.laps>1?"S":""}`:n.total!=null&&i.total!=null?n.total-i.total:null,bestLap:n.e.bestLap,penalties:n.e.penalties,penaltyLog:n.e.penaltyLog,pitStops:n.e.pitStops,startPos:n.e.startPos,retired:n.e.retired,fastest:this.bestLap&&this.bestLap.entry===n.e}))}};function sd(s,t,e,i){return t<=e?s>=t&&s<=e:s>=t||s<=e}function Op(s){let t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}function Zy(s,t){let e=[s,t].map(p=>{let x=Math.sin(p.yaw),m=Math.cos(p.yaw);return{x:p.x,z:p.z,f:[x,m],l:[m,-x],hl:p.car.dims.length/2-.05,hw:p.car.dims.width/2-.08}}),[i,n]=e,r=[i.f,i.l,n.f,n.l],a=[n.x-i.x,n.z-i.z],o=1/0,l=null;for(let p of r){let x=i.hl*Math.abs(i.f[0]*p[0]+i.f[1]*p[1])+i.hw*Math.abs(i.l[0]*p[0]+i.l[1]*p[1]),m=n.hl*Math.abs(n.f[0]*p[0]+n.f[1]*p[1])+n.hw*Math.abs(n.l[0]*p[0]+n.l[1]*p[1]),g=a[0]*p[0]+a[1]*p[1],v=x+m-Math.abs(g);if(v<=0)return null;v<o&&(o=v,l=g<0?[-p[0],-p[1]]:[p[0],p[1]])}let c=p=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,m])=>[p.x+p.f[0]*p.hl*x+p.l[0]*p.hw*m,p.z+p.f[1]*p.hl*x+p.l[1]*p.hw*m]),h=null,u=1/0;for(let p of c(n)){let x=(p[0]-i.x)*l[0]+(p[1]-i.z)*l[1];x<u&&(u=x,h=p)}let d=(h[0]-i.x)*i.f[0]+(h[1]-i.z)*i.f[1]>i.hl*.45,f=(h[0]-n.x)*n.f[0]+(h[1]-n.z)*n.f[1]>n.hl*.45;return{n:l,pen:o,cx:h[0],cz:h[1],frontA:d,frontB:f,impact:0}}function $y(s,t,e){let i=e.n,n=s.mass,r=t.mass,a=n*s.p.yawRadius**2,o=r*t.p.yawRadius**2,l=n+r;s.x-=i[0]*e.pen*(r/l),s.z-=i[1]*e.pen*(r/l),t.x+=i[0]*e.pen*(n/l),t.z+=i[1]*e.pen*(n/l);let c=[e.cx-s.x,e.cz-s.z],h=[e.cx-t.x,e.cz-t.z],u=[s.vx+s.r*c[1],s.vz-s.r*c[0]],d=[t.vx+t.r*h[1],t.vz-t.r*h[0]],f=[d[0]-u[0],d[1]-u[1]],p=f[0]*i[0]+f[1]*i[1];if(p>=0)return;let x=c[1]*i[0]-c[0]*i[1],m=h[1]*i[0]-h[0]*i[1],g=.15,v=.5,M=a/v,_=o/v,w=-(1+g)*p/(1/n+1/r+x*x/M+m*m/_),b=[-i[1],i[0]],y=f[0]*b[0]+f[1]*b[1],S=c[1]*b[0]-c[0]*b[1],A=h[1]*b[0]-h[0]*b[1],R=-y/(1/n+1/r+S*S/M+A*A/_);R=wr(R,-.2*w,.2*w);let D=i[0]*w+b[0]*R,F=i[1]*w+b[1]*R;s.vx-=D/n,s.vz-=F/n,s.r-=(c[1]*D-c[0]*F)/M,t.vx+=D/r,t.vz+=F/r,t.r+=(h[1]*D-h[0]*F)/_,e.impact=-p}var Er=class s extends At{constructor(){let t=s.SkyShader,e=new we({name:t.name,uniforms:pi.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:qe,depthWrite:!1});super(new de(1,1,1),e),this.isSky=!0}};Er.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new U},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var pn={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ci=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jy=new _s(-1,1,1,-1,0,1),rd=class extends ge{constructor(){super(),this.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ee([0,2,0,0,2,0],2))}},Ky=new rd,ts=class{constructor(t){this._mesh=new At(Ky,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Jy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var As=class extends Ci{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof we?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pi.clone(t.uniforms),this.material=new we({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ts(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var oo=class extends Ci{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},qc=class extends Ci{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Yc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new et);this._width=i.width,this._height=i.height,e=new Le(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Oe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new As(pn),this.copyPass.material.blending=je,this.timer=new Ha}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}oo!==void 0&&(a instanceof oo?i=!0:a instanceof qc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zc=class extends Ci{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new kt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var Bp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new kt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Tr=class s extends Ci{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new et(t.x,t.y):new et(256,256),this.clearColor=new kt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Le(r,a,{type:Oe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Le(r,a,{type:Oe,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Le(r,a,{type:Oe,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Bp;this.highPassUniforms=pi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new we({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=pi.clone(pn.uniforms),this.blendMaterial=new we({uniforms:this.copyUniforms,vertexShader:pn.vertexShader,fragmentShader:pn.fragmentShader,premultipliedAlpha:!0,blending:$i,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new kt,this._oldClearAlpha=1,this._basic=new We,this._fsQuad=new ts(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new et(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new we({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new et(.5,.5)},direction:{value:new et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new we({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Tr.BlurDirectionX=new et(1,0);Tr.BlurDirectionY=new et(0,1);var zp={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new et(1/1024,1/512)}},vertexShader:`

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

		}`};var lo={name:"GTAOShader",defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new et},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new se},cameraProjectionMatrixInverse:{value:new se},cameraWorldMatrix:{value:new se},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new U(-1,-1,-1)},sceneBoxMax:{value:new U(1,1,1)}},vertexShader:`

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
		}`},co={name:"GTAODepthShader",defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},$c={name:"GTAOBlendShader",uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function kp(s=5){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=jy(t),i=e.length,n=new Uint8Array(i*4);for(let a=0;a<i;++a){let o=e[a],l=2*Math.PI*o/i,c=new U(Math.cos(l),Math.sin(l),0).normalize();n[a*4]=(c.x*.5+.5)*255,n[a*4+1]=(c.y*.5+.5)*255,n[a*4+2]=127,n[a*4+3]=255}let r=new En(n,t,t);return r.wrapS=Di,r.wrapT=Di,r.needsUpdate=!0,r}function jy(s){let t=Math.floor(s)%2===0?Math.floor(s)+1:Math.floor(s),e=t*t,i=Array(e).fill(0),n=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(n===-1&&r===t?(r=t-2,n=0):(r===t&&(r=0),n<0&&(n=t-1)),i[n*t+r]!==0){r-=2,n++;continue}else i[n*t+r]=a++;r++,n--}return i}var ho={name:"PoissonDenoiseShader",defines:{SAMPLES:16,SAMPLE_VECTORS:ad(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new et},cameraProjectionMatrixInverse:{value:new se},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function ad(s,t,e){let i=Qy(s,t,e),n="vec3[SAMPLES](";for(let r=0;r<s;r++){let a=i[r];n+=`vec3(${a.x}, ${a.y}, ${a.z})${r<s-1?",":")"}`}return n}function Qy(s,t,e){let i=[];for(let n=0;n<s;n++){let r=2*Math.PI*t*n/s,a=Math.pow(n/(s-1),e);i.push(new U(Math.cos(r),Math.sin(r),a))}return i}var Jc=class{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let i,n,r,a=.5*(Math.sqrt(3)-1),o=(t+e)*a,l=Math.floor(t+o),c=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,p=t-d,x=e-f,m,g;p>x?(m=1,g=0):(m=0,g=1);let v=p-m+h,M=x-g+h,_=p-1+2*h,w=x-1+2*h,b=l&255,y=c&255,S=this.perm[b+this.perm[y]]%12,A=this.perm[b+m+this.perm[y+g]]%12,R=this.perm[b+1+this.perm[y+1]]%12,D=.5-p*p-x*x;D<0?i=0:(D*=D,i=D*D*this._dot(this.grad3[S],p,x));let F=.5-v*v-M*M;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[A],v,M));let G=.5-_*_-w*w;return G<0?r=0:(G*=G,r=G*G*this._dot(this.grad3[R],_,w)),70*(i+n+r)}noise3d(t,e,i){let n,r,a,o,c=(t+e+i)*.3333333333333333,h=Math.floor(t+c),u=Math.floor(e+c),d=Math.floor(i+c),f=1/6,p=(h+u+d)*f,x=h-p,m=u-p,g=d-p,v=t-x,M=e-m,_=i-g,w,b,y,S,A,R;v>=M?M>=_?(w=1,b=0,y=0,S=1,A=1,R=0):v>=_?(w=1,b=0,y=0,S=1,A=0,R=1):(w=0,b=0,y=1,S=1,A=0,R=1):M<_?(w=0,b=0,y=1,S=0,A=1,R=1):v<_?(w=0,b=1,y=0,S=0,A=1,R=1):(w=0,b=1,y=0,S=1,A=1,R=0);let D=v-w+f,F=M-b+f,G=_-y+f,P=v-S+2*f,C=M-A+2*f,N=_-R+2*f,k=v-1+3*f,V=M-1+3*f,B=_-1+3*f,W=h&255,J=u&255,ft=d&255,Lt=this.perm[W+this.perm[J+this.perm[ft]]]%12,Y=this.perm[W+w+this.perm[J+b+this.perm[ft+y]]]%12,pt=this.perm[W+S+this.perm[J+A+this.perm[ft+R]]]%12,_t=this.perm[W+1+this.perm[J+1+this.perm[ft+1]]]%12,Pt=.6-v*v-M*M-_*_;Pt<0?n=0:(Pt*=Pt,n=Pt*Pt*this._dot3(this.grad3[Lt],v,M,_));let ct=.6-D*D-F*F-G*G;ct<0?r=0:(ct*=ct,r=ct*ct*this._dot3(this.grad3[Y],D,F,G));let gt=.6-P*P-C*C-N*N;gt<0?a=0:(gt*=gt,a=gt*gt*this._dot3(this.grad3[pt],P,C,N));let jt=.6-k*k-V*V-B*B;return jt<0?o=0:(jt*=jt,o=jt*jt*this._dot3(this.grad3[_t],k,V,B)),32*(n+r+a+o)}noise4d(t,e,i,n){let r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,h,u,d,f,p,x=(t+e+i+n)*l,m=Math.floor(t+x),g=Math.floor(e+x),v=Math.floor(i+x),M=Math.floor(n+x),_=(m+g+v+M)*c,w=m-_,b=g-_,y=v-_,S=M-_,A=t-w,R=e-b,D=i-y,F=n-S,G=A>R?32:0,P=A>D?16:0,C=R>D?8:0,N=A>F?4:0,k=R>F?2:0,V=D>F?1:0,B=G+P+C+N+k+V,W=a[B][0]>=3?1:0,J=a[B][1]>=3?1:0,ft=a[B][2]>=3?1:0,Lt=a[B][3]>=3?1:0,Y=a[B][0]>=2?1:0,pt=a[B][1]>=2?1:0,_t=a[B][2]>=2?1:0,Pt=a[B][3]>=2?1:0,ct=a[B][0]>=1?1:0,gt=a[B][1]>=1?1:0,jt=a[B][2]>=1?1:0,dt=a[B][3]>=1?1:0,wt=A-W+c,qt=R-J+c,j=D-ft+c,lt=F-Lt+c,nt=A-Y+2*c,ht=R-pt+2*c,ut=D-_t+2*c,st=F-Pt+2*c,at=A-ct+3*c,bt=R-gt+3*c,It=D-jt+3*c,Ot=F-dt+3*c,O=A-1+4*c,re=R-1+4*c,Xt=D-1+4*c,Zt=F-1+4*c,mt=m&255,pe=g&255,Ht=v&255,Yt=M&255,I=o[mt+o[pe+o[Ht+o[Yt]]]]%32,E=o[mt+W+o[pe+J+o[Ht+ft+o[Yt+Lt]]]]%32,X=o[mt+Y+o[pe+pt+o[Ht+_t+o[Yt+Pt]]]]%32,xt=o[mt+ct+o[pe+gt+o[Ht+jt+o[Yt+dt]]]]%32,it=o[mt+1+o[pe+1+o[Ht+1+o[Yt+1]]]]%32,Mt=.6-A*A-R*R-D*D-F*F;Mt<0?h=0:(Mt*=Mt,h=Mt*Mt*this._dot4(r[I],A,R,D,F));let Et=.6-wt*wt-qt*qt-j*j-lt*lt;Et<0?u=0:(Et*=Et,u=Et*Et*this._dot4(r[E],wt,qt,j,lt));let Q=.6-nt*nt-ht*ht-ut*ut-st*st;Q<0?d=0:(Q*=Q,d=Q*Q*this._dot4(r[X],nt,ht,ut,st));let tt=.6-at*at-bt*bt-It*It-Ot*Ot;tt<0?f=0:(tt*=tt,f=tt*tt*this._dot4(r[xt],at,bt,It,Ot));let St=.6-O*O-re*re-Xt*Xt-Zt*Zt;return St<0?p=0:(St*=St,p=St*St*this._dot4(r[it],O,re,Xt,Zt)),27*(h+u+d+f+p)}_dot(t,e,i){return t[0]*e+t[1]*i}_dot3(t,e,i,n){return t[0]*e+t[1]*i+t[2]*n}_dot4(t,e,i,n,r){return t[0]*e+t[1]*i+t[2]*n+t[3]*r}};var uo=class s extends Ci{constructor(t,e,i=512,n=512,r,a,o){super(),this.width=i,this.height=n,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=kp(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Le(this.width,this.height,{type:Oe,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new we({defines:Object.assign({},lo.defines),uniforms:pi.clone(lo.uniforms),vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader,blending:je,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new Na,this.normalMaterial.blending=je,this.pdMaterial=new we({defines:Object.assign({},ho.defines),uniforms:pi.clone(ho.uniforms),vertexShader:ho.vertexShader,fragmentShader:ho.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new we({defines:Object.assign({},co.defines),uniforms:pi.clone(co.uniforms),vertexShader:co.vertexShader,fragmentShader:co.fragmentShader,blending:je}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new we({uniforms:pi.clone(pn.uniforms),vertexShader:pn.vertexShader,fragmentShader:pn.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Va,blendDst:Ms,blendEquation:Fi,blendSrcAlpha:Ga,blendDstAlpha:Ms,blendEquationAlpha:Fi}),this.blendMaterial=new we({uniforms:pi.clone($c.uniforms),vertexShader:$c.vertexShader,fragmentShader:$c.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Wl,blendSrc:Va,blendDst:Ms,blendEquation:Fi,blendSrcAlpha:Ga,blendDstAlpha:Ms,blendEquationAlpha:Fi}),this._fsQuad=new ts(null),this._originalClearColor=new kt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget&&this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){if(t!==void 0)this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let n=new Zi;n.format=ji,n.type=Rn,this.normalRenderTarget=new Le(this.width,this.height,{minFilter:Ue,magFilter:Ue,type:Oe,depthTexture:n})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=ad(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case s.OUTPUT.Off:break;case s.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case s.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=je,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,i,n,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,i,n,r){t.getClearColor(this._originalClearColor);let a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,n=e.clearColor||n,r=e.clearAlpha||r,n!=null&&(t.setClearColor(n),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){let t=this.scene,e=this._visibilityCache;t.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,e.push(i))})}_restoreVisibility(){let t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){let e=new Jc,i=t*t*4,n=new Uint8Array(i);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=a,c=o;n[(a*t+o)*4]=(e.noise(l,c)*.5+.5)*255,n[(a*t+o)*4+1]=(e.noise(l+t,c)*.5+.5)*255,n[(a*t+o)*4+2]=(e.noise(l,c+t)*.5+.5)*255,n[(a*t+o)*4+3]=(e.noise(l+t,c+t)*.5+.5)*255}let r=new En(n,t,t,Ai,oi);return r.wrapS=Di,r.wrapT=Di,r.needsUpdate=!0,r}};uo.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var tM=["low","medium","high","ultra"],Kc=null;function eM(){if(Kc)return Kc;let s="Unknown graphics";try{let n=document.createElement("canvas").getContext("webgl2");if(n){let r=n.getExtension("WEBGL_debug_renderer_info");s=String(r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)),n.getExtension("WEBGL_lose_context")?.loseContext()}else s="No WebGL 2"}catch{}let t=s.replace(/^ANGLE \([^,]*,\s*/,"");t=t.split(/ \(0x| Direct3D| OpenGL| Vulkan| Metal|, /)[0].replace(/\)$/,"").replace(/\s+/g," ").trim();let e="dedicated";/swiftshader|llvmpipe|software|basic render|no webgl/i.test(s)?e="software":/intel|uhd|iris|hd graphics|mali|adreno|powervr|videocore|apple gpu|radeon\(tm\) graphics|vega \d+ graphics/i.test(s)&&(e="integrated");let i=/rtx|radeon rx [6-9]\d{3}|apple m\d (pro|max|ultra)|arc a7/i.test(s);return Kc={name:t,kind:e,highEnd:i},Kc}function Hp(s,t="auto"){if(tM.includes(s))return s;let e=eM(),i=t==="integrated"||t==="dedicated"?t:e.kind;return i==="software"?"low":i==="integrated"?"medium":t==="dedicated"||e.highEnd?"ultra":"high"}var Me=new Map;function gi(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function fo(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function jc(s,t,e=5){let i=fo(t),n=[];for(let a=0;a<e;a++){let o=4<<a,l=new Float32Array(o*o);for(let c=0;c<l.length;c++)l[c]=i();n.push({n:o,g:l})}let r=new Float32Array(s*s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=0,c=.5,h=0;for(let{n:u,g:d}of n){let f=o/s*u,p=a/s*u,x=Math.floor(f),m=Math.floor(p),g=f-x,v=p-m,M=g*g*(3-2*g),_=v*v*(3-2*v),w=d[m%u*u+x%u],b=d[m%u*u+(x+1)%u],y=d[(m+1)%u*u+x%u],S=d[(m+1)%u*u+(x+1)%u];l+=c*(w+(b-w)*M+(y-w)*_+(w-b-y+S)*M*_),h+=c,c*=.5}r[a*s+o]=l/h}return r}function ci(s,{repeat:t=1,srgb:e=!0,aniso:i=8}={}){let n=new va(s);return n.wrapS=n.wrapT=Di,n.repeat.set(t,t),n.anisotropy=i,n.colorSpace=e?ti:Qi,n.generateMipmaps=!0,n.minFilter=Ji,n}function Gp(s,t,e){let i=gi(t),n=i.getContext("2d"),r=n.createImageData(t,t);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=(f,p)=>s[(p+t)%t*t+(f+t)%t],c=(l(o+1,a)-l(o-1,a))*e,h=(l(o,a+1)-l(o,a-1))*e,u=Math.hypot(c,h,1),d=(a*t+o)*4;r.data[d]=(-c/u*.5+.5)*255,r.data[d+1]=(h/u*.5+.5)*255,r.data[d+2]=(1/u*.5+.5)*255,r.data[d+3]=255}return n.putImageData(r,0,0),i}function th(s,t,e,i,{heightScale:n=2,roughFn:r=null,grain:a=0}={}){if(Me.has(s))return Me.get(s);let o=jc(t,e,6),l=jc(t,e+7,3),c=fo(e+99),h=new Float32Array(t*t),u=gi(t),d=u.getContext("2d"),f=d.createImageData(t,t),p=gi(t),x=p.getContext("2d"),m=x.createImageData(t,t);for(let v=0;v<t*t;v++){let M=a?(c()-.5)*a:0,[_,w,b,y,S]=i(o[v],l[v],M,c);f.data[v*4]=_,f.data[v*4+1]=w,f.data[v*4+2]=b,f.data[v*4+3]=255,h[v]=y;let A=r?r(o[v],l[v],M):S??.8;m.data[v*4]=m.data[v*4+1]=m.data[v*4+2]=A*255,m.data[v*4+3]=255}d.putImageData(f,0,0),x.putImageData(m,0,0);let g={map:ci(u),normalMap:ci(Gp(h,t,n),{srgb:!1}),roughnessMap:ci(p,{srgb:!1})};return Me.set(s,g),g}function Vp(){return th("asphalt",512,11,(s,t,e,i)=>{let n=i(),r=58+(s-.5)*26+(t-.5)*18+e,a=s*.4+e*.02;return n>.985?(r+=40,a+=.6):n<.02&&(r-=18,a-=.4),[r,r+1,r+3,a,.78+(s-.5)*.25]},{heightScale:3,grain:22})}function Wp(){return th("grass",512,23,(s,t,e,i)=>{let n=i(),r=.75+(s-.5)*.5+(n-.5)*.25,a=Math.max(0,t-.55)*1.4;return[(52+a*70)*r,(92+a*30)*r,(38+a*10)*r,s+n*.4,.95]},{heightScale:4})}function Xp(){return th("gravel",512,37,(s,t,e,i)=>{let n=i(),r=150+(s-.5)*60+(n-.5)*70;return[r*1.02,r*.95,r*.82,n*.9+s*.3,.95]},{heightScale:6})}function eh(){return th("concrete",256,41,(s,t,e)=>{let i=150+(s-.5)*40+e;return[i,i,i*.98,s*.3,.9]},{heightScale:1.5,grain:14})}function qp(){if(Me.has("kerb"))return Me.get("kerb");let s=gi(64,256),t=s.getContext("2d");for(let n=0;n<2;n++)t.fillStyle=n?"#f2f2f0":"#d42a1f",t.fillRect(0,n*128,64,128);for(let n=0;n<256;n+=8)t.fillStyle="rgba(0,0,0,0.10)",t.fillRect(0,n,64,2);let e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"rgba(0,0,0,0.25)"),e.addColorStop(.2,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,0.15)"),t.fillStyle=e,t.fillRect(0,0,64,256);let i=ci(s);return Me.set("kerb",i),i}function Yp(){let s=gi(128,32),t=s.getContext("2d");for(let i=0;i<16;i++)for(let n=0;n<4;n++)t.fillStyle=(i+n)%2?"#111":"#f4f4f4",t.fillRect(i*8,n*8,8,8);let e=ci(s);return e.magFilter=Ue,e}function Ar(s="rgba(0,0,0,0.75)",t="rgba(0,0,0,0)",e=128){let i="radial"+s+t+e;if(Me.has(i))return Me.get(i);let n=gi(e),r=n.getContext("2d"),a=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);a.addColorStop(0,s),a.addColorStop(1,t),r.fillStyle=a,r.fillRect(0,0,e,e);let o=ci(n);return o.wrapS=o.wrapT=vi,Me.set(i,o),o}function Zp(){if(Me.has("smoke"))return Me.get("smoke");let s=128,t=gi(s),e=t.getContext("2d"),i=jc(s,77,4),n=e.createImageData(s,s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=Math.hypot(o-s/2,a-s/2)/(s/2),c=Math.max(0,1-l)**1.6*(.55+i[a*s+o]*.9),h=(a*s+o)*4;n.data[h]=n.data[h+1]=n.data[h+2]=255,n.data[h+3]=Math.min(255,c*255)}e.putImageData(n,0,0);let r=ci(t);return r.wrapS=r.wrapT=vi,Me.set("smoke",r),r}function $p(){if(Me.has("carbon"))return Me.get("carbon");let s=gi(64),t=s.getContext("2d");for(let i=0;i<8;i++)for(let n=0;n<8;n++){let r=t.createLinearGradient(n*8,i*8,n*8+8,i*8+8),a=(n+i)%2;r.addColorStop(0,a?"#2a2d31":"#16181b"),r.addColorStop(1,a?"#141619":"#25282c"),t.fillStyle=r,t.fillRect(n*8,i*8,8,8)}let e=ci(s,{repeat:8});return Me.set("carbon",e),e}var Qc=[["VELOCE","#ff3b2f","#ffffff"],["ORBIT FUEL","#ffd23f","#111418"],["NORDTYRE","#111418","#ffffff"],["HELIX","#2f6bff","#ffffff"],["APEX TIMING","#ffffff","#111418"],["KESTREL","#38e07b","#0b1410"],["LUMEN","#6a2bd6","#ffffff"]];function ih(s){let t="ad"+s;if(Me.has(t))return Me.get(t);let[e,i,n]=Qc[s%Qc.length],r=gi(512,64),a=r.getContext("2d");a.fillStyle=i,a.fillRect(0,0,512,64),a.fillStyle=n,a.font="900 44px Bahnschrift, Arial Narrow, Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,128,34,230),a.fillText(e,384,34,230);let o=ci(r);return Me.set(t,o),o}function Jp(s=3){let t="windows"+s;if(Me.has(t))return Me.get(t);let e=gi(256,512),i=e.getContext("2d"),n=fo(s);i.fillStyle="#0d1116",i.fillRect(0,0,256,512);for(let a=8;a<512;a+=20)for(let o=8;o<256;o+=16){let l=n();i.fillStyle=l>.62?`hsl(${35+n()*20},${60+n()*30}%,${55+n()*25}%)`:l>.5?"#2d3b4f":"#161c24",i.fillRect(o,a,10,12)}let r=ci(e);return Me.set(t,r),r}function Kp(s){let t=gi(128,160),e=t.getContext("2d");return e.fillStyle="#f4f4f0",e.fillRect(0,0,128,160),e.strokeStyle="#111",e.lineWidth=8,e.strokeRect(4,4,120,152),e.fillStyle="#111",e.font="900 64px Bahnschrift, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,64,84,110),ci(t)}function jp(){if(Me.has("crowd"))return Me.get("crowd");let s=gi(512,128),t=s.getContext("2d"),e=fo(5);t.fillStyle="#1b1f26",t.fillRect(0,0,512,128);for(let n=0;n<128;n+=9)for(let r=0;r<512;r+=6)t.fillStyle=`hsl(${Math.floor(e()*360)},${30+e()*50}%,${35+e()*40}%)`,t.fillRect(r+e()*2,n+e()*2,4,5),t.fillStyle=`hsl(25,${30+e()*30}%,${55+e()*25}%)`,t.fillRect(r+1+e()*2,n-2+e(),2.5,2.5);let i=ci(s);return Me.set("crowd",i),i}function Qp(){if(Me.has("waterN"))return Me.get("waterN");let s=256,t=jc(s,91,5),e=ci(Gp(t,s,6),{srgb:!1});return Me.set("waterN",e),e}function tm(){if(Me.has("fence"))return Me.get("fence");let s=gi(64),t=s.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(200,205,210,0.9)",t.lineWidth=1.5,t.beginPath();for(let i=-64;i<128;i+=16)t.moveTo(i,0),t.lineTo(i+64,64),t.moveTo(i+64,0),t.lineTo(i,64);t.stroke();let e=ci(s,{repeat:1});return Me.set("fence",e),e}function em(s,t,e,i){let a=gi(1024,512),o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,1024,512),o.fillStyle=t;let l=512*.5;o.fillRect(0,l-34,1024,22),o.fillRect(0,l+12,1024,22);let c=(f,p)=>{o.beginPath(),o.moveTo(1024*.12,f),o.lineTo(1024*.78,f),o.lineTo(1024*.9,f+p*46),o.lineTo(1024*.2,f+p*46),o.closePath(),o.fill()};c(512*.86,-1),c(512*.14,1);let h=(f,p,x)=>{o.save(),o.translate(1024*.47,f),o.scale(p?-1:1,x?-1:1),o.fillStyle="#f7f7f4",o.beginPath(),o.ellipse(0,0,70,58,0,0,Math.PI*2),o.fill(),o.lineWidth=6,o.strokeStyle=t,o.stroke(),o.fillStyle="#111418",o.font="900 84px Bahnschrift, Arial Narrow, Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(e),0,6,120),o.restore(),o.save(),o.translate(1024*.25,f),o.scale(p?-1:1,x?-1:1),o.fillStyle=t==="#ffffff"||t==="#e8ecef"?"#111418":"#ffffff",o.font="800 34px Bahnschrift, Arial Narrow, Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.globalAlpha=.9,o.fillText("ORBIT FUEL",0,0,180),o.restore()};h(512*.72,!0,!1),h(512*.28,!1,!0);let u=o.createLinearGradient(0,0,1024*.25,0);u.addColorStop(0,"rgba(0,0,0,0.22)"),u.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=u,o.fillRect(0,0,1024*.25,512);let d=ci(a,{repeat:1});return d.wrapS=d.wrapT=vi,d}function im(){let s=gi(1024,512),t=s.getContext("2d"),e=fo(8);t.fillStyle="#000",t.fillRect(0,0,1024,512);for(let i=0;i<1600;i++){let n=e()**3;t.fillStyle=`rgba(255,255,255,${.2+n*.8})`,t.fillRect(e()*1024,e()*512,1+(n>.9?1:0),1)}return ci(s)}var nM={low:{shadow:0,pr:.85,msaa:0,bloom:!1,bloomDiv:4,fxaa:!0,ao:!1,soft:!1},medium:{shadow:1024,pr:1,msaa:0,bloom:!0,bloomDiv:4,fxaa:!0,ao:!1,soft:!1},high:{shadow:2048,pr:1,msaa:4,bloom:!0,bloomDiv:2,fxaa:!1,ao:!1,soft:!1},ultra:{shadow:4096,pr:1.5,msaa:4,bloom:!0,bloomDiv:2,fxaa:!1,ao:!0,soft:!0}},sM={uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uVignette:{value:.3},uTime:{value:0},uTint:{value:new U(1,1,1)},uBlur:{value:1},uFlash:{value:0},uFlashColor:{value:new U(1,.2,.1)},uExposure:{value:1},uContrast:{value:1.06},uSaturation:{value:1.08}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uSpeed; uniform float uVignette; uniform float uTime; uniform vec3 uTint; uniform float uBlur;
    uniform float uFlash; uniform vec3 uFlashColor; uniform float uExposure; uniform float uContrast; uniform float uSaturation;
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
      }
      vec3 rgb = col.rgb * uTint;
      rgb = mix(rgb, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
      rgb = aces(rgb);
      float l = dot(rgb, vec3(0.2126, 0.7152, 0.0722));
      rgb = max(mix(vec3(l), rgb, uSaturation), 0.0);
      // contrast is applied in display space, where mid grey sits at 0.5
      rgb = toSRGB(rgb);
      rgb = clamp((rgb - 0.5) * uContrast + 0.5, 0.0, 1.0);
      rgb *= 1.0 - uVignette * smoothstep(0.35, 0.95, r);
      rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * (1.5 / 255.0);
      gl_FragColor = vec4(rgb, 1.0);
    }`},nh=class{constructor(t,e){this.cfg=e,this.qualityName=Hp(e.quality,e.gpu);let i=this.q=nM[this.qualityName],n=this.renderer=new Nc({canvas:t,antialias:!1,powerPreference:"high-performance",stencil:!1});this.basePR=Math.min(window.devicePixelRatio||1,i.pr)*(e.resolution||1),this.scale=1,this.dyn={ema:16.7,slow:0,fast:0,cool:2},n.setPixelRatio(this.basePR),n.outputColorSpace=ti,n.toneMapping=Wa;let r=Qn[e.time]||Qn.golden,a=mi[e.weather]||mi.dry;this.time=r,this.weather=a,this.night=r.id==="night",this.exposure=r.exposure*(a.cloud>.7?1.15:1),n.toneMappingExposure=this.exposure,n.shadowMap.enabled=i.shadow>0&&e.shadows!==!1,n.shadowMap.type=i.soft?Vl:ys;let o=this.scene=new gs,l=new U,c=In.degToRad(90-r.sunElevation),h=In.degToRad(r.sunAzimuth);l.setFromSphericalCoords(1,c,h),this.sunDir=l;let u=a.cloud,d;if(this.night){d=new kt(725024),o.background=new kt(329745);let M=new At(new pr(9e3,32,16),new We({map:im(),side:qe,fog:!1,color:u>.7?2236962:16777215}));o.add(M);let _=new At(new pr(120,24,16),new We({color:15265013,fog:!1}));_.position.set(-3e3,2600,4200),o.add(_)}else{let M=new Er;M.scale.setScalar(2e4);let _=M.material.uniforms;_.turbidity.value=2.2+u*12,_.rayleigh.value=u>.7?.6:r.id==="golden"?2.4:1.4,_.mieCoefficient.value=.0022+u*.02,_.mieDirectionalG.value=.93-u*.15,_.sunPosition.value.copy(l),_.cloudCoverage&&(_.cloudCoverage.value=.2+u*.75,_.cloudDensity&&(_.cloudDensity.value=.4+u*.5));let w=M.material.clone();w.uniforms={..._,uSkyGain:{value:r.id==="golden"?.6:.38}},w.fragmentShader=`uniform float uSkyGain;
`+w.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( texColor * uSkyGain, 1.0 );"),M.material=w,this.sky=M;let b=new ws(512,{type:Oe}),y=new gs;y.add(M);let S=new Zn(1,3e4,b);this.bakeSky=()=>S.update(n,y),this.bakeSky(),o.background=b.texture,d=u>.7?new kt(9213340):r.id==="golden"?new kt(14070927):r.id==="morning"?new kt(12832211):new kt(12110552)}this.fogColor=d;let f=u>.9?.0019:u>.7?.0011:this.night?9e-4:45e-5;o.fog=new ha(d,f);let p=r.id==="golden"?16761994:r.id==="morning"?16769732:16774374,x=this.sun=new ka(this.night?10466559:p,this.night?.35:(r.id==="noon"?3.2:3)*(1-u*.6));if(x.position.copy(l.y>.05?l:new U(-.4,.8,.45)).multiplyScalar(400),x.castShadow=n.shadowMap.enabled&&!this.night,x.castShadow){x.shadow.mapSize.set(i.shadow,i.shadow);let M=i.shadow>=4096?110:85;Object.assign(x.shadow.camera,{left:-M,right:M,top:M,bottom:-M,near:10,far:900}),x.shadow.bias=-25e-5,x.shadow.normalBias=.035,x.shadow.radius=3}o.add(x,x.target);let m=this.hemi=new Ua(this.night?1713216:u>.7?12108492:r.id==="golden"?13227248:12375807,this.night?658448:4871224,this.night?.35:.85+u*.5);o.add(m);let g=new yr(n),v=new gs;if(this.sky){let M=new Er;M.scale.setScalar(1e3),M.material.uniforms=this.sky.material.uniforms,v.add(M);let _=new At(new An(900,32),new We({color:3949622}));_.rotation.x=-Math.PI/2,_.position.y=-5,v.add(_)}else{v.background=new kt(659228);for(let M=0;M<10;M++){let _=new At(new Xe(60,12),new We({color:16767392,side:ke})),w=M/10*Math.PI*2;_.position.set(Math.cos(w)*200,60,Math.sin(w)*200),_.lookAt(0,0,0),v.add(_)}}if(this.envMap=g.fromScene(v,.02).texture,o.environment=this.envMap,o.environmentIntensity=this.night?.35:1,g.dispose(),this.lampLights=[],this.night)for(let M=0;M<(i.shadow>=2048?6:4);M++){let _=new za(16766624,this.night?320:0,40,1.7);o.add(_),this.lampLights.push(_)}if(this.composer=null,e.post!==!1){let M=n.getDrawingBufferSize(new et),_=new Le(M.x,M.y,{type:Oe,samples:i.msaa}),w=this.composer=new Yc(n,_);if(this.renderPass=new Zc(o,null),w.addPass(this.renderPass),n.toneMapping=Ui,i.bloom&&e.bloom!==!1){let y=this.bloom=new Tr(new et(M.x/i.bloomDiv,M.y/i.bloomDiv),this.night?.42:.1,this.night?.45:.3,this.night?.82:5),S=y.materialHighPassFilter;S.fragmentShader=S.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );","vec4 texel = texture2D( tDiffuse, vUv ); float mx = max(max(texel.r, texel.g), texel.b); if (!(mx < 65000.0)) texel.rgb = vec3(0.0); else if (mx > 12.0) texel.rgb *= 12.0 / mx;"),S.needsUpdate=!0;let A=i.bloomDiv/2,R=y.setSize.bind(y);y.setSize=(D,F)=>R(Math.max(64,Math.round(D/A)),Math.max(64,Math.round(F/A))),w.addPass(y)}this.grade=new As(sM),this.grade.uniforms.uBlur.value=e.motionBlur?1:0,this.grade.uniforms.uExposure.value=this.exposure;let b=r.id==="golden"?[1.05,.98,.9]:this.night?[.92,.96,1.08]:u>.7?[.96,.99,1.02]:[1,1,1];this.grade.uniforms.uTint.value.set(...b),w.addPass(this.grade),i.fxaa&&(this.fxaa=new As(zp),w.addPass(this.fxaa)),n.outputColorSpace=ps}}setScale(t){this.scale=t;let e=this.basePR*t;this.renderer.setPixelRatio(e),this.composer?(this.composer.setPixelRatio(e),this.composer.setSize(this.w,this.h),this.updateFxaa()):this.renderer.setSize(this.w,this.h,!1)}updateFxaa(){if(!this.fxaa)return;let t=this.renderer.getDrawingBufferSize(new et);this.fxaa.uniforms.resolution.value.set(1/t.x,1/t.y)}adapt(t,e=!0){let i=this.dyn;!e||!(t>0)||t>250||(i.ema+=(t-i.ema)*.08,i.cool-=t/1e3,!(i.cool>0)&&(i.ema>19.5?i.slow+=t/1e3:i.slow=0,i.ema<14.5?i.fast+=t/1e3:i.fast=0,i.slow>.6&&this.scale>.5?(this.setScale(Math.max(.5,this.scale*(i.ema>30?.8:.9))),i.slow=0,i.cool=1.2):i.slow>2&&this.scale<=.5&&i.ema>26&&this.ao&&this.ao.enabled?(this.ao.enabled=!1,this.downgraded="ao",this.setScale(.7),i.slow=0,i.cool=2):i.fast>3&&this.scale<1&&(this.setScale(Math.min(1,this.scale*1.08)),i.fast=0,i.cool=2)))}resize(t,e,i){this.w=t,this.h=e,this.renderer.setSize(t,e,!1),this.composer&&(this.composer.setSize(t,e),this.updateFxaa()),i.aspect=t/e,i.updateProjectionMatrix()}followShadow(t){if(!this.sun.castShadow)return;let e=this.sunDir.y>.05?this.sunDir:new U(-.4,.8,.45),i=this.sun.shadow.camera.right*2,n=i/this.sun.shadow.mapSize.x,r=Math.round(t.x/n)*n,a=Math.round(t.z/n)*n;this.sun.target.position.set(r,t.y,a),this.sun.position.set(r+e.x*400,t.y+e.y*400,a+e.z*400),this.sun.target.updateMatrixWorld()}placeLamps(t,e){if(!this.lampLights.length||!t||!t.length)return;let i=t.map(n=>[n.distanceToSquared(e),n]).sort((n,r)=>n[0]-r[0]);this.lampLights.forEach((n,r)=>{i[r]&&n.position.copy(i[r][1])})}ensureAO(t){if(!this.q.ao||this.ao||!this.composer||this.cfg.ao===!1)return;let e=this.renderer.getDrawingBufferSize(new et),i=this.ao=new uo(this.scene,t,e.x,e.y,void 0,{radius:.6,distanceExponent:1.4,thickness:1.2,scale:1,samples:12,distanceFallOff:1},{lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});i.blendIntensity=.85,this.composer.insertPass(i,1),this.composer.setSize(this.w,this.h)}render(t,e={}){if(this.composer){this.ensureAO(t),this.renderPass.camera=t,this.ao&&(this.ao.camera=t);let i=this.grade.uniforms;i.uSpeed.value=e.speed||0,i.uTime.value=(i.uTime.value+.37)%100,i.uFlash.value=e.flash||0,this.composer.render()}else this.renderer.render(this.scene,t)}};function sm(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ge;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=nm(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function nm(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new be(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}function po(s,t=new Set,{minCount:e=2}={}){s.updateMatrixWorld(!0);let i=new se().copy(s.matrixWorld).invert(),n=new Map,r=l=>{if(!t.has(l)){if(l!==s&&l.isMesh&&!l.isInstancedMesh&&!l.isSkinnedMesh&&!Array.isArray(l.material)&&l.visible&&l.geometry&&!l.morphTargetInfluences){let c=l.geometry,h=Object.keys(c.attributes).sort().join(","),u=`${l.material.uuid}|${l.castShadow}|${l.receiveShadow}|${l.renderOrder}|${h}`;n.has(u)||n.set(u,[]),n.get(u).push(l)}for(let c of l.children.slice())r(c)}};r(s);let a=0;for(let l of n.values()){if(l.length<e)continue;let c=l.map(f=>{let p=f.geometry.clone();if(!p.index){let x=p.attributes.position.count;p.setIndex(Array.from({length:x},(m,g)=>g))}for(let x of Object.keys(p.attributes))p.attributes[x].isInterleavedBufferAttribute&&p.setAttribute(x,p.attributes[x].clone());return p.applyMatrix4(new se().multiplyMatrices(i,f.matrixWorld)),p.morphAttributes={},p}),h=sm(c,!1);if(c.forEach(f=>f.dispose()),!h)continue;let u=l[0],d=new At(h,u.material);d.castShadow=u.castShadow,d.receiveShadow=u.receiveShadow,d.renderOrder=u.renderOrder,d.name="merged",s.add(d);for(let f of l)f.parent.remove(f);a+=l.length}let o=l=>{for(let c of l.children.slice())o(c),c.type==="Group"&&c.children.length===0&&!t.has(c)&&l.remove(c)};return o(s),a}var od=(s,t,e)=>{let i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)};function rm(s,t){let e=[],i=-1,n=0;for(;n<s&&t(n);)n++;if(n===s)return[[0,s]];for(let r=1;r<=s;r++){let a=(n+r)%s,o=r<s&&t(a);o&&i<0&&(i=r),!o&&i>=0&&(e.push([(n+i)%s,r-i]),i=-1)}return e}function Rr(s,t,e,i,n,{vScale:r=4,closed:a=!1}={}){let o=s.N,l=e+1,c=new Float32Array(l*(i+1)*3),h=new Float32Array(l*(i+1)*2),u=new Float32Array(l*(i+1)*3),d=0;for(let m=0;m<l;m++){let g=(t+m)%o;for(let v=0;v<=i;v++){let M=n(g,v/i,m);c[d*3]=s.px[g]+s.nx[g]*M.lat,c[d*3+1]=s.py[g]+(M.dy||0),c[d*3+2]=s.pz[g]+s.nz[g]*M.lat,h[d*2]=M.u??v/i,h[d*2+1]=(t+m)*s.ds/r;let _=M.shade??1;u[d*3]=u[d*3+1]=u[d*3+2]=_,d++}}let f=[];for(let m=0;m<e;m++)for(let g=0;g<i;g++){let v=m*(i+1)+g,M=v+1,_=v+i+1,w=_+1;f.push(v,M,_,M,w,_)}if(n.flat&&f.length){let m=v=>[c[v*3],c[v*3+1],c[v*3+2]],g=0;for(let v=0;v<f.length;v+=3*Math.max(1,Math.floor(f.length/300))){let M=m(f[v]),_=m(f[v+1]),w=m(f[v+2]),b=_[0]-M[0],y=_[2]-M[2],S=w[0]-M[0],A=w[2]-M[2];g+=y*S-b*A}if(g<0)for(let v=0;v<f.length;v+=3){let M=f[v+1];f[v+1]=f[v+2],f[v+2]=M}}let p=new ge;p.setAttribute("position",new be(c,3)),p.setAttribute("uv",new be(h,2)),p.setAttribute("color",new be(u,3)),p.setIndex(f),p.computeVertexNormals();let x=p.getAttribute("normal");if(n.flat)for(let m=0;m<x.count;m++)x.getY(m)<0&&x.setXYZ(m,-x.getX(m),-x.getY(m),-x.getZ(m));return p}function es(s,t,e,i,n,r){return n.flat=!0,Rr(s,t,e,i,n,r)}function am(s,t,e){let{theme:i,night:n,wet:r,quality:a}=e,o=a==="high"||a==="ultra",l=a==="ultra",c=t.N,h=t.halfW,u=t.ds,d=new Re;s.add(d);let f={root:d,marshals:[],lamps:[],startLights:null,update:null},p=t.bounds,x=i==="coast",m=i==="city",g=i==="forest",v=p.minX-140,M=(st,at)=>{let bt=t.terrainHeight(st,at);if(x&&(bt-=od(v+80,v-160,st)*14),m){let It=t.globalNearest(st,at,2);bt=(It.i>=0?t.py[It.i]:0)-.08,at<p.minZ-90&&(bt-=od(p.minZ-90,p.minZ-140,at)*6)}return bt},_=p.size+1600,w=l?360:o?280:180,b=new Xe(_,_,w,w);b.rotateX(-Math.PI/2),b.translate(p.cx,0,p.cz);let y=b.getAttribute("position"),S=new Float32Array(y.count*3);for(let st=0;st<y.count;st++){let at=y.getX(st),bt=y.getZ(st),It=M(at,bt);y.setY(st,It);let Ot=.82+Math.sin(at*.013+Math.cos(bt*.011)*2)*.1+Math.sin(at*.051-bt*.043)*.05,O=Ot,re=Ot,Xt=Ot;if(x&&It<.6&&at<p.minX){let Zt=od(.6,-1.2,It);O=Ot+Zt*.9,re=Ot+Zt*.55,Xt=Ot+Zt*.2}g&&(O*=.85,Xt*=.9),S[st*3]=O,S[st*3+1]=re,S[st*3+2]=Xt}b.setAttribute("color",new be(S,3)),b.computeVertexNormals();let A=m?eh():Wp(),R=_/(m?10:7),D=new Jt({map:A.map.clone(),normalMap:A.normalMap.clone(),roughnessMap:A.roughnessMap.clone(),vertexColors:!0,roughness:r?.7:1,color:m?7106678:16777215,normalScale:new et(.8,.8)});for(let st of[D.map,D.normalMap,D.roughnessMap])st.repeat.set(R,R),st.needsUpdate=!0;let F=new At(b,D);if(F.receiveShadow=!0,d.add(F),x||m){let st=Qp();st.repeat.set(60,60);let at=new un({color:m?727586:1922915,roughness:.06,metalness:.1,normalMap:st,normalScale:new et(.35,.35),envMapIntensity:1.2,clearcoat:.5}),bt=new At(new Xe(_*2,_*2),at);bt.rotation.x=-Math.PI/2,bt.position.set(p.cx,x?-2.2:-3.5,p.cz),d.add(bt),f.water=st}let G=Vp(),P=new Jt({map:G.map,normalMap:G.normalMap,roughnessMap:G.roughnessMap,vertexColors:!0,roughness:r?.32:1,metalness:0,envMapIntensity:r?1.6:.6,normalScale:new et(.45,.45),polygonOffset:!0,polygonOffsetFactor:-1}),C=new Float32Array(c);if(t.corners)for(let st of t.corners)for(let at=0;at<60;at++)C[t.wrap(st.entry-at)]=Math.max(C[t.wrap(st.entry-at)],1-at/60);let k=es(t,0,c,10,(st,at)=>{let bt=-h+at*2*h,It=bt-t.lineOff[st],Ot=Math.exp(-(It*It)/1.6)*(.22+C[st]*.18)+Math.exp(-((Math.abs(bt)-h)**2)/.3)*.08;return{lat:bt,u:bt/4,shade:1-Ot}}),V=new At(k,P);V.receiveShadow=!0,d.add(V);let B=new Jt({color:15329764,roughness:r?.35:.65,polygonOffset:!0,polygonOffsetFactor:-3});for(let st of[1,-1]){let at=es(t,0,c,1,(It,Ot)=>({lat:st*(h-.05-Ot*.22),dy:.003})),bt=new At(at,B);bt.receiveShadow=!0,d.add(bt)}let W=qp(),J=new Jt({map:W,roughness:r?.3:.55,polygonOffset:!0,polygonOffsetFactor:-2});for(let st of[1,-1]){let at=st>0?t.kerbL:t.kerbR;for(let[bt,It]of rm(c,Ot=>at[Ot])){let Ot=es(t,bt,It,4,(re,Xt,Zt)=>{let mt=Math.min(1,Math.min(Zt,It-Zt)/2);return{lat:st*(h+Xt*1.3),dy:.004+Math.sin(Xt*Math.PI*.9)*.05*mt,u:Xt}},{vScale:4}),O=new At(Ot,J);O.receiveShadow=!0,O.castShadow=!1,d.add(O)}}let ft=new Jt({map:G.map,normalMap:G.normalMap,color:12171700,roughness:r?.4:.95,polygonOffset:!0,polygonOffsetFactor:-1});for(let st of[1,-1]){let at=st>0?t.kerbL:t.kerbR,bt=st>0?t.runL:t.runR,It=st>0?t.barL:t.barR,Ot=es(t,0,c,2,(re,Xt)=>{let Zt=h+(at[re]?1.3:0),mt=bt[re]===fe.RUNOFF?Math.max(Zt+.4,It[re]-.2):h+1.8;return{lat:st*(Zt+Xt*(mt-Zt)),dy:-.004,u:Xt*(mt-Zt)/4}}),O=new At(Ot,ft);O.receiveShadow=!0,d.add(O)}let Lt=Xp(),Y=new Jt({map:Lt.map,normalMap:Lt.normalMap,roughness:1,color:14273974,polygonOffset:!0,polygonOffsetFactor:-1});for(let st of[1,-1]){let at=st>0?t.runL:t.runR,bt=st>0?t.barL:t.barR;for(let[It,Ot]of rm(c,O=>at[O]===fe.GRAVEL)){let O=es(t,It,Ot,3,(Xt,Zt)=>{let mt=h+1.8,pe=Math.max(mt+1,bt[Xt]-1.2);return{lat:st*(mt+Zt*(pe-mt)),dy:-.02,u:Zt*(pe-mt)/4}}),re=new At(O,Y);re.receiveShadow=!0,d.add(re)}}let pt=Yp(),_t=new Xe(t.width,1.2);_t.rotateX(-Math.PI/2),pt.repeat.set(1,1);let Pt=new At(_t,new Jt({map:pt,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4})),ct=t.pointAt(0);Pt.position.set(ct.x,ct.y+.006,ct.z),Pt.rotation.y=ct.heading,Pt.receiveShadow=!0,d.add(Pt);for(let st=0;st<12;st++){let at=-10-st*8,bt=(st%2===0?1:-1)*h*.38,It=es(t,t.wrap(Math.round(t.wrapS(at+2.5)/u)),1,1,(Ot,O)=>({lat:bt-1.1+O*2.2,dy:.005}));d.add(new At(It,B))}let gt=t.pit,jt=t.wrap(Math.round(t.wrapS(gt.entry)/u)),dt=Math.round((gt.exit-gt.entry)/u),wt=es(t,jt,dt,3,(st,at,bt)=>{let It=gt.entry+bt*u,Ot=Math.min(1,Math.min(It-gt.entry,gt.exit-It)/70),O=h+1.8+(Math.abs(gt.offset)+3.5-h-1.8)*Ot;return{lat:-(h+1.8+at*(O-h-1.8)),dy:-.003,u:at*3}});d.add(new At(wt,ft));let qt=new Jt({map:eh().map,color:14146012,roughness:.85}),j=t.wrap(Math.round(t.wrapS(gt.wallFrom)/u)),lt=Math.round((gt.wallTo-gt.wallFrom)/u),nt=Rr(t,j,lt,3,(st,at)=>{let It=[[gt.wallLat,-.1],[gt.wallLat,1.05],[gt.wallLat-.45,1.05],[gt.wallLat-.45,-.1]][Math.round(at*3)];return{lat:It[0],dy:It[1],u:at}}),ht=new At(nt,qt);ht.castShadow=!0,ht.receiveShadow=!0,d.add(ht);let ut=new Jt({color:16765503,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3});for(let st=0;st<12;st++){let at=gt.boxStart+st*gt.boxGap,bt=es(t,t.wrap(Math.round(t.wrapS(at-2.5)/u)),3,1,(It,Ot)=>({lat:gt.offset-1.4+Ot*.15,dy:.004}));d.add(new At(bt,ut))}return aM(d,t,n),oM(d,t,i,o),f.startLights=lM(d,t),cM(d,t),f.marshals=hM(d,t),uM(d,t),m?fM(d,t,M,o,n):dM(d,t,M,g,a),(n||m)&&(f.lamps=pM(d,t,n)),m||mM(d,t,g),f.update=st=>{f.water&&(f.water.offset.x=st*.004,f.water.offset.y=st*.0025)},f.heightFn=M,po(d),f}function rM(s,t,e,i=0){let n=s.pointAt(t,e);return{x:n.x,y:n.y+i,z:n.z,heading:n.heading}}function Rs(s,t,e,i,n=0,r=0){let a=rM(t,e,i,n);return s.position.set(a.x,a.y,a.z),s.rotation.y=a.heading+r,s}function aM(s,t,e){let i=t.halfW,n=t.pit,r=300,a=16,o=9,l=new Re,c=new Jt({color:15330286,roughness:.6,metalness:.1}),h=new un({color:989732,roughness:.05,metalness:.3,envMapIntensity:1.5}),u=new Jt({color:1777444,emissive:16773852,emissiveIntensity:e?.9:.25,roughness:.8}),d=new At(new de(a,o,r),c);d.position.set(-a/2,o/2,0),d.castShadow=!0,d.receiveShadow=!0,l.add(d);let f=new At(new de(a*.9,3,r),h);f.position.set(-a*.45+.3,o+1.5,0),l.add(f);let p=new At(new de(a+4,.4,r+4),c);p.position.set(-a/2+1,o+3.2,0),p.castShadow=!0,l.add(p);for(let x=0;x<16;x++){let m=new At(new Xe(14,5.5),u);m.position.set(.02,2.75,-r/2+10+x*18.5),m.rotation.y=Math.PI/2,l.add(m)}Rs(l,t,(n.entry+n.exit)/2+10,-(i+16.5),-.05,0),s.add(l)}function oM(s,t,e,i){let n=t.N,r=t.halfW,a=eh(),o=new Jt({color:11844031,metalness:.6,roughness:.55}),l=new Jt({map:a.map,normalMap:a.normalMap,color:e==="city"?14935008:13619924,roughness:.9}),c=tm();c.repeat.set(1,1);let h=new Jt({map:c,alphaTest:.4,transparent:!1,side:ke,metalness:.6,roughness:.5});for(let u of[1,-1]){let d=u>0?t.barL:t.barR,f=u>0?t.runL:t.runR,p=g=>t.barrierFace(g,u,!0),x=g=>p(g)+u*(e!=="city"&&f[g]===fe.GRAVEL?.72:.06);if(e==="city"){let g=Rr(t,0,n,3,(_,w)=>{let b=p(_),S=[[b,-.2],[b,1.1],[b+u*.45,1.1],[b+u*.45,-.2]][Math.round(w*3)];return{lat:S[0],dy:S[1],u:w}},{vScale:6}),v=new At(g,l);v.castShadow=!0,v.receiveShadow=!0,s.add(v);let M=Rr(t,0,n,1,(_,w)=>({lat:p(_)+u*.2,dy:1.1+w*3.2,u:w*3.2/1.2}),{vScale:1.2});s.add(new At(M,h))}else{for(let F of[.45,.75]){let G=Rr(t,0,n,1,(C,N)=>({lat:x(C),dy:F-.15+N*.3,u:N}),{vScale:4}),P=new At(G,o);P.castShadow=!0,P.receiveShadow=!0,P.material.side=ke,s.add(P)}let g=new Tn(new de(.12,1,.12),o,Math.ceil(n/2)),v=new se,M=0;for(let F=0;F<n;F+=2){let G=x(F)+u*.15;v.makeTranslation(t.px[F]+t.nx[F]*G,t.py[F]+.4,t.pz[F]+t.nz[F]*G),g.setMatrixAt(M++,v)}g.count=M,g.castShadow=i,s.add(g);let _=new wi(.33,.33,.26,12),w=new Jt({color:1579291,roughness:.9}),b=new Jt({color:15921904,roughness:.6}),y=n*3,S=new Tn(_,w,y),A=0;for(let F=0;F<n;F++)if(!(f[F]!==fe.GRAVEL||F%1))for(let G=0;G<3&&A<y;G++){let P=p(F)+u*.34;v.makeTranslation(t.px[F]+t.nx[F]*P,t.py[F]+.13+G*.26,t.pz[F]+t.nz[F]*P),S.setMatrixAt(A++,v)}S.count=A,S.castShadow=i,S.receiveShadow=!0,s.add(S);let R=Rr(t,0,n,1,(F,G)=>({lat:p(F)+u*.015,dy:f[F]===fe.GRAVEL?.05+G*.75:0+G*.001,u:G}),{vScale:4}),D=new At(R,b);D.material.side=ke,s.add(D)}let m=new Xe(7.6,.95);for(let g of t.straights||[])for(let v=g.from+30;v<g.from+g.len-30;v+=9){let M=t.wrap(Math.round(t.wrapS(v)/t.ds));if(u<0&&t.pitWall[M])continue;let _=Math.floor(v/9)%Qc.length,w=new At(m,new Jt({map:ih(_),roughness:.55,emissive:16777215,emissiveMap:ih(_),emissiveIntensity:.06})),b=p(M)+u*.03;Rs(w,t,v,b,e==="city"?.55:.6,u>0?-Math.PI/2:Math.PI/2),s.add(w)}}}function lM(s,t){let e=t.halfW,i=new Re,n=new Jt({color:2764598,metalness:.7,roughness:.4}),r=t.width+6;for(let h of[r/2,-r/2]){let u=new At(new de(.6,8,.6),n);u.position.set(h,4,0),u.castShadow=!0,i.add(u)}let a=new At(new de(r,1.4,.8),n);a.position.set(0,7.6,0),a.castShadow=!0,i.add(a);let o=new At(new Xe(r-1,1.1),new Jt({map:ih(4),roughness:.5}));o.position.set(0,7.6,-.42),o.rotation.y=Math.PI,i.add(o);let l=[],c=new Jt({color:723982,roughness:.6});for(let h=0;h<5;h++){let u=new At(new de(.7,1.6,.4),c),d=(h-2)*1;u.position.set(d,6.1,-.2),i.add(u);let f=new Jt({color:2228224,emissive:16718346,emissiveIntensity:0,roughness:.3});for(let p of[6.5,5.8]){let x=new At(new An(.22,20),f);x.position.set(d,p,-.41),x.rotation.y=Math.PI,i.add(x)}l.push(f)}return Rs(i,t,0,0,0,0),s.add(i),l}function cM(s,t){let e=jp(),i=new Jt({map:e,roughness:.9}),n=new Jt({color:10134445,metalness:.4,roughness:.6}),r=new Jt({color:15922165,roughness:.5,metalness:.2});for(let a of[-130,-45,40,125]){let o=t.wrap(Math.round(t.wrapS(a)/t.ds)),l=t.barL[o]+5,c=new Re,h=70,u=10;for(let p=0;p<u;p++){let x=new At(new de(1.4,.7,h),i);x.position.set(p*1.2+.7,.35+p*.7,0),x.castShadow=!0,x.receiveShadow=!0,c.add(x)}let d=new At(new de(.4,u*.7+4,h),n);d.position.set(u*1.2+1,(u*.7+4)/2,0),d.castShadow=!0,c.add(d);let f=new At(new de(u*1.2+4,.25,h+2),r);f.position.set(u*1.2/2,u*.7+4,0),f.rotation.z=-.08,f.castShadow=!0,c.add(f);for(let p of[-h/2,0,h/2]){let x=new At(new de(.3,u*.7+4,.3),n);x.position.set(.2,(u*.7+4)/2,p),c.add(x)}Rs(c,t,a,l,0,0),s.add(c)}}function hM(s,t){let e=[],i=new Jt({color:15790316,roughness:.8}),n=t.length;for(let r=140;r<n-60;r+=260){let a=t.wrap(Math.round(r/t.ds)),o=t.curv[a]>0?-1:1,l=o>0?t.barL[a]:t.barR[a],c=new Re,h=new At(new de(1.6,2.2,1.6),i);h.position.y=1.1,h.castShadow=!0,c.add(h);let u=new Jt({color:1118481,emissive:65382,emissiveIntensity:0,roughness:.4}),d=new At(new Xe(1.1,.7),u);d.position.set(-o*.81,1.6,0),d.rotation.y=-o*Math.PI/2,c.add(d),Rs(c,t,r,o*(l+2.2),0,0),s.add(c),e.push({s:r,mat:u})}return e}function uM(s,t){let e=new Jt({color:7830400,metalness:.6,roughness:.5});for(let i of t.corners||[]){if(i.straightBefore<200)continue;let n=i.dir==="L"?-1:1;for(let r of[150,100,50]){let a=i.entryS-r,o=t.wrap(Math.round(t.wrapS(a)/t.ds)),l=n>0?t.barL[o]:t.barR[o],c=new Re,h=new At(new Xe(.9,1.1),new Jt({map:Kp(String(r)),roughness:.6}));h.position.y=1.25,h.rotation.y=Math.PI,c.add(h);let u=new At(new de(.08,.7,.08),e);u.position.y=.35,c.add(u),Rs(c,t,a,n*Math.min(l-.6,t.halfW+4),0,0),s.add(c)}}}function dM(s,t,e,i,n){let r=n==="ultra"?i?4200:1600:n==="high"?i?2800:1100:i?1300:500,a=t.bounds,o=new wi(.16,.26,1,6);o.translate(0,.5,0);let l=i?new Ma(1,1,9,3):new Ia(1,1);i&&l.translate(0,.5,0);let c=l.getAttribute("position");for(let S=0;S<c.count;S++){let A=1+Math.sin(S*12.9898)*.12;c.setXYZ(S,c.getX(S)*A,c.getY(S),c.getZ(S)*A)}l.computeVertexNormals();let h=new Jt({color:4863526,roughness:.95}),u=new Jt({color:16777215,roughness:.9,flatShading:!1}),d=new Tn(o,h,r),f=new Tn(l,u,r),p=new se,x=new bi,m=new U,g=new U,v=new kt,M=0,_=0,w=1234,b=()=>(w=w*16807%2147483647)/2147483647,y=a.size+900;for(;M<r&&_<r*8;){_++;let S=a.cx+(b()-.5)*y,A=a.cz+(b()-.5)*y,R=t.globalNearest(S,A,2),D=t.halfW+Math.max(t.barL[R.i]||20,t.barR[R.i]||20)+6;if(R.d<D||R.d<D+40&&b()<.3)continue;let F=e(S,A);if(F<.3&&S<a.minX)continue;let G=i?9+b()*12:5+b()*6,P=i?G*(.2+b()*.07):2+b()*1.6;x.setFromAxisAngle(new U(0,1,0),b()*6.28),g.set(S,F-.2,A),m.set(1,i?G*.35:G*.45,1),p.compose(g,x,m),d.setMatrixAt(M,p),i?(g.set(S,F+G*.2,A),m.set(P,G*.85,P)):(g.set(S,F+G*.45+P*.5,A),m.set(P,P*.85,P)),p.compose(g,x,m),f.setMatrixAt(M,p),v.setHSL(i?.3+b()*.05:.25+b()*.07,i?.35+b()*.2:.38+b()*.2,i?.12+b()*.06:.13+b()*.07),f.setColorAt(M,v),M++}d.count=f.count=M,d.castShadow=f.castShadow=n!=="low",f.receiveShadow=!0,s.add(d,f)}function fM(s,t,e,i,n){let r=t.bounds,a=new de(1,1,1);a.translate(0,.5,0);let o=[0,1,2].map(v=>{let M=Jp(v+3);return new Jt({map:M,emissiveMap:M,emissive:16777215,emissiveIntensity:n?1.3:.15,roughness:.6,metalness:.2})}),l=i?420:220,c=o.map(v=>new Tn(a,v,l)),h=[0,0,0],u=new se,d=new bi,f=new U,p=new U,x=99,m=()=>(x=x*16807%2147483647)/2147483647;for(let v=r.minX-500;v<r.maxX+500;v+=46)for(let M=r.minZ-400;M<r.maxZ+500;M+=46){if(M<r.minZ-110)continue;let _=v+(m()-.5)*12,w=M+(m()-.5)*12,b=t.globalNearest(_,w,2),y=t.halfW+Math.max(t.barL[b.i],t.barR[b.i])+22;if(b.d<y)continue;let S=Math.floor(m()*3);if(h[S]>=l)continue;let A=Math.min(1,b.d/300),R=10+m()*(20+A*70),D=18+m()*16,F=18+m()*16;d.setFromAxisAngle(new U(0,1,0),0),p.set(_,e(_,w)-.5,w),f.set(D,R,F),u.compose(p,d,f),c[S].setMatrixAt(h[S]++,u)}c.forEach((v,M)=>{v.count=h[M],v.castShadow=!0,v.receiveShadow=!0,s.add(v)});let g=new Jt({color:14240298,metalness:.5,roughness:.5});for(let v=r.minX;v<r.maxX;v+=160){let M=new Re;for(let w of[-5,5])for(let b of[-4,4]){let y=new At(new de(.8,30,.8),g);y.position.set(w,15,b),M.add(y)}let _=new At(new de(2,2,60),g);_.position.set(0,31,-14),M.add(_),M.position.set(v,-.5,r.minZ-125),s.add(M)}}function pM(s,t,e){let i=[],n=new Jt({color:3817286,metalness:.7,roughness:.4}),r=new Jt({color:16777215,emissive:16769712,emissiveIntensity:e?6:.3}),a=new We({map:Ar("rgba(255,214,150,0.55)","rgba(255,214,150,0)",128),transparent:!0,blending:$i,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6}),o=new wi(.1,.14,9,8);o.translate(0,4.5,0);let l=new de(2.6,.12,.12),c=new de(.9,.12,.4),h=new Xe(16,16);h.rotateX(-Math.PI/2);let u=t.length,d=0;for(let f=0;f<u;f+=42){let p=d++%2?1:-1,x=t.wrap(Math.round(f/t.ds)),m=p>0?t.barL[x]:t.barR[x],g=p*(Math.min(m,t.halfW+12)+.8),v=new Re;v.add(new At(o,n));let M=new At(l,n);M.position.set(-p*1.2,9,0),v.add(M);let _=new At(c,r);_.position.set(-p*2.4,8.9,0),v.add(_),Rs(v,t,f,g,0,0),s.add(v);let w=t.pointAt(f,g-p*3.5);if(e){let b=new At(h,a);b.position.set(w.x,w.y+.03,w.z),b.renderOrder=2,s.add(b)}i.push(new U(w.x,w.y+8.5,w.z))}return i}function mM(s,t,e){let i=t.bounds,n=new Jt({color:e?3097652:5925468,roughness:1,flatShading:!0}),r=i.size/2+1300,a=96,o=[];for(let h=0;h<a;h++){let u=h/a*Math.PI*2,d=(h+1)/a*Math.PI*2,f=60+Math.sin(u*5)*40+Math.sin(u*13+1)*25+(e?80:0),p=60+Math.sin(d*5)*40+Math.sin(d*13+1)*25+(e?80:0),x=[i.cx+Math.cos(u)*r,-20,i.cz+Math.sin(u)*r],m=[i.cx+Math.cos(d)*r,-20,i.cz+Math.sin(d)*r],g=[i.cx+Math.cos(u)*(r+300),f,i.cz+Math.sin(u)*(r+300)],v=[i.cx+Math.cos(d)*(r+300),p,i.cz+Math.sin(d)*(r+300)];o.push(...x,...g,...m,...m,...g,...v)}let l=new ge;l.setAttribute("position",new ee(o,3)),l.computeVertexNormals();let c=new At(l,n);c.material.side=ke,s.add(c)}var om={gt:[[0,.86,.34,.74,.76,.8,0,0],[.04,.95,.22,.84,.87,.85,0,0],[.15,1,.13,.9,.93,.86,0,0],[.3,.99,.12,.9,.99,.62,0,0],[.4,.97,.12,.85,1.14,.55,1,0],[.52,.96,.12,.8,1.19,.55,1,1],[.6,.96,.12,.78,1.16,.56,1,1],[.73,.97,.12,.74,.86,.66,1,0],[.84,.98,.13,.7,.73,.8,0,0],[.95,.93,.15,.58,.6,.8,0,0],[1,.78,.2,.44,.46,.7,0,0]],proto:[[0,.9,.3,.8,.82,.85,0,0],[.05,.98,.16,.84,.86,.9,0,0],[.2,1,.1,.8,.84,.72,0,0],[.33,.88,.08,.66,.86,.34,0,0],[.44,.84,.08,.62,1,.3,1,0],[.54,.84,.08,.6,1.05,.32,1,1],[.63,.88,.08,.6,.99,.33,1,0],[.73,.96,.08,.62,.72,.36,1,0],[.84,1,.08,.64,.66,.82,0,0],[.95,.95,.1,.42,.44,.85,0,0],[1,.85,.12,.26,.27,.8,0,0]],super:[[0,.9,.3,.72,.74,.85,0,0],[.08,.98,.18,.82,.86,.88,0,0],[.22,1,.12,.84,.88,.84,0,0],[.35,.98,.12,.82,1,.58,1,0],[.47,.96,.12,.78,1.13,.54,1,1],[.58,.96,.12,.74,1.12,.55,1,1],[.7,.97,.12,.7,.82,.64,1,0],[.82,.98,.12,.64,.66,.8,0,0],[.93,.93,.13,.5,.52,.82,0,0],[1,.8,.16,.36,.37,.75,0,0]],rally:[[0,.92,.3,.9,.94,.85,0,0],[.04,.98,.22,.98,1.2,.8,1,0],[.12,1,.16,1,1.38,.78,1,1],[.5,1,.16,.98,1.4,.78,1,1],[.62,1,.16,.96,1.32,.78,1,0],[.73,1,.16,.93,.98,.8,1,0],[.86,1,.18,.9,.92,.84,0,0],[.96,.96,.2,.78,.8,.85,0,0],[1,.86,.24,.66,.68,.8,0,0]],ev:[[0,.9,.3,.86,.88,.85,0,0],[.06,.98,.2,.94,.98,.84,0,0],[.18,1,.16,.96,1.06,.74,1,0],[.38,1,.16,.92,1.25,.66,1,1],[.55,1,.16,.88,1.27,.66,1,1],[.66,1,.16,.85,1.18,.68,1,0],[.77,1,.16,.82,.86,.76,1,0],[.88,.99,.17,.78,.8,.84,0,0],[1,.86,.22,.58,.6,.78,0,0]]};function gM(s,t){let e=0;for(;e<s.length-2&&s[e+1][0]<t;)e++;let i=s[e],n=s[e+1],r=Math.min(1,Math.max(0,(t-i[0])/(n[0]-i[0]))),a=r*r*(3-2*r),o=l=>i[l]+(n[l]-i[l])*a;return{w:o(1),ybC:o(2),belt:o(3),roof:o(4),cw:o(5),glass:i[6]&&n[6]&&r<1?1:r<.5?i[6]:n[6],roofPaint:r<.5?i[7]:n[7]}}function xM(s,t,e,i,n){let r=n*n,a=r*n;return[0,1].map(o=>.5*(2*t[o]+(-s[o]+e[o])*n+(2*s[o]-5*t[o]+4*e[o]-i[o])*r+(-s[o]+3*t[o]-3*e[o]+i[o])*a))}var cd=3;function vM(s,t){let e=s.w*t/2,i=e*.56,n=Math.max(s.ybO,s.ybC+.005),r=Math.max(n+.08,s.ybO+(s.belt-s.ybO)*.5),a=[[0,s.ybC],[i,s.ybC],[i,n],[e*.965,n]],o=[[e,n+.05],[e,r],[e*.975,s.belt-.04],[e*.9,s.belt],[s.cw*t/2,s.belt+(s.roof-s.belt)*.45],[s.cw*t/2*.78,s.roof-.015],[0,s.roof]],l=a.slice();for(let c=0;c<o.length-1;c++){let h=o[Math.max(0,c-1)],u=o[c],d=o[c+1],f=o[Math.min(o.length-1,c+2)];for(let p=0;p<cd;p++)l.push(xM(h,u,d,f,p/cd))}return l.push(o[o.length-1]),l}function _M(s,t,e){if(s<=2)return 2;if(s===3)return 0;let i=Math.floor((s-4)/cd),n=t.glass&&e.glass;return i>=3&&n?i===5&&t.roofPaint&&e.roofPaint?0:1:0}function yM(s,t){let e=om[s.style]||om.gt,i=s.dims.length,n=s.dims.width,r=s.dims.height,a=Math.max(...e.map(P=>P[4])),o=r/a,l=s.wheelbase*(1-s.frontWeight),c=s.wheelbase*s.frontWeight,h=(i-s.wheelbase)*.47,u=l+h,d=u-i,f=s.wheelRadius,p=f+.075,x=84,m=[];for(let P=0;P<=x;P++){let C=P/x,N=gM(e,C);N.ybC*=1,N.belt*=o,N.roof*=o,N.z=d+C*i;let k=0;for(let V of[l,-c]){let B=N.z-V;Math.abs(B)<p&&(k=Math.max(k,f+Math.sqrt(p*p-B*B)))}N.ybO=Math.max(N.ybC,k),N.belt<N.ybO+.12&&(N.belt=N.ybO+.12),N.roof<N.belt+.015&&(N.roof=N.belt+.015),N.t=C,m.push(N)}let g=m.map(P=>vM(P,n)),v=g[0].length,M=v*2-1,_=[],w=[];for(let P=0;P<=x;P++){let C=g[P],N=m[P].z;for(let k=0;k<M;k++){let V=k<v?C[k]:C[M-1-k],B=k<v?V[0]:-V[0];_.push(B,V[1],N),w.push(m[P].t,k/(M-1))}}let b=[[],[],[]];for(let P=0;P<x;P++)for(let C=0;C<M-1;C++){let N=C<v-1?C:M-2-C,k=_M(N,m[P],m[P+1]),V=P*M+C,B=V+1,W=V+M,J=W+1;b[k].push(V,B,W,B,J,W)}let y=P=>{let C=m[P];return _.push(0,(C.ybC+C.roof)/2,C.z),w.push(C.t,.5),_.length/3-1},S=y(0),A=y(x);for(let P=0;P<M-1;P++){b[0].push(S,P+1,P);let C=x*M;b[0].push(A,C+P,C+P+1)}let R=new ge;R.setAttribute("position",new ee(_,3)),R.setAttribute("uv",new ee(w,2));let D=[],F=0;b.forEach((P,C)=>{D.push(...P),R.addGroup(F,P.length,C),F+=P.length}),R.setIndex(D),R.computeVertexNormals();let G=new At(R,[t.paint,t.glass,t.dark]);return G.castShadow=!0,G.receiveShadow=!0,{mesh:G,sections:m,zF:u,zR:d,a:l,b:c,ys:o,sampleAt:P=>m[Math.round(Math.min(1,Math.max(0,P))*x)]}}function zi(s,t,e,i,n,r,a,o,l=0){let c=new At(new de(s,t,e),i);return c.position.set(n,r,a),c.rotation.x=l,c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function ld(s,t,e,i){let n=new dr;n.moveTo(0,0),n.bezierCurveTo(t*.1,e*1.2,t*.45,e*1.1,t,e*.15),n.lineTo(t,0),n.bezierCurveTo(t*.5,-e*.15,t*.15,-e*.5,0,0);let r=new Pa(n,{depth:s,bevelEnabled:!1,curveSegments:10});r.translate(-t*.5,0,-s/2),r.rotateY(-Math.PI/2),r.rotateY(Math.PI);let a=new At(r,i);return a.castShadow=!0,a}function MM(s,t,e,i,n){let r=new Re,a=new Re;r.add(a);let o=s*.68,l=t/2,c=[],h=.05;c.push(new et(o,-l*.92));for(let y=0;y<=6;y++){let S=-Math.PI/2+y/6*(Math.PI/2);c.push(new et(s-h+Math.cos(S)*h,-l+h+Math.sin(S)*h))}for(let y=0;y<=6;y++){let S=y/6*(Math.PI/2);c.push(new et(s-h+Math.cos(S)*h,l-h+Math.sin(S)*h))}c.push(new et(o,l*.92));let u=new La(c,48);u.rotateZ(Math.PI/2);let d=new At(u,i.tyre);d.castShadow=!0,d.receiveShadow=!0,a.add(d);let f=new At(new wi(o,o,t*.88,36,1,!0),i.rimInner);f.rotation.z=Math.PI/2,a.add(f);let p=e*l*.62,x=new Re;for(let y=0;y<10;y++){let S=new At(new de(.03,o*.92,.045),i.rim),A=y/10*Math.PI*2+(y%2?.12:-.12);S.position.set(p,Math.cos(A)*o*.48,Math.sin(A)*o*.48),S.rotation.x=-A,S.castShadow=!0,x.add(S)}a.add(x);let m=new At(new Da(o*.97,.018,8,40),i.rim);m.rotation.y=Math.PI/2,m.position.x=p+e*.02,a.add(m);let g=new At(new wi(o*.18,o*.2,.08,6),i.hub);g.rotation.z=Math.PI/2,g.position.x=p+e*.02,a.add(g);let v=new Jt({map:Ar("rgba(120,124,130,0.9)","rgba(60,62,66,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),M=new At(new An(o*.97,32),v);M.rotation.y=e*Math.PI/2,M.position.x=p+e*.035,r.add(M);let _=new Jt({color:5593180,metalness:.9,roughness:.35,emissive:new kt(16724736),emissiveIntensity:0}),w=new At(new wi(o*.82,o*.82,.032,32),_);w.rotation.z=Math.PI/2,w.position.x=-e*.02,a.add(w);let b=new At(new de(.07,.16,.12),i.caliper);return b.position.set(e*.03,o*.62,-o*.25),b.rotation.x=.4,r.add(b),{pivot:r,spin:a,spokes:x,blur:M,discMat:_,tyre:d}}function hd(s,t,e,i={}){let n=new Re,r=new Re,a=new Re;n.add(r),r.add(a);let o=s.cgHeight;r.position.y=o,a.position.y=-o;let l=em(t.body,t.accent,e,s.style),c={paint:new un({map:l,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25}),glass:new un({color:658962,metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.8}),dark:new Jt({color:921618,roughness:.75,metalness:.15}),carbon:new un({map:$p(),roughness:.35,metalness:.35,clearcoat:.9,clearcoatRoughness:.1}),tyre:new Jt({color:1381911,roughness:.92,metalness:0}),rim:new Jt({color:s.style==="rally"?15263976:2763824,metalness:1,roughness:.28}),rimInner:new Jt({color:1710877,metalness:.8,roughness:.5,side:ke}),hub:new Jt({color:13214247,metalness:1,roughness:.3}),caliper:new Jt({color:new kt(t.accent).getHex()===1119256?16765503:t.accent,metalness:.3,roughness:.4}),head:new Jt({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new Jt({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new Jt({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),chrome:new Jt({color:12567753,metalness:1,roughness:.15})},h=yM(s,c);a.add(h.mesh);let u=s.dims.width,d=C=>h.sampleAt(C);zi(u*.62,.02,s.dims.length*.86,c.dark,0,.09,(h.zF+h.zR)/2,a);let f=d(.985);zi(u*.86,.025,.32,c.carbon,0,.075,h.zF-.14,a);for(let C of[-.45,-.15,.15,.45])zi(.012,.16,.5,c.carbon,C*u*.9,.16,h.zR+.26,a,-.25);let p=d(.7);for(let C of[1,-1])zi(.03,.03,.12,c.dark,C*(p.w*u/2+.02),p.belt+.05,p.z,a),zi(.16,.07,.1,c.paint,C*(p.w*u/2+.11),p.belt+.09,p.z-.02,a);let x=d(s.style==="proto"?.94:.92),m={head:[],tail:[],rain:null};for(let C of[1,-1]){let N=zi(s.style==="proto"?.2:.32,s.style==="proto"?.045:.06,.2,c.head,C*x.w*u/2*.66,x.belt-.02,x.z,a);N.rotation.x=-.35,N.castShadow=!1,m.head.push(N)}let g=d(.02),v=zi(g.w*u*.92,.05,.04,c.tail,0,g.belt-.06,h.zR+.035,a);if(v.castShadow=!1,m.tail.push(v),s.style==="ev"){let C=zi(x.w*u*.8,.025,.04,c.head,0,x.belt+.02,x.z+.08,a);C.castShadow=!1,m.head.push(C)}(s.style==="gt"||s.style==="proto")&&(m.rain=zi(.08,.08,.03,c.rain,0,.32,h.zR+.02,a));let M=null,_=null,w=.05+(i.rearWing??6)*.022;if(s.style==="gt"||s.style==="proto"){let C=s.style==="proto"?u*.96:u*.86,N=s.style==="proto"?1.02:1.24,k=h.zR+(s.style==="proto"?.32:.28);M=new Re,M.position.set(0,N,k);let V=ld(C,.34,.05,c.carbon);V.rotation.x=w,M.add(V),_=new Re,_.position.set(0,.06,-.16);let B=ld(C,.16,.025,c.carbon);_.add(B),_.rotation.x=w+.35,M.add(_);for(let W of[1,-1]){let J=new At(new de(.012,.34,.5),c.paint);J.position.set(W*C/2,-.02,-.02),J.castShadow=!0,M.add(J);let ft=new At(new de(.02,N-d(.08).belt,.12),c.carbon);ft.position.set(W*C*.22,-(N-d(.08).belt)/2,.06),ft.castShadow=!0,M.add(ft)}if(a.add(M),s.style==="proto"){let W=new At(new de(.02,.3,1.5),c.paint);W.position.set(0,d(.25).roof+.1,h.zR+1.15),W.castShadow=!0,a.add(W)}}else if(s.style==="super"){M=new Re;let C=d(.06);M.position.set(0,C.belt+.05,C.z);let N=ld(u*.78,.26,.03,c.carbon);N.rotation.x=w*.6,M.add(N),a.add(M),_=M}else if(s.style==="rally"){let C=d(.06);zi(u*.8,.04,.34,c.paint,0,C.roof+.05,C.z+.08,a,-.15);for(let N of[1,-1])for(let k of[h.a-.5,-h.b-.5])zi(.3,.22,.01,c.dark,N*(s.trackR/2),.17,k,a)}else if(s.style==="ev"){let C=d(.03);zi(u*.8,.02,.1,c.carbon,0,C.belt+.03,C.z+.06,a,-.2)}let b=[];if(s.engine.type!=="ev")for(let C of s.engine.cylinders>6?[1,-1]:[0]){let N=new At(new wi(.045,.05,.2,14,1,!0),c.chrome);N.rotation.x=Math.PI/2,N.position.set(C*.24,.3,h.zR+.02),a.add(N);let k=new pa(new or({map:Ar("rgba(255,220,140,1)","rgba(255,80,0,0)",64),color:16756832,blending:$i,transparent:!0,depthWrite:!1,opacity:0}));k.position.set(C*.24,.3,h.zR-.18),k.scale.set(.35,.35,1),a.add(k),b.push(k)}let y=[],S=h.a,A=h.b,R=s.wheelRadius,D=[[s.trackF/2,S,!0],[-s.trackF/2,S,!0],[s.trackR/2,-A,!1],[-s.trackR/2,-A,!1]];for(let[C,N,k]of D){let B=MM(R,k?.29:.33,Math.sign(C),c,k);B.pivot.position.set(C,R,N),n.add(B.pivot),y.push(B)}let F=new At(new Xe(u*1.35,s.dims.length*1.18),new We({map:Ar("rgba(0,0,0,0.78)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));F.rotation.x=-Math.PI/2,F.position.y=.025,F.position.z=(h.zF+h.zR)/2,F.renderOrder=1,n.add(F);let G=null;i.headlight&&(G=new Ba(16054015,0,140,.45,.55,1.4),G.position.set(0,.7,h.zF-.3),G.target.position.set(0,0,h.zF+25),n.add(G,G.target)),po(a,new Set([_].filter(Boolean)));for(let C of y)po(C.spokes);return{root:n,body:r,wheels:y,mats:c,lights:m,exhaust:b,wing:M,flap:_,headlight:G,bounds:{zF:h.zF,zR:h.zR},flame:0,wingAngle:w,update(C,N={}){r.rotation.x=C.susp.pitch,r.rotation.z=-C.susp.roll,r.position.y=o+C.susp.heave;for(let V=0;V<4;V++){let B=C.wheels[V],W=y[V];W.pivot.rotation.y=B.steer,W.pivot.position.y=R+(B.zRel||0),W.spin.rotation.x=B.rot;let J=Math.abs(B.omega),ft=Math.min(1,Math.max(0,(J-25)/40));W.blur.material.opacity=ft*.85,W.spokes.visible=this.lod===0&&ft<.95;let Lt=C.brakeTemp[V<2?0:1];W.discMat.emissiveIntensity=Math.max(0,(Lt-420)/320)*2.5}let k=C.controls.brake>.05;c.tail.emissiveIntensity=k?7:N.night?2.2:1.1,c.head.emissiveIntensity=N.night||N.wet?5:.5,m.rain&&(c.rain.emissiveIntensity=N.wet?Math.sin(performance.now()*.025)>0?8:.2:0),G&&(G.intensity=N.night?260:N.wet?60:0),_&&_!==M&&(_.rotation.x+=((C.drsOpen?w-.05:w+.35)-_.rotation.x)*.25),N.flame&&(this.flame=Math.max(this.flame,N.flame)),this.flame*=.86;for(let V of b){V.material.opacity=Math.min(1,this.flame);let B=.25+this.flame*.45+Math.random()*.08;V.scale.set(B,B,1)}},lod:0,setDetail(C){if(C!==this.lod){this.lod=C;for(let N of y){for(let k of N.spin.children)k!==N.tyre&&(k.visible=C===0);N.blur.visible=C===0,N.pivot.traverse(k=>{k.isMesh&&(k.castShadow=C<2&&k===N.tyre)})}a.traverse(N=>{N.isMesh&&(N.castShadow=C<2)})}},dispose(){n.traverse(C=>{C.geometry&&C.geometry.dispose()}),l.dispose()}}}var sh=class{constructor(t,e=4e3){this.max=e,this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4);let i=new Uint32Array(e*6);for(let r=0;r<e;r++){let a=r*4;i.set([a,a+2,a+1,a+1,a+2,a+3],r*6)}let n=new ge;n.setAttribute("position",new be(this.pos,3).setUsage(Cn)),n.setAttribute("color",new be(this.col,4).setUsage(Cn)),n.setIndex(new be(i,1)),this.geo=n,this.mesh=new At(n,new We({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.add(this.mesh),this.head=0,this.last=new Map}add(t,e,i,n,r,a,o,l=.3,c=[.03,.03,.035]){let h=this.last.get(t);if(o<.05){this.last.delete(t);return}let u=-a*l/2,d=r*l/2,f={x:e,y:i+.02,z:n,nx:u,nz:d,a:Math.min(.85,o)};if(h&&(e-h.x)**2+(n-h.z)**2>.16){if((e-h.x)**2+(n-h.z)**2<9){let p=this.head%this.max,x=p*4,m=this.pos,g=this.col,v=(M,_,w,b,y)=>{m[(x+M)*3]=_,m[(x+M)*3+1]=w,m[(x+M)*3+2]=b,g.set([c[0],c[1],c[2],y],(x+M)*4)};v(0,h.x-h.nx,h.y,h.z-h.nz,h.a),v(1,h.x+h.nx,h.y,h.z+h.nz,h.a),v(2,f.x-u,f.y,f.z-d,f.a),v(3,f.x+u,f.y,f.z+d,f.a),this.head++,this.dirty=!0}this.last.set(t,f)}else h||this.last.set(t,f)}flush(){this.dirty&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.dirty=!1)}},SM=`
  attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
  varying float vAlpha; varying vec3 vColor; uniform float uScale;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    float dist = -mv.z;
    // fade puffs that drift into the lens instead of letting one sprite fill the screen
    vAlpha = aAlpha * smoothstep(1.2, 5.0, dist); vColor = aColor;
    gl_PointSize = min(aSize * uScale / max(0.1, dist), 700.0);
    gl_Position = projectionMatrix * mv; }`,bM=`
  uniform sampler2D uMap; varying float vAlpha; varying vec3 vColor;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vColor, t.a * vAlpha); if (gl_FragColor.a < 0.01) discard; }`,wM=`
  varying float vAlpha; varying vec3 vColor;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vColor * (1.0 + a), a * vAlpha); }`,Cr=class{constructor(t,e,i=!1){this.max=e,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.a0=new Float32Array(e);let n=new ge;n.setAttribute("position",new be(this.p,3).setUsage(Cn)),n.setAttribute("aSize",new be(this.size,1).setUsage(Cn)),n.setAttribute("aAlpha",new be(this.alpha,1).setUsage(Cn)),n.setAttribute("aColor",new be(this.color,3).setUsage(Cn)),this.geo=n;let r=new we({uniforms:{uMap:{value:Zp()},uScale:{value:600}},vertexShader:SM,fragmentShader:i?wM:bM,transparent:!0,depthWrite:!1,blending:i?$i:Jn});this.points=new ga(n,r),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.head=0,this.drag=i?.6:1.6,this.gravity=i?-9.8:.6}emit(t,e,i,n,r,a,o,l,c,h,u,d,f=2){let p=this.head++%this.max;this.p.set([t,e,i],p*3),this.v.set([n,r,a],p*3),this.size[p]=o,this.life[p]=l,this.maxLife[p]=l,this.alpha[p]=c,this.a0[p]=c,this.grow[p]=f,this.color.set([h,u,d],p*3)}update(t,e){this.points.material.uniforms.uScale.value=e;let i=Math.exp(-this.drag*t);for(let r=0;r<this.max;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=t;let a=Math.max(0,this.life[r]/this.maxLife[r]);this.v[r*3]*=i,this.v[r*3+1]=this.v[r*3+1]*i+this.gravity*t,this.v[r*3+2]*=i,this.p[r*3]+=this.v[r*3]*t,this.p[r*3+1]+=this.v[r*3+1]*t,this.p[r*3+2]+=this.v[r*3+2]*t,this.size[r]+=this.grow[r]*t,this.alpha[r]=this.a0[r]*a*Math.min(1,(1-a)*8)}let n=this.geo.attributes;n.position.needsUpdate=n.aSize.needsUpdate=n.aAlpha.needsUpdate=n.aColor.needsUpdate=!0}},rh=class{constructor(t,e=6e3){this.count=e;let i=new Float32Array(e*6);this.seed=new Float32Array(e*3);for(let r=0;r<e;r++)this.seed[r*3]=Math.random(),this.seed[r*3+1]=Math.random(),this.seed[r*3+2]=Math.random();let n=new ge;n.setAttribute("position",new be(i,3).setUsage(Cn)),this.geo=n,this.pos=i,this.lines=new ma(n,new hr({color:11188164,transparent:!0,opacity:.45,depthWrite:!1})),this.lines.frustumCulled=!1,t.add(this.lines),this.t=0}update(t,e,i){this.t+=t;let n=60,r=40,a=this.pos,o=this.seed;for(let l=0;l<this.count;l++){let c=(o[l*3+1]*r+this.t*(22+o[l*3+2]*6))%r,h=e.x+(((o[l*3]*997+0)*n*2-e.x)%(n*2)+n*2)%(n*2)-n,u=e.z+((o[l*3+2]*991*n*2-e.z)%(n*2)+n*2)%(n*2)-n,d=e.y+r/2-c,f=-i.x*.025,p=-i.z*.025;a[l*6]=h,a[l*6+1]=d,a[l*6+2]=u,a[l*6+3]=h+f,a[l*6+4]=d-.7,a[l*6+5]=u+p}this.geo.attributes.position.needsUpdate=!0}};var Dn=(s,t,e)=>s<t?t:s>e?e:s,mo=(s,t,e,i,n)=>t>s?Math.min(t,s+e*n):Math.max(t,s-i*n),ah=class{constructor(t){this.settings=t,this.keys=new Set,this.raw={throttle:0,brake:0,steer:0,handbrake:0},this.analog=!1,this.handlers={},this.padPrev=[],this.lookBack=!1,this.pad=null,this.axisMoved=new Set,this.rumbleUntil=0,window.addEventListener("keydown",e=>{let i=e.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(i)&&e.preventDefault(),e.repeat||this.action(i),this.keys.add(i),this.analog=!1}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.keys.clear())}on(t,e){this.handlers[t]=e}emit(t){this.handlers[t]&&this.handlers[t]()}action(t){let e={KeyE:"shiftUp",ShiftRight:"shiftUp",KeyQ:"shiftDown",ControlRight:"shiftDown",ShiftLeft:"shiftUp",ControlLeft:"shiftDown",KeyC:"camera",Escape:"pause",KeyP:"pit",KeyR:"reset",KeyF:"drs",KeyM:"mute",Tab:"tower",KeyH:"help",KeyV:"camera"};e[t]&&this.emit(e[t])}has(...t){return t.some(e=>this.keys.has(e))}pedal(t,e,i){if(e&&e.kind==="axis"){let r=t.axes[e.index];if(r==null||(r!==0&&this.axisMoved.add(e.index),!this.axisMoved.has(e.index)))return 0;let a=(r-e.rest)/(e.full-e.rest||1);return Dn((a-.03)/.95,0,1)}let n=e&&e.kind==="button"?e.index:i;return t.buttons[n]?t.buttons[n].value:0}rumble(t,e,i){let n=this.pad&&this.pad.vibrationActuator;if(!n||!n.playEffect||this.settings.rumble===!1)return;let r=performance.now();r<this.rumbleUntil&&t<.6||(this.rumbleUntil=r+i*.8,n.playEffect("dual-rumble",{duration:i,strongMagnitude:Dn(t,0,1),weakMagnitude:Dn(e,0,1)}).catch(()=>{}))}update(t,e){let i=this.settings,n=navigator.getGamepads?navigator.getGamepads():[],r=n&&Array.from(n).find(h=>h&&h.connected),a=0,o=0,l=0,c=0;if(this.pad=r||null,r){let h=i.bindings||{},u=i.deadzone??.08,d=h.steer||{index:0,invert:!1},f=r.axes[d.index]||0;d.invert&&(f=-f),f=Math.abs(f)<u?0:Math.sign(f)*(Math.abs(f)-u)/(1-u);let p=this.pedal(r,h.throttle,7),x=this.pedal(r,h.brake,6);(Math.abs(f)>0||p>.02||x>.02)&&(this.analog=!0),this.analog&&(l=-Math.sign(f)*Math.pow(Math.abs(f),i.steerCurve??1.5)*(i.sensitivity||1),a=p,o=x,c=r.buttons[1]?.pressed?1:0);let m=(g,v)=>{let M=!!r.buttons[g]?.pressed;M&&!this.padPrev[g]&&this.emit(v),this.padPrev[g]=M};m(5,"shiftUp"),m(4,"shiftDown"),m(3,"camera"),m(9,"pause"),m(8,"reset"),m(2,"drs"),m(0,"pit"),this.lookBack=!!r.buttons[10]?.pressed}if(!this.analog){let h=this.has("KeyW","ArrowUp"),u=this.has("KeyS","ArrowDown"),d=this.has("KeyA","ArrowLeft"),f=this.has("KeyD","ArrowRight"),p=this.raw;a=mo(p.throttle,h?1:0,4.5,9,t),o=mo(p.brake,u?1:0,6,10,t);let x=(d?1:0)-(f?1:0),m=Dn(6-e*.03,4,6)*(i.sensitivity||1),g=6;l=x===0?mo(p.steer,0,g,g,t):Math.sign(x)!==Math.sign(p.steer)&&p.steer!==0?mo(p.steer,x,g+m,g+m,t):mo(p.steer,x,m,m,t),c=this.has("Space")?1:0,this.lookBack=this.has("KeyB")}return this.raw={throttle:a,brake:o,steer:l,handbrake:c},this.raw}};function lm(s,t,e,i,n){let r=s.controls,a=s.p,o=s.speed,l=t.steer;if(i.steeringAid){let h=a.steerLock,u=Math.max(Math.abs(s.u),1),d=Math.atan2(s.v+a.a*s.r,u);n.thF=(n.thF??d)+(d-(n.thF??d))*Math.min(1,e*25);let f=.5*1.225,p=a.compound.mu*a.gripScale*9.81*(1+f*s.clA*o*o/(s.mass*9.81)),x=Math.atan(a.wb*p*1.05/Math.max(o*o,1)),m=Dn(x+.069,.12*h,h),g=.05,v=Dn((o-6)/4,0,1),M=Math.min(h,Math.max(m,n.thF+g))*v+h*(1-v),_=Math.max(-h,Math.min(-m,n.thF-g))*v-h*(1-v),w=l>=0?l*M:-l*_,b=Math.atan2(s.v,u),y=1-Dn(Math.abs(t.steer)/.3,0,1),S=o>6&&Math.abs(b)>.05?Dn(n.thF*.75,-h*.6,h*.6):0;n.cs=(n.cs||0)+(S*y-(n.cs||0))*Math.min(1,e*12),w+=n.cs,l=w/h,r.counter=o>6&&Math.abs(b)>.05&&Math.abs(t.steer)>.25&&Math.sign(t.steer)===Math.sign(b)}else{let h=Math.atan2(s.v,Math.max(Math.abs(s.u),1));r.counter=o>6&&Math.abs(t.steer)>.25&&Math.sign(t.steer)===Math.sign(h)}r.steer=Dn(l,-1,1);let c=i.autoGears;s.gear===-1?(r.throttle=t.brake,r.brake=t.throttle,t.throttle>.3&&o<1.5&&(s.gear=1)):(r.throttle=t.throttle,r.brake=t.brake,c&&o<.8&&t.brake>.6&&t.throttle<.05?(n.reverseHold=(n.reverseHold||0)+e,n.reverseHold>.6&&(s.gear=-1,s.shiftTimer=0,n.reverseHold=0)):n.reverseHold=0),r.handbrake=t.handbrake,c&&s.gear!==-1&&s.autoGearbox(e),!s.drsAvailable||r.brake>.05?s.drsOpen=!1:i.autoDrs&&r.throttle>.8&&(s.drsOpen=!0)}var oh=["chase","far","bonnet","cockpit","tv"],EM={chase:"Chase",far:"Far chase",bonnet:"Bonnet",cockpit:"Cockpit",tv:"TV"},Nn=(s,t,e,i)=>s+(t-s)*(1-Math.exp(-e*i));function cm(s,t,e,i){let n=t-s;for(;n>Math.PI;)n-=2*Math.PI;for(;n<-Math.PI;)n+=2*Math.PI;return s+n*(1-Math.exp(-e*i))}var lh=class{constructor(t,e){this.track=t,this.settings=e,this.camera=new ei(e.fov||62,1,.08,24e3),this.mode=oh.includes(e.camera)?e.camera:"chase",this.pos=new U,this.look=new U,this.yaw=0,this.init=!1,this.shakeT=0,this.tv=[];for(let i=0;i<t.length;i+=170){let n=t.wrap(Math.round(i/t.ds)),r=t.curv[n]>0?-1:1,a=r>0?t.barL[n]:t.barR[n],o=t.pointAt(i,r*(a+6));this.tv.push({s:i,pos:new U(o.x,o.y+4.5+Math.random()*3,o.z)})}}get name(){return EM[this.mode]}next(){return this.mode=oh[(oh.indexOf(this.mode)+1)%oh.length],this.init=!1,this.mode}update(t,e,i,n,r={}){let a=this.camera,o=Math.sin(i.yaw),l=Math.cos(i.yaw),c=e.speed,h=r.lookBack?Math.PI:0,u=this.settings.fov||62,d=(this.settings.shake??.6)*(Math.min(1,c/80)*.02+Math.abs(e.susp.bump)*.05);this.shakeT+=t*30;let f=p=>Math.sin(this.shakeT*(1.3+p)+p*7)*d;if(this.mode==="chase"||this.mode==="far"){let p=this.mode==="far",x=p?9.5:6.2,m=p?3:2,g=c>3?Math.atan2(e.vx,e.vz):i.yaw,v=cm(i.yaw,g,1,1)*.35+i.yaw*.65;this.init||(this.yaw=i.yaw,this.init=!0,this.pos.set(i.x-o*x,i.y+m,i.z-l*x)),this.yaw=cm(this.yaw,v+h,7.5,t);let M=x+Math.min(1.2,c*.012),_=new U(i.x-Math.sin(this.yaw)*M,i.y+m+e.susp.heave,i.z-Math.cos(this.yaw)*M);this.pos.x=Nn(this.pos.x,_.x,18,t),this.pos.z=Nn(this.pos.z,_.z,18,t),this.pos.y=Nn(this.pos.y,_.y,6,t);let w=(r.groundAt?r.groundAt(this.pos.x,this.pos.z):i.y)+.6;this.pos.y<w&&(this.pos.y=w),this.look.set(i.x+Math.sin(this.yaw)*4,i.y+.9,i.z+Math.cos(this.yaw)*4),a.position.copy(this.pos),a.position.y+=f(1),a.position.x+=f(2)*.5,a.lookAt(this.look),a.fov=Nn(a.fov,u+Math.min(14,c*.11),3,t)}else if(this.mode==="bonnet"||this.mode==="cockpit"){let p=this.mode==="cockpit",x=p?new U(.36,1.02*(e.car.dims.height/1.2),-.25):new U(0,e.car.dims.height*.82,n.bounds.zF-1.2);p&&(x.x+=-e.gLat*.035,x.z+=-e.gLong*.03,x.y+=-Math.abs(e.gLong)*.01),n.body.updateMatrixWorld();let m=x.clone().applyMatrix4(n.body.children[0].matrixWorld);a.position.copy(m);let g=new U(x.x*.2,x.y-(p?.25:.4),x.z+30*(h?-1:1)).applyMatrix4(n.body.children[0].matrixWorld);a.lookAt(g),a.position.y+=f(3)*.6,a.fov=Nn(a.fov,(p?u+6:u)+Math.min(8,c*.06),3,t)}else{let p=e.q.s,x=this.tv[0],m=1/0;for(let v of this.tv){let M=v.s-p,_=this.track.length;M<-_/2&&(M+=_),M>_/2&&(M-=_);let w=M>-60&&M<120?Math.abs(M-30):1e9;w<m&&(m=w,x=v)}this.tvCam!==x&&(this.tvCam=x,a.position.copy(x.pos)),this.look.set(Nn(this.look.x,i.x,10,t),Nn(this.look.y,i.y+.6,10,t),Nn(this.look.z,i.z,10,t)),this.init||(this.look.set(i.x,i.y,i.z),this.init=!0),a.lookAt(this.look);let g=a.position.distanceTo(this.look);a.fov=Nn(a.fov,In.clamp(2*Math.atan(7/g)*180/Math.PI,8,60),4,t)}a.updateProjectionMatrix()}};var ch=class{constructor(t){this.settings=t,this.ctx=null,this.muted=!1}start(t){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let i=this.ctx=new e;this.master=i.createGain(),this.master.gain.value=this.settings.volume??.8;let n=i.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=4,this.master.connect(n),n.connect(i.destination),this.noise=this.makeNoise(),this.engine=this.makeEngine(t,this.settings.engineVolume??.9),this.rival=this.makeEngine(t,0),this.squeal=this.noiseVoice("bandpass",950,9,0),this.squeal2=this.noiseVoice("bandpass",1500,12,0),this.wind=this.noiseVoice("lowpass",500,.7,0),this.gravel=this.noiseVoice("lowpass",1400,.8,0);let r=i.createOscillator();r.type="square",r.frequency.value=38;let a=i.createBiquadFilter();a.type="lowpass",a.frequency.value=160,this.kerbGain=i.createGain(),this.kerbGain.gain.value=0,r.connect(a),a.connect(this.kerbGain),this.kerbGain.connect(this.master),r.start(),this.kerbOsc=r}makeNoise(){let t=this.ctx,e=t.sampleRate*2,i=t.createBuffer(1,e,t.sampleRate),n=i.getChannelData(0);for(let r=0;r<e;r++)n[r]=Math.random()*2-1;return i}noiseVoice(t,e,i,n){let r=this.ctx,a=r.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=r.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=i;let l=r.createGain();return l.gain.value=n,a.connect(o),o.connect(l),l.connect(this.master),a.start(),{src:a,f:o,g:l}}makeEngine(t,e){let i=this.ctx,n=t.engine.type==="ev",r=i.createGain();r.gain.value=0;let a=i.createStereoPanner?i.createStereoPanner():null,o=i.createBiquadFilter();o.type="lowpass",o.frequency.value=1200,o.Q.value=.8;let l=i.createWaveShaper(),c=new Float32Array(1024);for(let x=0;x<1024;x++){let m=x/512-1;c[x]=Math.tanh(m*(n?1.2:2.6))}l.curve=c;let h=[],u=n?[["sine",1,.5],["triangle",2,.18],["sine",3.01,.08]]:[["sawtooth",1,.45],["square",.5,.35],["sawtooth",2.003,.18],["triangle",4.01,.08]];for(let[x,m,g]of u){let v=i.createOscillator();v.type=x;let M=i.createGain();M.gain.value=g,v.connect(M),M.connect(l),v.start(),h.push({o:v,mult:m})}let d=i.createBufferSource();d.buffer=this.noise,d.loop=!0;let f=i.createBiquadFilter();f.type="bandpass",f.frequency.value=600,f.Q.value=1.2;let p=i.createGain();return p.gain.value=0,d.connect(f),f.connect(p),p.connect(o),d.start(),l.connect(o),o.connect(r),a?(r.connect(a),a.connect(this.master)):r.connect(this.master),{out:r,lp:o,oscs:h,ng:p,nf:f,pan:a,vol:e,ev:n,cyl:t.engine.cylinders||6}}setEngine(t,e,i,n,r){let a=this.ctx.currentTime,o=t.ev?Math.max(20,e/60*3.2):Math.max(25,e/60*(t.cyl/2)*.5);for(let{o:c,mult:h}of t.oscs)c.frequency.setTargetAtTime(o*h,a,.012);t.lp.frequency.setTargetAtTime((t.ev?900:500)+i*(t.ev?2600:4200)+e*.12,a,.04),t.ng.gain.setTargetAtTime(t.ev?.02:.05+i*.25,a,.05),t.nf.frequency.setTargetAtTime(300+e*.18,a,.05);let l=n&&Math.random()<.5?.35:1;t.out.gain.setTargetAtTime(r*(.35+i*.65)*l,a,.03)}update(t,e,i,n){if(!this.ctx||this.ctx.state!=="running")return;let r=e,a=this.ctx.currentTime,o=this.muted?0:1;this.master.gain.setTargetAtTime((this.settings.volume??.8)*o,a,.05),this.setEngine(this.engine,r.rpm,r.controls.throttle,r.limiter>0,(this.settings.engineVolume??.9)*.5);let l=0,c=0,h=0;for(let f of r.wheels){let p=Math.max(0,f.slip-.85)*Math.min(1,f.fz/3e3);l=Math.max(l,p),f.surface===1&&(c+=.25),(f.surface===3||f.surface===2)&&(h+=.25)}let u=this.settings.sfxVolume??.8,d=Math.min(.5,l*.6)*(r.speed>3?1:0)*u;if(this.squeal.g.gain.setTargetAtTime(d,a,.04),this.squeal2.g.gain.setTargetAtTime(d*.35,a,.04),this.squeal.f.frequency.setTargetAtTime(800+l*300,a,.05),this.wind.g.gain.setTargetAtTime(Math.min(.35,r.speed*r.speed*4e-5)*u,a,.1),this.wind.f.frequency.setTargetAtTime(300+r.speed*8,a,.1),this.kerbGain.gain.setTargetAtTime(c*Math.min(1,r.speed/15)*.25*u,a,.03),this.kerbOsc.frequency.setTargetAtTime(20+r.speed*.9,a,.05),this.gravel.g.gain.setTargetAtTime(h*Math.min(1,r.speed/10)*.4*u,a,.05),i){let f=i.x-n.x,p=i.z-n.z,x=Math.hypot(f,p),m=Math.max(0,1-x/90)**2*.35*(this.settings.engineVolume??.9);this.setEngine(this.rival,i.rpm,i.controls.throttle,i.limiter>0,m),this.rival.pan&&this.rival.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,(f*Math.cos(n.yaw)-p*Math.sin(n.yaw))/Math.max(x,1))),a,.05)}else this.rival.out.gain.setTargetAtTime(0,a,.1)}oneShot(t,e=1){if(!this.ctx||this.muted)return;let i=this.ctx,n=i.currentTime,r=this.settings.sfxVolume??.8;if(t==="beep"||t==="go"){let c=i.createOscillator(),h=i.createGain();c.type="sine",c.frequency.value=t==="go"?1320:880,h.gain.setValueAtTime(1e-4,n),h.gain.exponentialRampToValueAtTime(.25*r,n+.01),h.gain.exponentialRampToValueAtTime(1e-4,n+(t==="go"?.6:.25)),c.connect(h),h.connect(this.master),c.start(n),c.stop(n+.7);return}let a=i.createBufferSource();a.buffer=this.noise;let o=i.createBiquadFilter(),l=i.createGain();t==="impact"?(o.type="lowpass",o.frequency.value=500+e*40,l.gain.setValueAtTime(Math.min(1,.15+e*.05)*r,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.35)):t==="pop"?(o.type="bandpass",o.frequency.value=180+Math.random()*120,o.Q.value=2,l.gain.setValueAtTime(.35*r*e,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.08)):t==="shift"&&(o.type="highpass",o.frequency.value=1800,l.gain.setValueAtTime(.05*r,n),l.gain.exponentialRampToValueAtTime(1e-4,n+.05)),a.connect(o),o.connect(l),l.connect(this.master),a.start(n,Math.random()),a.stop(n+.5)}toggleMute(){return this.muted=!this.muted,this.muted}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var Fn=(s,t)=>s.querySelector(t);function ue(s,t){s._t!==t&&(s._t=t,s.textContent=t)}function ii(s,t){s._c!==t&&(s._c=t,s.className=t)}function TM(s,t,e){let i=s-t;return i<-e*2?"#3a7bff":i<-e?"#38c6ff":i<=e?"#38e07b":i<=e*2?"#ffb02e":"#ff3b2f"}var hh=class{constructor(t,e,i){this.root=t,this.race=e,this.track=e.track,this.settings=i,this.t=0,this.slow=0,t.innerHTML=`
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
      <div id="fps" class="fps"></div>`,this.el={};for(let o of["lapCount","lapLabel","towerList","lapTime","delta","s0","s1","s2","lastLap","bestLap","flag","feed","startLights","banner","hint","compound","aDf","aBal","aBalT","aRide","aDrag","aTow","gLat","gLong","shift","speed","unit","gear","rpmFill","rpmRed","rpm","drs","abs","tc","pitLim","fuel","bb","camName","pen","dmg","fps","posBig"])this.el[o]=Fn(t,"#"+o);for(let o=0;o<4;o++)this.el["tf"+o]=Fn(t,"#tf"+o),this.el["tt"+o]=Fn(t,"#tt"+o),this.el["tw"+o]=Fn(t,"#tw"+o);this.el.bt0=Fn(t,"#bt0"),this.el.bt1=Fn(t,"#bt1"),this.shiftLeds=Array.from(this.el.shift.children),this.lightCols=Array.from(this.el.startLights.children),this.map=Fn(t,"#minimap"),this.g=Fn(t,"#gcanvas"),this.gTrail=[],this.msgSeen=0,this.bannerT=0,this.buildMap();let n=e.player.vehicle,r=n.p.engine.redline,a=n.p.engine.limiter;this.el.rpmRed.style.left=r/(a+300)*100+"%",ue(this.el.unit,i.units==="mph"?"MPH":"KM/H"),this.towerRows=[],e.timeTrial&&Fn(t,"#tower").classList.add("hidden")}buildMap(){let t=this.track,e=this.map,i=e.width,n=t.bounds,r=14,a=(i-r*2)/n.size;this.mx=u=>r+(n.cx-u)*a+(i-r*2)/2,this.mz=u=>r+(n.cz-u)*a+(i-r*2)/2;let o=document.createElement("canvas");o.width=i,o.height=i;let l=o.getContext("2d");l.lineJoin="round",l.lineCap="round";let c=u=>{l.beginPath();for(let d=0;d<=t.N;d+=2){let f=d%t.N,p=t.px[f]+t.nx[f]*u,x=t.pz[f]+t.nz[f]*u;d===0?l.moveTo(this.mx(p),this.mz(x)):l.lineTo(this.mx(p),this.mz(x))}l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=9,c(0),l.stroke(),l.strokeStyle="rgba(235,240,245,0.85)",l.lineWidth=4.5,c(0),l.stroke(),l.strokeStyle="#2ee6c5",l.lineWidth=4.5;for(let u of t.drsZones){l.beginPath();let d=Math.round(u.start/t.ds),f=Math.round((u.end-u.start+t.length)%t.length/t.ds);for(let p=0;p<=f;p+=2){let x=t.wrap(d+p),m=this.mx(t.px[x]),g=this.mz(t.pz[x]);p?l.lineTo(m,g):l.moveTo(m,g)}l.stroke()}let h=0;l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.moveTo(this.mx(t.px[h]+t.nx[h]*14),this.mz(t.pz[h]+t.nz[h]*14)),l.lineTo(this.mx(t.px[h]-t.nx[h]*14),this.mz(t.pz[h]-t.nz[h]*14)),l.stroke(),this.mapBg=o}drawMap(){let t=this.map,e=t.getContext("2d"),i=this.race,n=this.track;e.clearRect(0,0,t.width,t.height),e.drawImage(this.mapBg,0,0);for(let l=0;l<3;l++){if(i.sectorYellow[l]<=0)continue;e.strokeStyle="#ffd23f",e.lineWidth=4.5,e.beginPath();let c=Math.round(n.sectors[l]/n.ds),h=Math.round((l<2?n.sectors[l+1]:n.length)/n.ds);for(let u=c;u<=h;u+=2){let d=n.wrap(u),f=this.mx(n.px[d]),p=this.mz(n.pz[d]);u===c?e.moveTo(f,p):e.lineTo(f,p)}e.stroke()}for(let l of i.entries){if(l.isPlayer)continue;let c=l.vehicle;e.fillStyle=l.color,e.strokeStyle="rgba(0,0,0,0.8)",e.lineWidth=1.5,e.beginPath(),e.arc(this.mx(c.x),this.mz(c.z),3.6,0,Math.PI*2),e.fill(),e.stroke()}let r=i.player.vehicle,a=this.mx(r.x),o=this.mz(r.z);e.save(),e.translate(a,o),e.rotate(-r.yaw),e.fillStyle="#ff3b2f",e.strokeStyle="#fff",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(-5,5),e.closePath(),e.fill(),e.stroke(),e.restore()}drawG(t){let e=this.g,i=e.getContext("2d"),n=e.width,r=n/2-6;i.clearRect(0,0,n,n),i.strokeStyle="rgba(255,255,255,0.12)",i.lineWidth=1;for(let l of[1,2,3])i.beginPath(),i.arc(n/2,n/2,r*l/3,0,Math.PI*2),i.stroke();i.beginPath(),i.moveTo(n/2,4),i.lineTo(n/2,n-4),i.moveTo(4,n/2),i.lineTo(n-4,n/2),i.stroke();let a=n/2+Math.max(-3,Math.min(3,t.gLat))/3*r,o=n/2+Math.max(-3,Math.min(3,t.gLong))/3*r;this.gTrail.push([a,o]),this.gTrail.length>40&&this.gTrail.shift(),i.strokeStyle="rgba(46,230,197,0.35)",i.lineWidth=2,i.beginPath(),this.gTrail.forEach(([l,c],h)=>h?i.lineTo(l,c):i.moveTo(l,c)),i.stroke(),i.fillStyle="#2ee6c5",i.beginPath(),i.arc(a,o,5,0,Math.PI*2),i.fill()}delta(t){let e=t.bestTelemetry;if(!e||e.length<3)return null;let i=t.dist-(t.nextLine-this.track.length);if(i<0)return null;let n=Math.min(e.length-2,Math.max(0,Math.floor(i/10)));for(;n>0&&e[n][0]>i;)n--;for(;n<e.length-2&&e[n+1][0]<=i;)n++;let r=e[n],a=e[n+1],o=Math.max(0,Math.min(1,(i-r[0])/Math.max(1,a[0]-r[0]))),l=r[4]+(a[4]-r[4])*o;return this.race.time-t.lapStart-l}showBanner(t,e="",i=2.2){this.el.banner.innerHTML=t,ii(this.el.banner,"banner show "+e),this.bannerT=i}update(t,e={}){let i=this.race,n=i.player,r=n.vehicle,a=this.settings;this.t+=t;let o=Math.round(Pp(r.speed,a.units));ue(this.el.speed,String(o));let l=r.shiftTimer>0?r.targetGear:r.gear;ue(this.el.gear,l===-1?"R":l===0?"N":String(l));let c=r.p.engine,h=c.limiter+300;this.el.rpmFill.style.transform=`scaleX(${Math.min(1,r.rpm/h).toFixed(3)})`;let u=c.redline*(r.p.ev?.9:.8),d=(r.rpm-u)/(c.redline-u),f=r.p.ev?0:Math.round(Math.max(0,Math.min(1,d))*12),p=d>=1&&Math.floor(this.t*14)%2===0;this.shiftLeds.forEach((S,A)=>ii(S,p?"on blue":A<f?A<4?"on green":A<8?"on red":"on blue":"")),ii(this.el.gear,"gear"+(d>=1&&!r.p.ev?" shift":""));let x=i.phase==="green"||i.phase==="chequered"?Math.max(0,i.time-n.lapStart):0;if(ue(this.el.lapTime,n.finished?Ri(n.lastLap):Ri(x)),this.drawG(r),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&ii(this.el.banner,"banner")),i.phase==="lights"||i.phase==="grid"?(ii(this.el.startLights,"start-lights show"),this.lightCols.forEach((S,A)=>ii(S,"sl-col"+(A<i.lights?" on":"")))):this.el.startLights._c==="start-lights show"&&(this.lightCols.forEach(S=>ii(S,"sl-col")),this.lightsHide=(this.lightsHide||0)+t,this.lightsHide>.9&&(ii(this.el.startLights,"start-lights"),this.lightsHide=0)),this.slow-=t,this.slow>0)return;this.slow=1/12,ue(this.el.rpm,String(Math.round(r.rpm/10)*10)),i.timeTrial?(ue(this.el.lapLabel,"LAP"),ue(this.el.lapCount,String(Math.max(1,n.lap+1)))):ue(this.el.lapCount,`${Math.min(i.laps,n.lap+1)}/${i.laps}`);let m=this.delta(n);m==null||i.phase!=="green"?(ue(this.el.delta,"--"),ii(this.el.delta,"delta")):(ue(this.el.delta,(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2)),ii(this.el.delta,"delta "+(m>=0?"slower":"faster")+(n.lapValid?"":" invalid")));for(let S=0;S<3;S++){let A=n.sectorColors&&(S<n.sector||n.sector===0&&n.lap>0&&i.time-n.lapStart<4);ii(this.el["s"+S],A?n.sectorColors[S]||"yellow":S===n.sector?"live":"")}ue(this.el.lastLap,n.lastLap!=null?Ri(n.lastLap):"--"),ue(this.el.bestLap,n.bestLap!=null?Ri(n.bestLap):"--"),i.timeTrial?this.el.posBig.innerHTML=`<b>${n.lapValid?"VALID":"INVALID"}</b>`:this.el.posBig.innerHTML=`<b>P${n.position}</b><span>/${i.entries.length}</span>`,i.timeTrial||this.updateTower();let g="",v="flag";i.phase==="chequered"||n.finished?(g="CHEQUERED FLAG",v+=" show chequered"):n.yellow?(g="YELLOW \u2014 NO OVERTAKING",v+=" show yellow"):n.blue?(g="BLUE FLAG",v+=" show blue"):n.bwFlag&&i.wallTime-n.bwFlag<6?(g="TRACK LIMITS \u2014 FINAL WARNING",v+=" show bw"):n.pitState?(g=n.pitState==="stopped"?`PIT STOP ${Math.max(0,n.pitTimer).toFixed(1)}s`:"PIT LANE \u2014 80 KM/H",v+=" show pit"):n.pitRequested?(g="BOX THIS LAP",v+=" show pit"):i.phase==="grid"&&(g="FORMATION COMPLETE",v+=" show info"),ue(this.el.flag,g),ii(this.el.flag,v),this.updateFeed();let M=r.p.compound;ue(this.el.compound,M.name[0]),this.el.compound.style.background=M.color,r.wheels.forEach((S,A)=>{this.el["tf"+A].style.background=TM(S.temp,M.tOpt,M.window),this.el["tf"+A].style.transform=`scaleY(${(1-S.wear*.9).toFixed(3)})`,ue(this.el["tt"+A],Math.round(S.temp)+"\xB0"),ue(this.el["tw"+A],Math.round((1-S.wear)*100)+"%")});for(let S=0;S<2;S++){let A=r.brakeTemp[S];ue(this.el["bt"+S],Math.round(A)+"\xB0"),this.el["bt"+S].style.color=A>780?"#ff3b2f":A>600?"#ffb02e":A<150?"#38c6ff":"#e8ecef"}let _=(r.downforceF+r.downforceR)/9.81;ue(this.el.aDf,`${Math.round(_)} kg`);let w=r.downforceF/Math.max(1,r.downforceF+r.downforceR);if(this.el.aBal.style.left=(w*100).toFixed(1)+"%",ue(this.el.aBalT,`F ${(w*100).toFixed(1)}%`),ue(this.el.aRide,`RH ${Math.round(r.rideHF*1e3)}/${Math.round(r.rideHR*1e3)} mm`),ue(this.el.aDrag,`${(r.drag/1e3).toFixed(2)} kN`),ue(this.el.aTow,`${Math.round(r.tow*100)}%`),ue(this.el.gLat,`LAT ${Math.abs(r.gLat).toFixed(2)}g`),ue(this.el.gLong,`LON ${r.gLong.toFixed(2)}g`),ii(this.el.drs,"tag"+(r.drsOpen?" active":r.drsAvailable?" ready":n.drsEligible&&i.drsEnabled?" armed":"")),ii(this.el.abs,"tag"+(r.opts.abs?r.absActive?" active-y":"":" off")),ii(this.el.tc,"tag"+(!r.opts.tc&&!r.opts.esc?" off":r.tcActive||r.escActive?" active-y":"")),ii(this.el.pitLim,"tag"+(n.pitState?" active-y":" hidden")),i.rules.fuel&&r.p.fuel0>0){let S=n.lap>0?(r.p.fuel0-r.fuel)/n.lap:null;ue(this.el.fuel,`${(r.fuel/.74).toFixed(1)} L${S>.05?` \xB7 ${(r.fuel/S).toFixed(1)} laps`:""}`)}else ue(this.el.fuel,"OFF");ue(this.el.bb,`${Math.round(r.p.bias*100)}%`),ue(this.el.camName,e.camera||""),ue(this.el.pen,n.penalties?`+${n.penalties}s PEN`:n.warnings?`TL ${Math.min(n.warnings,3)}/3`:"");let b=r.totalDamage();ue(this.el.dmg,b>.03?`DMG ${Math.round(b*100)}%`:""),ue(this.el.fps,a.showFps&&e.fps?`${e.fps} FPS \xB7 ${e.quality||""} ${e.res||100}%`:""),this.drawMap();let y="";i.phase==="grid"||i.phase==="lights"?y="Hold <kbd>S</kbd> brake + <kbd>W</kbd> throttle \xB7 release the brake when the lights go out":n.offExcursion&&(y="Four wheels off \u2014 rejoin safely"),this.el.hint._h!==y&&(this.el.hint._h=y,this.el.hint.innerHTML=y)}updateTower(){let t=this.race,e=this.el.towerList,i=t.order||t.entries;for(;this.towerRows.length<i.length;){let n=document.createElement("li");n.innerHTML='<span class="tw-pos"></span><i class="tw-col"></i><span class="tw-code"></span><span class="tw-tyre"></span><span class="tw-gap"></span>',e.appendChild(n),this.towerRows.push({li:n,p:n.children[0],c:n.children[1],code:n.children[2],tyre:n.children[3],gap:n.children[4]})}i.forEach((n,r)=>{let a=this.towerRows[r];ue(a.p,String(r+1)),a.c.style.background=n.color,ue(a.code,n.code);let o=Bi[n.compound];ue(a.tyre,o?o.name[0]:""),a.tyre._col!==n.compound&&(a.tyre._col=n.compound,a.tyre.style.borderColor=o?o.color:"#fff",a.tyre.style.color=o?o.color:"#fff");let l;if(r===0)l=n.finished?"FIN":"LEADER";else if(n.pitState)l="PIT";else{let c=i[r-1];c.lap>n.lap+(c.dist-n.dist>this.track.length?1:0)&&c.dist-n.dist>this.track.length?l="+1 LAP":l="+"+t.gapBetween(c,n).toFixed(1)}n.finished&&r>0&&(l=n.dnfTime?"DNF":"FIN"),ue(a.gap,l),ii(a.li,(n.isPlayer?"me":"")+(t.bestLap&&t.bestLap.entry===n?" fl":"")+(n.penalties?" pen":""))})}updateFeed(){let t=this.race.messages,e=this.race.wallTime,n=t.filter(r=>e-r.t<6).slice(-4).map(r=>`<div class="msg ${r.type}">${r.text}</div>`).join("");this.el.feed._h!==n&&(this.el.feed._h=n,this.el.feed.innerHTML=n)}};var AM=typeof location<"u"&&/^https?:$/.test(location.protocol)&&!/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);function go(s){return AM?s==="index"?"./":s:`${s}.html`}for(let s of document.querySelectorAll("a[data-page]"))s.setAttribute("href",go(s.dataset.page));var RM=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),Lr=(s,t,e)=>s<t?t:s>e?e:s,CM=document.getElementById("loadBar"),mm=document.getElementById("loadText");async function is(s,t){mm.textContent=s,CM.style.transform=`scaleX(${t})`,await RM()}var ns=br(),Pe=ns.settings,xi=ns.event,yi=xi.mode,gm=xi.trackId,xo=yi==="championship"?ns.championship:null;if(yi==="championship"){if(!xo||xo.round>=xo.tracks.length)throw location.href=go("events"),new Error("no championship");gm=xo.tracks[xo.round]}var Pr=ju(gm),nn=Oc(ns.garage.carId),PM=ns.garage.colors[nn.id]||{body:nn.color,accent:nn.accent},Fr=Cp(),mh=xi.time==="auto"||!Qn[xi.time]?Pr.defaultTime:xi.time,sn=mi[xi.weather]?xi.weather:"dry",ss=xi.laps,gh={...xi.rules};yi==="sprint"&&(ss=Math.min(ss,3));yi==="endurance"&&(ss=Math.max(ss,10),gh.tyreWear=!0,gh.fuel=!0);yi==="championship"&&(ss=Pr.laps);sn==="rain"&&Fr.compound!=="wet"&&(Fr.compound="wet");var xm={mode:yi==="championship"?"grandprix":yi,laps:ss,rules:gh,weather:sn,time:mh,assists:{abs:Pe.abs,tc:Pe.tc,esc:Pe.stability!==!1},profile:ns.profile,car:nn,setup:Fr,colors:PM,opponents:yi==="timetrial"?0:xi.opponents,difficulty:xi.difficulty,startPos:yi==="championship"?"back":xi.startPos,aiPace:xi.aiPace||0,catchup:xi.catchup||"off",handling:Pe.handling||"simulation",pitCompound:null},Ee,Dt,Se,Cs,De,Ve,Pi,Ps,Is=new Map,vo,Ur,Ls,Or,Ir,tn=null,Dr=null,en=!1,fd=!1,Un=!1,hm=!1,Nr=0,IM={};async function LM(){document.getElementById("evTitle").textContent=`${Pr.name} \xB7 ${Bc[yi].name}`,document.getElementById("evSub").textContent=`${nn.name} \xB7 ${ss} lap${ss>1?"s":""} \xB7 ${mi[sn].name} \xB7 ${Qn[mh].name}`,await is("Surveying circuit\u2026",.1),Ee=new zc(Pr),await is("Gridding cars\u2026",.22),Dt=new Xc(Ee,xm);for(let r of Dt.entries)r.posHist=[r.position],r._lapSeen=0;await is("Lighting the scene\u2026",.35);let s=document.getElementById("scene");Se=new nh(s,{...Pe,time:mh,weather:sn,theme:Pr.theme});let t=Se.night,e=mi[sn].wet>0;await is("Building terrain, barriers and grandstands\u2026",.5);let i=Se.qualityName;Cs=am(Se.scene,Ee,{theme:Pr.theme,night:t,wet:e,quality:i}),await is("Preparing cars\u2026",.7);for(let r of Dt.entries){let a=hd(r.car,{body:r.color,accent:r.accent},r.number,{rearWing:r.setup.rearWing,headlight:r.isPlayer&&(t||e)});a.root.rotation.order="YXZ",Se.scene.add(a.root),Is.set(r,a)}await is("Particles, skid marks and weather\u2026",.82);let n=Pe.particles!==!1;vo=new sh(Se.scene,i==="low"?1500:4e3),Ur=new Cr(Se.scene,n?900:120),Ls=new Cr(Se.scene,n?400:80,!0),Or=e?new Cr(Se.scene,n?1400:200):null,Ir=e?new rh(Se.scene,i==="low"?2500:i==="medium"?4e3:6e3):null,Ir&&t&&(Ir.lines.material.color.setHex(4871526),Ir.lines.material.opacity=.35),vm(),yi==="timetrial"&&gh.ghost&&NM(),await is("Calibrating controls\u2026",.94),De=new lh(Ee,Pe),Ve=new ah(Pe),Pi=new ch(Pe),Ps=new hh(document.getElementById("hud"),Dt,Pe),UM(),um(),window.addEventListener("resize",um),De.update(.016,Dt.player.vehicle,pd(Dt.player),Is.get(Dt.player),{}),_m(0),DM(),window.__hr={race:Dt,track:Ee,env:Se,world:Cs,rig:De,models:Is,hud:Ps,audio:Pi,input:Ve,settings:Pe,fx:{skids:vo,smoke:Ur,sparks:Ls,spray:Or},tick:(r,a=1/60)=>{for(let o=0;o<r;o+=a)bm(a)},sim:(r,a=1/60,o)=>{for(let l=0;l<r;l+=a)Sm(a),o&&o(l)}},await is("Ready",1),document.getElementById("loading").classList.add("done"),document.getElementById("startCard").classList.add("show")}function DM(){let s=[];Se.scene.traverse(e=>{e.visible||(s.push(e),e.visible=!0)});let t=[...Is.values()].find(e=>e!==Is.get(Dt.player));t&&(t.mats.paint.transparent=!0,t.mats.paint.opacity=.55),Se.renderer.compile(Se.scene,De.camera),Se.render(De.camera,{}),t&&(t.mats.paint.transparent=!1,t.mats.paint.opacity=1);for(let e of s)e.visible=!1}function um(){let s=window.innerWidth,t=window.innerHeight;Se.resize(s,t,De.camera)}function pd(s){let t=s.vehicle,e=s.prev||t,i=Dt.alpha,n=t.yaw-e.yaw;return n>Math.PI?n-=Math.PI*2:n<-Math.PI&&(n+=Math.PI*2),{x:e.x+(t.x-e.x)*i,y:e.y+(t.y-e.y)*i,z:e.z+(t.z-e.z)*i,yaw:e.yaw+n*i}}function vm(){if(Pe.racingLine==="off")return;let s=Ee.N,t=Vc(Ee,Dt.player.vehicle,.97),e=[],i=[],n=[],r=.45;for(let o=0;o<=s;o++){let l=o%s,c=(l+1)%s,h=Ee.lineX[c]-Ee.lineX[l],u=Ee.lineZ[c]-Ee.lineZ[l],d=Math.hypot(h,u)||1,f=u/d*r,p=-h/d*r,x=Ee.py[l]+.045;e.push(Ee.lineX[l]+f,x,Ee.lineZ[l]+p,Ee.lineX[l]-f,x,Ee.lineZ[l]-p);let m=t[(l+8)%s],g=t[l],v=m<g-.4,M=Pe.racingLine==="full"&&Math.abs(Ee.lineCurv[l])>.012&&!v,_;if(v?_=[1,.16,.12,.75]:M?_=[1,.78,.15,.6]:_=Pe.racingLine==="full"?[.2,.9,.45,.45]:[.2,.9,.45,0],i.push(..._,..._),o<s){let w=o*2;n.push(w,w+1,w+2,w+1,w+3,w+2)}}let a=new ge;a.setAttribute("position",new ee(e,3)),a.setAttribute("color",new ee(i,4)),a.setIndex(n),Dr=new At(a,new We({vertexColors:!0,transparent:!0,depthWrite:!1,side:ke,polygonOffset:!0,polygonOffsetFactor:-4})),Dr.renderOrder=2,Se.scene.add(Dr)}function NM(){let s=ns.ghosts[ed(Ee.def.id,nn.id)];if(!s||!s.trace||s.trace.length<10)return;let t=hd(nn,{body:"#9fe8ff",accent:"#ffffff"},ns.profile.number,{rearWing:Fr.rearWing});t.root.traverse(e=>{if(e.isMesh||e.isSprite){e.castShadow=!1;let i=Array.isArray(e.material)?e.material:[e.material];e.material=i.map(n=>{let r=n.clone();return r.transparent=!0,r.opacity=.28,r.depthWrite=!1,r}),e.material.length===1&&(e.material=e.material[0])}}),t.root.rotation.order="YXZ",Se.scene.add(t.root),t.root.name="ghost",tn={model:t,trace:s.trace,time:s.time,k:0}}function FM(){if(!tn)return;let s=Dt.player,t=Dt.time-s.lapStart,e=tn.trace;if(s.lap===0&&s.nextLine===0){tn.model.root.visible=!1;return}t<tn.k&&tn.k>0&&(tn.k=0);let i=tn.k;for(;i<e.length-2&&e[i+1][0]<=t;)i++;if(t<e[0][0]||t>e[e.length-1][0]){tn.model.root.visible=!1;return}tn.k=i;let n=e[i],r=e[i+1],a=Lr((t-n[0])/Math.max(.001,r[0]-n[0]),0,1),o=n[1]+(r[1]-n[1])*a,l=n[2]+(r[2]-n[2])*a,c=r[3]-n[3];c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2);let h=Ee.project(o,l,-1,{}),u=tn.model.root;u.visible=!0,u.position.set(o,h.y,l),u.rotation.y=n[3]+c*a}function UM(){let s=()=>Dt.player.vehicle;Ve.on("shiftUp",()=>{(!Pe.autoGears||s().p.ev)&&s().shift(1)}),Ve.on("shiftDown",()=>{(!Pe.autoGears||s().p.ev)&&s().shift(-1)}),Ve.on("camera",()=>{De.next(),Pe.camera=De.mode,uh()}),Ve.on("pause",()=>dh()),Ve.on("pit",()=>{let r=Dt.player;Dt.timeTrial||r.pitState||(r.pitRequested=!r.pitRequested,Dt.message(r.pitRequested?"Box, box \u2014 pit this lap":"Pit request cancelled","info"))}),Ve.on("reset",()=>{let r=Dt.player;Dt.phase==="green"&&!r.pitState&&!r.finished&&r.vehicle.speed<8&&Dt.recoverCar(r)}),Ve.on("drs",()=>{let r=s();r.drsAvailable&&(r.drsOpen=!r.drsOpen)}),Ve.on("mute",()=>{let r=Pi.toggleMute();Dt.message(r?"Audio muted":"Audio on","info")}),Ve.on("tower",()=>document.getElementById("hud").classList.toggle("compact")),document.getElementById("btnStart").addEventListener("click",dm),document.addEventListener("keydown",r=>{!Un&&(r.code==="Enter"||r.code==="Space")&&document.getElementById("startCard").classList.contains("show")&&dm()}),document.getElementById("btnResume").addEventListener("click",()=>dh(!1)),document.getElementById("btnRestart").addEventListener("click",()=>location.reload()),document.getElementById("btnRetire").addEventListener("click",()=>{dh(!1),GM()}),document.getElementById("btnQuit").addEventListener("click",()=>{location.href=go("index")}),document.getElementById("btnResults").addEventListener("click",()=>{location.href=go("results")});let t=document.getElementById("pitCompound");t.innerHTML=Object.values(Bi).map(r=>`<option value="${r.id}">${r.name}</option>`).join(""),t.value=sn==="rain"?"wet":Fr.compound==="soft"?"medium":Fr.compound,xm.pitCompound=t.value,t.addEventListener("change",()=>{Dt.cfg.pitCompound=t.value});let e=document.getElementById("pauseCam");e.value=De.mode,e.addEventListener("change",()=>{De.mode=e.value,De.init=!1,Pe.camera=De.mode,uh()});let i=document.getElementById("pauseLine");i.value=Pe.racingLine,i.addEventListener("change",()=>{Pe.racingLine=i.value,uh(),Dr&&(Se.scene.remove(Dr),Dr=null),vm()});for(let r of["abs","tc"]){let a=document.getElementById("pause_"+r);a.checked=Pe[r],a.addEventListener("change",()=>{Pe[r]=a.checked,Dt.player.vehicle.opts[r]=a.checked,uh()})}document.getElementById("btnPit").addEventListener("click",()=>{let r=Dt.player;!Dt.timeTrial&&!r.pitState&&(r.pitRequested=!0,Dt.message("Box, box \u2014 pit this lap","info")),dh(!1)})}function uh(){let s=br();s.settings=Pe,td(s)}function dm(){Un||(Un=!0,document.getElementById("hud").classList.add("live"),document.getElementById("startCard").classList.remove("show"),Pi.start(nn),xh=performance.now())}function dh(s){!Un||fd||(en=s===void 0?!en:s,document.getElementById("pause").classList.toggle("show",en),document.getElementById("pauseInfo").innerHTML=OM(),en?Pi.suspend():(Pi.resume(),xh=performance.now()))}function OM(){let s=Dt.player,t=s.vehicle;return`<div><span>Position</span><b>${Dt.timeTrial?"\u2014":"P"+s.position}</b></div>
    <div><span>Lap</span><b>${Math.min(Dt.laps,s.lap+1)} / ${Dt.laps}</b></div>
    <div><span>Best lap</span><b>${Ri(s.bestLap)}</b></div>
    <div><span>Penalties</span><b>${s.penalties?"+"+s.penalties+"s":"None"}</b></div>
    <div><span>Track limits</span><b>${s.warnings} / 3</b></div>
    <div><span>Tyres</span><b>${Bi[s.compound].name} \xB7 ${Math.round((1-Math.max(...t.wheels.map(e=>e.wear)))*100)}%</b></div>`}var fh=new U,ud=0;function _m(s){let t=Se.night,e=mi[sn].wet>0;for(let i of Dt.entries){let n=Is.get(i),r=i.vehicle,a=pd(i);n.root.position.set(a.x,a.y,a.z),n.root.rotation.y=a.yaw;let o=Math.cos(a.yaw-Ee.heading[r.q.i>=0?r.q.i:0]);n.root.rotation.x=-Math.atan(r.q.grade*o),n.root.visible=!0;let l=0;for(let h of r.events){if(h.type==="shift"&&h.dir>0&&!r.p.ev&&(l=1,i.isPlayer&&Pi.oneShot("pop",.6)),h.type==="wall"&&h.speed>2.5)BM(i,h.speed,h.x,h.z),i.isPlayer&&Ve.rumble(Math.min(1,h.speed/12),.6,120+Math.min(300,h.speed*25));else if(h.type==="wall"&&h.scrape>5&&h.kind!=="tyres"&&Math.random()<.6){let u=Math.min(6,1+Math.round(h.scrape/8));for(let d=0;d<u;d++)Ls.emit(h.x,r.y+.25,h.z,r.vx*.7+(Math.random()-.5)*3,Math.random()*2.5,r.vz*.7+(Math.random()-.5)*3,.14,.2+Math.random()*.3,1,1,.6,.22,0)}h.type==="shiftDenied"&&i.isPlayer&&Dt.message("Downshift refused \u2014 over-rev protection","warn")}r.events.length=0,!r.p.ev&&r.limiter>.05&&(l=Math.max(l,.6)),!r.p.ev&&r.controls.throttle<.05&&r.rpm>r.p.engine.redline*.7&&Math.random()<.08&&(l=Math.max(l,.7),i.isPlayer&&Pi.oneShot("pop",.35));let c=_o(a.x,a.z);n.setDetail(i.isPlayer||c<45?0:c<160?1:2),n.update(r,{night:t,wet:e,flame:l}),i.vehicle.ghost!==n._ghost&&(n._ghost=i.vehicle.ghost,n.mats.paint.transparent=n._ghost,n.mats.paint.opacity=n._ghost?.55:1)}}function BM(s,t,e,i){let n=s.vehicle.y+.4,r=Math.min(40,Math.round(t*2));for(let a=0;a<r;a++)Ls.emit(e,n,i,(Math.random()-.5)*10+s.vehicle.vx*.4,Math.random()*6,(Math.random()-.5)*10+s.vehicle.vz*.4,.22,.25+Math.random()*.4,1,1,.55,.2,0);for(let a=0;a<6;a++)Ur.emit(e,n,i,(Math.random()-.5)*2,1,(Math.random()-.5)*2,1.2,1.4,.35,.55,.55,.55,2.5);(s.isPlayer||_o(e,i)<60)&&Pi.oneShot("impact",t),s.isPlayer&&(Nr=Math.min(.5,t*.03))}function _o(s,t){let e=De.camera.position;return Math.hypot(e.x-s,e.z-t)}var fm={[fe.GRASS]:[.36,.34,.22],[fe.GRAVEL]:[.62,.56,.45],[fe.RUNOFF]:[.5,.5,.5]};function zM(s){let t=mi[sn].wet>0,e=Se.night?.2:mi[sn].cloud>.7?.62:1;for(let i of Dt.entries){let n=i.vehicle,r=_o(n.x,n.z);if(r>220){for(let c=0;c<4;c++)vo.add(i.id+c,0,0,0,0,0,0);continue}let a=Math.sin(n.yaw),o=Math.cos(n.yaw),l=n.mass*9.81/4;for(let c=0;c<4;c++){let h=n.wheels[c],u=n.x+a*h.pF+o*h.pL,d=n.z+o*h.pF-a*h.pL,f=Math.sin(n.yaw+h.steer),p=Math.cos(n.yaw+h.steer),x=h.surface===fe.GRASS||h.surface===fe.GRAVEL,m=Lr((h.slip-.92)*1.6,0,1)*Lr(h.fz/l,.3,1.4),g=h.omega===0&&n.speed>3?1:0,v=Math.max(m,g)*(n.speed>2?1:0);x&&n.speed>2&&(v=Math.max(v,.35));let M=x?fm[h.surface]:[.03,.03,.035];if(vo.add(i.id+c,u,n.y,d,f,p,v*(t&&!x?.4:1),.3,M),!x&&!t&&h.slipV>4&&h.slip>1.15&&Math.random()<.55){let w=Lr((h.slipV-4)/12,.1,.55);Ur.emit(u,n.y+.3,d,n.vx*.25+(Math.random()-.5),.6+Math.random()*.6,n.vz*.25+(Math.random()-.5),1,1.6+Math.random(),w,.86*e,.86*e,.88*e,3.2)}let _=h.surface===fe.GRAVEL;if(x&&n.speed>6&&Math.random()<(_?.45:.12)){let w=fm[h.surface];Ur.emit(u,n.y+.2,d,n.vx*.3+(Math.random()-.5)*2,.6+Math.random()*.8,n.vz*.3+(Math.random()-.5)*2,.8,_?1.4:.9,_?.32:.16,w[0]*e,w[1]*e,w[2]*e,_?2.4:1.6)}if(Or&&!h.front&&n.speed>12&&r<160){let w=Math.min(3,Math.floor(n.speed/18));for(let b=0;b<w;b++)Or.emit(u-a*.4,n.y+.25,d-o*.4,n.vx*.55+(Math.random()-.5)*3,.6+Math.random()*1.6,n.vz*.55+(Math.random()-.5)*3,.9,.7+Math.random()*.5,.1,.82*e,.85*e,.9*e,3.2)}}if(n.bottoming>.5&&n.speed>40&&Math.random()<.5)for(let c=0;c<4;c++)Ls.emit(n.x-a*1.2,n.y+.05,n.z-o*1.2,n.vx*.6+(Math.random()-.5)*4,Math.random()*3,n.vz*.6+(Math.random()-.5)*4,.16,.2+Math.random()*.25,1,1,.62,.25,0)}vo.flush()}function kM(){for(let s of Dt.events)if(s.type==="light")Pi.oneShot("beep");else if(s.type==="go")Pi.oneShot("go"),Ps.showBanner("GO GO GO","go",1.4);else if(s.type==="contact"&&s.speed>1.5){(s.player||_o(s.x,s.z)<80)&&Pi.oneShot("impact",s.speed);for(let t=0;t<Math.min(20,s.speed*2);t++)Ls.emit(s.x,.4+Ee.py[Ee.project(s.x,s.z,-1,{}).i],s.z,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.2,.3,1,1,.6,.2,0);s.player&&(Nr=Math.min(.45,s.speed*.03))}else if(s.type==="penalty"){Nr=.5;let t=Dt.player.penaltyLog.at(-1);Ps.showBanner(`+${t.seconds}s PENALTY<small>${t.reason}</small>`,"penalty",3)}else s.type==="bestLap"?Ps.showBanner(`PERSONAL BEST<small>${Ri(s.time)}</small>`,"best",2.5):s.type==="finish"&&HM();Dt.events.length=0;for(let s of Dt.entries)s.lap!==s._lapSeen&&(s._lapSeen=s.lap,s.posHist.push(s.position))}function HM(){let s=Dt.player;Ps.showBanner(Dt.timeTrial?`SESSION COMPLETE<small>Best ${Ri(s.bestLap)}</small>`:`P${s.position} \xB7 CHEQUERED FLAG`,"finish",6),Dt.timeTrial&&(Dt.done=!0)}function GM(){let s=Dt.player;s.retired=!0,s.vehicle.retired=!0,Dt.message("Retired from the session","warn");for(let t of Dt.entries)t.finished||(t.finished=!0,t.finishTime=null,t.dnfTime=!0,Dt.finishOrder.push(t));Dt.done=!0}function VM(){if(fd)return;fd=!0;let s=Dt.player,t=Dt.classification(),e=t.find(c=>c.isPlayer),i={date:Date.now(),mode:yi,trackId:Ee.def.id,carId:nn.id,laps:Dt.laps,weather:sn,time:mh,difficulty:xi.difficulty,trackLength:Ee.length,classification:t.map(c=>({...c,penaltyLog:c.penaltyLog})),player:{pos:e.pos,startPos:s.startPos,laps:s.laps,bestLap:s.bestLap,topSpeed:s.topSpeed,maxG:s.maxG,penalties:s.penalties,penaltyLog:s.penaltyLog,warnings:s.warnings,pitStops:s.pitStops,retired:!!s.retired,telemetry:s.bestTelemetry||s.lastTrace||[],damage:s.vehicle.totalDamage(),tyreWear:s.vehicle.wheels.map(c=>c.wear),fuelLeft:s.vehicle.fuel/.74},lapChart:Dt.entries.map(c=>({code:c.code,color:c.color,isPlayer:c.isPlayer,positions:c.posHist})),fastest:Dt.bestLap?{code:Dt.bestLap.entry.code,name:Dt.bestLap.entry.name,time:Dt.bestLap.time,isPlayer:Dt.bestLap.entry.isPlayer}:null},n=br(),r=n.profile;Dt.timeTrial||(r.races++,e.pos===1&&!s.retired&&r.wins++,e.pos<=3&&!s.retired&&r.podiums++,s.startPos===1&&r.poles++,i.fastest&&i.fastest.isPlayer&&r.fastestLaps++),r.distance+=Math.max(0,s.dist)/1e3,r.penalties+=s.penaltyLog.length;let a=ed(Ee.def.id,nn.id);if(s.bestLap&&(!r.records[a]||s.bestLap<r.records[a].time)&&(r.records[a]={time:s.bestLap,date:Date.now(),weather:sn},i.newRecord=!0),Dt.timeTrial&&s.bestTelemetry&&s.bestLap&&(!n.ghosts[a]||s.bestLap<n.ghosts[a].time)&&(n.ghosts[a]={time:s.bestLap,trace:s.bestTelemetry.map(c=>[c[4],c[6],c[7],c[8]])}),r.history.unshift({date:Date.now(),mode:yi,trackId:Ee.def.id,carId:nn.id,pos:e.pos,field:t.length,bestLap:s.bestLap,penalties:s.penalties,retired:!!s.retired}),r.history=r.history.slice(0,40),yi==="championship"&&n.championship){let c=n.championship,h=[];t.forEach((u,d)=>{let f=u.retired||u.total==null?0:bp[d]||0;u.fastest&&d<10&&f>0&&(f+=1);let p=c.standings[u.code]||(c.standings[u.code]={name:u.name,code:u.code,color:u.color,isPlayer:u.isPlayer,points:0,wins:0,podiums:0});p.points+=f,d===0&&p.wins++,d<3&&p.podiums++,h.push({code:u.code,pts:f})}),c.results.push({trackId:Ee.def.id,awarded:h,pos:e.pos}),c.round++,i.championship={round:c.round,of:c.tracks.length,awarded:h}}n.lastResult=i,td(n);let o=document.getElementById("finish"),l=t.slice(0,10).map(c=>`<tr class="${c.isPlayer?"me":""}"><td>${c.pos}</td><td><i style="background:${c.color}"></i>${c.code}</td><td>${c.retired?"DNF":c.pos===1?Ri(c.total):typeof c.gap=="number"?"+"+c.gap.toFixed(3):c.gap||"DNF"}</td><td>${Ri(c.bestLap)}</td><td>${c.penalties?"+"+c.penalties+"s":""}</td></tr>`).join("");document.getElementById("finishTitle").textContent=s.retired?"RETIRED":Dt.timeTrial?"SESSION COMPLETE":`P${e.pos}`,document.getElementById("finishSub").textContent=Dt.timeTrial?`Best lap ${Ri(s.bestLap)}${i.newRecord?" \xB7 NEW RECORD":""}`:`${Ee.def.name} \xB7 ${Dt.laps} lap${Dt.laps>1?"s":""}${i.newRecord?" \xB7 NEW LAP RECORD":""}`,document.getElementById("finishTable").innerHTML=Dt.timeTrial?s.laps.map(c=>`<tr><td>${c.n}</td><td>Lap</td><td>${Ri(c.time)}</td><td>${c.valid?"":"DELETED"}</td><td></td></tr>`).join(""):l,o.classList.add("show")}var xh=performance.now(),ph=0,dd=0,pm=0,ym=0;function Mm(s){if(requestAnimationFrame(Mm),!Dt)return;let t=(s-xh)/1e3;xh=s,Un&&!en&&document.visibilityState==="visible"&&(Se.adapt(t*1e3,Pe.dynamicRes!==!1),Se.downgraded&&!Se._told&&(Se._told=!0,Dt.message("Graphics too heavy for this card \u2014 ambient occlusion switched off. Choose Auto in Settings for a smooth frame rate.","warn"))),bm(Lr(t,0,.05),s)}function Sm(s){let t=Dt.player.vehicle;if(Ve.update(s,t.speed),Ve.analog&&Ve.pad){let i=0,n=0,r=0;for(let o of t.wheels)o.surface===1?i++:o.surface>=2&&o.surface<=3&&n++,r=Math.max(r,o.slip||0);let a=Math.min(1,t.speed/30);i?Ve.rumble(.25*a,.55*a,90):n?Ve.rumble(.35*a,.2*a,90):r>1.25&&t.speed>4&&Ve.rumble(0,Math.min(.5,(r-1.25)*.8),70)}let e=Ve.raw;Dt.update(s,(i,n,r)=>{lm(i,e,n,Pe,IM),(r.phase==="grid"||r.phase==="lights")&&e.throttle<.05&&(i.controls.brake=Math.max(i.controls.brake,1))}),Dt.frame(s),kM(),ym+=s,Dt.done&&!hm&&(hm=!0,setTimeout(VM,Dt.timeTrial?2500:1500))}function bm(s,t=performance.now()){ph+=s,dd++,ph>.5&&(pm=Math.round(dd/ph),ph=0,dd=0);let e=Dt.player.vehicle;Un&&!en&&Sm(s);let i=Dt.player;_m(s),FM(),Un&&!en&&zM(s);let n=pd(i);De.update(s,e,n,Is.get(i),{lookBack:Ve.lookBack,groundAt:Cs.heightFn});let r=window.innerHeight/(2*Math.tan(In.degToRad(De.camera.fov)/2));en||(Ur.update(s,r),Ls.update(s,r),Or&&Or.update(s,r)),Ir&&!en&&Ir.update(s,De.camera.position,{x:e.vx,z:e.vz}),Cs.update(ym),fh.set(n.x,n.y,n.z),Se.followShadow(fh),ud-=s,ud<=0&&(ud=.4,Se.placeLamps(Cs.lamps,De.camera.position));let a=Dt.phase==="lights"?Dt.lights:0;Cs.startLights.forEach((l,c)=>{l.emissiveIntensity=c<a?6:0});for(let l of Cs.marshals){let c=Dt.sectorOf(l.s),h=Dt.sectorYellow[c]>0,u=Dt.phase==="green"&&Dt.time<12,d=h?16765503:Dt.phase==="chequered"?16777215:u?3727483:0;l._c!==d?(l._c=d,l.mat.emissive.setHex(d||0),l.mat.emissiveIntensity=d?Math.sin(t*.012)>0?2.5:1.2:0):d&&(l.mat.emissiveIntensity=Math.sin(t*.012)>0?2.5:1.2)}if(Un&&!en){let l=null,c=1/0;for(let d of Dt.entries){if(d.isPlayer)continue;let f=_o(d.vehicle.x,d.vehicle.z);f<c&&(c=f,l=d.vehicle)}let h=De.camera,u=Math.atan2(h.getWorldDirection(fh).x,fh.z);Pi.update(s,e,l,{x:h.position.x,z:h.position.z,yaw:u})}Un&&Ps.update(en?0:s,{camera:De.name,fps:pm,res:Math.round(Se.scale*100),quality:Se.qualityName}),Nr=Math.max(0,Nr-s*1.6);let o=De.mode==="chase"||De.mode==="far"||De.mode==="bonnet"||De.mode==="cockpit";Se.render(De.camera,{speed:o?Lr((e.speed-45)/45,0,1):0,flash:Nr})}LM().then(()=>requestAnimationFrame(Mm)).catch(s=>{console.error(s),mm.textContent="Could not start the race: "+s.message,document.getElementById("loading").classList.add("error")});})();
