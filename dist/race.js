(()=>{var Xd=0,Kh=1,qd=2;var hs=1,Yd=2,cr=3,zi=0,Ve=1,Ue=2,Si=0,ki=1,Hn=2,Qh=3,jh=4,Zd=5;var us=100,$d=101,Jd=102,Kd=103,Qd=104,jd=200,tf=201,ef=202,nf=203,tu=204,eu=205,sf=206,rf=207,af=208,of=209,lf=210,cf=211,hf=212,uf=213,df=214,jo=0,tl=1,el=2,Ws=3,nl=4,il=5,sl=6,rl=7,nu=0,ff=1,pf=2,ni=0,Oa=1,Ba=2,za=3,ds=4,ka=5,Ha=6,Ga=7;var iu=300,fs=301,hr=302,Ol=303,Bl=304,Xs=1e3,fn=1001,al=1002,ke=1003,mf=1004;var Va=1005;var cn=1006,zl=1007;var Gn=1008;var pn=1009,su=1010,ru=1011,ur=1012,kl=1013,Vn=1014,In=1015,We=1016,Hl=1017,Gl=1018,ps=1020,au=35902,ou=35899,lu=1021,cu=1022,Wn=1023,xi=1026,bi=1027,Vl=1028,Wl=1029,Hi=1030,Xl=1031;var ql=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Yl=35840,Zl=35841,$l=35842,Jl=35843,Kl=36196,Ql=37492,jl=37496,tc=37488,ec=37489,Za=37490,nc=37491,ic=37808,sc=37809,rc=37810,ac=37811,oc=37812,lc=37813,cc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,_c=36494,vc=36495,yc=36283,Mc=36284,$a=36285,Sc=36286;var Qr=2300,ol=2301,Ko=2302,Oh=2303,Bh=2400,zh=2401,kh=2402;var gf=3200;var bc=0,xf=1,Xn="",Ke="srgb",jr="srgb-linear",ta="linear",me="srgb";var Qo=7680;var _f=519,vf=512,yf=513,Mf=514,hu=515,Sf=516,bf=517,uu=518,du=519,fu=35044,wi=35048;var pu="300 es",Pn=2e3,qs=2001;function cm(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function hm(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function wf(){let s=ea("canvas");return s.style.display="block",s}var sd={},Ys=null;function na(...s){let t="THREE."+s.shift();Ys?Ys("log",t,...s):console.log(t,...s)}function Tf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Yt(...s){s=Tf(s);let t="THREE."+s.shift();if(Ys)Ys("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Kt(...s){s=Tf(s);let t="THREE."+s.shift();if(Ys)Ys("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function rs(...s){let t=s.join(" ");t in sd||(sd[t]=!0,Yt(...s))}function Ef(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Af={[jo]:jo,[el]:sl,[nl]:nl,[Ws]:il,[tl]:tl,[sl]:el,[rl]:rl,[il]:Ws},Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],rd=1234567,Zr=Math.PI/180,as=180/Math.PI;function Ti(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[s&255]+nn[s>>8&255]+nn[s>>16&255]+nn[s>>24&255]+"-"+nn[t&255]+nn[t>>8&255]+"-"+nn[t>>16&15|64]+nn[t>>24&255]+"-"+nn[e&63|128]+nn[e>>8&255]+"-"+nn[e>>16&255]+nn[e>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ie(s,t,e){return Math.max(t,Math.min(e,s))}function mu(s,t){return(s%t+t)%t}function um(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function dm(s,t,e){return s!==t?(e-s)/(t-s):0}function $r(s,t,e){return(1-e)*s+e*t}function fm(s,t,e,n){return $r(s,t,1-Math.exp(-e*n))}function pm(s,t=1){return t-Math.abs(mu(s,t*2)-t)}function mm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gm(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xm(s,t){return s+Math.floor(Math.random()*(t-s+1))}function _m(s,t){return s+Math.random()*(t-s)}function vm(s){return s*(.5-Math.random())}function ym(s){s!==void 0&&(rd=s);let t=rd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Mm(s){return s*Zr}function Sm(s){return s*as}function bm(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function wm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function gu(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Tm(s,t,e,n,i){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*p,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*p,o*c);break;case"ZYZ":s.set(l*p,l*f,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function wc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function xu(s,t){if(t.constructor===Float32Array)return s;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function _u(s,t){if(t.constructor===Float32Array)return s;let e=wc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Ei={DEG2RAD:Zr,RAD2DEG:as,generateUUID:Ti,clamp:ie,euclideanModulo:mu,mapLinear:um,inverseLerp:dm,lerp:$r,damp:fm,pingpong:pm,smoothstep:mm,smootherstep:gm,randInt:xm,randFloat:_m,randFloatSpread:vm,seededRandom:ym,degToRad:Mm,radToDeg:Sm,isPowerOfTwo:bm,ceilPowerOfTwo:wm,floorPowerOfTwo:gu,setQuaternionFromProperEuler:Tm,normalize:_u,denormalize:xu},wu=class wu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wu.prototype.isVector2=!0;var st=wu,yn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],f=r[a+1],p=r[a+2],x=r[a+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),v=Math.sin(_);g=Math.sin(g*_)/v,o=Math.sin(o*_)/v,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+x*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),d=l(n/2),f=l(i/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-i)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tu=class Tu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tu.prototype.isVector3=!0;var D=Tu,dh=new D,ad=new yn,Eu=class Eu{constructor(t,e,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=i[0],m=i[3],g=i[6],_=i[1],v=i[4],M=i[7],w=i[2],b=i[5],y=i[8];return r[0]=a*x+o*_+l*w,r[3]=a*m+o*v+l*b,r[6]=a*g+o*M+l*y,r[1]=c*x+h*_+u*w,r[4]=c*m+h*v+u*b,r[7]=c*g+h*M+u*y,r[2]=d*x+f*_+p*w,r[5]=d*m+f*v+p*b,r[8]=d*g+f*M+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+i*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=d*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fh.makeScale(t,e)),this}rotate(t){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fh.makeRotation(-t)),this}translate(t,e){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eu.prototype.isMatrix3=!0;var ee=Eu,fh=new ee,od=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ld=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){let s={enabled:!0,workingColorSpace:jr,spaces:{},convert:function(i,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(i.r=gi(i.r),i.g=gi(i.g),i.b=gi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Xn?ta:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[jr]:{primaries:t,whitePoint:n,transfer:ta,toXYZ:od,fromXYZ:ld,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:n,transfer:me,toXYZ:od,fromXYZ:ld,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),s}var re=Em();function gi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Vs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ts,ll=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ts===void 0&&(Ts=ea("canvas")),Ts.width=t.width,Ts.height=t.height;let i=Ts.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Ts}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=gi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gi(e[n]/255)*255):e[n]=gi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Am=0,Zs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Ti(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ph(i[a].image)):r.push(ph(i[a]))}else r=ph(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ph(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ll.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Rm=0,mh=new D,hn=class s extends Qn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=fn,i=fn,r=cn,a=Gn,o=Wn,l=pn,c=s.DEFAULT_ANISOTROPY,h=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Ti(),this.name="",this.source=new Zs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mh).x}get height(){return this.source.getSize(mh).y}get depth(){return this.source.getSize(mh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xs:t.x=t.x-Math.floor(t.x);break;case fn:t.x=t.x<0?0:1;break;case al:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xs:t.y=t.y-Math.floor(t.y);break;case fn:t.y=t.y<0?0:1;break;case al:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=iu;hn.DEFAULT_ANISOTROPY=1;var Au=class Au{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,M=(f+1)/2,w=(g+1)/2,b=(h+d)/4,y=(u+x)/4,S=(p+m)/4;return v>M&&v>w?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=b/n,r=y/n):M>w?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=y/r,i=S/r),this.set(n,i,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Au.prototype.isVector4=!0;var Re=Au,cl=class extends Qn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new hn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:cn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new Zs(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ne=class extends cl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ia=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hl=class extends hn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=ke,this.minFilter=ke,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ul=class Ul{constructor(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m)}set(t,e,n,i,r,a,o,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d+x*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,x=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-x*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Pm)}lookAt(t,e,n){let i=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Pi.crossVectors(n,_n),Pi.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Pi.crossVectors(n,_n)),Pi.normalize(),Mo.crossVectors(_n,Pi),i[0]=Pi.x,i[4]=Mo.x,i[8]=_n.x,i[1]=Pi.y,i[5]=Mo.y,i[9]=_n.y,i[2]=Pi.z,i[6]=Mo.z,i[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],_=n[3],v=n[7],M=n[11],w=n[15],b=i[0],y=i[4],S=i[8],P=i[12],C=i[1],I=i[5],O=i[9],H=i[13],R=i[2],L=i[6],B=i[10],z=i[14],$=i[3],k=i[7],q=i[11],j=i[15];return r[0]=a*b+o*C+l*R+c*$,r[4]=a*y+o*I+l*L+c*k,r[8]=a*S+o*O+l*B+c*q,r[12]=a*P+o*H+l*z+c*j,r[1]=h*b+u*C+d*R+f*$,r[5]=h*y+u*I+d*L+f*k,r[9]=h*S+u*O+d*B+f*q,r[13]=h*P+u*H+d*z+f*j,r[2]=p*b+x*C+m*R+g*$,r[6]=p*y+x*I+m*L+g*k,r[10]=p*S+x*O+m*B+g*q,r[14]=p*P+x*H+m*z+g*j,r[3]=_*b+v*C+M*R+w*$,r[7]=_*y+v*I+M*L+w*k,r[11]=_*S+v*O+M*B+w*q,r[15]=_*P+v*H+M*z+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],x=t[7],m=t[11],g=t[15],_=l*f-c*d,v=o*f-c*u,M=o*d-l*u,w=a*f-c*h,b=a*d-l*h,y=a*u-o*h;return e*(x*_-m*v+g*M)-n*(p*_-m*w+g*b)+i*(p*v-x*w+g*y)-r*(p*M-x*b+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],x=t[13],m=t[14],g=t[15],_=e*o-n*a,v=e*l-i*a,M=e*c-r*a,w=n*l-i*o,b=n*c-r*o,y=i*c-r*l,S=h*x-u*p,P=h*m-d*p,C=h*g-f*p,I=u*m-d*x,O=u*g-f*x,H=d*g-f*m,R=_*H-v*O+M*I+w*C-b*P+y*S;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return t[0]=(o*H-l*O+c*I)*L,t[1]=(i*O-n*H-r*I)*L,t[2]=(x*y-m*b+g*w)*L,t[3]=(d*b-u*y-f*w)*L,t[4]=(l*C-a*H-c*P)*L,t[5]=(e*H-i*C+r*P)*L,t[6]=(m*M-p*y-g*v)*L,t[7]=(h*y-d*M+f*v)*L,t[8]=(a*O-o*C+c*S)*L,t[9]=(n*C-e*O-r*S)*L,t[10]=(p*b-x*M+g*_)*L,t[11]=(u*M-h*b-f*_)*L,t[12]=(o*P-a*I-l*S)*L,t[13]=(e*I-n*P+i*S)*L,t[14]=(x*v-p*w-m*_)*L,t[15]=(h*w-u*v+d*_)*L,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,x=a*h,m=a*u,g=o*u,_=l*c,v=l*h,M=l*u,w=n.x,b=n.y,y=n.z;return i[0]=(1-(x+g))*w,i[1]=(f+M)*w,i[2]=(p-v)*w,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(d+g))*b,i[6]=(m+_)*b,i[7]=0,i[8]=(p+v)*y,i[9]=(m-_)*y,i[10]=(1-(d+x))*y,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Es.set(i[0],i[1],i[2]).length(),o=Es.set(i[4],i[5],i[6]).length(),l=Es.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,e.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Pn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===qs)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=Pn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),d=-(e+t)/(e-t),f=-(n+i)/(n-i),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Pn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===qs)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ul.prototype.isMatrix4=!0;var ae=Ul,Es=new D,Un=new ae,Cm=new D(0,0,0),Pm=new D(1,1,1),Pi=new D,Mo=new D,_n=new D,cd=new ae,hd=new yn,_i=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ie(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hd.setFromEuler(this),this.setFromQuaternion(hd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Im=0,ud=new D,As=new yn,hi=new ae,So=new D,Or=new D,Lm=new D,Dm=new yn,dd=new D(1,0,0),fd=new D(0,1,0),pd=new D(0,0,1),md={type:"added"},Nm={type:"removed"},Rs={type:"childadded",child:null},gh={type:"childremoved",child:null},Fe=class s extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Im++}),this.uuid=Ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new _i,n=new yn,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ae},normalMatrix:{value:new ee}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(fd,t)}rotateZ(t){return this.rotateOnAxis(pd,t)}translateOnAxis(t,e){return ud.copy(t).applyQuaternion(this.quaternion),this.position.add(ud.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(fd,t)}translateZ(t){return this.translateOnAxis(pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?So.copy(t):So.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Or,So,this.up):hi.lookAt(So,Or,this.up),this.quaternion.setFromRotationMatrix(hi),i&&(hi.extractRotation(i.matrixWorld),As.setFromRotationMatrix(hi),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Kt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(md),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):Kt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nm),gh.child=t,this.dispatchEvent(gh),gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(md),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Fe.DEFAULT_UP=new D(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Te=class extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fm={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fm)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},bo={h:0,s:0,l:0};function xh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ut=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=re.workingColorSpace){return this.r=t,this.g=e,this.b=n,re.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=re.workingColorSpace){if(t=mu(t,1),e=ie(e,0,1),n=ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=xh(a,r,t+1/3),this.g=xh(a,r,t),this.b=xh(a,r,t-1/3)}return re.colorSpaceToWorking(this,i),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let n=Rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gi(t.r),this.g=gi(t.g),this.b=gi(t.b),this}copyLinearToSRGB(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return re.workingToColorSpace(sn.copy(this),t),Math.round(ie(sn.r*255,0,255))*65536+Math.round(ie(sn.g*255,0,255))*256+Math.round(ie(sn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.workingToColorSpace(sn.copy(this),e);let n=sn.r,i=sn.g,r=sn.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.workingToColorSpace(sn.copy(this),e),t.r=sn.r,t.g=sn.g,t.b=sn.b,t}getStyle(t=Ke){re.workingToColorSpace(sn.copy(this),t);let e=sn.r,n=sn.g,i=sn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Ii),this.setHSL(Ii.h+t,Ii.s+e,Ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ii),t.getHSL(bo);let n=$r(Ii.h,bo.h,e),i=$r(Ii.s,bo.s,e),r=$r(Ii.l,bo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new Ut;Ut.NAMES=Rf;var ra=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Js=class extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},On=new D,ui=new D,_h=new D,di=new D,Cs=new D,Ps=new D,gd=new D,vh=new D,yh=new D,Mh=new D,Sh=new Re,bh=new Re,wh=new Re,mi=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),On.subVectors(t,e),i.cross(On);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){On.subVectors(i,e),ui.subVectors(n,e),_h.subVectors(t,e);let a=On.dot(On),o=On.dot(ui),l=On.dot(_h),c=ui.dot(ui),h=ui.dot(_h),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,di)===null?!1:di.x>=0&&di.y>=0&&di.x+di.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,di.x),l.addScaledVector(a,di.y),l.addScaledVector(o,di.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return Sh.setScalar(0),bh.setScalar(0),wh.setScalar(0),Sh.fromBufferAttribute(t,e),bh.fromBufferAttribute(t,n),wh.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Sh,r.x),a.addScaledVector(bh,r.y),a.addScaledVector(wh,r.z),a}static isFrontFacing(t,e,n,i){return On.subVectors(n,e),ui.subVectors(t,e),On.cross(ui).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return On.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),On.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Cs.subVectors(i,n),Ps.subVectors(r,n),vh.subVectors(t,n);let l=Cs.dot(vh),c=Ps.dot(vh);if(l<=0&&c<=0)return e.copy(n);yh.subVectors(t,i);let h=Cs.dot(yh),u=Ps.dot(yh);if(h>=0&&u<=h)return e.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Cs,a);Mh.subVectors(t,r);let f=Cs.dot(Mh),p=Ps.dot(Mh);if(p>=0&&f<=p)return e.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ps,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return gd.subVectors(r,i),o=(u-h)/(u-h+(f-p)),e.copy(i).addScaledVector(gd,o);let g=1/(m+x+d);return a=x*g,o=d*g,e.copy(n).addScaledVector(Cs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Br),To.subVectors(this.max,Br),Is.subVectors(t.a,Br),Ls.subVectors(t.b,Br),Ds.subVectors(t.c,Br),Li.subVectors(Ls,Is),Di.subVectors(Ds,Ls),ts.subVectors(Is,Ds);let e=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-ts.z,ts.y,Li.z,0,-Li.x,Di.z,0,-Di.x,ts.z,0,-ts.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-ts.y,ts.x,0];return!Th(e,Is,Ls,Ds,To)||(e=[1,0,0,0,1,0,0,0,1],!Th(e,Is,Ls,Ds,To))?!1:(Eo.crossVectors(Li,Di),e=[Eo.x,Eo.y,Eo.z],Th(e,Is,Ls,Ds,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new D,new D,new D,new D,new D,new D,new D,new D],Bn=new D,wo=new jn,Is=new D,Ls=new D,Ds=new D,Li=new D,Di=new D,ts=new D,Br=new D,To=new D,Eo=new D,es=new D;function Th(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){es.fromArray(s,r);let o=i.x*Math.abs(es.x)+i.y*Math.abs(es.y)+i.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),h=n.dot(es);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var ze=new D,Ao=new st,Um=0,ve=class extends Qn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Um++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=t!==void 0?wc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ao.fromBufferAttribute(this,e),Ao.applyMatrix3(t),this.setXY(e,Ao.x,Ao.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_u(t,this.array)}};var aa=class extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oa=class extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Om=new jn,zr=new D,Eh=new D,ti=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Om.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(zr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(Eh)),this.expandByPoint(zr.copy(t.center).sub(Eh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Bm=0,Cn=new ae,Ah=new Fe,Ns=new D,vn=new jn,kr=new jn,$e=new D,fe=class s extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bm++}),this.uuid=Ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cm(t)?oa:aa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return Ah.lookAt(t),Ah.updateMatrix(),this.applyMatrix4(Ah.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];vn.setFromBufferAttribute(r),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Kt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Kt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(vn.min,kr.min),vn.expandByPoint($e),$e.addVectors(vn.max,kr.max),vn.expandByPoint($e)):(vn.expandByPoint(kr.min),vn.expandByPoint(kr.max))}vn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)$e.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared($e));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(Ns.fromBufferAttribute(t,c),$e.add(Ns)),i=Math.max(i,n.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Kt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Kt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new D,l[P]=new D;let h=new D,u=new D,d=new D,f=new st,p=new st,x=new st,m=new D,g=new D;function _(P,C,I){c[P]=c[C]=c[I]=1,h.fromBufferAttribute(n,P),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,I),f.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let O=1/(p.x*x.y-x.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(O),o[P].add(m),o[C].add(m),o[I].add(m),l[P].add(g),l[C].add(g),l[I].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let P=0,C=v.length;P<C;++P){let I=v[P],O=I.start,H=I.count;for(let R=O,L=O+H;R<L;R+=3)_(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let M=new D,w=new D,b=new D,y=new D;function S(P){b.fromBufferAttribute(i,P),y.copy(b);let C=o[P];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),w.crossVectors(y,C);let O=w.dot(l[P])<0?-1:1;a.setXYZW(P,M.x,M.y,M.z,O)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)$e.fromBufferAttribute(t,e),$e.normalize(),t.setXYZ(e,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new ve(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fu,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=xd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function xd(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ti()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ln=new D,Ks=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?wc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyMatrix4(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.applyNormalMatrix(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ln.fromBufferAttribute(this,e),ln.transformDirection(t),this.setXYZ(e,ln.x,ln.y,ln.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):xu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_u(t,this.data.array)}},Rh=new D,zm=new D,km=new ee,zn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Rh.subVectors(n,e).cross(zm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Rh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||km.getNormalMatrix(t),i=this.coplanarPoint(Rh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hm=0,kn=class extends Qn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Ti(),this.name="",this.type="Material",this.blending=ki,this.side=zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=eu,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_f,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qo,this.stencilZFail=Qo,this.stencilZPass=Qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ut().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new zn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qs=class extends kn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fs,Hr=new D,Us=new D,Os=new D,Bs=new st,Gr=new st,Cf=new ae,Ro=new D,Vr=new D,Co=new D,_d=new st,Ch=new st,vd=new st,ca=class extends Fe{constructor(t=new Qs){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new la(e,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Ks(n,3,0,!1)),Fs.setAttribute("uv",new Ks(n,2,3,!1))}this.geometry=Fs,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Kt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Us.setFromMatrixScale(this.matrixWorld),Cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Us.multiplyScalar(-Os.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Po(Ro.set(-.5,-.5,0),Os,a,Us,i,r),Po(Vr.set(.5,-.5,0),Os,a,Us,i,r),Po(Co.set(.5,.5,0),Os,a,Us,i,r),_d.set(0,0),Ch.set(1,0),vd.set(1,1);let o=t.ray.intersectTriangle(Ro,Vr,Co,!1,Hr);if(o===null&&(Po(Vr.set(-.5,.5,0),Os,a,Us,i,r),Ch.set(0,1),o=t.ray.intersectTriangle(Ro,Co,Vr,!1,Hr),o===null))return;let l=t.ray.origin.distanceTo(Hr);l<t.near||l>t.far||e.push({distance:l,point:Hr.clone(),uv:mi.getInterpolation(Hr,Ro,Vr,Co,_d,Ch,vd,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Po(s,t,e,n,i,r){Bs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Gr.x=r*Bs.x-i*Bs.y,Gr.y=i*Bs.x+r*Bs.y):Gr.copy(Bs),s.copy(t),s.x+=Gr.x,s.y+=Gr.y,s.applyMatrix4(Cf)}var pi=new D,Ph=new D,Io=new D,Lo=new D,js=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ph.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Lo.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Io),o=Lo.dot(this.direction),l=-Lo.dot(Io),c=Lo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Ph).addScaledVector(Io,d),f}intersectSphere(t,e){if(t.radius<0)return null;pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),i=pi.dot(pi)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,x=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,M=Math.abs(l),w=Math.abs(c),b=Math.abs(h),y,S,P,C,I,O,H,R,L,B,z,$;if(M>=w&&M>=b?(P=l,O=u,L=p,$=g,l>=0?(y=c,S=h,C=d,I=f,H=x,R=m,B=_,z=v):(y=h,S=c,C=f,I=d,H=m,R=x,B=v,z=_)):w>=b?(P=c,O=d,L=x,$=_,c>=0?(y=h,S=l,C=f,I=u,H=m,R=p,B=v,z=g):(y=l,S=h,C=u,I=f,H=p,R=m,B=g,z=v)):(P=h,O=f,L=m,$=v,h>=0?(y=l,S=c,C=u,I=d,H=p,R=x,B=g,z=_):(y=c,S=l,C=d,I=u,H=x,R=p,B=_,z=g)),P===0)return null;let k=y/P,q=S/P,j=1/P,St=C-k*O,Nt=I-q*O,K=H-k*L,_t=R-q*L,Ct=B-k*$,Ot=z-q*$,ut=Ct*_t-Ot*K,It=St*Ot-Nt*Ct,xe=K*Nt-_t*St;if(i){if(ut<0||It<0||xe<0)return null}else if((ut<0||It<0||xe<0)&&(ut>0||It>0||xe>0))return null;let Xt=ut+It+xe;if(Xt===0)return null;let ne=j*(ut*O+It*L+xe*$);return(Xt>0?ne<0:ne>0)?null:this.at(ne/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends kn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},yd=new ae,ns=new js,Do=new ti,Md=new D,No=new D,Fo=new D,Uo=new D,Ih=new D,Oo=new D,Sd=new D,Bo=new D,xt=class extends Fe{constructor(t=new fe,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){Oo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ih.fromBufferAttribute(u,t),a?Oo.addScaledVector(Ih,h):Oo.addScaledVector(Ih.sub(e),h))}e.add(Oo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(Do.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Do,Md)===null||ns.origin.distanceToSquared(Md)>(t.far-t.near)**2))&&(yd.copy(r).invert(),ns.copy(t.ray).applyMatrix4(yd),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=v;M<w;M+=3){let b=o.getX(M),y=o.getX(M+1),S=o.getX(M+2);i=zo(this,g,t,n,c,h,u,b,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);i=zo(this,a,t,n,c,h,u,_,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=_,w=v;M<w;M+=3){let b=M,y=M+1,S=M+2;i=zo(this,g,t,n,c,h,u,b,y,S),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let _=m,v=m+1,M=m+2;i=zo(this,a,t,n,c,h,u,_,v,M),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Gm(s,t,e,n,i,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===zi,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:s}}function zo(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,No),s.getVertexPosition(l,Fo),s.getVertexPosition(c,Uo);let h=Gm(s,t,e,n,No,Fo,Uo,Sd);if(h){let u=new D;mi.getBarycoord(Sd,No,Fo,Uo,u),i&&(h.uv=mi.getInterpolatedAttribute(i,o,l,c,u,new st)),r&&(h.uv1=mi.getInterpolatedAttribute(r,o,l,c,u,new st)),a&&(h.normal=mi.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new D,materialIndex:0};mi.getNormal(No,Fo,Uo,d.normal),h.face=d,h.barycoord=u}return h}var ha=class extends hn{constructor(t=null,e=1,n=1,i,r,a,o,l,c=ke,h=ke,u,d){super(null,a,o,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var tr=class extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},zs=new ae,bd=new ae,ko=[],wd=new jn,Vm=new ae,Wr=new xt,Xr=new ti,vi=class extends xt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),wd.copy(t.boundingBox).applyMatrix4(zs),this.boundingBox.union(wd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,zs),Xr.copy(t.boundingSphere).applyMatrix4(zs),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,zs),bd.multiplyMatrices(n,zs),Wr.matrixWorld=bd,Wr.raycast(t,ko);for(let a=0,o=ko.length;a<o;a++){let l=ko[a];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ha(new Float32Array(i*this.count),i,this.count,Vl,In));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},is=new ti,Wm=new st(.5,.5),Ho=new D,Fi=class{constructor(t=new zn,e=new zn,n=new zn,i=new zn,r=new zn,a=new zn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pn,n=!1){let i=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],_=r[12],v=r[13],M=r[14],w=r[15];if(i[0].setComponents(c-a,f-h,g-p,w-_).normalize(),i[1].setComponents(c+a,f+h,g+p,w+_).normalize(),i[2].setComponents(c+o,f+u,g+x,w+v).normalize(),i[3].setComponents(c-o,f-u,g-x,w-v).normalize(),n)i[4].setComponents(l,d,m,M).normalize(),i[5].setComponents(c-l,f-d,g-m,w-M).normalize();else if(i[4].setComponents(c-l,f-d,g-m,w-M).normalize(),e===Pn)i[5].setComponents(c+l,f+d,g+m,w+M).normalize();else if(e===qs)i[5].setComponents(l,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Wm.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Ho.x=i.normal.x>0?t.max.x:t.min.x,Ho.y=i.normal.y>0?t.max.y:t.min.y,Ho.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new ae,ul=class s{constructor(){this.coordinateSystem=Pn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Fi),n[i].setFromProjectionMatrix(Td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Fi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var er=class extends kn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},dl=new D,fl=new D,Ed=new ae,qr=new js,Go=new ti,Lh=new D,Ad=new D,pl=class extends Fe{constructor(t=new fe,e=new er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)dl.fromBufferAttribute(e,i-1),fl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=dl.distanceTo(fl);t.setAttribute("lineDistance",new te(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Go.copy(n.boundingSphere),Go.applyMatrix4(i),Go.radius+=r,t.ray.intersectsSphere(Go)===!1)return;Ed.copy(i).invert(),qr.copy(t.ray).applyMatrix4(Ed);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),_=h.getX(x+1),v=Vo(this,t,qr,l,g,_,x);v&&e.push(v)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Vo(this,t,qr,l,x,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let x=f,m=p-1;x<m;x+=c){let g=Vo(this,t,qr,l,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=Vo(this,t,qr,l,p-1,f,p-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Vo(s,t,e,n,i,r,a){let o=s.geometry.attributes.position;if(dl.fromBufferAttribute(o,i),fl.fromBufferAttribute(o,r),e.distanceSqToSegment(dl,fl,Lh,Ad)>n)return;Lh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Lh);if(!(c<t.near||c>t.far))return{distance:c,point:Ad.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Rd=new D,Cd=new D,ua=class extends pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Rd.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Rd.distanceTo(Cd);t.setAttribute("lineDistance",new te(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ml=class extends kn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pd=new ae,Hh=new js,Wo=new ti,Xo=new D,da=class extends Fe{constructor(t=new fe,e=new ml){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=r,t.ray.intersectsSphere(Wo)===!1)return;Pd.copy(i).invert(),Hh.copy(t.ray).applyMatrix4(Pd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,x=f;p<x;p++){let m=c.getX(p);Xo.fromBufferAttribute(u,m),Id(Xo,m,l,i,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,x=f;p<x;p++)Xo.fromBufferAttribute(u,p),Id(Xo,p,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Id(s,t,e,n,i,r,a){let o=Hh.distanceSqToPoint(s);if(o<e){let l=new D;Hh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var fa=class extends hn{constructor(t=[],e=fs,n,i,r,a,o,l,c,h){super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends hn{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yi=class extends hn{constructor(t,e,n=Vn,i,r,a,o=ke,l=ke,c,h=xi,u=1){if(h!==xi&&h!==bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends yi{constructor(t,e=Vn,n=fs,i,r,a=ke,o=ke,l,c=xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends hn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ue=class s extends fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,i,a,2),p("x","z","y",1,-1,t,n,-e,i,a,3),p("x","y","z",1,-1,t,e,n,i,r,4),p("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(x,m,g,_,v,M,w,b,y,S,P){let C=M/y,I=w/S,O=M/2,H=w/2,R=b/2,L=y+1,B=S+1,z=0,$=0,k=new D;for(let q=0;q<B;q++){let j=q*I-H;for(let St=0;St<L;St++){let Nt=St*C-O;k[x]=Nt*_,k[m]=j*v,k[g]=R,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(St/y),u.push(1-q/S),z+=1}}for(let q=0;q<S;q++)for(let j=0;j<y;j++){let St=d+j+L*q,Nt=d+j+L*(q+1),K=d+(j+1)+L*(q+1),_t=d+(j+1)+L*q;l.push(St,Nt,_t),l.push(Nt,K,_t),$+=6}o.addGroup(f,$,P),f+=$,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mi=class s extends fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new D,h=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(o,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class s extends fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(d,3)),this.setAttribute("uv",new te(f,2));function _(){let M=new D,w=new D,b=0,y=(e-t)/n;for(let S=0;S<=r;S++){let P=[],C=S/r,I=C*(e-t)+t;for(let O=0;O<=i;O++){let H=O/i,R=H*l+o,L=Math.sin(R),B=Math.cos(R);w.x=I*L,w.y=-C*n+m,w.z=I*B,u.push(w.x,w.y,w.z),M.set(L,y,B).normalize(),d.push(M.x,M.y,M.z),f.push(H,1-C),P.push(p++)}x.push(P)}for(let S=0;S<i;S++)for(let P=0;P<r;P++){let C=x[P][S],I=x[P+1][S],O=x[P+1][S+1],H=x[P][S+1];(t>0||P!==0)&&(h.push(C,I,H),b+=3),(e>0||P!==r-1)&&(h.push(I,O,H),b+=3)}c.addGroup(g,b,0),g+=b}function v(M){let w=p,b=new st,y=new D,S=0,P=M===!0?t:e,C=M===!0?1:-1;for(let O=1;O<=i;O++)u.push(0,m*C,0),d.push(0,C,0),f.push(.5,.5),p++;let I=p;for(let O=0;O<=i;O++){let R=O/i*l+o,L=Math.cos(R),B=Math.sin(R);y.x=P*B,y.y=m*C,y.z=P*L,u.push(y.x,y.y,y.z),d.push(0,C,0),b.x=L*.5+.5,b.y=B*.5*C+.5,f.push(b.x,b.y),p++}for(let O=0;O<i;O++){let H=w+O,R=I+O;M===!0?h.push(R,R+1,H):h.push(R+1,R,H),S+=3}c.addGroup(g,S,M===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xa=class s extends Mn{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gl=class s extends fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let v=new D,M=new D,w=new D;for(let b=0;b<e.length;b+=3)f(e[b+0],v),f(e[b+1],M),f(e[b+2],w),l(v,M,w,_)}function l(_,v,M,w){let b=w+1,y=[];for(let S=0;S<=b;S++){y[S]=[];let P=_.clone().lerp(M,S/b),C=v.clone().lerp(M,S/b),I=b-S;for(let O=0;O<=I;O++)O===0&&S===b?y[S][O]=P:y[S][O]=P.clone().lerp(C,O/I)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let C=Math.floor(P/2);P%2===0?(d(y[S][C+1]),d(y[S+1][C]),d(y[S][C])):(d(y[S][C+1]),d(y[S+1][C+1]),d(y[S+1][C]))}}function c(_){let v=new D;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(_),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function h(){let _=new D;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];let M=m(_)/2/Math.PI+.5,w=g(_)/Math.PI+.5;a.push(M,1-w)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let v=a[_+0],M=a[_+2],w=a[_+4],b=Math.max(v,M,w),y=Math.min(v,M,w);b>.9&&y<.1&&(v<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),w<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){let M=_*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function p(){let _=new D,v=new D,M=new D,w=new D,b=new st,y=new st,S=new st;for(let P=0,C=0;P<r.length;P+=9,C+=6){_.set(r[P+0],r[P+1],r[P+2]),v.set(r[P+3],r[P+4],r[P+5]),M.set(r[P+6],r[P+7],r[P+8]),b.set(a[C+0],a[C+1]),y.set(a[C+2],a[C+3]),S.set(a[C+4],a[C+5]),w.copy(_).add(v).add(M).divideScalar(3);let I=m(w);x(b,C+0,_,I),x(y,C+2,v,I),x(S,C+4,M,I)}}function x(_,v,M,w){w<0&&_.x===1&&(a[v]=_.x-1),M.x===0&&M.z===0&&(a[v]=w/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);let h=n[i],d=n[i+1]-h,f=(a-h)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new st:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,i=[],r=[],a=[],o=new D,l=new ae;for(let f=0;f<=t;f++){let p=f/t;i[f]=this.getTangentAt(p,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ie(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ie(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],f*p)),a[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},nr=class extends Sn{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xl=class extends nr{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,i(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var Ld=new D,Dd=new D,Dh=new vu,Nh=new vu,Fh=new vu,_l=class extends Sn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new D){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(Dd.subVectors(i[0],i[1]).add(i[0]),c=Dd);let u=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(Ld.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Dh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),Nh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Fh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Dh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Nh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Fh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Dh.calc(l),Nh.calc(l),Fh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new D().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Nd(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Xm(s,t){let e=1-s;return e*e*t}function qm(s,t){return 2*(1-s)*s*t}function Ym(s,t){return s*s*t}function Jr(s,t,e,n){return Xm(s,t)+qm(s,e)+Ym(s,n)}function Zm(s,t){let e=1-s;return e*e*e*t}function $m(s,t){let e=1-s;return 3*e*e*s*t}function Jm(s,t){return 3*(1-s)*s*s*t}function Km(s,t){return s*s*s*t}function Kr(s,t,e,n,i){return Zm(s,t)+$m(s,e)+Jm(s,n)+Km(s,i)}var _a=class extends Sn{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,i.x,r.x,a.x,o.x),Kr(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vl=class extends Sn{constructor(t=new D,e=new D,n=new D,i=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Kr(t,i.x,r.x,a.x,o.x),Kr(t,i.y,r.y,a.y,o.y),Kr(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Sn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yl=class extends Sn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Sn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,i.x,r.x,a.x),Jr(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ml=class extends Sn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,i.x,r.x,a.x),Jr(t,i.y,r.y,a.y),Jr(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ma=class extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(Nd(o,l.x,c.x,h.x,u.x),Nd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},Gh=Object.freeze({__proto__:null,ArcCurve:xl,CatmullRomCurve3:_l,CubicBezierCurve:_a,CubicBezierCurve3:vl,EllipseCurve:nr,LineCurve:va,LineCurve3:yl,QuadraticBezierCurve:ya,QuadraticBezierCurve3:Ml,SplineCurve:Ma}),Sl=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gh[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Gh[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Sa=class extends Sl{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new va(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ya(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new _a(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ma(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){let c=new nr(t,e,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ir=class extends Sa{constructor(t){super(t),this.uuid=Ti(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Sa().fromJSON(i))}return this}};function Qm(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Pf(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=i0(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let h=o,u=l;for(let d=e;d<i;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ba(r,a,e,o,l,c,0),a}function Pf(s,t,e,n,i){let r;if(i===p0(s,t,e,n)>0)for(let a=t;a<e;a+=n)r=Fd(a/n|0,s[a],s[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Fd(a/n|0,s[a],s[a+1],r);return r&&sr(r,r.next)&&(Ta(r),r=r.next),r}function os(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(sr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(Ta(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ba(s,t,e,n,i,r,a){if(!s)return;!a&&r&&l0(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?t0(s,n,i,r):jm(s)){t.push(l.i,s.i,c.i),Ta(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=e0(os(s),t),ba(s,t,e,n,i,r,2)):a===2&&n0(s,t,e,n,i,r):ba(os(s),t,e,n,i,r,1);break}}}function jm(s){let t=s.prev,e=s,n=s.next;if(Ie(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),d=Math.max(i,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Yr(i,o,r,l,a,c,p.x,p.y)&&Ie(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function t0(s,t,e,n){let i=s.prev,r=s,a=s.next;if(Ie(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),x=Math.max(o,l,c),m=Math.max(h,u,d),g=Vh(f,p,t,e,n),_=Vh(x,m,t,e,n),v=s.prevZ,M=s.nextZ;for(;v&&v.z>=g&&M&&M.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Yr(o,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Yr(o,h,l,u,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=x&&v.y>=p&&v.y<=m&&v!==i&&v!==a&&Yr(o,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=x&&M.y>=p&&M.y<=m&&M!==i&&M!==a&&Yr(o,h,l,u,c,d,M.x,M.y)&&Ie(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function e0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!sr(n,i)&&Lf(n,e,e.next,i)&&wa(n,i)&&wa(i,n)&&(t.push(n.i,e.i,i.i),Ta(e),Ta(e.next),e=s=i),e=e.next}while(e!==s);return os(e)}function n0(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&u0(a,o)){let l=Df(a,o);a=os(a,a.next),l=os(l,l.next),ba(a,t,e,n,i,r,0),ba(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function i0(s,t,e,n){let i=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=Pf(s,o,l,n,!1);c===c.next&&(c.steiner=!0),i.push(h0(c))}i.sort(s0);for(let r=0;r<i.length;r++)e=r0(i[r],e);return e}function s0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function r0(s,t){let e=a0(s,t);if(!e)return t;let n=Df(e,s);return os(n,n.next),os(e,e.next)}function a0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,a;if(sr(s,e))return e;do{if(sr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&If(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);wa(e,s)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&o0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function o0(s,t){return Ie(s.prev,s,t.prev)<0&&Ie(t.next,s,s.next)<0}function l0(s,t,e,n){let i=s;do i.z===0&&(i.z=Vh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,c0(i)}function c0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(i=n,n=n.nextZ,o--):(i=a,a=a.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=a}r.nextZ=null,e*=2}while(t>1);return s}function Vh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function h0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function If(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Yr(s,t,e,n,i,r,a,o){return!(s===a&&t===o)&&If(s,t,e,n,i,r,a,o)}function u0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!d0(s,t)&&(wa(s,t)&&wa(t,s)&&f0(s,t)&&(Ie(s.prev,s,t.prev)||Ie(s,t.prev,t))||sr(s,t)&&Ie(s.prev,s,s.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function sr(s,t){return s.x===t.x&&s.y===t.y}function Lf(s,t,e,n){let i=Yo(Ie(s,t,e)),r=Yo(Ie(s,t,n)),a=Yo(Ie(e,n,s)),o=Yo(Ie(e,n,t));return!!(i!==r&&a!==o||i===0&&qo(s,e,t)||r===0&&qo(s,n,t)||a===0&&qo(e,s,n)||o===0&&qo(e,t,n))}function qo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Yo(s){return s>0?1:s<0?-1:0}function d0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Lf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function wa(s,t){return Ie(s.prev,s,s.next)<0?Ie(s,t,s.next)>=0&&Ie(s,s.prev,t)>=0:Ie(s,t,s.prev)<0||Ie(s,s.next,t)<0}function f0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Df(s,t){let e=Wh(s.i,s.x,s.y),n=Wh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Fd(s,t,e,n){let i=Wh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ta(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function p0(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var Xh=class{static triangulate(t,e,n=2){return Qm(t,e,n)}},ss=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Ud(t),Od(n,t);let a=t.length;e.forEach(Ud);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,Od(n,e[l]);let o=Xh.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Ud(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Od(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Ea=class s extends fe{constructor(t=new ir([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new te(i,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:m0,v,M=!1,w,b,y,S;if(g){v=g.getSpacedPoints(h),M=!0,d=!1;let it=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,it),b=new D,y=new D,S=new D}d||(m=0,f=0,p=0,x=0);let P=o.extractPoints(c),C=P.shape,I=P.holes;if(!ss.isClockWise(C)){C=C.reverse();for(let it=0,ht=I.length;it<ht;it++){let ft=I[it];ss.isClockWise(ft)&&(I[it]=ft.reverse())}}function H(it){let ft=10000000000000001e-36,pt=it[0];for(let vt=1;vt<=it.length;vt++){let rt=vt%it.length,lt=it[rt],Pt=lt.x-pt.x,Lt=lt.y-pt.y,Ft=Pt*Pt+Lt*Lt,F=Math.max(Math.abs(lt.x),Math.abs(lt.y),Math.abs(pt.x),Math.abs(pt.y)),he=ft*F*F;if(Ft<=he){it.splice(rt,1),vt--;continue}pt=lt}}H(C),I.forEach(H);let R=I.length,L=C;for(let it=0;it<R;it++){let ht=I[it];C=C.concat(ht)}function B(it,ht,ft){return ht||Kt("ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(ht,ft)}let z=C.length;function $(it,ht,ft){let pt,vt,rt,lt=it.x-ht.x,Pt=it.y-ht.y,Lt=ft.x-it.x,Ft=ft.y-it.y,F=lt*lt+Pt*Pt,he=lt*Ft-Pt*Lt;if(Math.abs(he)>Number.EPSILON){let Vt=Math.sqrt(F),Jt=Math.sqrt(Lt*Lt+Ft*Ft),dt=ht.x-Pt/Vt,Me=ht.y+lt/Vt,Wt=ft.x-Ft/Jt,$t=ft.y+Lt/Jt,A=((Wt-dt)*Ft-($t-Me)*Lt)/(lt*Ft-Pt*Lt);pt=dt+lt*A-it.x,vt=Me+Pt*A-it.y;let T=pt*pt+vt*vt;if(T<=2)return new st(pt,vt);rt=Math.sqrt(T/2)}else{let Vt=!1;lt>Number.EPSILON?Lt>Number.EPSILON&&(Vt=!0):lt<-Number.EPSILON?Lt<-Number.EPSILON&&(Vt=!0):Math.sign(Pt)===Math.sign(Ft)&&(Vt=!0),Vt?(pt=-Pt,vt=lt,rt=Math.sqrt(F)):(pt=lt,vt=Pt,rt=Math.sqrt(F/2))}return new st(pt/rt,vt/rt)}let k=[];for(let it=0,ht=L.length,ft=ht-1,pt=it+1;it<ht;it++,ft++,pt++)ft===ht&&(ft=0),pt===ht&&(pt=0),k[it]=$(L[it],L[ft],L[pt]);let q=[],j,St=k.concat();for(let it=0,ht=R;it<ht;it++){let ft=I[it];j=[];for(let pt=0,vt=ft.length,rt=vt-1,lt=pt+1;pt<vt;pt++,rt++,lt++)rt===vt&&(rt=0),lt===vt&&(lt=0),j[pt]=$(ft[pt],ft[rt],ft[lt]);q.push(j),St=St.concat(j)}let Nt;if(m===0)Nt=ss.triangulateShape(L,I);else{let it=[],ht=[];for(let ft=0;ft<m;ft++){let pt=ft/m,vt=f*Math.cos(pt*Math.PI/2),rt=p*Math.sin(pt*Math.PI/2)+x;for(let lt=0,Pt=L.length;lt<Pt;lt++){let Lt=B(L[lt],k[lt],rt);It(Lt.x,Lt.y,-vt),pt===0&&it.push(Lt)}for(let lt=0,Pt=R;lt<Pt;lt++){let Lt=I[lt];j=q[lt];let Ft=[];for(let F=0,he=Lt.length;F<he;F++){let Vt=B(Lt[F],j[F],rt);It(Vt.x,Vt.y,-vt),pt===0&&Ft.push(Vt)}pt===0&&ht.push(Ft)}}Nt=ss.triangulateShape(it,ht)}let K=Nt.length,_t=p+x;for(let it=0;it<z;it++){let ht=d?B(C[it],St[it],_t):C[it];M?(y.copy(w.normals[0]).multiplyScalar(ht.x),b.copy(w.binormals[0]).multiplyScalar(ht.y),S.copy(v[0]).add(y).add(b),It(S.x,S.y,S.z)):It(ht.x,ht.y,0)}for(let it=1;it<=h;it++)for(let ht=0;ht<z;ht++){let ft=d?B(C[ht],St[ht],_t):C[ht];M?(y.copy(w.normals[it]).multiplyScalar(ft.x),b.copy(w.binormals[it]).multiplyScalar(ft.y),S.copy(v[it]).add(y).add(b),It(S.x,S.y,S.z)):It(ft.x,ft.y,u/h*it)}for(let it=m-1;it>=0;it--){let ht=it/m,ft=f*Math.cos(ht*Math.PI/2),pt=p*Math.sin(ht*Math.PI/2)+x;for(let vt=0,rt=L.length;vt<rt;vt++){let lt=B(L[vt],k[vt],pt);It(lt.x,lt.y,u+ft)}for(let vt=0,rt=I.length;vt<rt;vt++){let lt=I[vt];j=q[vt];for(let Pt=0,Lt=lt.length;Pt<Lt;Pt++){let Ft=B(lt[Pt],j[Pt],pt);M?It(Ft.x,Ft.y+v[h-1].y,v[h-1].x+ft):It(Ft.x,Ft.y,u+ft)}}}Ct(),Ot();function Ct(){let it=i.length/3;if(d){let ht=0,ft=z*ht;for(let pt=0;pt<K;pt++){let vt=Nt[pt];xe(vt[2]+ft,vt[1]+ft,vt[0]+ft)}ht=h+m*2,ft=z*ht;for(let pt=0;pt<K;pt++){let vt=Nt[pt];xe(vt[0]+ft,vt[1]+ft,vt[2]+ft)}}else{for(let ht=0;ht<K;ht++){let ft=Nt[ht];xe(ft[2],ft[1],ft[0])}for(let ht=0;ht<K;ht++){let ft=Nt[ht];xe(ft[0]+z*h,ft[1]+z*h,ft[2]+z*h)}}n.addGroup(it,i.length/3-it,0)}function Ot(){let it=i.length/3,ht=0;ut(L,ht),ht+=L.length;for(let ft=0,pt=I.length;ft<pt;ft++){let vt=I[ft];ut(vt,ht),ht+=vt.length}n.addGroup(it,i.length/3-it,1)}function ut(it,ht){let ft=it.length;for(;--ft>=0;){let pt=ft,vt=ft-1;vt<0&&(vt=it.length-1);for(let rt=0,lt=h+m*2;rt<lt;rt++){let Pt=z*rt,Lt=z*(rt+1),Ft=ht+pt+Pt,F=ht+vt+Pt,he=ht+vt+Lt,Vt=ht+pt+Lt;Xt(Ft,F,he,Vt)}}}function It(it,ht,ft){l.push(it),l.push(ht),l.push(ft)}function xe(it,ht,ft){ne(it),ne(ht),ne(ft);let pt=i.length/3,vt=_.generateTopUV(n,i,pt-3,pt-2,pt-1);jt(vt[0]),jt(vt[1]),jt(vt[2])}function Xt(it,ht,ft,pt){ne(it),ne(ht),ne(pt),ne(ht),ne(ft),ne(pt);let vt=i.length/3,rt=_.generateSideWallUV(n,i,vt-6,vt-3,vt-2,vt-1);jt(rt[0]),jt(rt[1]),jt(rt[3]),jt(rt[1]),jt(rt[2]),jt(rt[3])}function ne(it){i.push(l[it*3+0]),i.push(l[it*3+1]),i.push(l[it*3+2])}function jt(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return g0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Gh[i.type]().fromJSON(i)),new s(n,t.options)}},m0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new st(r,a),new st(o,l),new st(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],f=t[i*3+1],p=t[i*3+2],x=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-u),new st(d,1-p),new st(x,1-g)]:[new st(o,1-l),new st(h,1-u),new st(f,1-p),new st(m,1-g)]}};function g0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Aa=class s extends gl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ra=class s extends fe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ie(i,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new D,d=new st,f=new D,p=new D,x=new D,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let _=0;_<=e;_++){let v=n+_*h*i,M=Math.sin(v),w=Math.cos(v);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*w,a.push(u.x,u.y,u.z),d.x=_/e,d.y=b/(t.length-1),o.push(d.x,d.y);let y=l[3*b+0]*M,S=l[3*b+1],P=l[3*b+0]*w;c.push(y,S,P)}}for(let _=0;_<e;_++)for(let v=0;v<t.length-1;v++){let M=v+_*t.length,w=M,b=M+t.length,y=M+t.length+1,S=M+1;r.push(w,b,S),r.push(y,S,b)}this.setIndex(r),this.setAttribute("position",new te(a,3)),this.setAttribute("uv",new te(o,2)),this.setAttribute("normal",new te(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var Ge=class s extends fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let v=0;v<c;v++){let M=v*u-r;p.push(M,-_,0),x.push(0,0,1),m.push(v/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let v=_+c*g,M=_+c*(g+1),w=_+1+c*(g+1),b=_+1+c*g;f.push(v,M,b),f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var rr=class s extends fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,d=new D,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let _=[],v=g/n,M=a+v*o,w=t*Math.cos(M),b=Math.sqrt(t*t-w*w),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let P=S/e,C=i+P*r;u.x=-b*Math.cos(C),u.y=w,u.z=b*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(P+y,1-v),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let v=h[g][_+1],M=h[g][_],w=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&f.push(v,M,b),(g!==n-1||l<Math.PI)&&f.push(M,w,b)}this.setIndex(f),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ca=class s extends fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],d=new D,f=new D,p=new D;for(let x=0;x<=n;x++){let m=a+x/n*o;for(let g=0;g<=i;g++){let _=g/i*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=i;m++){let g=(i+1)*x+m-1,_=(i+1)*(x-1)+m-1,v=(i+1)*(x-1)+m,M=(i+1)*x+m;l.push(g,_,M),l.push(_,v,M)}this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ms(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Bd(i))i.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Bd(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function rn(s){let t={};for(let e=0;e<s.length;e++){let n=ms(s[e]);for(let i in n)t[i]=n[i]}return t}function Bd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function x0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}var qn={clone:ms,merge:rn},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends kn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=v0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ms(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ut().setHex(i.value);break;case"v2":this.uniforms[n].value=new st().fromArray(i.value);break;case"v3":this.uniforms[n].value=new D().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ae().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ar=class extends De{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends kn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ei=class extends Zt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){rs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var bl=class extends kn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wl=class extends kn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ks(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Zo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Ui=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Ui{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case zh:r=t,o=2*e-n;break;case kh:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case zh:a=t,l=2*n-e;break;case kh:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(i-e),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,v=(-1-f)*m+(1.5+f)*x+.5*p,M=f*m-f*x;for(let w=0;w!==o;++w)r[w]=g*a[h+w]+_*a[c+w]+v*a[l+w]+M*a[u+w];return r}},El=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Al=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Rl=class extends Ui{interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(i-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*x+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let x=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],v=u[g+1],M=t*d+p*2,w=h[M],b=h[M+1],y=M0(n,e,_,w,i);r[p]=Nf(y,x,v,b,m)}return r}};function Nf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function y0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function M0(s,t,e,n,i){let r=(s-t)/(i-t);for(let a=0;a<8;a++){let o=Nf(r,t,e,n,i)-s;if(Math.abs(o)<1e-10)break;let l=y0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var bn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ks(e,this.TimeBufferType),this.values=ks(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ks(t.times,Array),values:ks(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Zo(t.settings)&&(n.settings={inTangents:ks(t.settings.inTangents,Array),outTangents:ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case ol:e=this.InterpolantFactoryMethodLinear;break;case Ko:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return ol;case this.InterpolantFactoryMethodSmooth:return Ko;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Zo(this.settings)&&(zd(this.settings.inTangents,t),zd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Zo(this.settings)&&(kd(this.settings.inTangents,t),kd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Kt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Kt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Kt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Kt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&hm(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){Kt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ko,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=e[u+p];if(x!==e[d+p]||x!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Zo(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function zd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function kd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}bn.prototype.ValueTypeName="";bn.prototype.TimeBufferType=Float32Array;bn.prototype.ValueBufferType=Float32Array;bn.prototype.DefaultInterpolation=ol;var Oi=class extends bn{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Qr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};Cl.prototype.ValueTypeName="color";var Pl=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};Pl.prototype.ValueTypeName="number";var Il=class extends Ui{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Pa=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new Il(this.times,this.values,this.getValueSize(),t)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends bn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Qr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends bn{constructor(t,e,n,i){super(t,e,n,i)}};Ll.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new Dl,Nl=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ls=class extends Fe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ia=class extends ls{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uh=new ae,Hd=new D,Gd=new D,or=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=i?i.z/r.x:1,o=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$o=new D,Jo=new yn,Kn=new D,La=class extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=Pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($o,Jo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,Kn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose($o,Jo,Kn),Kn.x===1&&Kn.y===1&&Kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($o,Jo,Kn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ni=new D,Vd=new st,Wd=new st,Qe=class extends La{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=as*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return as*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Vd,Wd),e.subVectors(Wd,Vd)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qh=class extends or{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=as*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Da=class extends ls{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new qh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},Yh=class extends or{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Na=class extends ls{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},cs=class extends La{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Zh=class extends or{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends ls{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Hs=-90,Gs=1,lr=class extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Qe(Hs,Gs,t,e);i.layers=this.layers,this.add(i);let r=new Qe(Hs,Gs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(Hs,Gs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(Hs,Gs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(Hs,Gs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(Hs,Gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Pn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Fl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ua=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=S0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function S0(){this._document.hidden===!1&&this.reset()}var Mu="\\[\\]\\.:\\/",b0=new RegExp("["+Mu+"]","g"),Su="[^"+Mu+"]",w0="[^"+Mu.replace("\\.","")+"]",T0=/((?:WC+[\/:])*)/.source.replace("WC",Su),E0=/(WCOD+)?/.source.replace("WCOD",w0),A0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Su),R0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Su),C0=new RegExp("^"+T0+E0+A0+R0+"$"),P0=["material","materials","bones","map"],$h=class{constructor(t,e,n){let i=n||Ae.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ae=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b0,"")}static parseTrackName(t){let e=C0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);P0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Kt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Kt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Kt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Kt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Kt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Kt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[i];if(a===void 0){let c=e.nodeName;Kt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Kt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ae.Composite=$h;Ae.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ae.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ae.prototype.GetterByBindingType=[Ae.prototype._getValue_direct,Ae.prototype._getValue_array,Ae.prototype._getValue_arrayElement,Ae.prototype._getValue_toArray];Ae.prototype.SetterByBindingTypeAndVersioning=[[Ae.prototype._setValue_direct,Ae.prototype._setValue_direct_setNeedsUpdate,Ae.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_array,Ae.prototype._setValue_array_setNeedsUpdate,Ae.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_arrayElement,Ae.prototype._setValue_arrayElement_setNeedsUpdate,Ae.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ae.prototype._setValue_fromArray,Ae.prototype._setValue_fromArray_setNeedsUpdate,Ae.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bM=new Float32Array(1);var Ru=class Ru{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Ru.prototype.isMatrix2=!0;var Jh=Ru;function bu(s,t,e,n){let i=I0(n);switch(e){case lu:return s*t;case Vl:return s*t/i.components*i.byteLength;case Wl:return s*t/i.components*i.byteLength;case Hi:return s*t*2/i.components*i.byteLength;case Xl:return s*t*2/i.components*i.byteLength;case cu:return s*t*3/i.components*i.byteLength;case Wn:return s*t*4/i.components*i.byteLength;case ql:return s*t*4/i.components*i.byteLength;case Wa:case Xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qa:case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Jl:return Math.max(s,16)*Math.max(t,8)/4;case Yl:case $l:return Math.max(s,8)*Math.max(t,8)/2;case Kl:case Ql:case tc:case ec:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jl:case Za:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xc:case _c:case vc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yc:case Mc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case $a:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function I0(s){switch(s){case pn:case su:return{byteLength:1,components:1};case ur:case ru:case We:return{byteLength:2,components:1};case Hl:case Gl:return{byteLength:2,components:4};case Vn:case kl:case In:return{byteLength:4,components:1};case au:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ip(){let s=null,t=!1,e=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function U0(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=s.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],x=u[f];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let x=u[f];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}var O0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,z0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V0=`#ifdef USE_AOMAP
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
#endif`,W0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,X0=`#ifdef USE_BATCHING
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
#endif`,q0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Z0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,J0=`#ifdef USE_IRIDESCENCE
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
#endif`,K0=`#ifdef USE_BUMPMAP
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
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ag=`#define PI 3.141592653589793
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
} // validated`,og=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ag=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ig=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ng=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$g=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Kg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qg=`#ifdef USE_MORPHTARGETS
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
#endif`,jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ex=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,rx=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ox=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ux=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ex=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ax=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ux=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ox=`uniform sampler2D t2D;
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`uniform float backgroundBlurriness;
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Vx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,$x=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,jx=`#define LAMBERT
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
}`,t_=`#define MATCAP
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
}`,e_=`#define MATCAP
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
}`,n_=`#define NORMAL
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
}`,i_=`#define NORMAL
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
}`,s_=`#define PHONG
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
}`,r_=`#define PHONG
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
}`,a_=`#define STANDARD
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
}`,o_=`#define STANDARD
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
}`,l_=`#define TOON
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
}`,c_=`#define TOON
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
}`,h_=`uniform float size;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,f_=`uniform vec3 color;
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
}`,p_=`uniform float rotation;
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
}`,m_=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:O0,alphahash_pars_fragment:B0,alphamap_fragment:z0,alphamap_pars_fragment:k0,alphatest_fragment:H0,alphatest_pars_fragment:G0,aomap_fragment:V0,aomap_pars_fragment:W0,batching_pars_vertex:X0,batching_vertex:q0,begin_vertex:Y0,beginnormal_vertex:Z0,bsdfs:$0,iridescence_fragment:J0,bumpmap_pars_fragment:K0,clipping_planes_fragment:Q0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:rg,common:ag,defaultnormal_vertex:og,displacementmap_pars_vertex:lg,displacementmap_vertex:cg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:dg,colorspace_pars_fragment:fg,envmap_fragment:pg,envmap_common_pars_fragment:mg,envmap_pars_fragment:gg,envmap_pars_vertex:xg,envmap_physical_pars_fragment:Rg,envmap_vertex:_g,fog_vertex:vg,fog_pars_vertex:yg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:wg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Eg,lights_pars_begin:Ag,lights_toon_fragment:Cg,lights_toon_pars_fragment:Pg,lights_phong_fragment:Ig,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ng,lights_fragment_begin:Fg,lights_fragment_maps:Ug,lights_fragment_end:Og,lightprobes_pars_fragment:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Gg,map_fragment:Vg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:$g,morphcolor_vertex:Jg,morphnormal_vertex:Kg,morphtarget_pars_vertex:Qg,morphtarget_vertex:jg,normal_fragment_begin:tx,normal_fragment_maps:ex,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:sx,normalmap_pars_fragment:rx,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:ox,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:hx,packing:ux,premultiplied_alpha_fragment:dx,project_vertex:fx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:_x,shadowmap_pars_vertex:vx,shadowmap_vertex:yx,shadowmask_pars_fragment:Mx,skinbase_vertex:Sx,skinning_pars_vertex:bx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ex,specularmap_pars_fragment:Ax,tonemapping_fragment:Rx,tonemapping_pars_fragment:Cx,transmission_fragment:Px,transmission_pars_fragment:Ix,uv_pars_fragment:Lx,uv_pars_vertex:Dx,uv_vertex:Nx,worldpos_vertex:Fx,background_vert:Ux,background_frag:Ox,backgroundCube_vert:Bx,backgroundCube_frag:zx,cube_vert:kx,cube_frag:Hx,depth_vert:Gx,depth_frag:Vx,distance_vert:Wx,distance_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:$x,meshbasic_vert:Jx,meshbasic_frag:Kx,meshlambert_vert:Qx,meshlambert_frag:jx,meshmatcap_vert:t_,meshmatcap_frag:e_,meshnormal_vert:n_,meshnormal_frag:i_,meshphong_vert:s_,meshphong_frag:r_,meshphysical_vert:a_,meshphysical_frag:o_,meshtoon_vert:l_,meshtoon_frag:c_,points_vert:h_,points_frag:u_,shadow_vert:d_,shadow_frag:f_,sprite_vert:p_,sprite_frag:m_},Rt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},si={basic:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:rn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:rn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:rn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:rn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:rn([Rt.points,Rt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:rn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:rn([Rt.common,Rt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:rn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:rn([Rt.sprite,Rt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:rn([Rt.common,Rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:rn([Rt.lights,Rt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};si.physical={uniforms:rn([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Tc={r:0,b:0,g:0},g_=new ae,sp=new ee;sp.set(-1,0,0,0,1,0,0,0,1);function x_(s,t,e,n,i,r){let a=new Ut(0),o=i===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let v=_.isScene===!0?_.background:null;if(v&&v.isTexture){let M=_.backgroundBlurriness>0;v=t.get(v,M)}return v}function p(_){let v=!1,M=f(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(_,v){let M=f(v);M&&M.isCubeTexture?(c===void 0&&(c=new xt(new ue(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:ms(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,b,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(g_.makeRotationFromEuler(v.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(sp),c.material.toneMapped=re.getTransfer(M.colorSpace)!==me,(h!==M||u!==M.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new xt(new Ge(2,2),new De({name:"BackgroundMaterial",uniforms:ms(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=re.getTransfer(M.colorSpace)!==me,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,v){_.getRGB(Tc,yu(s)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,v,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),o=v,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:p,addToRenderList:x,dispose:g}}function __(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(I,O,H,R,L){let B=!1,z=u(I,R,H,O);r!==z&&(r=z,c(r.object)),B=f(I,R,H,L),B&&p(I,R,H,L),L!==null&&t.update(L,s.ELEMENT_ARRAY_BUFFER),(B||a)&&(a=!1,M(I,O,H,R),L!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,O,H,R){let L=R.wireframe===!0,B=n[O.id];B===void 0&&(B={},n[O.id]=B);let z=I.isInstancedMesh===!0?I.id:0,$=B[z];$===void 0&&($={},B[z]=$);let k=$[H.id];k===void 0&&(k={},$[H.id]=k);let q=k[L];return q===void 0&&(q=d(l()),k[L]=q),q}function d(I){let O=[],H=[],R=[];for(let L=0;L<e;L++)O[L]=0,H[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:H,attributeDivisors:R,object:I,attributes:{},index:null}}function f(I,O,H,R){let L=r.attributes,B=O.attributes,z=0,$=H.getAttributes();for(let k in $)if($[k].location>=0){let j=L[k],St=B[k];if(St===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(St=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(St=I.instanceColor)),j===void 0||j.attribute!==St||St&&j.data!==St.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function p(I,O,H,R){let L={},B=O.attributes,z=0,$=H.getAttributes();for(let k in $)if($[k].location>=0){let j=B[k];j===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let St={};St.attribute=j,j&&j.data&&(St.data=j.data),L[k]=St,z++}r.attributes=L,r.attributesNum=z,r.index=R}function x(){let I=r.newAttributes;for(let O=0,H=I.length;O<H;O++)I[O]=0}function m(I){g(I,0)}function g(I,O){let H=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;H[I]=1,R[I]===0&&(s.enableVertexAttribArray(I),R[I]=1),L[I]!==O&&(s.vertexAttribDivisor(I,O),L[I]=O)}function _(){let I=r.newAttributes,O=r.enabledAttributes;for(let H=0,R=O.length;H<R;H++)O[H]!==I[H]&&(s.disableVertexAttribArray(H),O[H]=0)}function v(I,O,H,R,L,B,z){z===!0?s.vertexAttribIPointer(I,O,H,L,B):s.vertexAttribPointer(I,O,H,R,L,B)}function M(I,O,H,R){x();let L=R.attributes,B=H.getAttributes(),z=O.defaultAttributeValues;for(let $ in B){let k=B[$];if(k.location>=0){let q=L[$];if(q===void 0&&($==="instanceMatrix"&&I.instanceMatrix&&(q=I.instanceMatrix),$==="instanceColor"&&I.instanceColor&&(q=I.instanceColor)),q!==void 0){let j=q.normalized,St=q.itemSize,Nt=t.get(q);if(Nt===void 0)continue;let K=Nt.buffer,_t=Nt.type,Ct=Nt.bytesPerElement,Ot=_t===s.INT||_t===s.UNSIGNED_INT||q.gpuType===kl;if(q.isInterleavedBufferAttribute){let ut=q.data,It=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,xe=q.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let Xt=0;Xt<k.locationSize;Xt++)g(k.location+Xt,ut.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Xt=0;Xt<k.locationSize;Xt++)m(k.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Xt=0;Xt<k.locationSize;Xt++)v(k.location+Xt,St/k.locationSize,_t,j,It*Ct,(xe+St/k.locationSize*Xt)*Ct,Ot)}else{if(q.isInstancedBufferAttribute){for(let ut=0;ut<k.locationSize;ut++)g(k.location+ut,q.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ut=0;ut<k.locationSize;ut++)m(k.location+ut);s.bindBuffer(s.ARRAY_BUFFER,K);for(let ut=0;ut<k.locationSize;ut++)v(k.location+ut,St/k.locationSize,_t,j,St*Ct,St/k.locationSize*ut*Ct,Ot)}}else if(z!==void 0){let j=z[$];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(k.location,j);break;case 3:s.vertexAttrib3fv(k.location,j);break;case 4:s.vertexAttrib4fv(k.location,j);break;default:s.vertexAttrib1fv(k.location,j)}}}}_()}function w(){P();for(let I in n){let O=n[I];for(let H in O){let R=O[H];for(let L in R){let B=R[L];for(let z in B)h(B[z].object),delete B[z];delete R[L]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let O=n[I.id];for(let H in O){let R=O[H];for(let L in R){let B=R[L];for(let z in B)h(B[z].object),delete B[z];delete R[L]}}delete n[I.id]}function y(I){for(let O in n){let H=n[O];for(let R in H){let L=H[R];if(L[I.id]===void 0)continue;let B=L[I.id];for(let z in B)h(B[z].object),delete B[z];delete L[I.id]}}}function S(I){for(let O in n){let H=n[O],R=I.isInstancedMesh===!0?I.id:0,L=H[R];if(L!==void 0){for(let B in L){let z=L[B];for(let $ in z)h(z[$].object),delete z[$];delete L[B]}delete H[R],Object.keys(H).length===0&&delete n[O]}}}function P(){C(),a=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function v_(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function y_(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(y){return!(y!==Wn&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let S=y===We&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==pn&&y!==In&&!S&&n.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:M,maxSamples:w,samples:b}}function M_(s){let t=this,e=null,n=0,i=!1,r=!1,a=new zn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,v=_*4,M=g.clippingState||null;l.value=M,M=h(p,d,v,f);for(let w=0;w!==v;++w)M[w]=e[w];g.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let v=0,M=f;v!==x;++v,M+=4)a.copy(u[v]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}var Qa=class extends Ne{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new fa(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ue(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Si});r.uniforms.tEquirect.value=e;let a=new xt(i,r),o=e.minFilter;return e.minFilter===Gn&&(e.minFilter=cn),new lr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Uf=256,S_=3,b_=20,rp=256,ap=16,w_=3,T_=new D,E_=new Ut,fr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lr(1,10,null),this._boxMesh=new xt(new ue(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:a=256,position:o=T_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(E_));let m=new lr(n,i,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,gu(t))}_fromTexture(t,e){t.mapping===fs||t.mapping===hr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Of(t,!1,!1),n=Math.log2(t)-S_;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Of(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===fs||t.mapping===hr?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A_(),this._integrationMaterial=R_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ap);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-w_)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(rp*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C_());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(t,0,n),i.envMap.value=t.texture,this._renderCube(r,0,n)}};function Of(s,t,e){return new Qa(s,{minFilter:Gn,generateMipmaps:t,type:We,colorSpace:jr,depthBuffer:e})}function ja(s,t,e){return new De({name:s,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ve,blending:Si,depthTest:!1,depthWrite:!1})}function A_(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rp}u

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
	`)}function R_(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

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
	`)}function C_(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`)}function Bf(){return ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(){return ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function P_(s){let t=new WeakMap,e=new WeakMap,n=null;function i(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ol||f===Bl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Qa(p.height);return x.fromEquirectangularTexture(s,d),t.set(d,x),d.addEventListener("dispose",c),o(x.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ol||f===Bl,x=f===fs||f===hr;if(p||x){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new fr(s)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new fr(s)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ol?d.mapping=fs:f===Bl&&(d.mapping=hr),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function I_(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rs("WebGLRenderer: "+n+" extension not supported."),i}}}function L_(s,t,e,n){let i={},r=new WeakMap,a=new FinalizationRegistry(p=>delete i[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete i[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return i[x.id]!==void 0||(x.addEventListener("dispose",o),i[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)t.update(x[m],s.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=x!==null?x.array.length:m.array.length/3-1,v=m.count>=65535?oa:aa,M=new v(Math.ceil(_/3)*6,1),w=M.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,P=0;S<_;S+=3){let C=y[S+0],I=y[S+1],O=y[S+2];w[P++]=C,w[P++]=I,w[P++]=I,w[P++]=O,w[P++]=O,w[P++]=C}}else{g=m.version;for(let y=0,S=0;y<_;y+=3){let P=y+0,C=y+1,I=y+2;w[S++]=P,w[S++]=C,w[S++]=C,w[S++]=I,w[S++]=I,w[S++]=P}}M.version=g;let b=r.get(p);b&&t.remove(b),r.set(p,M)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in i){let x=i[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function D_(s,t,e){let n;function i(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(s.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];e.update(x,n,1)}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function N_(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Kt("WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function F_(s,t,e){let n=new WeakMap,i=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let P=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",P)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;f===!0&&(v=1),p===!0&&(v=2),x===!0&&(v=3);let M=o.attributes.position.count*v,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*w*4*u),y=new ia(b,M,w,u);y.type=In,y.needsUpdate=!0;let S=v*4;for(let C=0;C<u;C++){let I=m[C],O=g[C],H=_[C],R=M*w*4*C;for(let L=0;L<I.count;L++){let B=L*S;f===!0&&(i.fromBufferAttribute(I,L),b[R+B+0]=i.x,b[R+B+1]=i.y,b[R+B+2]=i.z,b[R+B+3]=0),p===!0&&(i.fromBufferAttribute(O,L),b[R+B+4]=i.x,b[R+B+5]=i.y,b[R+B+6]=i.z,b[R+B+7]=0),x===!0&&(i.fromBufferAttribute(H,L),b[R+B+8]=i.x,b[R+B+9]=i.y,b[R+B+10]=i.z,b[R+B+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:y,size:new st(M,w)},n.set(o,d),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function U_(s,t,e,n,i){let r=new WeakMap;function a(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var O_={[Oa]:"LINEAR_TONE_MAPPING",[Ba]:"REINHARD_TONE_MAPPING",[za]:"CINEON_TONE_MAPPING",[ds]:"ACES_FILMIC_TONE_MAPPING",[Ha]:"AGX_TONE_MAPPING",[Ga]:"NEUTRAL_TONE_MAPPING",[ka]:"CUSTOM_TONE_MAPPING"};function B_(s,t,e,n,i,r){let a=new Ne(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new fe;h.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new te([0,2,0,0,2,0],2));let u=new ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(h,u),f=new cs(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,_=null,v=[],M=!1;this.setSize=function(w,b){a.setSize(w,b),o!==null&&o.setSize(w,b),l!==null&&l.setSize(w,b);for(let y=0;y<v.length;y++){let S=v[y];S.setSize&&S.setSize(w,b)}},this.setEffects=function(w){v=w,M=v.length>0&&v[0].isRenderPass===!0;let b=a.width,y=a.height;v.length>0&&o===null&&(o=new Ne(b,y,{type:We,depthBuffer:!1,stencilBuffer:!1}),l=new Ne(b,y,{type:We,depthBuffer:!1,stencilBuffer:!1}));let S=i===!0&&v.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new yi(b,y),r===!0&&(c.format=bi,c.type=ps)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<v.length;P++){let C=v[P];C.setSize&&C.setSize(b,y),S&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,b){if(m||w.toneMapping===ni&&v.length===0)return!1;if(_=b,b!==null){let y=b.width,S=b.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return M===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=ni,!0},this.hasRenderPass=function(){return M},this.end=function(w,b){w.toneMapping=g,m=!0;let y=a,S=o;for(let P=0;P<v.length;P++){let C=v[P];C.enabled!==!1&&(C.render(w,S,y,b),C.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,u.defines={},re.getTransfer(p)===me&&(u.defines.SRGB_TRANSFER="");let P=O_[x];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(_),w.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var op=new hn,lp=new yi(1,1),cp=new ma(1),hp=new ia,up=new hl,dp=new fa,kf=[],Hf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Wf=new Float32Array(4);function pr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=kf[i];if(r===void 0&&(r=new Float32Array(i),kf[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Rc(s,t){let e=Hf[t];e===void 0&&(e=new Int32Array(t),Hf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function z_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function k_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2fv(this.addr,t),qe(e,t)}}function H_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;s.uniform3fv(this.addr,t),qe(e,t)}}function G_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4fv(this.addr,t),qe(e,t)}}function V_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Wf.set(n),s.uniformMatrix2fv(this.addr,!1,Wf),qe(e,n)}}function W_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Vf.set(n),s.uniformMatrix3fv(this.addr,!1,Vf),qe(e,n)}}function X_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Xe(e,n))return;Gf.set(n),s.uniformMatrix4fv(this.addr,!1,Gf),qe(e,n)}}function q_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Y_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2iv(this.addr,t),qe(e,t)}}function Z_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3iv(this.addr,t),qe(e,t)}}function $_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4iv(this.addr,t),qe(e,t)}}function J_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function K_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;s.uniform2uiv(this.addr,t),qe(e,t)}}function Q_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;s.uniform3uiv(this.addr,t),qe(e,t)}}function j_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;s.uniform4uiv(this.addr,t),qe(e,t)}}function Cc(s){return s.version===0&&(s.compareFunction=du,s.needsUpdate=!0),s}function tv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Cc(lp):r=op,e.setTexture2D(t||r,i)}function ev(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||up,i)}function nv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Cc(cp):r=dp,e.setTextureCube(t||r,i)}function iv(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||hp,i)}function sv(s){switch(s){case 5126:return z_;case 35664:return k_;case 35665:return H_;case 35666:return G_;case 35674:return V_;case 35675:return W_;case 35676:return X_;case 5124:case 35670:return q_;case 35667:case 35671:return Y_;case 35668:case 35672:return Z_;case 35669:case 35673:return $_;case 5125:return J_;case 36294:return K_;case 36295:return Q_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}function rv(s,t){s.uniform1fv(this.addr,t)}function av(s,t){let e=pr(t,this.size,2);s.uniform2fv(this.addr,e)}function ov(s,t){let e=pr(t,this.size,3);s.uniform3fv(this.addr,e)}function lv(s,t){let e=pr(t,this.size,4);s.uniform4fv(this.addr,e)}function cv(s,t){let e=pr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function hv(s,t){let e=pr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function uv(s,t){let e=pr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function dv(s,t){s.uniform1iv(this.addr,t)}function fv(s,t){s.uniform2iv(this.addr,t)}function pv(s,t){s.uniform3iv(this.addr,t)}function mv(s,t){s.uniform4iv(this.addr,t)}function gv(s,t){s.uniform1uiv(this.addr,t)}function xv(s,t){s.uniform2uiv(this.addr,t)}function _v(s,t){s.uniform3uiv(this.addr,t)}function vv(s,t){s.uniform4uiv(this.addr,t)}function yv(s,t,e){let n=this.cache,i=t.length,r=Rc(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Cc(lp):a=op;for(let o=0;o!==i;++o)e.setTexture2D(t[o]||a,r[o])}function Mv(s,t,e){let n=this.cache,i=t.length,r=Rc(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||up,r[a])}function Sv(s,t,e){let n=this.cache,i=t.length,r=Rc(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Cc(cp):a=dp;for(let o=0;o!==i;++o)e.setTextureCube(t[o]||a,r[o])}function bv(s,t,e){let n=this.cache,i=t.length,r=Rc(e,i);Xe(n,r)||(s.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||hp,r[a])}function wv(s){switch(s){case 5126:return rv;case 35664:return av;case 35665:return ov;case 35666:return lv;case 35674:return cv;case 35675:return hv;case 35676:return uv;case 5124:case 35670:return dv;case 35667:case 35671:return fv;case 35668:case 35672:return pv;case 35669:case 35673:return mv;case 5125:return gv;case 36294:return xv;case 36295:return _v;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return yv;case 35679:case 36299:case 36307:return Mv;case 35680:case 36300:case 36308:case 36293:return Sv;case 36289:case 36303:case 36311:case 36292:return bv}}var Iu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sv(e.type)}},Lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wv(e.type)}},Du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function Xf(s,t){s.seq.push(t),s.map[t.id]=t}function Tv(s,t,e){let n=s.name,i=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){Xf(e,c===void 0?new Iu(o,s,t):new Lu(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Du(o),Xf(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Tv(o,l,this)}let i=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function qf(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Ev=37297,Av=0;function Rv(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Yf=new ee;function Cv(s){re._getMatrix(Yf,re.workingColorSpace,s);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(s)){case ta:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Rv(s.getShaderSource(t),o)}else return r}function Pv(s,t){let e=Cv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Iv={[Oa]:"Linear",[Ba]:"Reinhard",[za]:"Cineon",[ds]:"ACESFilmic",[Ha]:"AgX",[Ga]:"Neutral",[ka]:"Custom"};function Lv(s,t){let e=Iv[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ec=new D;function Dv(){re.getLuminanceCoefficients(Ec);let s=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Fv(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Uv(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ka(s){return s!==""}function $f(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ov=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(s){return s.replace(Ov,Bv)}function Bv(s,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nu(e)}var zv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(s){return s.replace(zv,kv)}function kv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qf(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Hv={[hs]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Gv(s){return Hv[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[hr]:"ENVMAP_MODE_REFRACTION"};function Wv(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xv={[nu]:"ENVMAP_BLENDING_MULTIPLY",[ff]:"ENVMAP_BLENDING_MIX",[pf]:"ENVMAP_BLENDING_ADD"};function qv(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Xv[s.combine]||"ENVMAP_BLENDING_NONE"}function Yv(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Gv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wv(e),u=qv(e),d=Nv(e),f=Fv(r),p=i.createProgram(),x,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ka).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(x=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?se.tonemapping_pars_fragment:"",e.toneMapping!==ni?Lv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Pv("linearToOutputTexel",e.outputColorSpace),Dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ka).join(`
`)),a=Nu(a),a=$f(a,e),a=Jf(a,e),o=Nu(o),o=$f(o,e),o=Jf(o,e),a=Kf(a),o=Kf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+x+a,v=g+m+o,M=qf(i,i.VERTEX_SHADER,_),w=qf(i,i.FRAGMENT_SHADER,v);i.attachShader(p,M),i.attachShader(p,w),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function b(C){if(s.debug.checkShaderErrors){let I=i.getProgramInfoLog(p)||"",O=i.getShaderInfoLog(M)||"",H=i.getShaderInfoLog(w)||"",R=I.trim(),L=O.trim(),B=H.trim(),z=!0,$=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,M,w);else{let k=Zf(i,M,"vertex"),q=Zf(i,w,"fragment");Kt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+k+`
`+q)}else R!==""?Yt("WebGLProgram: Program Info Log:",R):(L===""||B==="")&&($=!1);$&&(C.diagnostics={runnable:z,programLog:R,vertexShader:{log:L,prefix:x},fragmentShader:{log:B,prefix:m}})}i.deleteShader(M),i.deleteShader(w),y=new dr(i,p),S=Uv(i,p)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=i.getProgramParameter(p,Ev)),P},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Av++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=w,this}var Zv=0,Fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Uu(t),e.set(t,n)),n}},Uu=class{constructor(t){this.id=Zv++,this.code=t,this.usedTimes=0}};function $v(s){return s===Hi||s===Za||s===$a}function Jv(s,t,e,n,i,r){let a=new sa,o=new Fu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,S,P,C,I,O){let H=C.fog,R=I.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,z=t.get(y.envMap||L,B),$=d[y.type],k=n.precision;y.precision!==null&&(k=n.getMaxPrecision(y.precision),k!==y.precision&&Yt("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));let q=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,j=q!==void 0?q.length:0,St=0;R.morphAttributes.position!==void 0&&(St=1),R.morphAttributes.normal!==void 0&&(St=2),R.morphAttributes.color!==void 0&&(St=3);let Nt,K,_t,Ct;if($){let Tt=si[$];Nt=Tt.vertexShader,K=Tt.fragmentShader}else{Nt=y.vertexShader,K=y.fragmentShader;let Tt=o.getVertexShaderStage(y),pe=o.getFragmentShaderStage(y);o.update(y,Tt,pe),_t=Tt.id,Ct=pe.id}let Ot=s.getRenderTarget(),ut=s.state.buffers.depth.getReversed(),It=I.isInstancedMesh===!0,xe=I.isBatchedMesh===!0,Xt=!!y.map,ne=!!y.matcap,jt=!!z,it=jt&&z.isPMREMTexture===!0,ht=!!y.aoMap,ft=!!y.lightMap,pt=!!y.bumpMap&&y.wireframe===!1,vt=!!y.normalMap,rt=!!y.displacementMap,lt=!!y.emissiveMap,Pt=!!y.metalnessMap,Lt=!!y.roughnessMap,Ft=y.anisotropy>0,F=y.clearcoat>0,he=y.diffuseRoughness>0,Vt=y.dispersion>0,Jt=y.retroreflectivity>0,dt=y.iridescence>0,Me=y.sheen>0,Wt=y.transmission>0,$t=Ft&&!!y.anisotropyMap,A=F&&!!y.clearcoatMap,T=F&&!!y.clearcoatNormalMap,V=F&&!!y.clearcoatRoughnessMap,ct=he&&!!y.diffuseRoughnessMap,nt=dt&&!!y.iridescenceMap,gt=dt&&!!y.iridescenceThicknessMap,bt=Me&&!!y.sheenColorMap,Q=Me&&!!y.sheenRoughnessMap,tt=!!y.specularMap,ot=!!y.specularColorMap,N=!!y.specularIntensityMap,et=Wt&&!!y.transmissionMap,J=Wt&&!!y.thicknessMap,yt=!!y.gradientMap,Z=!!y.alphaMap,W=y.alphaTest>0,mt=!!y.alphaHash,Gt=!!y.extensions,at=ni;y.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(at=s.toneMapping);let Bt=it?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,qt={shaderID:$,shaderType:y.type,shaderName:y.name,vertexShader:Nt,fragmentShader:K,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:Ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:xe,batchingColor:xe&&I._colorsTexture!==null,instancing:It,instancingColor:It&&I.instanceColor!==null,instancingMorph:It&&I.morphTexture!==null,outputColorSpace:Ot===null?s.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:re.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Xt,matcap:ne,envMap:jt,envMapMode:jt&&z.mapping,envMapPMREM:it,envMapMaxLod:it?Bt.length-1:null,envMapSize:it?Bt[0].width:null,aoMap:ht,lightMap:ft,bumpMap:pt,normalMap:vt,displacementMap:rt,emissiveMap:lt,normalMapObjectSpace:vt&&y.normalMapType===xf,normalMapTangentSpace:vt&&y.normalMapType===bc,packedNormalMap:vt&&y.normalMapType===bc&&$v(y.normalMap.format),metalnessMap:Pt,roughnessMap:Lt,anisotropy:Ft,anisotropyMap:$t,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:he,diffuseRoughnessMap:ct,dispersion:Vt,retroreflection:Jt,iridescence:dt,iridescenceMap:nt,iridescenceThicknessMap:gt,sheen:Me,sheenColorMap:bt,sheenRoughnessMap:Q,specularMap:tt,specularColorMap:ot,specularIntensityMap:N,transmission:Wt,transmissionMap:et,thicknessMap:J,gradientMap:yt,opaque:y.transparent===!1&&y.blending===ki&&y.alphaToCoverage===!1,alphaMap:Z,alphaTest:W,alphaHash:mt,combine:y.combine,mapUv:Xt&&f(y.map.channel),aoMapUv:ht&&f(y.aoMap.channel),lightMapUv:ft&&f(y.lightMap.channel),bumpMapUv:pt&&f(y.bumpMap.channel),normalMapUv:vt&&f(y.normalMap.channel),displacementMapUv:rt&&f(y.displacementMap.channel),emissiveMapUv:lt&&f(y.emissiveMap.channel),metalnessMapUv:Pt&&f(y.metalnessMap.channel),roughnessMapUv:Lt&&f(y.roughnessMap.channel),anisotropyMapUv:$t&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(y.sheenRoughnessMap.channel),specularMapUv:tt&&f(y.specularMap.channel),specularColorMapUv:ot&&f(y.specularColorMap.channel),specularIntensityMapUv:N&&f(y.specularIntensityMap.channel),transmissionMapUv:et&&f(y.transmissionMap.channel),thicknessMapUv:J&&f(y.thicknessMap.channel),alphaMapUv:Z&&f(y.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(vt||Ft),vertexNormals:!!R.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(Xt||Z),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||R.attributes.normal===void 0&&vt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ut,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:St,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:O.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:at,decodeVideoTexture:Xt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===me,decodeVideoTextureEmissive:lt&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===me,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ue,flipSided:y.side===Ve,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Gt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&y.extensions.multiDraw===!0||xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(m(S,y),g(S,y),S.push(s.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function m(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let S=d[y.type],P;if(S){let C=si[S];P=qn.clone(C.uniforms)}else P=y.uniforms;return P}function v(y,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Yv(s,S,y,i),c.push(P),h.set(S,P)),P}function M(y){if(--y.usedTimes===0){let S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:v,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:b}}function Kv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Qv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function jf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tp(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,x,m,g){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,x,m,g,_){_.reversedDepth===!0&&(m=-m);let v=o(d,f,p,x,m,g);p.transmission>0?n.push(v):p.transparent===!0?i.push(v):e.push(v)}function c(d,f,p,x,m,g){let _=o(d,f,p,x,m,g);p.transmission>0?n.unshift(_):p.transparent===!0?i.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Qv),n.length>1&&n.sort(f||jf),i.length>1&&i.sort(f||jf)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function jv(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new tp,s.set(n,[a])):i>=r.length?(a=new tp,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function ty(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new Ut};break;case"SpotLight":e={position:new D,direction:new D,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function ey(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ny=0;function iy(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function sy(s){let t=new ty,e=ey(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let i=new D,r=new ae,a=new ae;function o(c){let h=0,u=0,d=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let f=0,p=0,x=0,m=0,g=0,_=0,v=0,M=0,w=0,b=0,y=0,S=0,P=0,C=0;c.sort(iy);for(let O=0,H=c.length;O<H;O++){let R=c[O],L=R.color,B=R.intensity,z=R.distance,$=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Hi?$=R.shadow.map.texture:$=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=L.r*B,u+=L.g*B,d+=L.b*B;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],B);C++}else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,j=e.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=$;let St=q.getViewportCount();for(let Nt=0;Nt<St;Nt++)n.sunShadowMatrix[x+Nt]=q.getMatrix(Nt),n.sunShadowCascade[x+Nt]=q._cascadeData[Nt];x+=St,p++}n.sun[f]=k,f++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let q=R.shadow,j=e.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=k,m++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(L).multiplyScalar(B),k.distance=z,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[_]=k;let q=R.shadow;if(R.map&&(n.spotLightMap[S]=R.map,S++,q.updateMatrices(R),R.castShadow&&P++),n.spotLightMatrix[_]=q.matrix,R.castShadow){let j=e.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=$,y++}_++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(L).multiplyScalar(B),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[v]=k,v++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let q=R.shadow,j=e.get(R);j.shadowIntensity=q.intensity,j.shadowBias=q.bias,j.shadowNormalBias=q.normalBias,j.shadowRadius=q.radius,j.shadowMapSize=q.mapSize,j.shadowCameraNear=q.camera.near,j.shadowCameraFar=q.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(B),k.groundColor.copy(R.groundColor).multiplyScalar(B),n.hemi[M]=k,M++}}v>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.sunLength!==f||I.directionalLength!==m||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==v||I.hemiLength!==M||I.numSunShadows!==p||I.numDirectionalShadows!==w||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==S||I.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=m,n.spot.length=_,n.rectArea.length=v,n.point.length=g,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,I.sunLength=f,I.directionalLength=m,I.pointLength=g,I.spotLength=_,I.rectAreaLength=v,I.hemiLength=M,I.numSunShadows=p,I.numDirectionalShadows=w,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=S,I.numLightProbes=C,n.version=ny++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let _=0,v=c.length;_<v;_++){let M=c[_];if(M.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),d++}else if(M.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(i),w.direction.transformDirection(g),p++}else if(M.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(g),f++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function ep(s){let t=new sy(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function a(u){u.isLightProbeGrid?i.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),i.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ry(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new ep(s),t.set(i,[o])):r>=a.length?(o=new ep(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oy=`uniform sampler2D shadow_pass;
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
}`,ly=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],cy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],np=new ae,Ja=new D,Pu=new D;function hy(s,t,e){let n=new Fi,i=new st,r=new st,a=new Re,o=new bl,l=new wl,c={},h=e.maxTextureSize,u={[zi]:Ve,[Ve]:zi,[Ue]:Ue},d=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:ay,fragmentShader:oy}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let g=this.type;this.render=function(b,y,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===Yd&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=g!==this.type;H&&y.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(L=>L.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,L=b.length;R<L;R++){let B=b[R],z=B.shadow;if(z===void 0){Yt("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let $=z.getFrameExtents();i.multiply($),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/$.x),i.x=r.x*$.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/$.y),i.y=r.y*$.y,z.mapSize.y=r.y));let k=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=k,z.map===null||H===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===cr){if(B.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Ne(i.x,i.y,{format:Hi,type:We,minFilter:cn,magFilter:cn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new yi(i.x,i.y,In),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=xi,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ke,z.map.depthTexture.magFilter=ke}else B.isPointLight?(z.map=new Qa(i.x),z.map.depthTexture=new ma(i.x,Vn)):(z.map=new Ne(i.x,i.y),z.map.depthTexture=new yi(i.x,i.y,Vn)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=xi,this.type===hs?(z.map.depthTexture.compareFunction=k?uu:hu,z.map.depthTexture.minFilter=cn,z.map.depthTexture.magFilter=cn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ke,z.map.depthTexture.magFilter=ke);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==i.x||z.map.height!==i.y)&&z.map.setSize(i.x,i.y);let q=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,S);let j=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let St=0;St<q;St++){let Nt=z.getCamera(St);if(B.isPointLight){let K=z.camera,_t=z.matrix,Ct=B.distance||K.far;Ct!==K.far&&(K.far=Ct,K.updateProjectionMatrix()),Ja.setFromMatrixPosition(B.matrixWorld),K.position.copy(Ja),Pu.copy(K.position),Pu.add(ly[St]),K.up.copy(cy[St]),K.lookAt(Pu),K.updateMatrixWorld(),_t.makeTranslation(-Ja.x,-Ja.y,-Ja.z),np.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(np,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,St),s.clear();else{St===0&&(s.setRenderTarget(z.map),s.clear());let K=z.getViewport(St);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),O.viewport(a)}n=z.getFrustum(St),M(y,S,Nt,B,j,this.type)}z.isPointLightShadow!==!0&&this.type===cr&&_(z,S),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(P,C,I)};function _(b,y){let S=t.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Ne(i.x,i.y,{format:Hi,type:We}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(y,null,S,d,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(y,null,S,f,x,null)}function v(b,y,S,P){let C=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=C.uuid,H=y.uuid,R=c[O];R===void 0&&(R={},c[O]=R);let L=R[H];L===void 0&&(L=C.clone(),R[H]=L,y.addEventListener("dispose",w)),C=L}if(C.visible=y.visible,C.wireframe=y.wireframe,P===cr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:u[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let O=s.properties.get(C);O.light=S}return C}function M(b,y,S,P,C,I){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let R=t.update(b),L=b.material;if(Array.isArray(L)){let B=R.groups;for(let z=0,$=B.length;z<$;z++){let k=B[z],q=L[k.materialIndex];if(q&&q.visible){let j=v(b,q,P,I);b.onBeforeShadow(s,b,y,S,R,j,k),s.renderBufferDirect(S,null,R,j,b,k),b.onAfterShadow(s,b,y,S,R,j,k)}}}else if(L.visible){let B=v(b,L,P,I);b.onBeforeShadow(s,b,y,S,R,B,null),s.renderBufferDirect(S,null,R,B,b,null),b.onAfterShadow(s,b,y,S,R,B,null)}}let H=b.children;for(let R=0,L=H.length;R<L;R++)M(H[R],y,S,P,C,I)}function w(b){b.target.removeEventListener("dispose",w);for(let S in c){let P=c[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function uy(s,t){function e(){let N=!1,et=new Re,J=null,yt=new Re(0,0,0,0);return{setMask:function(Z){J!==Z&&!N&&(s.colorMask(Z,Z,Z,Z),J=Z)},setLocked:function(Z){N=Z},setClear:function(Z,W,mt,Gt,at){at===!0&&(Z*=Gt,W*=Gt,mt*=Gt),et.set(Z,W,mt,Gt),yt.equals(et)===!1&&(s.clearColor(Z,W,mt,Gt),yt.copy(et))},reset:function(){N=!1,J=null,yt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,J=null,yt=null,Z=null;return{setReversed:function(W){if(et!==W){let mt=t.get("EXT_clip_control");W?mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.ZERO_TO_ONE_EXT):mt.clipControlEXT(mt.LOWER_LEFT_EXT,mt.NEGATIVE_ONE_TO_ONE_EXT),et=W;let Gt=Z;Z=null,this.setClear(Gt)}},getReversed:function(){return et},setTest:function(W){W?ut(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(W){J!==W&&!N&&(s.depthMask(W),J=W)},setFunc:function(W){if(et&&(W=Af[W]),yt!==W){switch(W){case jo:s.depthFunc(s.NEVER);break;case tl:s.depthFunc(s.ALWAYS);break;case el:s.depthFunc(s.LESS);break;case Ws:s.depthFunc(s.LEQUAL);break;case nl:s.depthFunc(s.EQUAL);break;case il:s.depthFunc(s.GEQUAL);break;case sl:s.depthFunc(s.GREATER);break;case rl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}yt=W}},setLocked:function(W){N=W},setClear:function(W){Z!==W&&(Z=W,et&&(W=1-W),s.clearDepth(W))},reset:function(){N=!1,J=null,yt=null,Z=null,et=!1}}}function i(){let N=!1,et=null,J=null,yt=null,Z=null,W=null,mt=null,Gt=null,at=null;return{setTest:function(Bt){N||(Bt?ut(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(Bt){et!==Bt&&!N&&(s.stencilMask(Bt),et=Bt)},setFunc:function(Bt,qt,Tt){(J!==Bt||yt!==qt||Z!==Tt)&&(s.stencilFunc(Bt,qt,Tt),J=Bt,yt=qt,Z=Tt)},setOp:function(Bt,qt,Tt){(W!==Bt||mt!==qt||Gt!==Tt)&&(s.stencilOp(Bt,qt,Tt),W=Bt,mt=qt,Gt=Tt)},setLocked:function(Bt){N=Bt},setClear:function(Bt){at!==Bt&&(s.clearStencil(Bt),at=Bt)},reset:function(){N=!1,et=null,J=null,yt=null,Z=null,W=null,mt=null,Gt=null,at=null}}}let r=new e,a=new n,o=new i,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,M=null,w=null,b=null,y=null,S=new Ut(0,0,0),P=0,C=!1,I=null,O=null,H=null,R=null,L=null,B=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,$=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=$>=2);let q=null,j={},St=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),K=new Re().fromArray(St),_t=new Re().fromArray(Nt);function Ct(N,et,J,yt){let Z=new Uint8Array(4),W=s.createTexture();s.bindTexture(N,W),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let mt=0;mt<J;mt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(et,0,s.RGBA,1,1,yt,0,s.RGBA,s.UNSIGNED_BYTE,Z):s.texImage2D(et+mt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Z);return W}let Ot={};Ot[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),Ot[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ot[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ut(s.DEPTH_TEST),a.setFunc(Ws),pt(!1),vt(Kh),ut(s.CULL_FACE),ht(Si);function ut(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function It(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function xe(N,et){return d[N]!==et?(s.bindFramebuffer(N,et),d[N]=et,N===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=et),N===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=et),!0):!1}function Xt(N,et){let J=p,yt=!1;if(N){J=f.get(et),J===void 0&&(J=[],f.set(et,J));let Z=N.textures;if(J.length!==Z.length||J[0]!==s.COLOR_ATTACHMENT0){for(let W=0,mt=Z.length;W<mt;W++)J[W]=s.COLOR_ATTACHMENT0+W;J.length=Z.length,yt=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,yt=!0);yt&&s.drawBuffers(J)}function ne(N){return x!==N?(s.useProgram(N),x=N,!0):!1}let jt={[us]:s.FUNC_ADD,[$d]:s.FUNC_SUBTRACT,[Jd]:s.FUNC_REVERSE_SUBTRACT};jt[Kd]=s.MIN,jt[Qd]=s.MAX;let it={[jd]:s.ZERO,[tf]:s.ONE,[ef]:s.SRC_COLOR,[tu]:s.SRC_ALPHA,[lf]:s.SRC_ALPHA_SATURATE,[af]:s.DST_COLOR,[sf]:s.DST_ALPHA,[nf]:s.ONE_MINUS_SRC_COLOR,[eu]:s.ONE_MINUS_SRC_ALPHA,[of]:s.ONE_MINUS_DST_COLOR,[rf]:s.ONE_MINUS_DST_ALPHA,[cf]:s.CONSTANT_COLOR,[hf]:s.ONE_MINUS_CONSTANT_COLOR,[uf]:s.CONSTANT_ALPHA,[df]:s.ONE_MINUS_CONSTANT_ALPHA};function ht(N,et,J,yt,Z,W,mt,Gt,at,Bt){if(N===Si){m===!0&&(It(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),N!==Zd){if(N!==g||Bt!==C){if((_!==us||w!==us)&&(s.blendEquation(s.FUNC_ADD),_=us,w=us),Bt)switch(N){case ki:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hn:s.blendFunc(s.ONE,s.ONE);break;case Qh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case jh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Kt("WebGLState: Invalid blending: ",N);break}else switch(N){case ki:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Hn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Qh:Kt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Kt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Kt("WebGLState: Invalid blending: ",N);break}v=null,M=null,b=null,y=null,S.set(0,0,0),P=0,g=N,C=Bt}return}Z=Z||et,W=W||J,mt=mt||yt,(et!==_||Z!==w)&&(s.blendEquationSeparate(jt[et],jt[Z]),_=et,w=Z),(J!==v||yt!==M||W!==b||mt!==y)&&(s.blendFuncSeparate(it[J],it[yt],it[W],it[mt]),v=J,M=yt,b=W,y=mt),(Gt.equals(S)===!1||at!==P)&&(s.blendColor(Gt.r,Gt.g,Gt.b,at),S.copy(Gt),P=at),g=N,C=!1}function ft(N,et){N.side===Ue?It(s.CULL_FACE):ut(s.CULL_FACE);let J=N.side===Ve;et&&(J=!J),pt(J),N.blending===ki&&N.transparent===!1?ht(Si):ht(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let yt=N.stencilWrite;o.setTest(yt),yt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),lt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function pt(N){I!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),I=N)}function vt(N){N!==Xd?(ut(s.CULL_FACE),N!==O&&(N===Kh?s.cullFace(s.BACK):N===qd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),O=N}function rt(N){N!==H&&(z&&s.lineWidth(N),H=N)}function lt(N,et,J){N?(ut(s.POLYGON_OFFSET_FILL),(R!==et||L!==J)&&(R=et,L=J,a.getReversed()&&(et=-et,J=-J),s.polygonOffset(et,J))):It(s.POLYGON_OFFSET_FILL)}function Pt(N){N?ut(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function Lt(N){N===void 0&&(N=s.TEXTURE0+B-1),q!==N&&(s.activeTexture(N),q=N)}function Ft(N,et,J){J===void 0&&(q===null?J=s.TEXTURE0+B-1:J=q);let yt=j[J];yt===void 0&&(yt={type:void 0,texture:void 0},j[J]=yt),(yt.type!==N||yt.texture!==et)&&(q!==J&&(s.activeTexture(J),q=J),s.bindTexture(N,et||Ot[N]),yt.type=N,yt.texture=et)}function F(){let N=j[q];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function he(){try{s.compressedTexImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Vt(){try{s.compressedTexImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Jt(){try{s.texSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function dt(){try{s.texSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Me(){try{s.compressedTexSubImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function Wt(){try{s.compressedTexSubImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function $t(){try{s.texStorage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function A(){try{s.texStorage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function T(){try{s.texImage2D(...arguments)}catch(N){Kt("WebGLState:",N)}}function V(){try{s.texImage3D(...arguments)}catch(N){Kt("WebGLState:",N)}}function ct(N){return u[N]!==void 0?u[N]:s.getParameter(N)}function nt(N,et){u[N]!==et&&(s.pixelStorei(N,et),u[N]=et)}function gt(N){K.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),K.copy(N))}function bt(N){_t.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),_t.copy(N))}function Q(N,et){let J=c.get(et);J===void 0&&(J=new WeakMap,c.set(et,J));let yt=J.get(N);yt===void 0&&(yt=s.getUniformBlockIndex(et,N.name),s.uniformBlockBinding(et,yt,yt),J.set(N,yt))}function tt(N,et,J){let Z=c.get(et).get(N);l[Z]!==J&&(s.bindBufferBase(s.UNIFORM_BUFFER,Z,J),l[Z]=J)}function ot(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},q=null,j={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,_=null,v=null,M=null,w=null,b=null,y=null,S=new Ut(0,0,0),P=0,C=!1,I=null,O=null,H=null,R=null,L=null,K.set(0,0,s.canvas.width,s.canvas.height),_t.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ut,disable:It,bindFramebuffer:xe,drawBuffers:Xt,useProgram:ne,setBlending:ht,setMaterial:ft,setFlipSided:pt,setCullFace:vt,setLineWidth:rt,setPolygonOffset:lt,setScissorTest:Pt,activeTexture:Lt,bindTexture:Ft,unbindTexture:F,compressedTexImage2D:he,compressedTexImage3D:Vt,texImage2D:T,texImage3D:V,pixelStorei:nt,getParameter:ct,updateUBOMapping:Q,uniformBlockBinding:tt,texStorage2D:$t,texStorage3D:A,texSubImage2D:Jt,texSubImage3D:dt,compressedTexSubImage2D:Me,compressedTexSubImage3D:Wt,scissor:gt,viewport:bt,reset:ot}}function dy(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,T){return m?new OffscreenCanvas(A,T):ea("canvas")}function _(A,T,V){let ct=1,nt=$t(A);if((nt.width>V||nt.height>V)&&(ct=V/Math.max(nt.width,nt.height)),ct<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let gt=Math.floor(ct*nt.width),bt=Math.floor(ct*nt.height);d===void 0&&(d=g(gt,bt));let Q=T?g(gt,bt):d;return Q.width=gt,Q.height=bt,Q.getContext("2d").drawImage(A,0,0,gt,bt),Yt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+gt+"x"+bt+")."),Q}else return"data"in A&&Yt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),A;return A}function v(A){return A.generateMipmaps}function M(A){s.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(A,T,V,ct,nt,gt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let bt;ct&&(bt=t.get("EXT_texture_norm16"),bt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=T;if(T===s.RED&&(V===s.FLOAT&&(Q=s.R32F),V===s.HALF_FLOAT&&(Q=s.R16F),V===s.UNSIGNED_BYTE&&(Q=s.R8),V===s.UNSIGNED_SHORT&&bt&&(Q=bt.R16_EXT),V===s.SHORT&&bt&&(Q=bt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.R8UI),V===s.UNSIGNED_SHORT&&(Q=s.R16UI),V===s.UNSIGNED_INT&&(Q=s.R32UI),V===s.BYTE&&(Q=s.R8I),V===s.SHORT&&(Q=s.R16I),V===s.INT&&(Q=s.R32I)),T===s.RG&&(V===s.FLOAT&&(Q=s.RG32F),V===s.HALF_FLOAT&&(Q=s.RG16F),V===s.UNSIGNED_BYTE&&(Q=s.RG8),V===s.UNSIGNED_SHORT&&bt&&(Q=bt.RG16_EXT),V===s.SHORT&&bt&&(Q=bt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RG8UI),V===s.UNSIGNED_SHORT&&(Q=s.RG16UI),V===s.UNSIGNED_INT&&(Q=s.RG32UI),V===s.BYTE&&(Q=s.RG8I),V===s.SHORT&&(Q=s.RG16I),V===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),V===s.UNSIGNED_INT&&(Q=s.RGB32UI),V===s.BYTE&&(Q=s.RGB8I),V===s.SHORT&&(Q=s.RGB16I),V===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),V===s.UNSIGNED_INT&&(Q=s.RGBA32UI),V===s.BYTE&&(Q=s.RGBA8I),V===s.SHORT&&(Q=s.RGBA16I),V===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&(V===s.UNSIGNED_SHORT&&bt&&(Q=bt.RGB16_EXT),V===s.SHORT&&bt&&(Q=bt.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(Q=s.R11F_G11F_B10F)),T===s.RGBA){let tt=gt?ta:re.getTransfer(nt);V===s.FLOAT&&(Q=s.RGBA32F),V===s.HALF_FLOAT&&(Q=s.RGBA16F),V===s.UNSIGNED_BYTE&&(Q=tt===me?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&bt&&(Q=bt.RGBA16_EXT),V===s.SHORT&&bt&&(Q=bt.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(A,T){let V;return A?T===null||T===Vn||T===ps?V=s.DEPTH24_STENCIL8:T===In?V=s.DEPTH32F_STENCIL8:T===ur&&(V=s.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Vn||T===ps?V=s.DEPTH_COMPONENT24:T===In?V=s.DEPTH_COMPONENT32F:T===ur&&(V=s.DEPTH_COMPONENT16),V}function S(A,T){return v(A)===!0||A.isFramebufferTexture&&A.minFilter!==ke&&A.minFilter!==cn?Math.log2(Math.max(T.width,T.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?T.mipmaps.length:1}function P(A){let T=new WeakRef(A);n.get(A).__ref=T,p.add(T),x.register(A,T,T)}function C(A){let T=n.get(A).__ref;T!==void 0&&(p.delete(T),x.unregister(T))}function I(A){H(A.target)}function O(A){R(A.target)}function H(A){A.removeEventListener("dispose",I),C(A),B(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function R(A){A.removeEventListener("dispose",O),C(A),$(A)}function L(){for(let A of p){let T=A.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):H(T))}p.clear(),u.clear()}function B(A){let T=n.get(A);if(T.__webglInit===void 0)return;let V=A.source,ct=f.get(V);if(ct){let nt=ct[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&z(A),Object.keys(ct).length===0&&f.delete(V)}n.remove(A)}function z(A){let T=n.get(A);s.deleteTexture(T.__webglTexture);let V=A.source,ct=f.get(V);delete ct[T.__cacheKey],a.memory.textures--}function $(A){let T=n.get(A);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&H(V),A.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let gt=0;gt<T.__webglFramebuffer[nt].length;gt++)s.deleteFramebuffer(T.__webglFramebuffer[nt][gt]);else s.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)s.deleteFramebuffer(T.__webglFramebuffer[nt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=A.textures;for(let nt=0,gt=ct.length;nt<gt;nt++){let bt=n.get(ct[nt]);bt.__webglTexture&&(s.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(ct[nt])}n.remove(A)}let k=0;function q(){k=0}function j(){return k}function St(A){k=A}function Nt(){let A=k;return A>=i.maxTextures&&Yt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),k+=1,A}function K(A){let T=[];return T.push(A.wrapS),T.push(A.wrapT),T.push(A.wrapR||0),T.push(A.magFilter),T.push(A.minFilter),T.push(A.anisotropy),T.push(A.internalFormat),T.push(A.format),T.push(A.type),T.push(A.generateMipmaps),T.push(A.mipmapsAutoUpdate),T.push(A.premultiplyAlpha),T.push(A.flipY),T.push(A.unpackAlignment),T.push(A.colorSpace),T.join()}function _t(A,T){let V=n.get(A);if(A.isVideoTexture&&Me(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ct=A.image;if(ct===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(V,A,T);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+T)}function Ct(A,T){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ft(V,A,T);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+T)}function Ot(A,T){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){ft(V,A,T);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+T)}function ut(A,T){let V=n.get(A);if(A.version>0&&V.__version!==A.version){pt(V,A,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+T)}let It={[Xs]:s.REPEAT,[fn]:s.CLAMP_TO_EDGE,[al]:s.MIRRORED_REPEAT},xe={[ke]:s.NEAREST,[mf]:s.NEAREST_MIPMAP_NEAREST,[Va]:s.NEAREST_MIPMAP_LINEAR,[cn]:s.LINEAR,[zl]:s.LINEAR_MIPMAP_NEAREST,[Gn]:s.LINEAR_MIPMAP_LINEAR},Xt={[vf]:s.NEVER,[du]:s.ALWAYS,[yf]:s.LESS,[hu]:s.LEQUAL,[Mf]:s.EQUAL,[uu]:s.GEQUAL,[Sf]:s.GREATER,[bf]:s.NOTEQUAL};function ne(A,T){if(T.type===In&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===cn||T.magFilter===zl||T.magFilter===Va||T.magFilter===Gn||T.minFilter===cn||T.minFilter===zl||T.minFilter===Va||T.minFilter===Gn)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,It[T.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,It[T.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,It[T.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,xe[T.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Xt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==Va&&T.minFilter!==Gn||T.type===In&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function jt(A,T){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,T.addEventListener("dispose",I),P(T));let ct=T.source,nt=f.get(ct);nt===void 0&&(nt={},f.set(ct,nt));let gt=K(T);if(gt!==A.__cacheKey){nt[gt]===void 0&&(nt[gt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,V=!0),nt[gt].usedTimes++;let bt=nt[A.__cacheKey];bt!==void 0&&(nt[A.__cacheKey].usedTimes--,bt.usedTimes===0&&z(T)),A.__cacheKey=gt,A.__webglTexture=nt[gt].texture}return V}function it(A,T,V){return Math.floor(Math.floor(A/V)/T)}function ht(A,T,V,ct){let gt=A.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,V,ct,T.data);else{gt.sort((N,et)=>N.start-et.start);let bt=0;for(let N=1;N<gt.length;N++){let et=gt[bt],J=gt[N],yt=et.start+et.count,Z=it(J.start,T.width,4),W=it(et.start,T.width,4);J.start<=yt+1&&Z===W&&it(J.start+J.count-1,T.width,4)===Z?et.count=Math.max(et.count,J.start+J.count-et.start):(++bt,gt[bt]=J)}gt.length=bt+1;let Q=e.getParameter(s.UNPACK_ROW_LENGTH),tt=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let N=0,et=gt.length;N<et;N++){let J=gt[N],yt=Math.floor(J.start/4),Z=Math.ceil(J.count/4),W=yt%T.width,mt=Math.floor(yt/T.width),Gt=Z,at=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,W),e.pixelStorei(s.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(s.TEXTURE_2D,0,W,mt,Gt,at,V,ct,T.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Q),e.pixelStorei(s.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function ft(A,T,V){let ct=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=s.TEXTURE_3D);let nt=jt(A,T),gt=T.source;e.bindTexture(ct,A.__webglTexture,s.TEXTURE0+V);let bt=n.get(gt);if(gt.version!==bt.__version||nt===!0){if(e.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let at=re.getPrimaries(re.workingColorSpace),Bt=T.colorSpace===Xn?null:re.getPrimaries(T.colorSpace),qt=T.colorSpace===Xn||at===Bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let tt=_(T.image,!1,i.maxTextureSize);tt=Wt(T,tt);let ot=r.convert(T.format,T.colorSpace),N=r.convert(T.type),et=b(T.internalFormat,ot,N,T.normalized,T.colorSpace,T.isVideoTexture);ne(ct,T);let J,yt=T.mipmaps,Z=T.isVideoTexture!==!0,W=bt.__version===void 0||nt===!0,mt=gt.dataReady,Gt=S(T,tt);if(T.isDepthTexture)et=y(T.format===bi,T.type),W&&(Z?e.texStorage2D(s.TEXTURE_2D,1,et,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,ot,N,null));else if(T.isDataTexture)if(yt.length>0){Z&&W&&e.texStorage2D(s.TEXTURE_2D,Gt,et,yt[0].width,yt[0].height);for(let at=0,Bt=yt.length;at<Bt;at++)J=yt[at],Z?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,ot,N,J.data):e.texImage2D(s.TEXTURE_2D,at,et,J.width,J.height,0,ot,N,J.data);T.generateMipmaps=!1}else Z?(W&&e.texStorage2D(s.TEXTURE_2D,Gt,et,tt.width,tt.height),mt&&ht(T,tt,ot,N)):e.texImage2D(s.TEXTURE_2D,0,et,tt.width,tt.height,0,ot,N,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Z&&W&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,et,yt[0].width,yt[0].height,tt.depth);for(let at=0,Bt=yt.length;at<Bt;at++)if(J=yt[at],T.format!==Wn)if(ot!==null)if(Z){if(mt)if(T.layerUpdates.size>0){let qt=bu(J.width,J.height,T.format,T.type);for(let Tt of T.layerUpdates){let pe=J.data.subarray(Tt*qt/J.data.BYTES_PER_ELEMENT,(Tt+1)*qt/J.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,Tt,J.width,J.height,1,ot,pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,tt.depth,ot,J.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,at,et,J.width,J.height,tt.depth,0,J.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?mt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,at,0,0,0,J.width,J.height,tt.depth,ot,N,J.data):e.texImage3D(s.TEXTURE_2D_ARRAY,at,et,J.width,J.height,tt.depth,0,ot,N,J.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Z&&W&&e.texStorage2D(s.TEXTURE_2D,Gt,et,yt[0].width,yt[0].height);for(let at=0,Bt=yt.length;at<Bt;at++)J=yt[at],T.format!==Wn?ot!==null?Z?mt&&e.compressedTexSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,ot,J.data):e.compressedTexImage2D(s.TEXTURE_2D,at,et,J.width,J.height,0,J.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,J.width,J.height,ot,N,J.data):e.texImage2D(s.TEXTURE_2D,at,et,J.width,J.height,0,ot,N,J.data)}else if(T.isDataArrayTexture)if(Z){if(W&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Gt,et,tt.width,tt.height,tt.depth),mt)if(T.layerUpdates.size>0){let at=bu(tt.width,tt.height,T.format,T.type);for(let Bt of T.layerUpdates){let qt=tt.data.subarray(Bt*at/tt.data.BYTES_PER_ELEMENT,(Bt+1)*at/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Bt,tt.width,tt.height,1,ot,N,qt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ot,N,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,et,tt.width,tt.height,tt.depth,0,ot,N,tt.data);else if(T.isData3DTexture)Z?(W&&e.texStorage3D(s.TEXTURE_3D,Gt,et,tt.width,tt.height,tt.depth),mt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ot,N,tt.data)):e.texImage3D(s.TEXTURE_3D,0,et,tt.width,tt.height,tt.depth,0,ot,N,tt.data);else if(T.isFramebufferTexture){if(W)if(Z)e.texStorage2D(s.TEXTURE_2D,Gt,et,tt.width,tt.height);else{let at=tt.width,Bt=tt.height;for(let qt=0;qt<Gt;qt++)e.texImage2D(s.TEXTURE_2D,qt,et,at,Bt,0,ot,N,null),at>>=1,Bt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let at=s.canvas;if(at.hasAttribute("layoutsubtree")||at.setAttribute("layoutsubtree","true"),tt.parentNode!==at){at.appendChild(tt),u.add(T),at.onpaint=Bt=>{let qt=Bt.changedElements;for(let Tt of u)qt.includes(Tt.image)&&(Tt.needsUpdate=!0)},at.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,tt);else{let qt=s.RGBA,Tt=s.RGBA,pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,qt,Tt,pe,tt)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Z&&W){let at=$t(yt[0]);e.texStorage2D(s.TEXTURE_2D,Gt,et,at.width,at.height)}for(let at=0,Bt=yt.length;at<Bt;at++)J=yt[at],Z?mt&&e.texSubImage2D(s.TEXTURE_2D,at,0,0,ot,N,J):e.texImage2D(s.TEXTURE_2D,at,et,ot,N,J);T.generateMipmaps=!1}else if(Z){if(W){let at=$t(tt);e.texStorage2D(s.TEXTURE_2D,Gt,et,at.width,at.height)}mt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,N,tt)}else e.texImage2D(s.TEXTURE_2D,0,et,ot,N,tt);v(T)&&T.mipmapsAutoUpdate===!0&&M(ct),bt.__version=gt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function pt(A,T,V){if(T.image.length!==6)return;let ct=jt(A,T),nt=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);let gt=n.get(nt);if(nt.version!==gt.__version||ct===!0){e.activeTexture(s.TEXTURE0+V);let bt=re.getPrimaries(re.workingColorSpace),Q=T.colorSpace===Xn?null:re.getPrimaries(T.colorSpace),tt=T.colorSpace===Xn||bt===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ot=T.isCompressedTexture||T.image[0].isCompressedTexture,N=T.image[0]&&T.image[0].isDataTexture,et=[];for(let Tt=0;Tt<6;Tt++)!ot&&!N?et[Tt]=_(T.image[Tt],!0,i.maxCubemapSize):et[Tt]=N?T.image[Tt].image:T.image[Tt],et[Tt]=Wt(T,et[Tt]);let J=et[0],yt=r.convert(T.format,T.colorSpace),Z=r.convert(T.type),W=b(T.internalFormat,yt,Z,T.normalized,T.colorSpace),mt=T.isVideoTexture!==!0,Gt=gt.__version===void 0||ct===!0,at=nt.dataReady,Bt=S(T,J);ne(s.TEXTURE_CUBE_MAP,T);let qt;if(T.isDepthTexture){if(W=y(T.format===bi,T.type),Gt)if(mt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,W,J.width,J.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,W,J.width,J.height,0,yt,Z,null)}else if(ot){mt&&Gt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,W,J.width,J.height);for(let Tt=0;Tt<6;Tt++){qt=et[Tt].mipmaps;for(let pe=0;pe<qt.length;pe++){let Ee=qt[pe];T.format!==Wn?yt!==null?mt?at&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,0,0,Ee.width,Ee.height,yt,Ee.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,W,Ee.width,Ee.height,0,Ee.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,0,0,Ee.width,Ee.height,yt,Z,Ee.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe,W,Ee.width,Ee.height,0,yt,Z,Ee.data)}}}else{if(qt=T.mipmaps,mt&&Gt){qt.length>0&&Bt++;let Tt=$t(et[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Bt,W,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(N){mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,et[Tt].width,et[Tt].height,yt,Z,et[Tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,W,et[Tt].width,et[Tt].height,0,yt,Z,et[Tt].data);for(let pe=0;pe<qt.length;pe++){let Nn=qt[pe].image[Tt].image;mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,0,0,Nn.width,Nn.height,yt,Z,Nn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,W,Nn.width,Nn.height,0,yt,Z,Nn.data)}}else{mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,yt,Z,et[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,W,yt,Z,et[Tt]);for(let pe=0;pe<qt.length;pe++){let Ee=qt[pe];mt?at&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,0,0,yt,Z,Ee.image[Tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,pe+1,W,yt,Z,Ee.image[Tt])}}}v(T)&&T.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),gt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}A.__version=T.version}function vt(A,T,V,ct,nt,gt){let bt=r.convert(V.format,V.colorSpace),Q=r.convert(V.type),tt=b(V.internalFormat,bt,Q,V.normalized,V.colorSpace),ot=n.get(T),N=n.get(V);if(N.__renderTarget=T,!ot.__hasExternalTextures){let et=Math.max(1,T.width>>gt),J=Math.max(1,T.height>>gt);nt===s.TEXTURE_3D||nt===s.TEXTURE_2D_ARRAY?e.texImage3D(nt,gt,tt,et,J,T.depth,0,bt,Q,null):e.texImage2D(nt,gt,tt,et,J,0,bt,Q,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),dt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,nt,N.__webglTexture,0,Jt(T)):(nt===s.TEXTURE_2D||nt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,nt,N.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(A,T,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),T.depthBuffer){let ct=T.depthTexture,nt=ct&&ct.isDepthTexture?ct.type:null,gt=y(T.stencilBuffer,nt),bt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;dt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt(T),gt,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt(T),gt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,gt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,A)}else{let ct=T.textures;for(let nt=0;nt<ct.length;nt++){let gt=ct[nt],bt=r.convert(gt.format,gt.colorSpace),Q=r.convert(gt.type),tt=b(gt.internalFormat,bt,Q,gt.normalized,gt.colorSpace);dt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt(T),tt,T.width,T.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt(T),tt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,tt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function lt(A,T,V){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=n.get(T.depthTexture);nt.__renderTarget=T;let gt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||gt.width!==T.width||gt.height!==T.height)&&(gt.width=T.width,gt.height=T.height,T.depthTexture.needsUpdate=!0),ct?ut(T.depthTexture,0):_t(T.depthTexture,0);let bt=nt.__webglTexture,Q=Jt(T),tt=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,ot=T.depthTexture.format===bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===xi)dt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,tt,bt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ot,tt,bt,0);else if(T.depthTexture.format===bi)dt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,tt,bt,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,ot,tt,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pt(A){let T=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==A.depthTexture){let ct=A.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",nt)};ct.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ct}if(A.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let ct=0;ct<6;ct++)lt(T.__webglFramebuffer[ct],A,ct);else A.texture.mipmaps.length>0?lt(T.__webglFramebuffer[0],A,0):lt(T.__webglFramebuffer,A,0);else if(V){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=s.createRenderbuffer(),rt(T.__webglDepthbuffer[ct],A,!1);else{let nt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,gt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),rt(T.__webglDepthbuffer,A,!1);else{let nt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,nt,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(A,T,V){let ct=n.get(A);T!==void 0&&vt(ct.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&Pt(A)}function Ft(A){let T=A.texture,V=n.get(A),ct=n.get(T);A.addEventListener("dispose",O),P(A);let nt=A.textures,gt=A.isWebGLCubeRenderTarget===!0,bt=nt.length>1;if(bt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=T.version,a.memory.textures++),gt){V.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0){V.__webglFramebuffer[Q]=[];for(let tt=0;tt<T.mipmaps.length;tt++)V.__webglFramebuffer[Q][tt]=s.createFramebuffer()}else V.__webglFramebuffer[Q]=s.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let Q=0;Q<T.mipmaps.length;Q++)V.__webglFramebuffer[Q]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(bt)for(let Q=0,tt=nt.length;Q<tt;Q++){let ot=n.get(nt[Q]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&dt(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Q=0;Q<nt.length;Q++){let tt=nt[Q];V.__webglColorRenderbuffer[Q]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[Q]);let ot=r.convert(tt.format,tt.colorSpace),N=r.convert(tt.type),et=b(tt.internalFormat,ot,N,tt.normalized,tt.colorSpace,A.isXRRenderTarget===!0),J=Jt(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,J,et,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,V.__webglColorRenderbuffer[Q])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(V.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),ne(s.TEXTURE_CUBE_MAP,T);for(let Q=0;Q<6;Q++)if(T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)vt(V.__webglFramebuffer[Q][tt],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,tt);else vt(V.__webglFramebuffer[Q],A,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);v(T)?M(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let Q=0,tt=nt.length;Q<tt;Q++){let ot=nt[Q],N=n.get(ot),et=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(et=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(et,N.__webglTexture),ne(et,ot),vt(V.__webglFramebuffer,A,ot,s.COLOR_ATTACHMENT0+Q,et,0),v(ot)&&M(et)}e.unbindTexture()}else{let Q=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,ct.__webglTexture),ne(Q,T),T.mipmaps.length>0)for(let tt=0;tt<T.mipmaps.length;tt++)vt(V.__webglFramebuffer[tt],A,T,s.COLOR_ATTACHMENT0,Q,tt);else vt(V.__webglFramebuffer,A,T,s.COLOR_ATTACHMENT0,Q,0);v(T)?M(Q):T.mipmaps.length>0&&s.texParameteri(Q,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Pt(A)}function F(A){let T=A.textures;for(let V=0,ct=T.length;V<ct;V++){let nt=T[V];if(v(nt)&&nt.mipmapsAutoUpdate===!0){let gt=w(A),bt=n.get(nt).__webglTexture;e.bindTexture(gt,bt),M(gt),e.unbindTexture()}}}let he=[];function Vt(A){if(A.samples>0){if(dt(A)===!1){let T=A.textures,V=A.width,ct=A.height,nt=s.COLOR_BUFFER_BIT,gt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(A),Q=T.length>1;if(Q)for(let ot=0;ot<T.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let ot=0;ot<T.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(nt|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(nt|=s.STENCIL_BUFFER_BIT)),Q){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[ot]);let N=n.get(T[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,N,0)}s.blitFramebuffer(0,0,V,ct,0,0,V,ct,nt,s.NEAREST),l===!0&&(he.length=0,he.push(s.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&he.push(gt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Q)for(let ot=0;ot<T.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,bt.__webglColorRenderbuffer[ot]);let N=n.get(T[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,N,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let T=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Jt(A){return Math.min(i.maxSamples,A.samples)}function dt(A){let T=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Me(A){let T=a.render.frame;h.get(A)!==T&&(h.set(A,T),A.update())}function Wt(A,T){let V=A.colorSpace,ct=A.format,nt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==jr&&V!==Xn&&(re.getTransfer(V)===me?(ct!==Wn||nt!==pn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Kt("WebGLTextures: Unsupported texture color space:",V)),T}function $t(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Nt,this.resetTextureUnits=q,this.getTextureUnits=j,this.setTextureUnits=St,this.setTexture2D=_t,this.setTexture2DArray=Ct,this.setTexture3D=Ot,this.setTextureCube=ut,this.rebindTextures=Lt,this.setupRenderTarget=Ft,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=dt,this.dispose=L}function fy(s,t){function e(n,i=Xn){let r,a=re.getTransfer(i);if(n===pn)return s.UNSIGNED_BYTE;if(n===Hl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===au)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return s.BYTE;if(n===ru)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===kl)return s.INT;if(n===Vn)return s.UNSIGNED_INT;if(n===In)return s.FLOAT;if(n===We)return s.HALF_FLOAT;if(n===lu)return s.ALPHA;if(n===cu)return s.RGB;if(n===Wn)return s.RGBA;if(n===xi)return s.DEPTH_COMPONENT;if(n===bi)return s.DEPTH_STENCIL;if(n===Vl)return s.RED;if(n===Wl)return s.RED_INTEGER;if(n===Hi)return s.RG;if(n===Xl)return s.RG_INTEGER;if(n===ql)return s.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yl||n===Zl||n===$l||n===Jl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kl||n===Ql||n===jl||n===tc||n===ec||n===Za||n===nc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kl||n===Ql)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===tc)return r.COMPRESSED_R11_EAC;if(n===ec)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===nc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ic)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===cc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gc)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xc)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_c)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yc||n===Mc||n===$a||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,my=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:py,fragmentShader:my,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new xt(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Qn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new Ou,g={},_=e.getContextAttributes(),v=null,M=null,w=[],b=[],y=new st,S=null,P=null,C=new Qe;C.viewport=new Re;let I=new Qe;I.viewport=new Re;let O=[C,I],H=new Fl,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let _t=w[K];return _t===void 0&&(_t=new $s,w[K]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(K){let _t=w[K];return _t===void 0&&(_t=new $s,w[K]=_t),_t.getGripSpace()},this.getHand=function(K){let _t=w[K];return _t===void 0&&(_t=new $s,w[K]=_t),_t.getHandSpace()};function B(K){let _t=b.indexOf(K.inputSource);if(_t===-1)return;let Ct=w[_t];Ct!==void 0&&(Ct.update(K.inputSource,K.frame,c||a),Ct.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){i.removeEventListener("select",B),i.removeEventListener("selectstart",B),i.removeEventListener("selectend",B),i.removeEventListener("squeeze",B),i.removeEventListener("squeezestart",B),i.removeEventListener("squeezeend",B),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",$);for(let K=0;K<w.length;K++){let _t=b[K];_t!==null&&(b[K]=null,w[K].disconnect(_t))}R=null,L=null,m.reset();for(let K in g)delete g[K];if(t.setRenderTarget(v),f=null,d=null,u=null,i=null,M=null,Nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(v=t.getRenderTarget(),i.addEventListener("select",B),i.addEventListener("selectstart",B),i.addEventListener("selectend",B),i.addEventListener("squeeze",B),i.addEventListener("squeezestart",B),i.addEventListener("squeezeend",B),i.addEventListener("end",z),i.addEventListener("inputsourceschange",$),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,Ot=null,ut=null;_.depth&&(ut=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=_.stencil?bi:xi,Ot=_.stencil?ps:Vn);let It={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new Ne(d.textureWidth,d.textureHeight,{format:Wn,type:pn,depthTexture:new yi(d.textureWidth,d.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Ne(f.framebufferWidth,f.framebufferHeight,{format:Wn,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),Nt.setContext(i),Nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(K){for(let _t=0;_t<K.removed.length;_t++){let Ct=K.removed[_t],Ot=b.indexOf(Ct);Ot>=0&&(b[Ot]=null,w[Ot].disconnect(Ct))}for(let _t=0;_t<K.added.length;_t++){let Ct=K.added[_t],Ot=b.indexOf(Ct);if(Ot===-1){for(let It=0;It<w.length;It++)if(It>=b.length){b.push(Ct),Ot=It;break}else if(b[It]===null){b[It]=Ct,Ot=It;break}if(Ot===-1)break}let ut=w[Ot];ut&&ut.connect(Ct)}}function k(K,_t){_t===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(_t.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let _t=K.near,Ct=K.far;m.texture!==null&&(m.depthNear>0&&(_t=m.depthNear),m.depthFar>0&&(Ct=m.depthFar)),H.near=I.near=C.near=_t,H.far=I.far=C.far=Ct,(R!==H.near||L!==H.far)&&(i.updateRenderState({depthNear:H.near,depthFar:H.far}),R=H.near,L=H.far),H.layers.mask=K.layers.mask|6,C.layers.mask=H.layers.mask&-5,I.layers.mask=H.layers.mask&-3;let Ot=K.parent,ut=H.cameras;k(H,Ot);for(let It=0;It<ut.length;It++)k(ut[It],Ot);H.projectionMatrix.copy(C.projectionMatrix),H.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),q(K,H,Ot)};function q(K,_t,Ct){Ct===null?K.matrix.copy(_t.matrixWorld):(K.matrix.copy(Ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(_t.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(_t.projectionMatrix),K.projectionMatrixInverse.copy(_t.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=as*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(H)},this.getCameraTexture=function(K){return g[K]};let j=null;function St(K,_t){if(h=_t.getViewerPose(c||a),p=_t,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ot=!1;Ct.length!==H.cameras.length&&(H.cameras.length=0,Ot=!0);for(let Xt=0;Xt<Ct.length;Xt++){let ne=Ct[Xt],jt=null;if(f!==null)jt=f.getViewport(ne);else{let ht=u.getViewSubImage(d,ne);jt=ht.viewport,Xt===0&&(t.setRenderTargetTextures(M,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(M))}let it=O[Xt];it===void 0&&(it=new Qe,it.layers.enable(Xt),it.viewport=new Re,O[Xt]=it),it.matrix.fromArray(ne.transform.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale),it.projectionMatrix.fromArray(ne.projectionMatrix),it.projectionMatrixInverse.copy(it.projectionMatrix).invert(),it.viewport.set(jt.x,jt.y,jt.width,jt.height),Xt===0&&(H.matrix.copy(it.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ot===!0&&H.cameras.push(it)}let ut=i.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Xt=u.getDepthInformation(Ct[0]);Xt&&Xt.isValid&&Xt.texture&&m.init(Xt,i.renderState)}if(ut&&ut.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Xt=0;Xt<Ct.length;Xt++){let ne=Ct[Xt].camera;if(ne){let jt=g[ne];jt||(jt=new ga,g[ne]=jt);let it=u.getCameraImage(ne);jt.sourceTexture=it}}}}for(let Ct=0;Ct<w.length;Ct++){let Ot=b[Ct],ut=w[Ct];Ot!==null&&ut!==void 0&&ut.update(Ot,_t,c||a)}j&&j(K,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),p=null}let Nt=new ip;Nt.setAnimationLoop(St),this.setAnimationLoop=function(K){j=K},this.dispose=function(){}}},gy=new ae,fp=new ee;fp.set(-1,0,0,0,1,0,0,0,1);function xy(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,yu(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,_,v,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,v):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ve&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ve&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),v=_.envMap,M=_.envMapRotation;v&&(m.envMap.value=v,m.envMapRotation.value.setFromMatrix4(gy.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(fp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,v){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=v*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _y(s,t,e,n){let i={},r={};function a(_,v){let M=v.program;n.uniformBlockBinding(_,M,i[_.id])}function o(_,v){let M=i[_.id];M===void 0&&(p(_),M=l(_),i[_.id]=M,_.addEventListener("dispose",m));let w=v.program;n.updateUBOMapping(_,w);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let v=s.createBuffer(),M=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,M,w),s.bindBuffer(s.UNIFORM_BUFFER,null),v}function c(_){let v=i[_.id],M=_.uniforms,w=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let b=0,y=M.length;b<y;b++){let S=M[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],b,P,w);else h(S,b,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,v,M,w){if(d(_,v,M,w)===!0){let b=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){let C=y[P],I=x(C,!0);u(C,_.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,_.__data)}}function u(_,v,M){typeof _=="number"||typeof _=="boolean"?v[M]=_:_.isMatrix3?(v[M]=_.elements[0],v[M+1]=_.elements[1],v[M+2]=_.elements[2],v[M+3]=0,v[M+4]=_.elements[3],v[M+5]=_.elements[4],v[M+6]=_.elements[5],v[M+7]=0,v[M+8]=_.elements[6],v[M+9]=_.elements[7],v[M+10]=_.elements[8],v[M+11]=0):ArrayBuffer.isView(_)?v.set(_.subarray(0,v.length-M),M):_.toArray(v,M)}function d(_,v,M,w){let b=_.value,y=v+"_"+M;if(Array.isArray(b)){w[y]===void 0&&(w[y]=[]);let S=w[y],P=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(P=!0);return P}return f(b,w,y)}function f(_,v,M){if(v[M]===void 0)return typeof _=="number"||typeof _=="boolean"?v[M]=_:ArrayBuffer.isView(_)?v[M]=_.slice():v[M]=_.clone(),!0;{let w=v[M];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return v[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(_){let v=_.uniforms,M=0,w=16;for(let y=0,S=v.length;y<S;y++){let P=Array.isArray(v[y])?v[y]:[v[y]];for(let C=0,I=P.length;C<I;C++){let O=P[C],H=Array.isArray(O.value)?O.value:[O.value],R=Array.isArray(v[y])||Array.isArray(O.value),L=M;for(let z=0,$=H.length;z<$;z++){let k=H[z],q=x(k,R),j=M%w,St=j%q.boundary,Nt=j+St;M+=St,Nt!==0&&w-Nt<q.storage&&(M+=w-Nt),z===0&&(L=M),M+=q.storage}let B=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new B((M-L)/Float32Array.BYTES_PER_ELEMENT),O.__offset=L}}let b=M%w;return b>0&&(M+=w-b),_.__size=M,_.__cache={},this}function x(_,v){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let v=_.target;v.removeEventListener("dispose",m),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function g(){for(let _ in i)s.deleteBuffer(i[_]);i={},r={}}return{bind:a,update:o,dispose:g}}var vy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function yy(){return ii===null&&(ii=new ha(vy,16,16,Hi,We),ii.name="DFG_LUT",ii.minFilter=cn,ii.magFilter=cn,ii.wrapS=fn,ii.wrapT=fn,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var Ac=class{constructor(t={}){let{canvas:e=wf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=f,m=new Set([ql,Xl,Wl]),g=new Set([pn,Vn,ur,ps,Hl,Gl]),_=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,b=null,y=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,O=null,H=null,R=null,L=null;this._outputColorSpace=Ke;let B=0,z=0,$=null,k=-1,q=null,j=new Re,St=new Re,Nt=null,K=new Ut(0),_t=0,Ct=e.width,Ot=e.height,ut=1,It=null,xe=null,Xt=new Re(0,0,Ct,Ot),ne=new Re(0,0,Ct,Ot),jt=!1,it=new Fi,ht=new ul,ft=!1,pt=!1,vt=new ae,rt=new D,lt=new Re,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Ft(){return $===null?ut:1}let F=n;function he(E,U){return e.getContext(E,U)}let Vt,Jt,dt,Me,Wt,$t,A,T,V,ct,nt,gt,bt,Q,tt,ot,N,et,J,yt,Z,W,mt;try{let E={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Bt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),F===null){let U="webgl2";if(F=he(U,E),F===null)throw he(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Gt()}catch(E){throw e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Kt("WebGLRenderer: "+E.message),E}function Gt(){Vt=new I_(F),Vt.init(),Z=new fy(F,Vt),Jt=new y_(F,Vt,t,Z),dt=new uy(F,Vt),Jt.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),H=F.createFramebuffer(),R=F.createFramebuffer(),L=F.createFramebuffer(),Me=new N_(F),Wt=new Kv,$t=new dy(F,Vt,dt,Wt,Jt,Z,Me),A=new P_(C),T=new U0(F),W=new __(F,T),V=new L_(F,T,Me,W),ct=new U_(F,V,T,W,Me),et=new F_(F,Jt,$t),tt=new M_(Wt),nt=new Jv(C,A,Vt,Jt,W,tt),gt=new xy(C,Wt),bt=new jv,Q=new ry(Vt),N=new x_(C,A,dt,ct,p,l),ot=new hy(C,ct,Jt),mt=new _y(F,Me,Jt,dt),J=new v_(F,Vt,Me),yt=new D_(F,Vt,Me),Me.programs=nt.programs,C.capabilities=Jt,C.extensions=Vt,C.properties=Wt,C.renderLists=bt,C.shadowMap=ot,C.state=dt,C.info=Me}x!==pn&&(P=new B_(x,e.width,e.height,o,i,r));let at=new Bu(C,F);this.xr=at,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let E=Vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(E){E!==void 0&&(ut=E,this.setSize(Ct,Ot,!1))},this.getSize=function(E){return E.set(Ct,Ot)},this.setSize=function(E,U,Y=!0){if(at.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,Ot=U,e.width=Math.floor(E*ut),e.height=Math.floor(U*ut),Y===!0&&(e.style.width=E+"px",e.style.height=U+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(Ct*ut,Ot*ut).floor()},this.setDrawingBufferSize=function(E,U,Y){Ct=E,Ot=U,ut=Y,e.width=Math.floor(E*Y),e.height=Math.floor(U*Y),this.setViewport(0,0,E,U)},this.setEffects=function(E){if(x===pn){Kt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let U=0;U<E.length;U++)if(E[U].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Xt)},this.setViewport=function(E,U,Y,G){E.isVector4?Xt.set(E.x,E.y,E.z,E.w):Xt.set(E,U,Y,G),dt.viewport(j.copy(Xt).multiplyScalar(Ft()).round())},this.getScissor=function(E){return E.copy(ne)},this.setScissor=function(E,U,Y,G){E.isVector4?ne.set(E.x,E.y,E.z,E.w):ne.set(E,U,Y,G),dt.scissor(St.copy(ne).multiplyScalar(Ft()).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){dt.setScissorTest(jt=E)},this.setOpaqueSort=function(E){It=E},this.setTransparentSort=function(E){xe=E},this.getClearColor=function(E){return E.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(E=!0,U=!0,Y=!0){let G=0;if(E){let X=!1;if($!==null){let wt=$.texture.format;X=m.has(wt)}if(X){let wt=$.texture.type,Dt=g.has(wt),Mt=N.getClearColor(),At=N.getClearAlpha(),Ht=Mt.r,Qt=Mt.g,oe=Mt.b;Dt?(_[0]=Ht,_[1]=Qt,_[2]=oe,_[3]=At,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=Ht,v[1]=Qt,v[2]=oe,v[3]=At,F.clearBufferiv(F.COLOR,0,v))}else G|=F.COLOR_BUFFER_BIT}U&&(G|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(G|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&F.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",Bt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),N.dispose(),bt.dispose(),Q.dispose(),$t.dispose(),Wt.dispose(),A.dispose(),ct.dispose(),V.dispose(),W.dispose(),mt.dispose(),nt.dispose(),at.dispose(),at.removeEventListener("sessionstart",go),at.removeEventListener("sessionend",xo),oi.stop()};function Bt(E){E.preventDefault(),na("WebGLRenderer: Context Lost."),I=!0}function qt(){na("WebGLRenderer: Context Restored."),I=!1;let E=Me.autoReset,U=ot.enabled,Y=ot.autoUpdate,G=ot.needsUpdate,X=ot.type;Gt(),Me.autoReset=E,ot.enabled=U,ot.autoUpdate=Y,ot.needsUpdate=G,ot.type=X}function Tt(E){Kt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function pe(E){let U=E.target;U.removeEventListener("dispose",pe),Ee(U)}function Ee(E){Nn(E),Wt.remove(E)}function Nn(E){let U=Wt.get(E).programs;U!==void 0&&(U.forEach(function(Y){nt.releaseProgram(Y)}),E.isShaderMaterial&&nt.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,Y,G,X,wt){U===null&&(U=Pt);let Dt=X.isMesh&&X.matrixWorld.determinantAffine()<0,Mt=Ur(E,U,Y,G,X);dt.setMaterial(G,Dt);let At=Y.index,Ht=1;if(G.wireframe===!0){if(At=V.getWireframeAttribute(Y),At===void 0)return;Ht=2}let Qt=Y.drawRange,oe=Y.attributes.position,zt=Qt.start*Ht,le=(Qt.start+Qt.count)*Ht;wt!==null&&(zt=Math.max(zt,wt.start*Ht),le=Math.min(le,(wt.start+wt.count)*Ht)),At!==null?(zt=Math.max(zt,0),le=Math.min(le,At.count)):oe!=null&&(zt=Math.max(zt,0),le=Math.min(le,oe.count));let Be=le-zt;if(Be<0||Be===1/0)return;W.setup(X,G,Mt,Y,At);let we,Se=J;if(At!==null&&(we=T.get(At),Se=yt,Se.setIndex(we)),X.isMesh)G.wireframe===!0?(dt.setLineWidth(G.wireframeLinewidth*Ft()),Se.setMode(F.LINES)):Se.setMode(F.TRIANGLES);else if(X.isLine){let tn=G.linewidth;tn===void 0&&(tn=1),dt.setLineWidth(tn*Ft()),X.isLineSegments?Se.setMode(F.LINES):X.isLineLoop?Se.setMode(F.LINE_LOOP):Se.setMode(F.LINE_STRIP)}else X.isPoints?Se.setMode(F.POINTS):X.isSprite&&Se.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))Se.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let tn=X._multiDrawStarts,kt=X._multiDrawCounts,on=X._multiDrawCount,ge=At?T.get(At).bytesPerElement:1,Qi=Wt.get(G).currentProgram.getUniforms();for(let en=0;en<on;en++)Qi.setValue(F,"_gl_DrawID",en),Se.render(tn[en]/ge,kt[en])}else if(X.isInstancedMesh)Se.renderInstances(zt,Be,X.count);else if(Y.isInstancedBufferGeometry){let tn=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,kt=Math.min(Y.instanceCount,tn);Se.renderInstances(zt,Be,kt)}else Se.render(zt,Be)};function Dr(E,U,Y,G){O!==null&&E.isNodeMaterial&&O.setObject(G,E),ft===!0&&tt.setState(E,Y,!1),E.transparent===!0&&E.side===Ue&&E.forceSinglePass===!1?(E.side=Ve,E.needsUpdate=!0,xn(E,U,G),E.side=zi,E.needsUpdate=!0,xn(E,U,G),E.side=Ue):xn(E,U,G)}this.compile=function(E,U,Y=null){Y===null&&(Y=E),O!==null&&O.renderStart(E,U,Y),b=Q.get(Y),b.init(U),S.push(b),Y.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),E!==Y&&E.traverseVisible(function(X){X.isLight&&X.layers.test(U.layers)&&(b.pushLight(X),X.castShadow&&b.pushShadow(X))}),b.setupLights(),O!==null&&O.updateLights(b.state.lightsArray),pt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,pt),ft===!0&&tt.setGlobalState(this.clippingPlanes,U),O!==null&&ot.render(b.state.shadowsArray,Y,U);let G=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let wt=X.material;if(wt)if(Array.isArray(wt))for(let Dt=0;Dt<wt.length;Dt++){let Mt=wt[Dt];Dr(Mt,Y,U,X),G.add(Mt)}else Dr(wt,Y,U,X),G.add(wt)}),b=S.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(E,U,Y=null){let G=this.compile(E,U,Y);return new Promise(X=>{function wt(){if(G.forEach(function(Dt){let At=Wt.get(Dt).currentProgram;(At===void 0||At.isReady())&&G.delete(Dt)}),G.size===0){X(E);return}setTimeout(wt,10)}Vt.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let Ss=null;function mo(E){Ss&&Ss(E)}function go(){oi.stop()}function xo(){oi.start()}let oi=new ip;oi.setAnimationLoop(mo),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(E){Ss=E,at.setAnimationLoop(E),E===null?oi.stop():oi.start()},at.addEventListener("sessionstart",go),at.addEventListener("sessionend",xo),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){Kt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;O!==null&&O.renderStart(E,U);let Y=at.enabled===!0&&at.isPresenting===!0,G=P!==null&&($===null||Y)&&P.begin(C,$);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(U),U=at.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,U,$),b=Q.get(E,S.length),b.init(U),b.state.textureUnits=$t.getTextureUnits(),S.push(b),vt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?ht.setFromArrayCamera(U):it.setFromProjectionMatrix(vt,Pn,U.reversedDepth),pt=this.localClippingEnabled,ft=tt.init(this.clippingPlanes,pt),w=bt.get(E,y.length),w.init(),y.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Dt=C.xr.getDepthSensingMesh();Dt!==null&&Ji(Dt,U,-1/0,C.sortObjects)}Ji(E,U,0,C.sortObjects),w.finish(),O!==null&&O.updateLights(b.state.lightsArray),C.sortObjects===!0&&w.sort(It,xe),Lt=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Lt&&N.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),ft===!0&&tt.beginShadows();let X=b.state.shadowsArray;if(ot.render(X,E,U),ft===!0&&tt.endShadows(),(G&&P.hasRenderPass())===!1){let Dt=w.opaque,Mt=w.transmissive;if(b.setupLights(),U.isArrayCamera){let At=U.cameras;if(Mt.length>0)for(let Ht=0,Qt=At.length;Ht<Qt;Ht++){let oe=At[Ht];vo(Dt,Mt,E,oe)}Lt&&N.render(E);for(let Ht=0,Qt=At.length;Ht<Qt;Ht++){let oe=At[Ht];_o(w,E,oe,oe.viewport)}}else Mt.length>0&&vo(Dt,Mt,E,U),Lt&&N.render(E),_o(w,E,U)}$!==null&&z===0&&($t.updateMultisampleRenderTarget($),$t.updateRenderTargetMipmap($)),G&&P.end(C),E.isScene===!0&&E.onAfterRender(C,E,U),W.resetDefaultState(),k=-1,q=null,S.pop(),S.length>0?(b=S[S.length-1],$t.setTextureUnits(b.state.textureUnits),ft===!0&&tt.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,O!==null&&O.renderEnd()};function Ji(E,U,Y,G){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let Dt=U.isArrayCamera?ht:it;if(!E.frustumCulled||E.intersectsFrustum(Dt)){G&&lt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let Mt=ct.update(E),At=E.material;At.visible&&w.push(E,Mt,At,Y,lt.z,null,U)}}else if(E.isMesh||E.isLine||E.isPoints){let Dt=U.isArrayCamera?ht:it;if(!E.frustumCulled||E.intersectsFrustum(Dt)){let Mt=ct.update(E),At=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),lt.copy(E.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),lt.copy(Mt.boundingSphere.center)),lt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(At)){let Ht=Mt.groups;for(let Qt=0,oe=Ht.length;Qt<oe;Qt++){let zt=Ht[Qt],le=At[zt.materialIndex];le&&le.visible&&w.push(E,Mt,le,Y,lt.z,zt,U)}}else At.visible&&w.push(E,Mt,At,Y,lt.z,null,U)}}}let wt=E.children;for(let Dt=0,Mt=wt.length;Dt<Mt;Dt++)Ji(wt[Dt],U,Y,G)}function _o(E,U,Y,G){let{opaque:X,transmissive:wt,transparent:Dt}=E;b.setupLightsView(Y),ft===!0&&tt.setGlobalState(C.clippingPlanes,Y),G&&dt.viewport(j.copy(G)),X.length>0&&Ki(X,U,Y),wt.length>0&&Ki(wt,U,Y),Dt.length>0&&Ki(Dt,U,Y),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function vo(E,U,Y,G){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[G.id]===void 0){let zt=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[G.id]=new Ne(1,1,{generateMipmaps:!0,type:zt?We:pn,minFilter:Gn,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:re.workingColorSpace})}let wt=b.state.transmissionRenderTarget[G.id],Dt=G.viewport||j;wt.setSize(Dt.z*C.transmissionResolutionScale,Dt.w*C.transmissionResolutionScale);let Mt=C.getRenderTarget(),At=C.getActiveCubeFace(),Ht=C.getActiveMipmapLevel();C.setRenderTarget(wt),C.getClearColor(K),_t=C.getClearAlpha(),_t<1&&C.setClearColor(16777215,.5),C.clear(),Lt&&N.render(Y);let Qt=C.toneMapping;C.toneMapping=ni;let oe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),b.setupLightsView(G),ft===!0&&tt.setGlobalState(C.clippingPlanes,G),Ki(E,Y,G),$t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let le=0,Be=U.length;le<Be;le++){let we=U[le],{object:Se,geometry:tn,material:kt,group:on}=we;if(kt.side===Ue&&Se.layers.test(G.layers)){let ge=kt.side;kt.side=Ve,kt.needsUpdate=!0,Nr(Se,Y,G,tn,kt,on),kt.side=ge,kt.needsUpdate=!0,zt=!0}}zt===!0&&($t.updateMultisampleRenderTarget(wt),$t.updateRenderTargetMipmap(wt))}C.setRenderTarget(Mt,At,Ht),C.setClearColor(K,_t),oe!==void 0&&(G.viewport=oe),C.toneMapping=Qt}function Ki(E,U,Y){let G=U.isScene===!0?U.overrideMaterial:null;for(let X=0,wt=E.length;X<wt;X++){let Dt=E[X],{object:Mt,geometry:At,group:Ht}=Dt,Qt=Dt.material;Qt.allowOverride===!0&&G!==null&&(Qt=G),Mt.layers.test(Y.layers)&&Nr(Mt,U,Y,At,Qt,Ht)}}function Nr(E,U,Y,G,X,wt){O!==null&&X.isNodeMaterial&&O.setObject(E,X),E.onBeforeRender(C,U,Y,G,X,wt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(C,U,Y,G,E,wt),X.transparent===!0&&X.side===Ue&&X.forceSinglePass===!1?(X.side=Ve,X.needsUpdate=!0,C.renderBufferDirect(Y,U,G,X,E,wt),X.side=zi,X.needsUpdate=!0,C.renderBufferDirect(Y,U,G,X,E,wt),X.side=Ue):C.renderBufferDirect(Y,U,G,X,E,wt),E.onAfterRender(C,U,Y,G,X,wt)}function li(E){let U=0;for(let Y of E)Y.texture!==null&&U++;return U}function xn(E,U,Y){U.isScene!==!0&&(U=Pt);let G=Wt.get(E),X=b.state.lights,wt=b.state.shadowsArray,Dt=X.state.version,Mt=nt.getParameters(E,X.state,wt,U,Y,b.state.lightProbeGridArray),At=nt.getProgramCacheKey(Mt),Ht=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?U.environment:null,G.fog=U.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=A.get(E.envMap||G.environment,Qt),G.envMapRotation=G.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",pe),Ht=new Map,G.programs=Ht,G.programVariants=new Map);let oe=Ht.get(At);if(oe!==void 0){if(G.currentProgram===oe&&G.lightsStateVersion===Dt)return bs(E,Mt),oe}else Mt.uniforms=nt.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,Y,Mt),E.onBeforeCompile(Mt,C),oe=nt.acquireProgram(Mt,At),Ht.set(At,oe),G.uniforms=Mt.uniforms;let zt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(zt.clippingPlanes=tt.uniform),bs(E,Mt),G.needsLights=uh(E),G.lightsStateVersion=Dt,G.needsLights&&(zt.ambientLightColor.value=X.state.ambient,zt.lightProbe.value=X.state.probe,zt.sunLights.value=X.state.sun,zt.sunLightShadows.value=X.state.sunShadow,zt.directionalLights.value=X.state.directional,zt.directionalLightShadows.value=X.state.directionalShadow,zt.spotLights.value=X.state.spot,zt.spotLightShadows.value=X.state.spotShadow,zt.rectAreaLights.value=X.state.rectArea,zt.ltc_1.value=X.state.rectAreaLTC1,zt.ltc_2.value=X.state.rectAreaLTC2,zt.pointLights.value=X.state.point,zt.pointLightShadows.value=X.state.pointShadow,zt.hemisphereLights.value=X.state.hemi,zt.sunShadowMatrix.value=X.state.sunShadowMatrix,zt.sunShadowCascade.value=X.state.sunShadowCascade,zt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,zt.spotLightMatrix.value=X.state.spotLightMatrix,zt.spotLightMap.value=X.state.spotLightMap,zt.pointShadowMatrix.value=X.state.pointShadowMatrix),G.numLightProbeGrids=li(b.state.lightProbeGridArray),G.currentProgram=oe,G.uniformsList=null,oe}function Jn(E,U,Y,G,X){let wt=Wt.get(E),Dt=wt.currentProgram.id+","+G+","+X,Mt=wt.programVariants.get(Dt);return Mt===void 0?(Mt=xn(E,U,Y),wt.programVariants.set(Dt,Mt)):(wt.currentProgram=Mt,wt.uniformsList=null,wt.outputColorSpace=G,wt.toneMapping=X),Mt}function Fr(E){if(E.uniformsList===null){let U=E.currentProgram.getUniforms();E.uniformsList=dr.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function bs(E,U){let Y=Wt.get(E);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Ur(E,U,Y,G,X){U.isScene!==!0&&(U=Pt),$t.resetTextureUnits();let wt=U.fog,Dt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?U.environment:null,Mt=$===null?C.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:re.workingColorSpace,At=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Ht=A.get(G.envMap||Dt,At),Qt=G.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,oe=!!Y.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),zt=!!Y.morphAttributes.position,le=!!Y.morphAttributes.normal,Be=!!Y.morphAttributes.color,we=ni;G.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(we=C.toneMapping);let Se=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,tn=Se!==void 0?Se.length:0,kt=Wt.get(G),on=b.state.lights;if(ft===!0&&(pt===!0||E!==q)){let Pe=E===q&&G.id===k;tt.setState(G,E,Pe)}let ge=!1,Qi=!1;G.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==on.state.version||X.isBatchedMesh&&kt.batching===!1||!X.isBatchedMesh&&kt.batching===!0||X.isBatchedMesh&&kt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&kt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&kt.instancing===!1||!X.isInstancedMesh&&kt.instancing===!0||X.isSkinnedMesh&&kt.skinning===!1||!X.isSkinnedMesh&&kt.skinning===!0||X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null||kt.envMap!==Ht||G.fog===!0&&kt.fog!==wt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==tt.numPlanes||kt.numIntersection!==tt.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==oe||kt.morphTargets!==zt||kt.morphNormals!==le||kt.morphColors!==Be||kt.morphTargetsCount!==tn||kt.numLightProbeGrids!==li(b.state.lightProbeGridArray)?ge=!0:(kt.outputColorSpace!==Mt||kt.toneMapping!==we)&&(Qi=!0):(ge=!0,kt.__version=G.version);let en=kt.currentProgram;(ge===!0||Qi===!0)&&(en=Qi===!0?Jn(G,U,X,Mt,we):xn(G,U,X),O&&G.isNodeMaterial&&O.onUpdateProgram(G,en,kt));let yo=!1,Ci=!1,ji=!1,de=en.getUniforms(),Je=kt.uniforms;if(dt.useProgram(en.program)&&(yo=!0,Ci=!0,ji=!0),G.id!==k&&(k=G.id,Ci=!0),yo||q!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),de.setValue(F,"projectionMatrix",E.projectionMatrix),de.setValue(F,"viewMatrix",E.matrixWorldInverse);let Ze=de.map.cameraPosition;Ze!==void 0&&Ze.setValue(F,rt.setFromMatrixPosition(E.matrixWorld)),Jt.logarithmicDepthBuffer&&de.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&de.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),q!==E&&(q=E,Ci=!0,ji=!0)}if(kt.needsLights&&(on.state.sunShadowMap.length>0&&de.setValue(F,"sunShadowMap",on.state.sunShadowMap,$t),on.state.directionalShadowMap.length>0&&de.setValue(F,"directionalShadowMap",on.state.directionalShadowMap,$t),on.state.spotShadowMap.length>0&&de.setValue(F,"spotShadowMap",on.state.spotShadowMap,$t),on.state.pointShadowMap.length>0&&de.setValue(F,"pointShadowMap",on.state.pointShadowMap,$t)),X.isSkinnedMesh){de.setOptional(F,X,"bindMatrix"),de.setOptional(F,X,"bindMatrixInverse");let Pe=X.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),de.setValue(F,"boneTexture",Pe.boneTexture,$t))}X.isBatchedMesh&&(de.setOptional(F,X,"batchingTexture"),de.setValue(F,"batchingTexture",X._matricesTexture,$t),de.setOptional(F,X,"batchingIdTexture"),de.setValue(F,"batchingIdTexture",X._indirectTexture,$t),de.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&de.setValue(F,"batchingColorTexture",X._colorsTexture,$t));let Fn=Y.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&et.update(X,Y,en),(Ci||kt.receiveShadow!==X.receiveShadow)&&(kt.receiveShadow=X.receiveShadow,de.setValue(F,"receiveShadow",X.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&U.environment!==null&&(Je.envMapIntensity.value=U.environmentIntensity),Je.dfgLUT!==void 0&&(Je.dfgLUT.value=yy()),Ci){if(de.setValue(F,"toneMappingExposure",C.toneMappingExposure),kt.needsLights&&hh(Je,ji),wt&&G.fog===!0&&gt.refreshFogUniforms(Je,wt),gt.refreshMaterialUniforms(Je,G,ut,Ot,b.state.transmissionRenderTarget[E.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Pe=M,Ze=0;for(let ci of b.state.lightProbeGridArray)ci.texture!==null&&(Pe.textures[Ze]=ci.texture,Pe.min[Ze]=ci.boundingBox.min,Pe.max[Ze]=ci.boundingBox.max,Pe.resolution[Ze]=ci.resolution,Ze++);for(let ci in Pe)Pe[ci].length=Ze;Je.probesSH.value=Pe.textures,Je.probesMin.value=Pe.min,Je.probesMax.value=Pe.max,Je.probesResolution.value=Pe.resolution}dr.upload(F,Fr(kt),Je,$t)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(dr.upload(F,Fr(kt),Je,$t),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&de.setValue(F,"center",X.center),de.setValue(F,"modelViewMatrix",X.modelViewMatrix),de.setValue(F,"normalMatrix",X.normalMatrix),de.setValue(F,"modelMatrix",X.matrixWorld),G.uniformsGroups!==void 0){let Pe=G.uniformsGroups;for(let Ze=0,ci=Pe.length;Ze<ci;Ze++){let id=Pe[Ze];mt.update(id,en),mt.bind(id,en)}}return en}function hh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.sunLights.needsUpdate=U,E.sunLightShadows.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function uh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(E,U,Y){let G=Wt.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=U,Wt.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:Y,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,U){let Y=Wt.get(E);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,Y=0){$=E,B=U,z=Y;let G=null,X=!1,wt=!1;if(E){let Mt=Wt.get(E);if(Mt.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(F.FRAMEBUFFER,Mt.__webglFramebuffer),j.copy(E.viewport),St.copy(E.scissor),Nt=E.scissorTest,dt.viewport(j),dt.scissor(St),dt.setScissorTest(Nt),k=-1;return}else if(Mt.__webglFramebuffer===void 0)$t.setupRenderTarget(E);else if(Mt.__hasExternalTextures)$t.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(Mt.__boundDepthTexture!==Qt){if(Qt!==null&&Wt.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(E)}}let At=E.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(wt=!0);let Ht=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[U])?G=Ht[U][Y]:G=Ht[U],X=!0):E.samples>0&&$t.useMultisampledRTT(E)===!1?G=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?G=Ht[Y]:G=Ht,j.copy(E.viewport),St.copy(E.scissor),Nt=E.scissorTest}else j.copy(Xt).multiplyScalar(ut).floor(),St.copy(ne).multiplyScalar(ut).floor(),Nt=jt;if(Y!==0&&(G=H),dt.bindFramebuffer(F.FRAMEBUFFER,G)&&dt.drawBuffers(E,G),dt.viewport(j),dt.scissor(St),dt.setScissorTest(Nt),X){let Mt=Wt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,Mt.__webglTexture,Y)}else if(wt){let Mt=U;for(let At=0;At<E.textures.length;At++){let Ht=Wt.get(E.textures[At]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+At,Ht.__webglTexture,Y,Mt)}}else if(E!==null&&Y!==0){let Mt=Wt.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Mt.__webglTexture,Y)}k=-1};function ws(E){let U=Wt.get(E);return(U.__readFormat!==E.format||U.__readType!==E.type)&&(U.__readFormat=E.format,U.__readType=E.type,U.__formatReadable=Jt.textureFormatReadable(E.format),U.__typeReadable=Jt.textureTypeReadable(E.type)),U}this.readRenderTargetPixels=function(E,U,Y,G,X,wt,Dt,Mt=0){if(!(E&&E.isWebGLRenderTarget)){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt],Array.isArray(At)&&(At=At[0])),At){dt.bindFramebuffer(F.FRAMEBUFFER,At);try{let Ht=E.textures[Mt],Qt=Ht.format,oe=Ht.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let zt=ws(Ht);if(zt.__formatReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){Kt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-G&&Y>=0&&Y<=E.height-X&&F.readPixels(U,Y,G,X,Z.convert(Qt),Z.convert(oe),wt)}finally{let Ht=$!==null?Wt.get($).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(E,U,Y,G,X,wt,Dt,Mt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(At=At[Dt],Array.isArray(At)&&(At=At[0])),At)if(U>=0&&U<=E.width-G&&Y>=0&&Y<=E.height-X){dt.bindFramebuffer(F.FRAMEBUFFER,At);let Ht=E.textures[Mt],Qt=Ht.format,oe=Ht.type;E.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Mt);let zt=ws(Ht);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let le=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.bufferData(F.PIXEL_PACK_BUFFER,wt.byteLength,F.STREAM_READ),F.readPixels(U,Y,G,X,Z.convert(Qt),Z.convert(oe),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Be=$!==null?Wt.get($).__webglFramebuffer:null;dt.bindFramebuffer(F.FRAMEBUFFER,Be);let we=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ef(F,we,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,le),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,wt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(le),F.deleteSync(we),wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,U=null,Y=0){let G=Math.pow(2,-Y),X=Math.floor(E.image.width*G),wt=Math.floor(E.image.height*G),Dt=U!==null?U.x:0,Mt=U!==null?U.y:0;$t.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Dt,Mt,X,wt),dt.unbindTexture()},this.copyTextureToTexture=function(E,U,Y=null,G=null,X=0,wt=0){let Dt,Mt,At,Ht,Qt,oe,zt,le,Be,we=E.isCompressedTexture?E.mipmaps[wt]:E.image;if(Y!==null)Dt=Y.max.x-Y.min.x,Mt=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,Ht=Y.min.x,Qt=Y.min.y,oe=Y.isBox3?Y.min.z:0;else{let de=Math.pow(2,-X);Dt=Math.floor(we.width*de),Mt=Math.floor(we.height*de),E.isDataArrayTexture?At=we.depth:E.isData3DTexture?At=Math.floor(we.depth*de):At=1,Ht=0,Qt=0,oe=0}G!==null?(zt=G.x,le=G.y,Be=G.z):(zt=0,le=0,Be=0);let Se=Z.convert(U.format),tn=Z.convert(U.type),kt;U.isData3DTexture?($t.setTexture3D(U,0),kt=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?($t.setTexture2DArray(U,0),kt=F.TEXTURE_2D_ARRAY):($t.setTexture2D(U,0),kt=F.TEXTURE_2D),dt.activeTexture(F.TEXTURE0),dt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),dt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),dt.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);let on=dt.getParameter(F.UNPACK_ROW_LENGTH),ge=dt.getParameter(F.UNPACK_IMAGE_HEIGHT),Qi=dt.getParameter(F.UNPACK_SKIP_PIXELS),en=dt.getParameter(F.UNPACK_SKIP_ROWS),yo=dt.getParameter(F.UNPACK_SKIP_IMAGES);dt.pixelStorei(F.UNPACK_ROW_LENGTH,we.width),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we.height),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ht),dt.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,oe);let Ci=E.isDataArrayTexture||E.isData3DTexture,ji=U.isDataArrayTexture||U.isData3DTexture;if(E.isDepthTexture){let de=Wt.get(E),Je=Wt.get(U),Fn=Wt.get(de.__renderTarget),Pe=Wt.get(Je.__renderTarget);dt.bindFramebuffer(F.READ_FRAMEBUFFER,Fn.__webglFramebuffer),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ze=0;Ze<At;Ze++)Ci&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,X,oe+Ze),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Wt.get(U).__webglTexture,wt,Be+Ze)),F.blitFramebuffer(Ht,Qt,Ht+Dt,Qt+Mt,zt,le,zt+Dt,le+Mt,F.DEPTH_BUFFER_BIT,F.NEAREST);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||Wt.has(E)){let de=Wt.get(E),Je=Wt.get(U);dt.bindFramebuffer(F.READ_FRAMEBUFFER,R),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,L);for(let Fn=0;Fn<At;Fn++)Ci?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,de.__webglTexture,X,oe+Fn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,de.__webglTexture,X),ji?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Je.__webglTexture,wt,Be+Fn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Je.__webglTexture,wt),X!==0?F.blitFramebuffer(Ht,Qt,Ht+Dt,Qt+Mt,zt,le,zt+Dt,le+Mt,F.COLOR_BUFFER_BIT,F.NEAREST):ji?F.copyTexSubImage3D(kt,wt,zt,le,Be+Fn,Ht,Qt,Dt,Mt):F.copyTexSubImage2D(kt,wt,zt,le,Ht,Qt,Dt,Mt);dt.bindFramebuffer(F.READ_FRAMEBUFFER,null),dt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ji?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(kt,wt,zt,le,Be,Dt,Mt,At,Se,tn,we.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(kt,wt,zt,le,Be,Dt,Mt,At,Se,we.data):F.texSubImage3D(kt,wt,zt,le,Be,Dt,Mt,At,Se,tn,we):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,wt,zt,le,Dt,Mt,Se,tn,we.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,wt,zt,le,we.width,we.height,Se,we.data):F.texSubImage2D(F.TEXTURE_2D,wt,zt,le,Dt,Mt,Se,tn,we);dt.pixelStorei(F.UNPACK_ROW_LENGTH,on),dt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ge),dt.pixelStorei(F.UNPACK_SKIP_PIXELS,Qi),dt.pixelStorei(F.UNPACK_SKIP_ROWS,en),dt.pixelStorei(F.UNPACK_SKIP_IMAGES,yo),wt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&F.generateMipmap(kt),dt.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&$t.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?$t.setTextureCube(E,0):E.isData3DTexture?$t.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?$t.setTexture2DArray(E,0):$t.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){B=0,z=0,$=null,dt.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}};var gs=[{id:"apex",name:"APEX R",class:"GT3",style:"gt",number:7,tagline:"Mid-engine GT racer. Balanced, communicative, built for long stints.",drivetrain:"RWD",layout:"Mid-engine",powerKw:405,mass:1290,cgHeight:.43,wheelbase:2.63,trackF:1.67,trackR:1.63,frontWeight:.45,yawRadius:1.18,wheelRadius:.335,wheelInertia:1.5,gripScale:1,engine:{type:"ice",cylinders:8,idle:1200,redline:8600,limiter:8900,inertia:.2,brake:55,torque:[[1e3,330],[2500,420],[4e3,505],[5500,560],[6800,575],[7800,548],[8900,470]],fuelRate:.046},gears:[3.1,2.3,1.82,1.49,1.25,1.07],finalDrive:3.6,shiftTime:.075,efficiency:.9,aero:{cd0:.8,clF0:.55,clR0:.55,kF:.085,kR:.11,kdF:.006,kdR:.016,floor:.55,hOpt:.055,drsDrag:.1},brakeTorque:13200,brakeBias:.57,fuelCapacity:110,fuelDefault:45,springs:[120,130],dims:{length:4.62,width:2.02,height:1.19},color:"#e8ecef",accent:"#ff3b2f"},{id:"proto",name:"PROTO LM",class:"LMP",style:"proto",number:11,tagline:"Closed-cockpit prototype. Huge downforce, ruthless on the brakes.",drivetrain:"RWD",layout:"Mid-engine",powerKw:500,mass:960,cgHeight:.33,wheelbase:3.01,trackF:1.62,trackR:1.58,frontWeight:.44,yawRadius:1.25,wheelRadius:.34,wheelInertia:1.3,gripScale:1.04,engine:{type:"ice",cylinders:6,idle:2e3,redline:9600,limiter:9800,inertia:.14,brake:50,torque:[[2e3,360],[4e3,470],[5500,540],[7e3,560],[8500,540],[9800,470]],fuelRate:.05},gears:[2.95,2.25,1.82,1.53,1.32,1.16,1.04],finalDrive:3.55,shiftTime:.04,efficiency:.92,aero:{cd0:.82,clF0:1.15,clR0:1.05,kF:.13,kR:.16,kdF:.008,kdR:.02,floor:1.45,hOpt:.045,drsDrag:.12},brakeTorque:12500,brakeBias:.56,fuelCapacity:75,fuelDefault:35,springs:[170,180],dims:{length:4.75,width:1.98,height:1.05},color:"#121417",accent:"#2ee6c5"},{id:"nightfall",name:"NIGHTFALL V12",class:"HYPER",style:"super",number:12,tagline:"Road-legal hypercar. Low drag, enormous top end, handles with respect.",drivetrain:"RWD",layout:"Mid-engine V12",powerKw:560,mass:1495,cgHeight:.46,wheelbase:2.7,trackF:1.7,trackR:1.66,frontWeight:.42,yawRadius:1.25,wheelRadius:.345,wheelInertia:1.7,gripScale:.93,engine:{type:"ice",cylinders:12,idle:1e3,redline:8900,limiter:9200,inertia:.26,brake:60,torque:[[1e3,420],[2500,560],[4e3,650],[5500,700],[7e3,690],[8200,640],[9200,560]],fuelRate:.06},gears:[3.3,2.4,1.86,1.5,1.24,1.04,.88],finalDrive:3.35,shiftTime:.09,efficiency:.88,aero:{cd0:.7,clF0:.3,clR0:.35,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.35,hOpt:.07,drsDrag:.06},brakeTorque:13e3,brakeBias:.6,fuelCapacity:90,fuelDefault:45,springs:[95,105],dims:{length:4.7,width:2.04,height:1.14},color:"#6a2bd6",accent:"#ffb020"},{id:"rally",name:"RALLY XR",class:"TCR",style:"rally",number:33,tagline:"All-wheel-drive hot hatch. Short gears, forgiving, loves kerbs.",drivetrain:"AWD",layout:"Front-engine",powerKw:290,awdFront:.42,mass:1230,cgHeight:.5,wheelbase:2.58,trackF:1.6,trackR:1.58,frontWeight:.58,yawRadius:1.12,wheelRadius:.33,wheelInertia:1.3,gripScale:.97,engine:{type:"ice",cylinders:4,idle:1e3,redline:7400,limiter:7600,inertia:.17,brake:40,torque:[[1e3,260],[2200,420],[3500,470],[5e3,470],[6200,430],[7600,360]],fuelRate:.035},gears:[3.4,2.42,1.85,1.48,1.2,1],finalDrive:4.1,shiftTime:.07,efficiency:.86,aero:{cd0:.74,clF0:.35,clR0:.4,kF:.05,kR:.08,kdF:.004,kdR:.012,floor:.25,hOpt:.08,drsDrag:.07},brakeTorque:10500,brakeBias:.64,fuelCapacity:70,fuelDefault:35,springs:[80,70],dims:{length:4.3,width:1.9,height:1.4},color:"#ff6a1a",accent:"#111418"},{id:"volt",name:"VOLT GT-E",class:"E-GT",style:"ev",number:1,tagline:"Twin-motor electric grand tourer. Instant torque, heavy, single speed.",drivetrain:"AWD",layout:"Twin motor",powerKw:520,awdFront:.4,mass:1840,cgHeight:.4,wheelbase:2.9,trackF:1.68,trackR:1.66,frontWeight:.49,yawRadius:1.32,wheelRadius:.345,wheelInertia:1.8,gripScale:.95,engine:{type:"ev",idle:0,redline:16e3,limiter:16500,inertia:.08,brake:45,maxTorque:1050,fuelRate:0},gears:[1],finalDrive:8.6,shiftTime:0,efficiency:.94,aero:{cd0:.64,clF0:.25,clR0:.3,kF:.045,kR:.07,kdF:.004,kdR:.011,floor:.3,hOpt:.07,drsDrag:.05},brakeTorque:14500,brakeBias:.6,fuelCapacity:0,fuelDefault:0,springs:[110,115],dims:{length:4.95,width:2,height:1.28},color:"#1fb7c7",accent:"#e8ecef"}],Pc=s=>gs.find(t=>t.id===s)||gs[0],Ln={soft:{id:"soft",name:"Soft",color:"#ff3b3b",mu:1.78,wetMu:.82,tOpt:92,window:14,wear:1.7,heat:1.15},medium:{id:"medium",name:"Medium",color:"#ffd23f",mu:1.7,wetMu:.8,tOpt:98,window:16,wear:1,heat:1},hard:{id:"hard",name:"Hard",color:"#f2f2f2",mu:1.62,wetMu:.76,tOpt:106,window:18,wear:.6,heat:.88},wet:{id:"wet",name:"Wet",color:"#3aa0ff",mu:1.42,wetMu:1.36,tOpt:62,window:16,wear:2.4,heat:1.25}},zu={asphalt:{mu:1,crr:.013,bump:0},kerb:{mu:.9,crr:.018,bump:1},runoff:{mu:.94,crr:.016,bump:0},grass:{mu:.52,crr:.07,bump:.35},gravel:{mu:.42,crr:.3,bump:.7}};function My(s){let t=[],e=s.length;for(let n=0;n<e;n++){let i=s[(n-1+e)%e],r=s[n],a=s[(n+1)%e],o=r[3]||25,l=pp(r[0]-i[0],r[1]-i[1]),c=pp(a[0]-r[0],a[1]-r[1]),h=[r[0]-l[0]*o,r[1]-l[1]*o],u=[r[0]+c[0]*o,r[1]+c[1]*o];for(let d of[0,.5,1]){let f=1-d;t.push([f*f*h[0]+2*f*d*r[0]+d*d*u[0],f*f*h[1]+2*f*d*r[1]+d*d*u[1],r[2]||0])}}return t}function pp(s,t){let e=Math.hypot(s,t)||1;return[s/e,t/e]}var to=[{id:"suncoast",name:"Suncoast Ring",country:"Pacific Coast",theme:"coast",description:"A fast coastal circuit: a 650 m main straight, a technical clifftop complex and a long sweeping back section where aero balance decides the lap.",width:14,barrier:16,hills:.7,defaultTime:"golden",laps:5,startIndex:0,points:[[0,-150,0],[0,100,0],[0,330,.5],[-10,430,1],[-55,495,2],[-130,512,3],[-230,497,4],[-300,522,6],[-360,590,8],[-440,620,10],[-520,592,11],[-560,520,11],[-552,430,10],[-600,362,9],[-680,332,8],[-740,262,7],[-748,150,6],[-702,60,5],[-690,-60,4],[-722,-170,3],[-692,-262,2],[-612,-302,2],[-522,-272,1],[-452,-322,1],[-352,-382,.5],[-222,-402,0],[-112,-420,0],[-32,-392,0],[0,-310,0]]},{id:"ironwood",name:"Ironwood Park",country:"Northern Highlands",theme:"forest",description:"Old-school parkland circuit carved through pine forest. Big elevation change, blind crests and a plunging downhill section that punishes cold brakes.",width:12.5,barrier:13,hills:1.8,defaultTime:"morning",laps:5,startIndex:0,points:[[0,0,10],[0,200,11],[0,400,13],[25,490,15],[100,535,17],[195,520,19],[255,465,22],[275,380,24],[340,305,26],[445,290,27],[540,325,29],[615,400,31],[640,500,33],[605,590,35],[520,635,36],[430,640,37],[370,705,38],[260,760,38],[120,770,36],[-20,720,33],[-120,630,30],[-160,500,26],[-140,380,22],[-190,250,18],[-260,150,15],[-270,30,12],[-210,-80,10],[-120,-140,9],[-40,-120,9],[0,-60,10]]},{id:"harbour",name:"Neon Harbour",country:"Port District",theme:"city",description:"A night street race between dockside warehouses. Ninety-degree corners, walls on every exit and a 700 m blast along the waterfront.",width:11.5,barrier:3.2,hills:0,defaultTime:"night",laps:6,startIndex:0,street:!0,points:My([[0,420,0,32],[-180,420,0,24],[-180,560,0,24],[-420,560,0,30],[-420,300,0,22],[-300,300,0,22],[-300,120,0,30],[-520,120,0,34],[-520,-180,0,40],[-250,-260,0,30],[-120,-180,0,20],[0,-260,0,28]])}],ku=s=>to.find(t=>t.id===s)||to[0],Vi={morning:{id:"morning",name:"Morning",sunElevation:14,sunAzimuth:110,exposure:.62},noon:{id:"noon",name:"Midday",sunElevation:58,sunAzimuth:165,exposure:.5},golden:{id:"golden",name:"Golden hour",sunElevation:6,sunAzimuth:250,exposure:.62},night:{id:"night",name:"Night",sunElevation:-12,sunAzimuth:250,exposure:.85}},un={dry:{id:"dry",name:"Dry",wet:0,cloud:.1,ambient:24},overcast:{id:"overcast",name:"Overcast",wet:0,cloud:.8,ambient:17},rain:{id:"rain",name:"Rain",wet:1,cloud:1,ambient:13}},Ic={grandprix:{id:"grandprix",name:"Grand Prix",blurb:"Standing start, full field, flags, penalties and DRS.",ai:!0},sprint:{id:"sprint",name:"Sprint",blurb:"Three-lap dash. Grid order reversed, no DRS for the first lap.",ai:!0},endurance:{id:"endurance",name:"Endurance",blurb:"Long race with tyre wear, fuel load and one mandatory pit stop.",ai:!0},timetrial:{id:"timetrial",name:"Time Trial",blurb:"Solo running against the clock and your ghost. Track limits delete laps.",ai:!1},championship:{id:"championship",name:"Championship",blurb:"Three rounds, one per circuit. 25-18-15-12-10-8-6-4 points plus fastest lap.",ai:!0}},mp=[25,18,15,12,10,8,6,4,2,1],gp=[{name:"L. Moreau",code:"MOR",skill:.985,aggression:.7},{name:"K. Tanaka",code:"TAN",skill:.975,aggression:.5},{name:"A. Okafor",code:"OKA",skill:.97,aggression:.65},{name:"S. Lindqvist",code:"LIN",skill:.962,aggression:.45},{name:"R. Duarte",code:"DUA",skill:.955,aggression:.8},{name:"M. Petrova",code:"PET",skill:.95,aggression:.55},{name:"J. Whitlock",code:"WHI",skill:.945,aggression:.6},{name:"D. Castell",code:"CAS",skill:.94,aggression:.5},{name:"E. Novak",code:"NOV",skill:.935,aggression:.4}],eo=["#e8ecef","#121417","#ff3b2f","#ff6a1a","#ffd23f","#38e07b","#1fb7c7","#2f6bff","#6a2bd6","#ff4fa3","#8a96a3","#c9fb61"],no={rookie:{id:"rookie",name:"Rookie",pace:.9},club:{id:"club",name:"Club",pace:.95},pro:{id:"pro",name:"Pro",pace:.985},alien:{id:"alien",name:"Alien",pace:1}};var xp="horizon-run-save-v2";function _p(s){return{frontWing:5,rearWing:6,rideF:Math.round(s.aero.hOpt*1e3+5),rideR:Math.round(s.aero.hOpt*1e3+15),springF:s.springs[0],springR:s.springs[1],arbF:6,arbR:5,brakeBias:Math.round(s.brakeBias*100),brakePressure:100,diffPower:55,diffCoast:35,preload:80,finalDrive:0,compound:"medium",pressureF:24.5,pressureR:24,camberF:-3,camberR:-2,fuel:s.fuelDefault}}function vp(){let s={};for(let e of gs)s[e.id]=_p(e);let t={};for(let e of gs)t[e.id]={body:e.color,accent:e.accent};return{version:2,profile:{name:"Driver",code:"YOU",number:17,created:Date.now(),races:0,wins:0,podiums:0,poles:0,fastestLaps:0,distance:0,penalties:0,records:{},history:[]},garage:{carId:"apex",colors:t},setups:s,event:{mode:"grandprix",trackId:"suncoast",laps:5,opponents:7,difficulty:"club",weather:"dry",time:"golden",startPos:"back",rules:{damage:!0,tyreWear:!0,fuel:!0,penalties:!0,flags:!0,drs:!0,ghost:!0}},championship:null,settings:{quality:"high",resolution:1,shadows:!0,bloom:!0,motionBlur:!1,particles:!0,camera:"chase",fov:62,shake:.6,units:"kmh",abs:!0,tc:!0,steeringAid:!0,autoGears:!0,racingLine:"braking",autoDrs:!1,volume:.8,engineVolume:.9,sfxVolume:.8,showFps:!1,sensitivity:1,deadzone:.08},lastResult:null,ghosts:{}}}function yp(s,t){if(!t||typeof t!="object"||Array.isArray(t))return t===void 0?s:t;let e={...s};for(let n of Object.keys(t))e[n]=s&&typeof s[n]=="object"&&!Array.isArray(s[n])&&s[n]!==null?yp(s[n],t[n]):t[n];return e}function Sy(s){let t=vp(),e=s.event,n=(r,a)=>Object.prototype.hasOwnProperty.call(a,r);n(e.mode,Ic)||(e.mode=t.event.mode),to.some(r=>r.id===e.trackId)||(e.trackId=t.event.trackId),n(e.weather,un)||(e.weather=t.event.weather),e.time!=="auto"&&!n(e.time,Vi)&&(e.time=t.event.time),n(e.difficulty,no)||(e.difficulty=t.event.difficulty),["pole","middle","back","random"].includes(e.startPos)||(e.startPos=t.event.startPos),e.laps=Math.min(30,Math.max(1,Math.round(+e.laps)||t.event.laps)),e.opponents=Math.min(9,Math.max(1,Math.round(+e.opponents)||t.event.opponents)),gs.some(r=>r.id===s.garage.carId)||(s.garage.carId=t.garage.carId);for(let r of gs)(!s.setups[r.id]||typeof s.setups[r.id]!="object")&&(s.setups[r.id]=t.setups[r.id]),s.garage.colors[r.id]||(s.garage.colors[r.id]=t.garage.colors[r.id]);let i=s.championship;return i&&(!Array.isArray(i.tracks)||!i.tracks.every(r=>to.some(a=>a.id===r))||typeof i.standings!="object")&&(s.championship=null),s}var mr=null;function gr(){if(mr)return mr;let s=null;try{s=JSON.parse(localStorage.getItem(xp)||"null")}catch{s=null}return mr=Sy(yp(vp(),s||{})),mr}function Hu(s=mr){mr=s;try{localStorage.setItem(xp,JSON.stringify(s))}catch{}}var by=()=>Pc(gr().garage.carId),Mp=()=>{let s=gr(),t=by();return{..._p(t),...s.setups[t.id]||{}}};function Gu(s,t){return`${s}|${t}`}function wn(s,t=!1){if(s==null||!isFinite(s))return"--:--.---";let e=s<0?"-":t?"+":"";s=Math.abs(s);let n=Math.floor(s/60),i=s-n*60;return n>0?`${e}${n}:${i.toFixed(3).padStart(6,"0")}`:`${e}${i.toFixed(3)}`}function Sp(s,t){return t==="mph"?s*2.23694:s*3.6}var be={ASPHALT:0,KERB:1,GRASS:2,GRAVEL:3,RUNOFF:4},Vu=["asphalt","kerb","grass","gravel","runoff"],wy=2;function Ty(s,t,e,n,i,r){let a=(d,f)=>Math.pow(Math.hypot(f[0]-d[0],f[1]-d[1],(f[2]-d[2])*2)||1e-4,.5),l=0+a(s,t),c=l+a(t,e),h=c+a(e,n),u=l+(c-l)*i;for(let d=0;d<3;d++){let f=(l-u)/(l-0)*s[d]+(u-0)/(l-0)*t[d],p=(c-u)/(c-l)*t[d]+(u-l)/(c-l)*e[d],x=(h-u)/(h-c)*e[d]+(u-c)/(h-c)*n[d],m=(c-u)/(c-0)*f+(u-0)/(c-0)*p,g=(h-u)/(h-l)*p+(u-l)/(h-l)*x;r[d]=(c-u)/(c-l)*m+(u-l)/(c-l)*g}return r}var Dc=class{constructor(t){this.def=t,this.width=t.width,this.halfW=t.width/2,this.street=!!t.street,this.build()}build(){let t=this.def.points,e=t.length,n=[],i=[0,0,0];for(let v=0;v<e;v++){let M=t[(v-1+e)%e],w=t[v],b=t[(v+1)%e],y=t[(v+2)%e],S=Math.max(8,Math.ceil(Math.hypot(b[0]-w[0],b[1]-w[1])/1));for(let P=0;P<S;P++)Ty(M,w,b,y,P/S,i),n.push([i[0],i[1],i[2]])}let r=[0];for(let v=1;v<=n.length;v++){let M=n[v-1],w=n[v%n.length];r.push(r[v-1]+Math.hypot(w[0]-M[0],w[1]-M[1]))}let a=r[r.length-1],o=Math.round(a/wy);this.N=o,this.length=a,this.ds=a/o;let l=this.px=new Float32Array(o),c=this.pz=new Float32Array(o),h=this.py=new Float32Array(o),u=0;for(let v=0;v<o;v++){let M=v*this.ds;for(;r[u+1]<M;)u++;let w=(M-r[u])/(r[u+1]-r[u]||1),b=n[u],y=n[(u+1)%n.length];l[v]=b[0]+(y[0]-b[0])*w,c[v]=b[1]+(y[1]-b[1])*w,h[v]=b[2]+(y[2]-b[2])*w}for(let v=0;v<6;v++){let M=h.slice();for(let w=0;w<o;w++){let b=0;for(let y=-6;y<=6;y++)b+=M[(w+y+o)%o];h[w]=b/13}}let d=this.tx=new Float32Array(o),f=this.tz=new Float32Array(o),p=this.nx=new Float32Array(o),x=this.nz=new Float32Array(o),m=this.heading=new Float32Array(o),g=this.grade=new Float32Array(o);for(let v=0;v<o;v++){let M=(v-1+o)%o,w=(v+1)%o,b=l[w]-l[M],y=c[w]-c[M],S=Math.hypot(b,y)||1;b/=S,y/=S,d[v]=b,f[v]=y,p[v]=y,x[v]=-b,m[v]=Math.atan2(b,y),g[v]=(h[w]-h[M])/(2*this.ds)}let _=this.curv=new Float32Array(o);for(let v=0;v<o;v++){let M=(v-2+o)%o,w=(v+2)%o,b=m[w]-m[M];for(;b>Math.PI;)b-=2*Math.PI;for(;b<-Math.PI;)b+=2*Math.PI;_[v]=b/(4*this.ds)}Lc(_,4,3),this.buildHash(),this.buildSides(),this.buildSectorsAndZones(),this.buildRacingLine(),this.buildCorners(),this.buildPit()}buildHash(){this.cell=40,this.hash=new Map;for(let r=0;r<this.N;r++){let a=this.key(Math.floor(this.px[r]/this.cell),Math.floor(this.pz[r]/this.cell)),o=this.hash.get(a);o||this.hash.set(a,o=[]),o.push(r)}let t=1/0,e=-1/0,n=1/0,i=-1/0;for(let r=0;r<this.N;r++)t=Math.min(t,this.px[r]),e=Math.max(e,this.px[r]),n=Math.min(n,this.pz[r]),i=Math.max(i,this.pz[r]);this.bounds={minX:t,maxX:e,minZ:n,maxZ:i,cx:(t+e)/2,cz:(n+i)/2,size:Math.max(e-t,i-n)}}key(t,e){return t*73856093^e*19349663}globalNearest(t,e,n=1,i=null){let r=Math.floor(t/this.cell),a=Math.floor(e/this.cell),o=-1,l=1/0;for(let c=n;c<=40;c=c*2+1){for(let h=-c;h<=c;h++)for(let u=-c;u<=c;u++){let d=this.hash.get(this.key(r+h,a+u));if(d)for(let f of d){if(i&&i(f))continue;let p=(this.px[f]-t)**2+(this.pz[f]-e)**2;p<l&&(l=p,o=f)}}if(o>=0)break}return{i:o,d:Math.sqrt(l)}}buildSides(){let t=this.N,e=this.halfW;this.kerbL=new Uint8Array(t),this.kerbR=new Uint8Array(t),this.runL=new Uint8Array(t),this.runR=new Uint8Array(t),this.barL=new Float32Array(t),this.barR=new Float32Array(t);let n=[];for(let l=0;l<t;l++)Math.abs(this.curv[l])>.0075&&n.push(l);let i=Math.round(22/this.ds);for(let l of n)for(let c=-i;c<=i;c++){let h=(l+c+t)%t;this.kerbL[h]=1,this.kerbR[h]=1}let r=Math.round(70/this.ds);for(let l=0;l<t;l++)this.runL[l]=this.street?be.RUNOFF:be.GRASS,this.runR[l]=this.runL[l];if(!this.street)for(let l=0;l<t;l++){let c=this.curv[l];if(!(Math.abs(c)<.011))for(let h=-r/3;h<=r;h++){let u=(l+Math.round(h)+t)%t;c>0?this.runR[u]=be.GRAVEL:this.runL[u]=be.GRAVEL}}let a=this.def.barrier;for(let l=0;l<t;l++){let c=e+a,h=e+a;this.runL[l]===be.GRAVEL&&(c+=14),this.runR[l]===be.GRAVEL&&(h+=14),this.street&&Math.abs(this.curv[l])>.01&&(this.curv[l]>0?h+=7:c+=7),this.barL[l]=c,this.barR[l]=h}let o=Math.round(160/this.ds);for(let l=0;l<t;l++)for(let c of[1,-1]){let h=c>0?this.barL:this.barR,u=h[l];for(let d=e+2;d<=u+e+4;d+=3){let f=this.px[l]+this.nx[l]*d*c,p=this.pz[l]+this.nz[l]*d*c,x=this.globalNearest(f,p,1,m=>{let g=Math.abs(m-l);return g=Math.min(g,t-g),g<o});if(x.i>=0&&x.d<e+3){h[l]=Math.max(e+2,Math.min(u,(d+(e-x.d))/2+e*.5));break}}}Lc(this.barL,3,2,Math.min),Lc(this.barR,3,2,Math.min)}buildSectorsAndZones(){let t=this.length;this.sectors=[0,t/3,2*t/3];let e=this.N,n=new Uint8Array(e);for(let l=0;l<e;l++)n[l]=Math.abs(this.curv[l])<.0028?1:0;let i=0;for(;n[i]&&i<e-1;)i++;let r=[],a=i,o=0;for(let l=0;l<=e;l++){let c=(i+l)%e;n[c]&&l<e?(o||(a=c),o++):o&&(r.push({from:a,len:o}),o=0)}r.sort((l,c)=>c.len-l.len),this.drsZones=[];for(let l of r.slice(0,2)){let c=l.len*this.ds;if(c<380)continue;let h=(l.from*this.ds+70)%t,u=(l.from*this.ds+c-110)%t;this.drsZones.push({detect:(h-130+t)%t,start:h,end:u,length:c-180})}this.straights=r.filter(l=>l.len*this.ds>160).map(l=>({from:l.from*this.ds,len:l.len*this.ds}))}buildRacingLine(){let t=this.N,e=this.halfW-1.3,n=new Float32Array(t),i=new Float32Array(t),r=new Float32Array(t);(()=>{for(let c=0;c<t;c++)i[c]=this.px[c]+this.nx[c]*n[c],r[c]=this.pz[c]+this.nz[c]*n[c]})();for(let c of[24,12,6,3])for(let h=0;h<70;h++)for(let u=0;u<t;u++){let d=(u-c+t)%t,f=(u+c)%t,p=(i[d]+i[f])/2,x=(r[d]+r[f])/2,m=(p-this.px[u])*this.nx[u]+(x-this.pz[u])*this.nz[u];m=n[u]+(m-n[u])*.6,n[u]=Math.max(-e,Math.min(e,m)),i[u]=this.px[u]+this.nx[u]*n[u],r[u]=this.pz[u]+this.nz[u]*n[u]}this.lineOff=n,this.lineX=i,this.lineZ=r;let o=this.lineCurv=new Float32Array(t),l=this.lineDs=new Float32Array(t);for(let c=0;c<t;c++){let h=(c-3+t)%t,u=(c+3)%t,d=i[c]-i[h],f=r[c]-r[h],p=i[u]-i[c],x=r[u]-r[c],m=d*x-f*p,g=Math.hypot(d,f),_=Math.hypot(p,x),v=Math.hypot(i[u]-i[h],r[u]-r[h]);o[c]=-2*m/(g*_*v||1);let M=(c+1)%t;l[c]=Math.hypot(i[M]-i[c],r[M]-r[c])}Lc(o,3,2)}buildCorners(){let t=this.N,e=this.curv,n=[],i=Math.round(30/this.ds);for(let a=0;a<t;a++){let o=Math.abs(e[a]);if(o<.009)continue;let l=!0;for(let c=-i;c<=i&&l;c++)Math.abs(e[(a+c+t)%t])>o&&(l=!1);l&&n.push(a)}let r=[];for(let a of n){let o=r[r.length-1];if(o&&(a-o.i)*this.ds<70&&Math.sign(e[a])===Math.sign(e[o.i])){Math.abs(e[a])>Math.abs(e[o.i])&&(o.i=a);continue}r.push({i:a})}this.corners=r.map((a,o)=>{let l=a.i;for(let h=0;h<120;h++){let u=(a.i-h+t)%t;if(Math.abs(e[u])<.003){l=u;break}}let c=0;for(let h=1;h<300;h++){let u=(l-h+t)%t;if(Math.abs(e[u])>.004)break;c++}return{number:o+1,i:a.i,s:a.i*this.ds,entry:l,entryS:l*this.ds,dir:e[a.i]>0?"L":"R",radius:1/Math.abs(e[a.i]),straightBefore:c*this.ds}})}buildPit(){let t=this.halfW,e=this.pit={entry:-170,exit:230,offset:-(t+10),boxStart:10,boxGap:9,limit:80/3.6,wallFrom:-100,wallTo:160,wallLat:-(t+4.5)};this.pitWall=new Uint8Array(this.N);for(let n=e.entry-20;n<=e.exit+20;n+=this.ds){let i=this.wrap(Math.round(this.wrapS(n)/this.ds));this.barR[i]=Math.max(this.barR[i],t+16),this.runR[i]=be.RUNOFF,this.kerbR[i]=0,n>=e.wallFrom&&n<=e.wallTo&&(this.pitWall[i]=1)}}wrap(t){let e=this.N;return(t%e+e)%e}wrapS(t){let e=this.length;return(t%e+e)%e}project(t,e,n,i){let r=this.N,a=n,o=1/0;if(n<0)a=this.globalNearest(t,e).i;else{for(let m=-24;m<=24;m++){let g=(n+m+r)%r,_=(this.px[g]-t)**2+(this.pz[g]-e)**2;_<o&&(o=_,a=g)}o>3600&&(a=this.globalNearest(t,e).i)}let l=a,c=((t-this.px[l])*this.tx[l]+(e-this.pz[l])*this.tz[l])/this.ds,h=l;c<0&&(h=(a-1+r)%r,c=1+c),c=Math.max(0,Math.min(1,c));let u=(h+1)%r,d=this.px[h]+(this.px[u]-this.px[h])*c,f=this.pz[h]+(this.pz[u]-this.pz[h])*c,p=this.nx[h]+(this.nx[u]-this.nx[h])*c,x=this.nz[h]+(this.nz[u]-this.nz[h])*c;return i.i=h,i.t=c,i.s=(h+c)*this.ds,i.lat=(t-d)*p+(e-f)*x,i.y=this.py[h]+(this.py[u]-this.py[h])*c,i.grade=this.grade[h],i}pointAt(t,e=0,n={}){let i=this.wrapS(t)/this.ds,r=Math.floor(i)%this.N,a=(r+1)%this.N,o=i-Math.floor(i),l=this.nx[r]+(this.nx[a]-this.nx[r])*o,c=this.nz[r]+(this.nz[a]-this.nz[r])*o;n.x=this.px[r]+(this.px[a]-this.px[r])*o+l*e,n.z=this.pz[r]+(this.pz[a]-this.pz[r])*o+c*e,n.y=this.py[r]+(this.py[a]-this.py[r])*o;let h=this.heading[a]-this.heading[r];return h>Math.PI&&(h-=2*Math.PI),h<-Math.PI&&(h+=2*Math.PI),n.heading=this.heading[r]+h*o,n.i=r,n}surfaceAt(t,e){let n=this.halfW,i=Math.abs(e);if(i<=n)return be.ASPHALT;let r=e>0;return(r?this.kerbL[t]:this.kerbR[t])&&i<=n+1.3?be.KERB:i<=n+1.8?(this.street,be.RUNOFF):r?this.runL[t]:this.runR[t]}barrierAt(t,e,n=!1){return e>0?this.barL[t]:this.pitWall[t]&&!n?Math.min(this.barR[t],this.halfW+4.2):this.barR[t]}terrainHeight(t,e){let n=this.globalNearest(t,e,2),i=n.i>=0?this.py[n.i]:0,r=n.i>=0?n.d:500,a=Ey(this.halfW+30,this.halfW+180,r),o=(Math.sin(t*.0061)*Math.cos(e*.0047)*18+Math.sin(t*.017+e*.011)*5+Math.sin(e*.0023+1)*10)*(this.def.hills??1),l=r<this.halfW+2?-.06:-.12;return i+l+a*o}};function Ey(s,t,e){let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)}function Lc(s,t,e,n=null){let i=s.length;for(let r=0;r<e;r++){let a=s.slice();for(let o=0;o<i;o++)if(n){let l=a[o];for(let c=-t;c<=t;c++)l=n(l,a[(o+c+i)%i]);s[o]=l}else{let l=0;for(let c=-t;c<=t;c++)l+=a[(o+c+i)%i];s[o]=l/(2*t+1)}}}var Nc=1.45,Wu=Math.tan(Math.PI/(2*Nc)),io=.11,Ay=Math.tan(.12),Ry=Math.tan(.095),Cy=.74,Ye=(s,t,e)=>s<t?t:s>e?e:s,xs=(s,t,e)=>s+(t-s)*e;function wp(s){return Math.sin(Nc*Math.atan(Wu*s))}function Py(s,t){if(t<=s[0][0])return s[0][1]*Math.max(.3,t/s[0][0]);for(let e=1;e<s.length;e++)if(t<=s[e][0]){let n=s[e-1],i=s[e];return n[1]+(i[1]-n[1])*(t-n[0])/(i[0]-n[0])}return s[s.length-1][1]}function bp(s,t){if(s<t*.45)return Ye(.55+s/(t*.45)*.35,.45,.9);let e=(s-t)/t;return e<0?1-e*e*.6:Math.exp(-e*e*.55)}function Iy(s,t){let e={};e.car=s,e.massDry=s.mass,e.wb=s.wheelbase,e.fw=s.frontWeight,e.a=e.wb*(1-e.fw),e.b=e.wb*e.fw,e.trackF=s.trackF,e.trackR=s.trackR,e.R=s.wheelRadius,e.Iw=s.wheelInertia,e.yawRadius=s.yawRadius;let n=(t.rideF+t.rideR)/2e3;e.cgH=s.cgHeight+(n-s.aero.hOpt)*.9,e.rideF=t.rideF/1e3,e.rideR=t.rideR/1e3,e.springF=t.springF,e.springR=t.springR;let i=t.arbF*9+t.springF*.25,r=t.arbR*9+t.springR*.25;e.rsdF=Ye(i/(i+r),.3,.75);let a=s.aero;e.aero=a,e.frontWing=t.frontWing,e.rearWing=t.rearWing,e.clF=a.clF0+a.kF*t.frontWing,e.clRwing=a.kR*t.rearWing,e.clR=a.clR0+e.clRwing,e.cdA=a.cd0+a.kdF*t.frontWing+a.kdR*t.rearWing,e.floor=a.floor,e.hOpt=a.hOpt,e.engine=s.engine,e.ev=s.engine.type==="ev",e.final=s.finalDrive*(1+(t.finalDrive||0)/100),e.gears=s.gears.slice(),e.shiftTime=s.shiftTime,e.eff=s.efficiency,e.drive=s.drivetrain,e.frontSplit=s.drivetrain==="AWD"?s.awdFront:s.drivetrain==="FWD"?1:0,e.diffPower=t.diffPower/100,e.diffCoast=t.diffCoast/100,e.preload=t.preload,e.powerW=s.powerKw*1e3,e.brakeTorque=s.brakeTorque*t.brakePressure/100,e.bias=t.brakeBias/100,e.compound=Ln[t.compound]||Ln.medium,e.gripScale=s.gripScale;let o=h=>Ye(1-.011*(h-24.5)**2,.85,1);e.pressF=o(t.pressureF),e.pressR=o(t.pressureR),e.pressHeatF=1+(24.5-t.pressureF)*.03,e.pressHeatR=1+(24.5-t.pressureR)*.03;let l=h=>.965+.022*Math.min(Math.abs(h),3.5)-.045*Math.max(0,Math.abs(h)-3.5),c=h=>1.02-.012*Math.abs(h);return e.camLatF=l(t.camberF),e.camLatR=l(t.camberR),e.camLongF=c(t.camberF),e.camLongR=c(t.camberR),e.camWearF=1+.07*(Math.abs(t.camberF)-2),e.camWearR=1+.07*(Math.abs(t.camberR)-2),e.fuel0=(t.fuel||0)*Cy,e.steerLock=.42,e.rearGrip=s.rearGrip||(s.drivetrain==="AWD"&&s.frontWeight>.5?1.02:1.07),e}var Ly=["FL","FR","RL","RR"],Fc=class{constructor(t,e,n={}){this.car=t,this.setup=e,this.p=Iy(t,e),this.opts={abs:!0,tc:!0,wet:0,ambient:22,damage:!0,tyreWear:!0,fuel:!0,...n};let i=this.p;this.x=0,this.z=0,this.y=0,this.yaw=0,this.vx=0,this.vz=0,this.r=0,this.u=0,this.v=0,this.speed=0,this.axF=0,this.ayL=0,this.gLong=0,this.gLat=0,this.controls={throttle:0,brake:0,steer:0,handbrake:0},this.steerAngle=0,this.gear=1,this.targetGear=1,this.shiftTimer=0,this.rpm=i.ev?0:i.engine.idle,this.limiter=0,this.engineTorque=0,this.power=0,this.fuel=(this.opts.fuel,i.fuel0),this.damage={front:0,rear:0,engine:0,susp:0},this.tow=0,this.drsOpen=!1,this.drsAvailable=!1,this.downforceF=0,this.downforceR=0,this.drag=0,this.cdA=i.cdA,this.clA=0,this.rideHF=i.rideF,this.rideHR=i.rideR,this.bottoming=0,this.brakeTemp=[this.opts.ambient+200,this.opts.ambient+200],this.absActive=!1,this.tcActive=!1,this.wheels=[0,1,2,3].map(r=>({name:Ly[r],front:r<2,left:r%2===0,pF:r<2?i.a:-i.b,pL:(r%2===0?1:-1)*(r<2?i.trackF:i.trackR)/2,omega:0,angle:0,steer:0,fz:0,fx:0,fy:0,kappa:0,alpha:0,slip:0,slipPower:0,temp:82,core:82,wear:0,surface:be.ASPHALT,absScale:1,rot:0,lat:0,offTrack:!1})),this.tcScale=1,this.q={i:-1,t:0,s:0,lat:0,y:0,grade:0},this.trackIdx=-1,this.susp={pitch:0,pv:0,roll:0,rv:0,heave:0,hv:0,bump:0},this.events=[],this.lastImpact=0,this.time=0,this.ghost=!1,this.retired=!1,this.reverseHold=0}get mass(){return this.p.massDry+this.fuel}ratioOf(t){let e=this.p;return t===0?0:t<0?-(e.ev?1:3.1)*e.final:e.gears[t-1]*e.final}get gearRatio(){return this.ratioOf(this.gear)}place(t,e,n,i=0){this.x=t,this.z=e,this.yaw=n,this.y=i,this.vx=this.vz=this.r=0;for(let r of this.wheels)r.omega=0;this.trackIdx=-1}shift(t){let e=this.p;if(e.ev){t<0&&this.speed<1?this.gear=this.gear===1?-1:this.gear:t>0&&this.gear===-1&&(this.gear=1);return}let n=this.shiftTimer>0?this.targetGear:this.gear,i=Ye(n+t,-1,e.gears.length);if(i!==n&&!(i===-1&&this.u>1)){if(t<0&&i>0){let r=e.gears[i-1]*e.final;if(Math.abs(this.avgDrivenOmega())*r*60/(2*Math.PI)>e.engine.limiter*1.02){this.events.push({type:"shiftDenied"});return}}this.targetGear=i,this.shiftTimer=i===0||n===0?.02:e.shiftTime,this.events.push({type:"shift",dir:t})}}avgDrivenOmega(){let t=this.wheels,e=this.p.frontSplit,n=(t[0].omega+t[1].omega)/2,i=(t[2].omega+t[3].omega)/2;return e>=1?n:e<=0?i:n*e+i*(1-e)}autoGearbox(t){let e=this.p,n=this.controls;if(e.ev||this.shiftTimer>0)return;let i=e.engine.redline;if(this.gear>0){let r=this.p.frontSplit>0?.25:.12,a=this.wheels.some((o,l)=>(e.frontSplit>0||l>1)&&o.kappa>r*2.4);if(this.rpm>i*.975&&this.gear<e.gears.length&&!a)this.shift(1);else if(this.gear>1){let o=this.rpm*e.gears[this.gear-2]/e.gears[this.gear-1];(o<i*.82&&this.rpm<i*.5||n.brake>.2&&o<i*.9)&&this.shift(-1)}}this.gear===0&&this.shift(1)}step(t,e){let n=this.p,i=this.controls,r=this.opts;this.time+=t;let a=e.project(this.x,this.z,this.trackIdx,this.q);this.trackIdx=a.i;let o=this.mass,l=o*n.yawRadius*n.yawRadius,c=Math.sin(this.yaw),h=Math.cos(this.yaw),u=c,d=h,f=h,p=-c,x=this.vx*u+this.vz*d,m=this.vx*f+this.vz*p,g=Math.hypot(this.vx,this.vz);this.u=x,this.v=m,this.speed=g;let _=Ye(i.steer,-1,1)*n.steerLock+this.damage.susp*.02,v=3.2*t;this.steerAngle+=Ye(_-this.steerAngle,-v,v);let M=this.steerAngle,w=.1*Math.abs(M);this.wheels[0].steer=M>0?M+w:M+w*.6,this.wheels[1].steer=M<0?M-w:M-w*.6,this.wheels[2].steer=0,this.wheels[3].steer=0;let b=.5*1.225*g*g,y=n.aero,S=this.susp.pitch,P=n.rideF-this.downforceF/(n.springF*2e3)-S*n.a*.6,C=n.rideR-this.downforceR/(n.springR*2e3)+S*n.b*.6;this.rideHF=P,this.rideHR=C,this.bottoming=Math.max(0,.012-Math.min(P,C))/.012;let I=bp(P,n.hOpt),O=bp(C,n.hOpt),R=.42+Ye((C-P)*3.5,-.08,.1),L=this.drsOpen?1:0,B=n.clF+n.floor*R*I,z=n.clR-L*(n.clRwing*.8)+n.floor*(1-R)*O,$=n.cdA-L*(y.kdR*n.rearWing*.75+y.drsDrag);B*=1-.45*this.damage.front,z*=1-.3*this.damage.rear,$*=1+.12*(this.damage.front+this.damage.rear);let k=this.tow;$*=1-.3*k,B*=1-.28*k,z*=1-.12*k,g>1&&($*=1+1.4*(m/g)**2),$*=1+this.bottoming*.05,this.cdA=$,this.clA=B+z,this.downforceF=xs(this.downforceF,b*B,.5),this.downforceR=xs(this.downforceR,b*z,.5),this.drag=b*$;let q=o*9.81,j=n.cgH,St=o*this.axF*j/n.wb,Nt=q*n.fw-St+this.downforceF,K=q*(1-n.fw)+St+this.downforceR,_t=o*this.ayL*j,Ct=_t*n.rsdF/n.trackF,Ot=_t*(1-n.rsdF)/n.trackR,ut=this.wheels;ut[0].fz=Nt/2-Ct,ut[1].fz=Nt/2+Ct,ut[2].fz=K/2-Ot,ut[3].fz=K/2+Ot;let It=q/4,xe=0,Xt=e.nx[a.i],ne=e.nz[a.i];for(let Z of ut){let W=this.x+u*Z.pF+f*Z.pL,mt=this.z+d*Z.pF+p*Z.pL,Gt=a.lat+(W-this.x)*Xt+(mt-this.z)*ne;Z.lat=Gt,Z.surface=e.surfaceAt(a.i,Gt),Z.offTrack=Math.abs(Gt)>e.halfW+.1;let at=zu[Vu[Z.surface]];if(at.bump&&g>2){let Bt=Math.sin((a.s+Z.pF)*(Z.surface===be.KERB?3.2:1.7)+Z.pL*7)*at.bump,qt=120/(Z.front?n.springF:n.springR);Z.fz*=1+Bt*.22/Math.sqrt(qt),xe+=Bt*Math.min(1,g/25)}Z.fz=Math.max(0,Z.fz)}this.susp.bump=xe*.25,this.shiftTimer>0&&(this.shiftTimer-=t,this.shiftTimer<=0&&(this.gear=this.targetGear,this.shiftTimer=0));let jt=this.gearRatio,it=this.avgDrivenOmega(),ht=Ye(i.throttle,0,1);(this.retired||r.fuel&&n.fuel0>0&&this.fuel<=0)&&(ht=0);let ft=0,pt=n.engine;if(n.ev){let Z=Math.abs(it*jt);this.rpm=Z*60/(2*Math.PI);let W=Math.min(pt.maxTorque,n.powerW/Math.max(Z,1)),mt=ht*W*(1-this.damage.engine*.4);ht<.05&&this.u>3&&this.gear>0&&(mt=-Math.min(pt.maxTorque*.22,n.powerW*.18/Math.max(Z,1))),this.rpm>pt.limiter&&(mt=Math.min(mt,0)),this.engineTorque=mt,ft=mt*jt*n.eff,this.power=Math.max(0,mt*Z)}else{let Z=Math.abs(it*jt)*60/(2*Math.PI),W,mt=!1;if(this.gear===0||this.shiftTimer>0){let at=pt.idle+ht*(pt.redline-pt.idle),Bt=this.ratioOf(this.targetGear),qt=this.shiftTimer>0&&Bt>0?Math.abs(it*Bt)*60/(2*Math.PI):at;W=xs(this.rpm,qt,Ye(t*(this.shiftTimer>0?28:6),0,1))}else{let at=pt.idle+2600+ht*1500;Z<pt.idle*1.15+ht*2600?(mt=!0,W=Math.max(Z,xs(this.rpm,pt.idle+ht*(at-pt.idle),Ye(t*8,0,1)))):W=Z}W>=pt.limiter&&(this.limiter=.07),this.limiter>0&&(this.limiter-=t),this.rpm=Ye(W,pt.idle*.8,pt.limiter+150);let Gt=Py(pt.torque,this.rpm)*ht*(1-this.damage.engine*.45);Gt-=(1-ht)*pt.brake*(this.rpm/pt.redline),this.limiter>0&&(Gt=-pt.brake*.6),(this.gear===0||this.shiftTimer>0)&&(Gt=0),mt&&ht<.05&&(Gt=Math.max(Gt,0)+(this.gear>0?18:0)),this.engineTorque=Gt,ft=Gt*jt*n.eff,this.power=Math.max(0,Gt*this.rpm*2*Math.PI/60),r.fuel&&n.fuel0>0&&(this.fuel=Math.max(0,this.fuel-pt.fuelRate*(.08+ht*this.rpm/pt.redline)*t))}if(this.tcActive=!1,r.tc&&ft>0){let Z=0;for(let mt=0;mt<4;mt++)(n.frontSplit>0||mt>1)&&(Z=Math.max(Z,ut[mt].kappa));let W=0;for(let mt=0;mt<4;mt++)(n.frontSplit>0||mt>1)&&ut[mt].kappa>.03&&(W=Math.max(W,ut[mt].slip));Z>io*1.15||W>1.12?(this.tcScale=Math.max(.15,this.tcScale-t*9),this.tcActive=!0):this.tcScale=Math.min(1,this.tcScale+t*3),ft*=this.tcScale}else this.tcScale=1;let vt=[0,0,0,0],rt=n.frontSplit,lt=(Z,W,mt)=>{let Gt=n.preload+(Z>=0?n.diffPower:n.diffCoast)*Math.abs(Z),at=Ye(160*(ut[W].omega-ut[mt].omega),-Gt,Gt);vt[W]+=Z/2-at/2,vt[mt]+=Z/2+at/2};rt>0&&lt(ft*rt,0,1),rt<1&&lt(ft*(1-rt),2,3);let Pt=this.gear!==0&&this.shiftTimer<=0?(pt.inertia||.1)*jt*jt:0,Lt=Ye(i.brake,0,1),Ft=this.brakeTemp,F=Ft[0]>780?Math.max(.6,1-(Ft[0]-780)*.0011):Ft[0]<120?.92:1,he=Ft[1]>780?Math.max(.6,1-(Ft[1]-780)*.0011):Ft[1]<120?.92:1,Vt=[Lt*n.brakeTorque*n.bias/2*F,Lt*n.brakeTorque*n.bias/2*F,Lt*n.brakeTorque*(1-n.bias)/2*he,Lt*n.brakeTorque*(1-n.bias)/2*he];i.handbrake>0&&(Vt[2]+=i.handbrake*3500,Vt[3]+=i.handbrake*3500);let Jt=n.compound,dt=r.wet,Me=xs(Jt.mu,Jt.wetMu,dt)*n.gripScale,Wt=0,$t=0,A=0,T=0;this.absActive=!1;for(let Z=0;Z<4;Z++){let W=ut[Z],mt=Math.cos(W.steer),Gt=Math.sin(W.steer),at=x-this.r*W.pL,Bt=m+this.r*W.pF,qt=at*mt+Bt*Gt,Tt=-at*Gt+Bt*mt,pe=Math.max(Math.abs(qt),3),Ee=(W.omega*n.R-qt)/pe,Nn=Tt/Math.max(Math.abs(qt),.8),Dr=zu[Vu[W.surface]],Ss=Math.abs(W.temp-Jt.tOpt),mo=Ss<=Jt.window?1:Math.max(.74,1-(Ss-Jt.window)*.0055);W.temp<45&&(mo*=.94);let go=1-.32*Math.pow(W.wear,1.6),xo=Ye(1-.11*(W.fz/It-1),.72,1.12),oi=W.front?n.pressF:n.pressR*n.rearGrip,Ji=Me*Dr.mu*mo*go*xo*oi*(W.surface===be.KERB?xs(1,.8,dt):1)*(1-dt*.04),_o=W.front?n.camLatF:n.camLatR,vo=W.front?n.camLongF:n.camLongR,Ki=Ee/io,Nr=Nn/(W.front?Ay:Ry),li=Math.hypot(Ki,Nr),xn=0,Jn=0;if(li>1e-6&&W.fz>0){let Qt=Ji*W.fz*wp(li);xn=Qt*(Ki/li)*vo,Jn=-Qt*(Nr/li)*_o}let Fr=o/4*Math.abs(Tt)/t*.9;Math.abs(Jn)>Fr&&(Jn=Math.sign(Jn)*Fr);let bs=0;Math.abs(qt)>.05&&(bs=Math.sign(qt)*Math.min(Dr.crr*W.fz,o/4*Math.abs(qt)/t*.5)),W.kappa=Ee,W.alpha=Math.atan(Nn),W.fx=xn,W.fy=Jn,W.slip=li;let Ur=Math.abs(Ee)>1e-4?Math.abs(xn/Ee):Ji*W.fz*Nc*Wu/io;Ur=Math.min(Ur,Ji*W.fz*Nc*Wu/io);let hh=Ur*n.R/pe,uh=Z<2&&rt>0||Z>=2&&rt<1,ws=n.Iw+(uh?Pt*(Z<2?rt:1-rt)/2:0),E=1+t*hh*n.R/ws;W.omega+=t*(vt[Z]-xn*n.R)/ws/E;let U=Vt[Z];r.abs&&U>0&&g>3?(Ee<-io*1.05||li>1.08&&Ee<-.025?(W.absScale=Math.max(.15,W.absScale-t*16),this.absActive=!0):W.absScale=Math.min(1,W.absScale+t*7),U*=W.absScale):W.absScale=1;let Y=U*t/(ws*E);Math.abs(W.omega)<=Y?W.omega=0:W.omega-=Math.sign(W.omega)*Y,W.rot+=W.omega*t;let G=(xn-bs)*mt-Jn*Gt,X=(xn-bs)*Gt+Jn*mt;Wt+=G,$t+=X,A+=W.pF*X-W.pL*G;let wt=Math.hypot(W.omega*n.R-qt,Tt),Dt=Math.abs(xn)*Math.abs(W.omega*n.R-qt)+Math.abs(Jn)*Math.abs(Tt);W.slipPower=Dt,W.slipV=wt,T+=Dt;let Mt=Jt.heat*(W.front?n.pressHeatF:n.pressHeatR),At=Dt*1e-4*Mt+W.fz*Math.abs(qt)*23e-7*Mt,Ht=(W.temp-r.ambient)*(.006+34e-5*g)*(1+dt*1.8);W.temp+=(At-Ht)*t,W.temp+=(Ft[Z<2?0:1]-W.temp)*.0018*t,r.tyreWear&&(W.wear=Math.min(1,W.wear+Dt*1e-7*Jt.wear*(W.front?n.camWearF:n.camWearR)*(W.surface===be.GRAVEL?3:1)*t))}this.slipEnergy=T;for(let Z=0;Z<2;Z++){let W=Z*2,mt=(Vt[W]*ut[W].absScale*Math.abs(ut[W].omega)+Vt[W+1]*ut[W+1].absScale*Math.abs(ut[W+1].omega))/2;Ft[Z]+=(mt*46e-5*(Z===0?1:1.25)-(Ft[Z]-r.ambient)*(.01+.0012*g))*t}let V=Wt*u+$t*f,ct=Wt*d+$t*p;g>.01&&(V-=this.drag*this.vx/g,ct-=this.drag*this.vz/g),V-=o*9.81*a.grade*e.tx[a.i],ct-=o*9.81*a.grade*e.tz[a.i];let nt=V/o,gt=ct/o;this.vx+=nt*t,this.vz+=gt*t,this.r+=A/l*t,g<.4&&Lt>.2&&ht<.05&&(this.vx*=.8,this.vz*=.8,this.r*=.8),this.x+=this.vx*t,this.z+=this.vz*t,this.yaw+=this.r*t,this.y=xs(this.y,a.y,Ye(t*20,0,1));let bt=nt*u+gt*d,Q=nt*f+gt*p,tt=Ye(t/.05,0,1);this.axF+=(Ye(bt,-60,60)-this.axF)*tt,this.ayL+=(Ye(Q,-60,60)-this.ayL)*tt,this.gLong=this.axF/9.81,this.gLat=this.ayL/9.81;let ot=this.susp,N=120/((n.springF+n.springR)/2),et=-this.axF*.0016*N,J=-this.ayL*.0021*N*(1.3-(this.setup.arbF+this.setup.arbR)/22),yt=-(this.downforceF+this.downforceR)/((n.springF+n.springR)*2e3)+ot.bump*.02;ot.pv+=((et-ot.pitch)*170-ot.pv*15)*t,ot.pitch+=ot.pv*t,ot.rv+=((J-ot.roll)*150-ot.rv*13)*t,ot.roll+=ot.rv*t,ot.hv+=((yt-ot.heave)*260-ot.hv*18)*t,ot.heave+=ot.hv*t,this.collideBarriers(e,a)}collideBarriers(t,e){let n=this.p,i=this.car,r=i.dims.length/2,a=i.dims.width/2,o=Math.sin(this.yaw),l=Math.cos(this.yaw),c=t.nx[e.i],h=t.nz[e.i],u=null;for(let[L,B]of[[r,a],[r,-a],[-r,a],[-r,-a]]){let z=o*L+l*B,$=l*L-o*B,k=e.lat+z*c+$*h,q=t.barrierAt(e.i,k,this.inPit),j=Math.abs(k)-q;j>0&&(!u||j>u.pen)&&(u={pen:j,ox:z,oz:$,side:Math.sign(k)})}if(!u)return;let d=this.mass,f=d*n.yawRadius*n.yawRadius,p=[-c*u.side,-h*u.side];this.x+=p[0]*u.pen,this.z+=p[1]*u.pen;let x=u.ox,m=u.oz,g=this.vx+this.r*m,_=this.vz-this.r*x,v=g*p[0]+_*p[1];if(v>=0)return;let M=x*p[1]-m*p[0],b=-(1+.18)*v/(1/d+M*M/f),y=-p[1],S=p[0],P=g*y+_*S,C=x*S-m*y,I=-P/(1/d+C*C/f);I=Ye(I,-.35*b,.35*b);let O=p[0]*b+y*I,H=p[1]*b+S*I;this.vx+=O/d,this.vz+=H/d,this.r-=(x*H-m*O)/f;let R=-v;R>1.5&&this.applyDamage(R,u.ox*Math.sin(this.yaw)+u.oz*Math.cos(this.yaw)>0),this.events.push({type:"wall",speed:R,x:this.x+x,z:this.z+m})}applyDamage(t,e){if(!this.opts.damage)return;let n=Math.max(0,t-3)*.018;e?this.damage.front=Math.min(1,this.damage.front+n):this.damage.rear=Math.min(1,this.damage.rear+n),this.damage.susp=Math.min(1,this.damage.susp+n*.4),t>14&&(this.damage.engine=Math.min(1,this.damage.engine+n*.5))}totalDamage(){let t=this.damage;return Math.min(1,(t.front+t.rear+t.engine+t.susp)/2.2)}recover(t,e,n=0){let i=t.pointAt(e,n);this.place(i.x,i.z,i.heading,i.y),this.steerAngle=0,this.axF=this.ayL=0,this.p.ev||(this.gear=1)}};var ri=(s,t,e)=>s<t?t:s>e?e:s;function Uc(s,t,e=1){let n=t.p,i=s.N,r=t.mass,a=n.compound.mu*n.gripScale*.8*e*(1-t.opts.wet*.3),o=n.clF+n.clR+n.floor*.85,l=n.cdA,c=.5*1.225,h=n.ev?n.final:n.gears[n.gears.length-1]*n.final,u=n.engine.limiter*.98*2*Math.PI/60/h*n.R,d=Math.cbrt(n.powerW*n.eff/(c*l)),f=Math.min(u,d),p=new Float32Array(i);for(let g=0;g<i;g++){let _=Math.abs(s.lineCurv[g]);if(_<1e-4){p[g]=f;continue}let v=r*_-a*c*o;p[g]=v<=0?f:Math.min(f,Math.sqrt(a*r*9.81/v))}let x=g=>a*(9.81+c*o*g*g/r),m=(g,_)=>{let v=g*g*Math.abs(s.lineCurv[_]),M=Math.min(1,v/x(g));return Math.sqrt(Math.max(.05,1-M*M))};for(let g=0;g<2;g++){for(let _=0;_<i;_++){let v=_%i,M=(_+1)%i,w=Math.max(p[v],3),b=a*9.81*(n.frontSplit>0?1:1-n.fw+.08),y=n.powerW*n.eff*.92/(r*w),S=Math.min(y,b*m(w,v))-c*l*w*w/r-.015*9.81,P=s.lineDs[v];p[M]=Math.min(p[M],Math.sqrt(Math.max(0,p[v]*p[v]+2*S*P)))}for(let _=i*2;_>0;_--){let v=_%i,M=(_+1)%i,w=p[M],b=x(w)*.92*m(w,M)+c*l*w*w/r,y=s.lineDs[v];p[v]=Math.min(p[v],Math.sqrt(w*w+2*b*y))}}return p}var so=class{constructor(t,e,n,i){this.vehicle=t,this.track=e,this.info=n,this.pace=n.skill*i,this.profile=Uc(e,t,this.pace),this.offset=0,this.offsetTarget=0,this.mistake=0,this.stuck=0,this.wantPit=!1}latCap(t){let e=t.p,n=.5*1.225;return e.compound.mu*e.gripScale*.95*(1+n*(e.clF+e.clR+e.floor*.85)*t.speed*t.speed/(t.mass*9.81))}refreshProfile(){this.profile=Uc(this.track,this.vehicle,this.pace)}drive(t,e,n,i){let r=this.vehicle,a=this.track,o=r.controls,l=a.N,c=r.trackIdx<0?0:r.trackIdx,h=r.speed,u=a.halfW-1.2,d=1/0;this.offsetTarget*=Math.pow(.4,t);for(let k of n){if(k===e||k.finished&&k.vehicle.speed<1||k.inPit)continue;let q=k.dist-e.dist;if(Math.abs(q)>40)continue;let j=r.q.lat,St=k.vehicle.q.lat,Nt=St-j;if(q>0&&q<32&&Math.abs(Nt)<2.6){if(h-k.vehicle.speed>-1){let _t=u-St,Ct=St+u,Ot=_t>Ct?1:-1;this.offsetTarget=ri(St+Ot*3-a.lineOff[c],-u*2,u*2)}q<14&&Math.abs(Nt)<2.1&&(d=Math.min(d,k.vehicle.speed+(q-7)*.8))}else Math.abs(q)<6&&Math.abs(Nt)<2.6&&(this.offsetTarget+=-Math.sign(Nt||1)*(2.6-Math.abs(Nt))*1.5);q<0&&q>-40&&k.lap>e.lap&&i.rules.flags&&(this.offsetTarget=ri(this.offsetTarget-3*Math.sign(a.lineOff[c]||1),-u*2,u*2),d=Math.min(d,h-1.5))}this.offset+=ri(this.offsetTarget-this.offset,-2.6*t,2.6*t);let f=null,p=1/0;if(e.pitState){let k=i.pitTarget(e);f=k.lat,p=k.speed}let x=ri(5+h*.42,7,38),m=(c+Math.round(x/a.ds))%l,g=f!=null?i.pitLatAt(e,m*a.ds):ri(a.lineOff[m]+this.offset,-u,u),_=a.px[m]+a.nx[m]*g,v=a.pz[m]+a.nz[m]*g,M=Math.sin(r.yaw),w=Math.cos(r.yaw),b=_-r.x,y=v-r.z,S=b*M+y*w,P=b*w-y*M,C=2*P/(S*S+P*P+.001),I=Math.atan(r.p.wb*C),O=h>5?Math.atan2(r.v,Math.abs(r.u)):0;I+=O*.6,o.steer=ri(I/r.p.steerLock,-1,1);let H=Math.round((h*.22+3)/a.ds),R=Math.min(this.profile[(c+H)%l],this.profile[(c+H*2)%l]*1.05);this.mistake>0?(this.mistake-=t,R*=.9):Math.random()<t*.004*(1.02-this.pace)&&(this.mistake=.6+Math.random()),R=Math.min(R,d,p),Math.abs(this.offset)>1.5&&(R*=.985),i.phase!=="green"&&(R=i.phase==="grid"||i.phase==="lights"?0:R);let L=R-h,B=ri(Math.abs(r.gLat)/(this.latCap(r)||1.5),0,1),z=Math.sqrt(Math.max(.08,1-B*B));if(L>0)o.throttle=ri(.3+L*.35,0,1)*ri(z*1.25,.25,1)*(1-Math.min(.7,Math.abs(O)*5)),o.brake=0;else{o.throttle=L>-.6?.2:0;let k=L<-.6?Math.min(-L*3.2,45)*z:0;o.brake=ri(k*r.mass*r.p.R/r.p.brakeTorque,0,1)}(i.phase==="grid"||i.phase==="lights")&&(o.throttle=0,o.brake=1),(e.pitState==="stopped"||e.finishedStop)&&(o.throttle=0,o.brake=1),o.handbrake=0,r.autoGearbox(t);let $=Math.cos(r.yaw-a.heading[c])<-.2;i.phase==="green"&&!e.pitState&&!e.finished&&(h<2||$)?this.stuck+=t:this.stuck=Math.max(0,this.stuck-t),this.stuck>3.5&&(this.stuck=0,i.recoverCar(e))}};var xr=(s,t,e)=>s<t?t:s>e?e:s,Oc=1/240,qu=5,Bc=class{constructor(t,e){this.track=t,this.cfg=e,this.mode=e.mode,this.timeTrial=e.mode==="timetrial",this.laps=e.laps,this.rules={...e.rules};let n=un[e.weather]||un.dry;this.weather=n,this.wet=n.wet,this.ambient=n.ambient+(e.time==="night"?-6:e.time==="noon"?4:0),this.phase="grid",this.phaseTime=0,this.time=0,this.wallTime=0,this.lights=0,this.lightsOutAt=0,this.messages=[],this.events=[],this.sectorYellow=[0,0,0],this.bestLap=null,this.bestSectors=[1/0,1/0,1/0],this.drsEnabled=!1,this.chequered=!1,this.leaderFinished=!1,this.finishOrder=[],this.acc=0,this.entries=[],this.buildGrid()}buildGrid(){let t=this.track,e=this.cfg,n={abs:e.assists.abs,tc:e.assists.tc,wet:this.wet,ambient:this.ambient,damage:this.rules.damage,tyreWear:this.rules.tyreWear,fuel:this.rules.fuel},i={id:"player",isPlayer:!0,name:e.profile.name,code:e.profile.code||"YOU",number:e.profile.number,car:e.car,setup:e.setup,color:e.colors.body,accent:e.colors.accent},r=[];this.timeTrial||gp.slice().sort((u,d)=>d.skill-u.skill).slice(0,e.opponents).forEach((u,d)=>{let f=eo[(d*5+3)%eo.length],p=eo[(d*7+8)%eo.length];r.push({id:"ai"+d,isPlayer:!1,name:u.name,code:u.code,number:2+(d*7+3)%90,driver:u,car:e.car,setup:{...e.setup,compound:this.wet?"wet":e.setup.compound==="wet"?"medium":e.setup.compound},color:f===e.colors.body?"#8a96a3":f,accent:p===f?"#111418":p})});let a=r.slice(),o=e.startPos,l=o==="pole"?0:o==="middle"?Math.floor(a.length/2):o==="random"?Math.floor(Math.random()*(a.length+1)):a.length;this.mode==="sprint"&&a.reverse(),a.splice(l,0,i);let c=Math.ceil(((this.laps+2)*t.length+600)/qu);a.forEach((h,u)=>{let d=new Fc(h.car,h.setup,{...n,abs:h.isPlayer?n.abs:!0,tc:h.isPlayer?n.tc:!0}),f={...h,vehicle:d,grid:u,dist:0,lastS:0,lap:0,nextLine:this.timeTrial?0:t.length,lapStart:0,sectorStart:0,sector:0,sectorTimes:[null,null,null],lastLap:null,bestLap:null,laps:[],bestSectors:[1/0,1/0,1/0],lapValid:!0,warnings:0,offExcursion:!1,offTime:0,penalties:0,penaltyLog:[],finished:!1,finishTime:null,retired:!1,pitState:null,pitRequested:!1,pitStops:0,pitTimer:0,compound:h.setup.compound,drsEligible:!1,inDrs:!1,hist:new Float32Array(c).fill(-1),histBase:-600,position:u+1,startPos:u+1,topSpeed:0,maxG:0,ghostTimer:0,blueTime:0,yellowCheck:null,telemetry:[],bestTelemetry:null,currentTrace:[]};h.isPlayer||(f.ai=new so(d,t,h.driver,(no[e.difficulty]||no.club).pace));let p,x;if(this.timeTrial?(p=-260,x=t.lineOff[t.wrap(Math.round(t.wrapS(-260)/t.ds))]):(p=-10-u*8,x=(u%2===0?1:-1)*t.halfW*.38),d.recover(t,p,x),f.dist=p,f.lastS=t.wrapS(p),f.gridDist=p,this.timeTrial){let m=t.pointAt(p);d.vx=Math.sin(m.heading)*32,d.vz=Math.cos(m.heading)*32;for(let g of d.wheels)g.omega=32/d.p.R;d.gear=Math.min(3,d.p.gears.length)}for(let m of d.wheels)m.temp=this.rules.tyreWear?75:Ln[h.setup.compound]?.tOpt||90;this.entries.push(f)}),this.player=this.entries.find(h=>h.isPlayer),this.timeTrial&&(this.phase="green",this.time=0,this.message("Time trial \u2014 flying lap starts at the line","info"))}message(t,e="info",n=null){n&&!n.isPlayer&&e!=="flag"&&e!=="record"||(this.messages.push({text:t,type:e,t:this.wallTime}),this.messages.length>30&&this.messages.shift())}update(t,e){this.acc=Math.min(this.acc+t,.1);let n=0;for(;this.acc>=Oc;)this.acc-=Oc,this.fixedStep(Oc,e),n++;return n}get alpha(){return this.acc/Oc}fixedStep(t,e){for(let n of this.entries){let i=n.vehicle,r=n.prev||(n.prev={});r.x=i.x,r.y=i.y,r.z=i.z,r.yaw=i.yaw}if(this.wallTime+=t,this.phaseTime+=t,this.phase==="grid"&&this.phaseTime>2.2&&(this.phase="lights",this.phaseTime=0,this.lights=0,this.lightsOutAt=4.6+.3+Math.random()*2.2),this.phase==="lights"){let n=Math.min(5,Math.floor(this.phaseTime/.9)+1);if(n!==this.lights&&(this.lights=n,this.events.push({type:"light",n})),this.phaseTime>=this.lightsOutAt){this.phase="green",this.phaseTime=0,this.lights=0,this.time=0,this.events.push({type:"go"}),this.message("LIGHTS OUT \u2014 GO!","flag");let i=this.player;i&&Math.abs(i.dist-i.gridDist)>.8&&this.rules.penalties&&this.penalize(i,5,"Jump start")}}(this.phase==="green"||this.phase==="chequered")&&(this.time+=t);for(let n of this.entries){let i=n.vehicle;n.ai?n.ai.drive(t,n,this.entries,this):n.pitState?this.autopilot(n,t):n.finished?(i.controls.throttle=0,i.controls.brake=.35,i.controls.steer=0):e(i,t,this),this.phase==="grid"&&!n.isPlayer&&(i.controls.throttle=0,i.controls.brake=1)}this.aeroInteraction();for(let n of this.entries)n.vehicle.step(t,this.track);this.collisions();for(let n of this.entries)this.score(n,t),this.pitLogic(n,t),n.vehicle.inPit=!!n.pitState;this.updateFlags(t),this.updatePositions()}aeroInteraction(){let t=this.track,e=t.length;for(let n of this.entries){let i=n.vehicle,r=0;for(let u of this.entries){if(u===n||u.pitState)continue;let d=u.dist-n.dist;if(d<=2||d>55)continue;let f=Math.abs(u.vehicle.q.lat-i.q.lat);f>2.4||(r=Math.max(r,Math.pow(1-d/55,1.15)*(1-f/2.4)))}r*=xr((i.speed-12)/25,0,1),i.tow+=(r-i.tow)*.05;let a=t.wrapS(n.dist),o=!1,l=null;for(let u of t.drsZones)Yu(a,u.start,u.end,e)&&(o=!0),Yu(a,u.detect,(u.detect+6)%e,e)&&(l=u);let c=this.sectorYellow[this.sectorOf(a)]>0,h=this.rules.drs&&!this.wet&&!n.pitState&&(this.timeTrial||this.drsEnabled&&this.phase==="green");if(l&&!this.timeTrial){let u=this.carAhead(n);n.drsEligible=!!u&&this.gapBetween(u,n)<1}this.timeTrial&&(n.drsEligible=!0),i.drsAvailable=h&&o&&n.drsEligible&&!c,!i.drsAvailable||i.controls.brake>.05?i.drsOpen=!1:n.ai&&i.controls.brake===0&&(i.drsOpen=!0),!o&&!this.timeTrial&&(l||(n._leftZone=!0)),!o&&n._wasInZone&&(n.drsEligible=this.timeTrial),n._wasInZone=o,n.inDrs=o}}carAhead(t){let e=null,n=1/0;for(let i of this.entries){if(i===t||i.pitState||i.finished)continue;let r=i.dist-t.dist;r>0&&r<n&&(n=r,e=i)}return e}sectorOf(t){return t<this.track.sectors[1]?0:t<this.track.sectors[2]?1:2}gapBetween(t,e){let n=Math.floor((e.dist-t.histBase)/qu);return n<0||n>=t.hist.length||t.hist[n]<0?Math.max(0,(t.dist-e.dist)/Math.max(e.vehicle.speed,10)):Math.max(0,this.time-t.hist[n])}collisions(){let t=this.entries;for(let e=0;e<t.length;e++)for(let n=e+1;n<t.length;n++){let i=t[e].vehicle,r=t[n].vehicle;if(i.ghost||r.ghost)continue;let a=r.x-i.x,o=r.z-i.z;if(a*a+o*o>49)continue;let l=Dy(i,r);if(!l)continue;Ny(i,r,l);let c=l.impact;if(c>.8){this.events.push({type:"contact",speed:c,x:l.cx,z:l.cz,player:t[e].isPlayer||t[n].isPlayer}),c>2&&(i.applyDamage(c*.8,l.frontA),r.applyDamage(c*.8,l.frontB));for(let[h,u,d,f]of[[t[e],t[n],l.frontA,l.frontB],[t[n],t[e],l.frontB,l.frontA]])h.isPlayer&&d&&!f&&c>6&&this.rules.penalties&&this.phase==="green"&&this.wallTime-(h.lastCollisionPen||-99)>8&&(h.lastCollisionPen=this.wallTime,this.penalize(h,5,`Causing a collision with #${u.number}`))}}}score(t,e){let n=this.track,i=n.length,r=t.vehicle,a=r.q.s-t.lastS;if(a>i/2?a-=i:a<-i/2&&(a+=i),t.lastS=r.q.s,this.phase==="grid"||this.phase==="lights"){t.dist+=a;return}t.dist+=a;let o=Math.floor((t.dist-t.histBase)/qu);if(o>=0&&o<t.hist.length&&t.hist[o]<0&&(t.hist[o]=this.time),t.topSpeed=Math.max(t.topSpeed,r.speed),t.maxG=Math.max(t.maxG,Math.hypot(r.gLat,r.gLong)),t.finished)return;let l=t.dist-(t.nextLine-i);if(t.nextLine>0||this.timeTrial){let c=xr(Math.floor(l/(i/3)),0,2);if(c>t.sector&&l>=0){let h=this.time-t.sectorStart;this.closeSector(t,t.sector,h),t.sector=c,t.sectorStart=this.time}}if(t.isPlayer&&l>=0){let c=t.currentTrace;(!c.length||l-c[c.length-1][0]>=10)&&c.push([Math.round(l),Math.round(r.speed*36)/10,Math.round(r.controls.throttle*100),Math.round(r.controls.brake*100),+(this.time-t.lapStart).toFixed(3),r.gear,Math.round(r.x*10)/10,Math.round(r.z*10)/10,+r.yaw.toFixed(3)])}if(!t.pitState){let c=r.wheels.every(h=>h.offTrack);c&&r.speed>4?(t.offTime+=e,t.offTime>.15&&!t.offExcursion&&(t.offExcursion=!0,t.lapValid=!1)):c||(t.offExcursion&&(t.offExcursion=!1,t.warnings++,this.rules.penalties&&!this.timeTrial?t.warnings===3?(this.message("BLACK & WHITE FLAG \u2014 Track limits, final warning","warn",t),t.bwFlag=this.wallTime):t.warnings>3?this.penalize(t,5,"Track limits"):this.message(`Track limits warning ${t.warnings}/3 \u2014 lap time deleted`,"warn",t):t.isPlayer&&this.message("Track limits \u2014 lap invalidated","warn",t)),t.offTime=0)}if(t.pitRequested&&!t.pitState&&this.phase==="green"){let c=n.wrapS(t.dist);Yu(c,n.wrapS(n.pit.entry-25),n.wrapS(n.pit.entry),i)&&(t.pitState="entering",t.pitRequested=!1,t.vehicle.ghost=!1,t.pitLapBase=t.dist-n.wrapS(t.dist-n.pit.entry),this.message("Pit entry \u2014 limiter on, 80 km/h","info",t))}t.dist>=t.nextLine&&(this.timeTrial&&t.nextLine===0?(t.lapStart=this.time,t.sector=0,t.sectorStart=this.time,t.lapValid=!0,t.currentTrace=[]):this.completeLap(t),t.nextLine+=i)}closeSector(t,e,n){t.sectorTimes[e]=n;let i="yellow";t.lapValid&&n<t.bestSectors[e]&&(t.bestSectors[e]=n,i="green"),t.lapValid&&n<this.bestSectors[e]&&(this.bestSectors[e]=n,i="purple"),t.sectorColors=t.sectorColors||[],t.sectorColors[e]=i}completeLap(t){let e=this.time-t.lapStart;this.closeSector(t,2,this.time-t.sectorStart),t.lap++;let n={n:t.lap,time:e,sectors:t.sectorTimes.slice(),valid:t.lapValid,compound:t.compound,pit:!!t.pitLap};if(t.laps.push(n),t.lastLap=e,t.lapValid&&(!t.bestLap||e<t.bestLap)&&(t.bestLap=e,t.isPlayer&&(t.bestTelemetry=t.currentTrace.slice(),this.events.push({type:"bestLap",time:e})),!this.bestLap||e<this.bestLap.time)){let i=!this.bestLap;this.bestLap={time:e,entry:t},(!i||this.timeTrial)&&this.message(`Fastest lap: #${t.number} ${t.code} ${Tp(e)}`,"record",t)}if(t.isPlayer&&this.message(`Lap ${t.lap}: ${Tp(e)}${t.lapValid?"":" (deleted)"}`,t.lapValid?"lap":"warn"),t.lastTrace=t.currentTrace,t.currentTrace=[],t.lapStart=this.time,t.sectorStart=this.time,t.sector=0,t.sectorTimes=[null,null,null],t.lapValid=!0,t.pitLap=!1,!this.drsEnabled&&t.position===1&&t.lap>=2&&this.rules.drs&&!this.wet&&this.mode!=="timetrial"&&(this.drsEnabled=!0,this.message("DRS ENABLED","flag")),this.timeTrial?t.lap>=this.laps&&this.finishEntry(t):(!this.chequered&&t.lap>=this.laps&&(this.chequered=!0,this.phase="chequered",this.message("CHEQUERED FLAG","flag")),this.chequered&&this.finishEntry(t)),t.ai&&this.rules.tyreWear){let i=Math.max(...t.vehicle.wheels.map(a=>a.wear)),r=this.mode==="endurance"&&t.pitStops===0&&t.lap>=Math.floor(this.laps/2);(i>.62||r)&&t.lap<this.laps-1&&(t.pitRequested=!0)}}finishEntry(t){t.finished||(t.finished=!0,t.finishTime=this.time,this.mode==="endurance"&&t.pitStops===0&&this.rules.penalties&&!t.retired&&this.penalize(t,30,"Mandatory pit stop not served"),this.finishOrder.push(t),t.isPlayer&&(this.events.push({type:"finish"}),this.playerFinishedAt=this.wallTime))}penalize(t,e,n){t.penalties+=e,t.penaltyLog.push({seconds:e,reason:n,lap:t.lap+1,t:this.time}),this.message(`${e}s TIME PENALTY \u2014 ${n}`,"penalty",t),t.isPlayer&&this.events.push({type:"penalty"})}updateFlags(t){for(let a=0;a<3;a++)this.sectorYellow[a]=Math.max(0,this.sectorYellow[a]-t);if(!this.rules.flags)return;let e=this.track;for(let a of this.entries){if(this.phase!=="green"&&this.phase!=="chequered")break;if(a.pitState||a.finished||this.time<5)continue;let o=a.vehicle,l=Math.abs(o.q.lat)>e.halfW+3;if(o.speed<12&&l||o.speed<4){let c=this.sectorOf(e.wrapS(a.dist));this.sectorYellow[c]<=0&&this.message(`YELLOW FLAG \u2014 Sector ${c+1}`,"flag"),this.sectorYellow[c]=5}}let n=this.player;if(!n||n.finished)return;let i=this.sectorOf(e.wrapS(n.dist));if(n.yellow=this.sectorYellow[i]>0,n.yellow&&this.rules.penalties&&this.phase==="green"){n.yellowCheck||(n.yellowCheck=new Set(this.entries.filter(a=>a!==n&&a.dist>n.dist&&!a.pitState).map(a=>a.id)));for(let a of this.entries)n.yellowCheck.has(a.id)&&a.dist<n.dist-3&&a.vehicle.speed>20&&(n.yellowCheck.delete(a.id),this.penalize(n,5,`Overtaking under yellow (#${a.number})`))}else n.yellowCheck=null;let r=!1;for(let a of this.entries)a===n||a.pitState||a.lap>n.lap&&a.dist<n.dist&&n.dist-a.dist<50&&(r=!0);r&&this.rules.flags?(n.blue||this.message("BLUE FLAG \u2014 let the faster car through","flag"),n.blueTime+=t,n.blueTime>10&&this.rules.penalties&&(n.blueTime=0,this.penalize(n,5,"Ignoring blue flags"))):n.blueTime=Math.max(0,n.blueTime-t),n.blue=r}updatePositions(){let t=this.entries.slice().sort((e,n)=>{if(e.retired!==n.retired)return e.retired?1:-1;if(e.finished&&n.finished)return this.finishOrder.indexOf(e)-this.finishOrder.indexOf(n);if(e.finished!==n.finished){let i=e.finished?e:n;return(e.finished?n:e).lap>=i.lap?e.finished?1:-1:e.finished?-1:1}return n.dist-e.dist});t.forEach((e,n)=>{e.position=n+1}),this.order=t}pitBoxRel(t){let e=this.track;return e.pit.boxStart+t.grid*e.pit.boxGap-e.pit.entry}pitLatAt(t,e){let n=this.track,i=n.pit,r=n.length,a=n.wrapS(e-i.entry),o=i.exit-i.entry,l=-(n.halfW-1.2),c=h=>h*h*(3-2*h);return a>o+80?l:a<70?l+(i.offset-l)*c(xr(a/70,0,1)):a<o-70?i.offset:i.offset+(l-i.offset)*c(xr((a-(o-70))/70,0,1))}pitTarget(t){let e=this.track,n=e.pit,i=e.wrapS(t.dist-n.entry),r=this.pitBoxRel(t),a=n.limit;return i<60&&(a=Math.max(n.limit,60-i*.6)),(t.pitState==="entering"||t.pitState==="lane")&&(a=Math.min(a,Math.sqrt(Math.max(0,14*(r-i)))+.3)),{lat:this.pitLatAt(t,t.dist),speed:a}}autopilot(t,e){t._pilot||(t._pilot=new so(t.vehicle,this.track,{skill:.95},1)),t._pilot.drive(e,t,this.entries,this)}service(t){let e=t.vehicle,n=2.4,i=t.isPlayer?this.cfg.pitCompound||(this.wet?"wet":t.compound):this.wet?"wet":t.compound==="soft"?"medium":"hard";e.p.compound=Ln[i],t.compound=i;for(let r of e.wheels)r.wear=0,r.temp=70;if(this.rules.fuel&&e.p.fuel0>0){let r=Math.max(0,e.p.fuel0-e.fuel);n+=r*.2,e.fuel+=r}return(e.damage.front>.15||e.damage.rear>.15)&&(n+=6,e.damage.front=0,e.damage.rear=0),t.ai&&t.ai.refreshProfile(),n}pitLogic(t,e){if(!t.pitState)return;let n=this.track,i=n.pit,r=n.wrapS(t.dist-i.entry),a=i.exit-i.entry,o=this.pitBoxRel(t),l=t.vehicle;t.pitState==="entering"&&r>70&&(t.pitState="lane"),t.pitState==="lane"&&r>=o-1.2&&l.speed<1.2&&(t.pitState="stopped",t.pitTimer=this.service(t),t.pitLap=!0,this.message(`Pit stop \u2014 ${Ln[t.compound].name} tyres`,"info",t)),t.pitState==="lane"&&r>o+4&&(t.pitState="stopped",t.pitTimer=this.service(t)),t.pitState==="stopped"&&(t.pitTimer-=e,t.pitTimer<=0&&(t.pitState="exiting",t.pitStops++,this.message("Released \u2014 go go go!","info",t))),t.pitState==="exiting"&&r>a+60&&r<a+400&&(t.pitState=null,t._pilot&&(t._pilot=null))}recoverCar(t){let e=this.track,n=t.vehicle,i=e.wrapS(t.dist),r=xr(n.q.lat,-e.halfW+2,e.halfW-2);n.recover(e,i,r),n.ghost=!0,t.ghostTimer=3,t.lapValid=!1,t.isPlayer&&this.message("Car recovered to the track \u2014 lap invalidated","warn",t)}frame(t){for(let e of this.entries)e.ghostTimer>0&&(e.ghostTimer-=t,e.ghostTimer<=0&&(e.vehicle.ghost=!1)),e.pitState?e.vehicle.ghost=!0:e.ghostTimer<=0&&(e.vehicle.ghost=!1);if(this.playerFinishedAt!=null&&!this.done){let e=this.entries.filter(n=>!n.finished&&!n.retired);if(!e.length||this.wallTime-this.playerFinishedAt>40){for(let n of e)n.finished=!0,n.dnfTime=!0,n.finishTime=null,this.finishOrder.push(n);this.done=!0}}}classification(){let t=this.track.length,e=this.entries.map(i=>{let r=i.finishTime!=null?i.finishTime+i.penalties:null;return{e:i,laps:i.lap,total:r,dist:i.dist}});e.sort((i,r)=>i.e.retired!==r.e.retired?i.e.retired?1:-1:i.laps!==r.laps?r.laps-i.laps:i.total!=null&&r.total!=null?i.total-r.total:i.total!=null?-1:r.total!=null?1:r.dist-i.dist);let n=e[0];return e.map((i,r)=>({pos:r+1,id:i.e.id,name:i.e.name,code:i.e.code,number:i.e.number,isPlayer:i.e.isPlayer,color:i.e.color,laps:i.laps,total:i.total,gap:r===0?null:i.laps<n.laps?`+${n.laps-i.laps} LAP${n.laps-i.laps>1?"S":""}`:i.total!=null&&n.total!=null?i.total-n.total:null,bestLap:i.e.bestLap,penalties:i.e.penalties,penaltyLog:i.e.penaltyLog,pitStops:i.e.pitStops,startPos:i.e.startPos,retired:i.e.retired,fastest:this.bestLap&&this.bestLap.entry===i.e}))}};function Yu(s,t,e,n){return t<=e?s>=t&&s<=e:s>=t||s<=e}function Tp(s){let t=Math.floor(s/60),e=s-t*60;return`${t}:${e.toFixed(3).padStart(6,"0")}`}function Dy(s,t){let e=[s,t].map(p=>{let x=Math.sin(p.yaw),m=Math.cos(p.yaw);return{x:p.x,z:p.z,f:[x,m],l:[m,-x],hl:p.car.dims.length/2-.05,hw:p.car.dims.width/2-.08}}),[n,i]=e,r=[n.f,n.l,i.f,i.l],a=[i.x-n.x,i.z-n.z],o=1/0,l=null;for(let p of r){let x=n.hl*Math.abs(n.f[0]*p[0]+n.f[1]*p[1])+n.hw*Math.abs(n.l[0]*p[0]+n.l[1]*p[1]),m=i.hl*Math.abs(i.f[0]*p[0]+i.f[1]*p[1])+i.hw*Math.abs(i.l[0]*p[0]+i.l[1]*p[1]),g=a[0]*p[0]+a[1]*p[1],_=x+m-Math.abs(g);if(_<=0)return null;_<o&&(o=_,l=g<0?[-p[0],-p[1]]:[p[0],p[1]])}let c=p=>[[1,1],[1,-1],[-1,1],[-1,-1]].map(([x,m])=>[p.x+p.f[0]*p.hl*x+p.l[0]*p.hw*m,p.z+p.f[1]*p.hl*x+p.l[1]*p.hw*m]),h=null,u=1/0;for(let p of c(i)){let x=(p[0]-n.x)*l[0]+(p[1]-n.z)*l[1];x<u&&(u=x,h=p)}let d=(h[0]-n.x)*n.f[0]+(h[1]-n.z)*n.f[1]>n.hl*.45,f=(h[0]-i.x)*i.f[0]+(h[1]-i.z)*i.f[1]>i.hl*.45;return{n:l,pen:o,cx:h[0],cz:h[1],frontA:d,frontB:f,impact:0}}function Ny(s,t,e){let n=e.n,i=s.mass,r=t.mass,a=i*s.p.yawRadius**2,o=r*t.p.yawRadius**2,l=i+r;s.x-=n[0]*e.pen*(r/l),s.z-=n[1]*e.pen*(r/l),t.x+=n[0]*e.pen*(i/l),t.z+=n[1]*e.pen*(i/l);let c=[e.cx-s.x,e.cz-s.z],h=[e.cx-t.x,e.cz-t.z],u=[s.vx+s.r*c[1],s.vz-s.r*c[0]],d=[t.vx+t.r*h[1],t.vz-t.r*h[0]],f=[d[0]-u[0],d[1]-u[1]],p=f[0]*n[0]+f[1]*n[1];if(p>=0)return;let x=c[1]*n[0]-c[0]*n[1],m=h[1]*n[0]-h[0]*n[1],_=-(1+.25)*p/(1/i+1/r+x*x/a+m*m/o),v=[-n[1],n[0]],M=f[0]*v[0]+f[1]*v[1],w=c[1]*v[0]-c[0]*v[1],b=h[1]*v[0]-h[0]*v[1],y=-M/(1/i+1/r+w*w/a+b*b/o);y=xr(y,-.3*_,.3*_);let S=n[0]*_+v[0]*y,P=n[1]*_+v[1]*y;s.vx-=S/i,s.vz-=P/i,s.r-=(c[1]*S-c[0]*P)/a,t.vx+=S/r,t.vz+=P/r,t.r+=(h[1]*S-h[0]*P)/o,e.impact=-p}var _r=class s extends xt{constructor(){let t=s.SkyShader,e=new De({name:t.name,uniforms:qn.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:Ve,depthWrite:!1});super(new ue(1,1,1),e),this.isSky=!0}};_r.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new D},cloudScale:{value:2e-4},cloudSpeed:{value:2e-5},cloudCoverage:{value:.4},cloudDensity:{value:.4},cloudElevation:{value:.5},showSunDisc:{value:1},time:{value:0}},vertexShader:`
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

		}`};var vr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var En=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Fy=new cs(-1,1,1,-1,0,1),Zu=class extends fe{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}},Uy=new Zu,Wi=class{constructor(t){this._mesh=new xt(Uy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Fy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var _s=class extends En{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof De?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new De({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Wi(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ro=class extends En{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let i=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},zc=class extends En{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new st);this._width=n.width,this._height=n.height,e=new Ne(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:We}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new _s(vr),this.copyPass.material.blending=Si,this.timer=new Ua}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let a=this.passes[i];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ro!==void 0&&(a instanceof ro?n=!0:a instanceof zc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new st);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Hc=class extends En{constructor(t,e,n=null,i=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ut}render(t,e,n){let i=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=i}};var Ep={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ut(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var yr=class s extends En{constructor(t,e=1,n,i){super(),this.strength=e,this.radius=n,this.threshold=i,this.resolution=t!==void 0?new st(t.x,t.y):new st(256,256),this.clearColor=new Ut(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ne(r,a,{type:We,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Ne(r,a,{type:We,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Ne(r,a,{type:We,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=Ep;this.highPassUniforms=qn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new De({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new st(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qn.clone(vr.uniforms),this.blendMaterial=new De({uniforms:this.copyUniforms,vertexShader:vr.vertexShader,fragmentShader:vr.fragmentShader,premultipliedAlpha:!0,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ut,this._oldClearAlpha=1,this._basic=new He,this._fsQuad=new Wi(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),i=Math.round(e/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new st(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(t,e,n,i,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let i=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;i.push((a*o+(a+1)*l)/c),r.push(c)}return new De({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new st(.5,.5)},direction:{value:new st(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new De({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};yr.BlurDirectionX=new st(1,0);yr.BlurDirectionY=new st(0,1);var ao={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Gc=class extends En{constructor(){super(),this.isOutputPass=!0,this.uniforms=qn.clone(ao.uniforms),this.material=new ar({name:ao.name,uniforms:this.uniforms,vertexShader:ao.vertexShader,fragmentShader:ao.fragmentShader}),this._fsQuad=new Wi(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},re.getTransfer(this._outputColorSpace)===me&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ds?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ha?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ka&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var _e=new Map;function dn(s,t=s){let e=document.createElement("canvas");return e.width=s,e.height=t,e}function oo(s){let t=s>>>0;return()=>(t=t*1664525+1013904223>>>0)/4294967296}function Vc(s,t,e=5){let n=oo(t),i=[];for(let a=0;a<e;a++){let o=4<<a,l=new Float32Array(o*o);for(let c=0;c<l.length;c++)l[c]=n();i.push({n:o,g:l})}let r=new Float32Array(s*s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=0,c=.5,h=0;for(let{n:u,g:d}of i){let f=o/s*u,p=a/s*u,x=Math.floor(f),m=Math.floor(p),g=f-x,_=p-m,v=g*g*(3-2*g),M=_*_*(3-2*_),w=d[m%u*u+x%u],b=d[m%u*u+(x+1)%u],y=d[(m+1)%u*u+x%u],S=d[(m+1)%u*u+(x+1)%u];l+=c*(w+(b-w)*v+(y-w)*M+(w-b-y+S)*v*M),h+=c,c*=.5}r[a*s+o]=l/h}return r}function an(s,{repeat:t=1,srgb:e=!0,aniso:n=8}={}){let i=new pa(s);return i.wrapS=i.wrapT=Xs,i.repeat.set(t,t),i.anisotropy=n,i.colorSpace=e?Ke:Xn,i.generateMipmaps=!0,i.minFilter=Gn,i}function Ap(s,t,e){let n=dn(t),i=n.getContext("2d"),r=i.createImageData(t,t);for(let a=0;a<t;a++)for(let o=0;o<t;o++){let l=(f,p)=>s[(p+t)%t*t+(f+t)%t],c=(l(o+1,a)-l(o-1,a))*e,h=(l(o,a+1)-l(o,a-1))*e,u=Math.hypot(c,h,1),d=(a*t+o)*4;r.data[d]=(-c/u*.5+.5)*255,r.data[d+1]=(h/u*.5+.5)*255,r.data[d+2]=(1/u*.5+.5)*255,r.data[d+3]=255}return i.putImageData(r,0,0),n}function Xc(s,t,e,n,{heightScale:i=2,roughFn:r=null,grain:a=0}={}){if(_e.has(s))return _e.get(s);let o=Vc(t,e,6),l=Vc(t,e+7,3),c=oo(e+99),h=new Float32Array(t*t),u=dn(t),d=u.getContext("2d"),f=d.createImageData(t,t),p=dn(t),x=p.getContext("2d"),m=x.createImageData(t,t);for(let _=0;_<t*t;_++){let v=a?(c()-.5)*a:0,[M,w,b,y,S]=n(o[_],l[_],v,c);f.data[_*4]=M,f.data[_*4+1]=w,f.data[_*4+2]=b,f.data[_*4+3]=255,h[_]=y;let P=r?r(o[_],l[_],v):S??.8;m.data[_*4]=m.data[_*4+1]=m.data[_*4+2]=P*255,m.data[_*4+3]=255}d.putImageData(f,0,0),x.putImageData(m,0,0);let g={map:an(u),normalMap:an(Ap(h,t,i),{srgb:!1}),roughnessMap:an(p,{srgb:!1})};return _e.set(s,g),g}function Rp(){return Xc("asphalt",512,11,(s,t,e,n)=>{let i=n(),r=58+(s-.5)*26+(t-.5)*18+e,a=s*.4+e*.02;return i>.985?(r+=40,a+=.6):i<.02&&(r-=18,a-=.4),[r,r+1,r+3,a,.78+(s-.5)*.25]},{heightScale:3,grain:22})}function Cp(){return Xc("grass",512,23,(s,t,e,n)=>{let i=n(),r=.75+(s-.5)*.5+(i-.5)*.25,a=Math.max(0,t-.55)*1.4;return[(52+a*70)*r,(92+a*30)*r,(38+a*10)*r,s+i*.4,.95]},{heightScale:4})}function Pp(){return Xc("gravel",512,37,(s,t,e,n)=>{let i=n(),r=150+(s-.5)*60+(i-.5)*70;return[r*1.02,r*.95,r*.82,i*.9+s*.3,.95]},{heightScale:6})}function qc(){return Xc("concrete",256,41,(s,t,e)=>{let n=150+(s-.5)*40+e;return[n,n,n*.98,s*.3,.9]},{heightScale:1.5,grain:14})}function Ip(){if(_e.has("kerb"))return _e.get("kerb");let s=dn(64,256),t=s.getContext("2d");for(let i=0;i<2;i++)t.fillStyle=i?"#f2f2f0":"#d42a1f",t.fillRect(0,i*128,64,128);for(let i=0;i<256;i+=8)t.fillStyle="rgba(0,0,0,0.10)",t.fillRect(0,i,64,2);let e=t.createLinearGradient(0,0,64,0);e.addColorStop(0,"rgba(0,0,0,0.25)"),e.addColorStop(.2,"rgba(0,0,0,0)"),e.addColorStop(1,"rgba(0,0,0,0.15)"),t.fillStyle=e,t.fillRect(0,0,64,256);let n=an(s);return _e.set("kerb",n),n}function Lp(){let s=dn(128,32),t=s.getContext("2d");for(let n=0;n<16;n++)for(let i=0;i<4;i++)t.fillStyle=(n+i)%2?"#111":"#f4f4f4",t.fillRect(n*8,i*8,8,8);let e=an(s);return e.magFilter=ke,e}function Mr(s="rgba(0,0,0,0.75)",t="rgba(0,0,0,0)",e=128){let n="radial"+s+t+e;if(_e.has(n))return _e.get(n);let i=dn(e),r=i.getContext("2d"),a=r.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);a.addColorStop(0,s),a.addColorStop(1,t),r.fillStyle=a,r.fillRect(0,0,e,e);let o=an(i);return o.wrapS=o.wrapT=fn,_e.set(n,o),o}function Dp(){if(_e.has("smoke"))return _e.get("smoke");let s=128,t=dn(s),e=t.getContext("2d"),n=Vc(s,77,4),i=e.createImageData(s,s);for(let a=0;a<s;a++)for(let o=0;o<s;o++){let l=Math.hypot(o-s/2,a-s/2)/(s/2),c=Math.max(0,1-l)**1.6*(.55+n[a*s+o]*.9),h=(a*s+o)*4;i.data[h]=i.data[h+1]=i.data[h+2]=255,i.data[h+3]=Math.min(255,c*255)}e.putImageData(i,0,0);let r=an(t);return r.wrapS=r.wrapT=fn,_e.set("smoke",r),r}function Np(){if(_e.has("carbon"))return _e.get("carbon");let s=dn(64),t=s.getContext("2d");for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=t.createLinearGradient(i*8,n*8,i*8+8,n*8+8),a=(i+n)%2;r.addColorStop(0,a?"#2a2d31":"#16181b"),r.addColorStop(1,a?"#141619":"#25282c"),t.fillStyle=r,t.fillRect(i*8,n*8,8,8)}let e=an(s,{repeat:8});return _e.set("carbon",e),e}var Wc=[["VELOCE","#ff3b2f","#ffffff"],["ORBIT FUEL","#ffd23f","#111418"],["NORDTYRE","#111418","#ffffff"],["HELIX","#2f6bff","#ffffff"],["APEX TIMING","#ffffff","#111418"],["KESTREL","#38e07b","#0b1410"],["LUMEN","#6a2bd6","#ffffff"]];function Yc(s){let t="ad"+s;if(_e.has(t))return _e.get(t);let[e,n,i]=Wc[s%Wc.length],r=dn(512,64),a=r.getContext("2d");a.fillStyle=n,a.fillRect(0,0,512,64),a.fillStyle=i,a.font="900 44px Bahnschrift, Arial Narrow, Arial, sans-serif",a.textAlign="center",a.textBaseline="middle",a.fillText(e,128,34,230),a.fillText(e,384,34,230);let o=an(r);return _e.set(t,o),o}function Fp(s=3){let t="windows"+s;if(_e.has(t))return _e.get(t);let e=dn(256,512),n=e.getContext("2d"),i=oo(s);n.fillStyle="#0d1116",n.fillRect(0,0,256,512);for(let a=8;a<512;a+=20)for(let o=8;o<256;o+=16){let l=i();n.fillStyle=l>.62?`hsl(${35+i()*20},${60+i()*30}%,${55+i()*25}%)`:l>.5?"#2d3b4f":"#161c24",n.fillRect(o,a,10,12)}let r=an(e);return _e.set(t,r),r}function Up(s){let t=dn(128,160),e=t.getContext("2d");return e.fillStyle="#f4f4f0",e.fillRect(0,0,128,160),e.strokeStyle="#111",e.lineWidth=8,e.strokeRect(4,4,120,152),e.fillStyle="#111",e.font="900 64px Bahnschrift, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText(s,64,84,110),an(t)}function Op(){if(_e.has("crowd"))return _e.get("crowd");let s=dn(512,128),t=s.getContext("2d"),e=oo(5);t.fillStyle="#1b1f26",t.fillRect(0,0,512,128);for(let i=0;i<128;i+=9)for(let r=0;r<512;r+=6)t.fillStyle=`hsl(${Math.floor(e()*360)},${30+e()*50}%,${35+e()*40}%)`,t.fillRect(r+e()*2,i+e()*2,4,5),t.fillStyle=`hsl(25,${30+e()*30}%,${55+e()*25}%)`,t.fillRect(r+1+e()*2,i-2+e(),2.5,2.5);let n=an(s);return _e.set("crowd",n),n}function Bp(){if(_e.has("waterN"))return _e.get("waterN");let s=256,t=Vc(s,91,5),e=an(Ap(t,s,6),{srgb:!1});return _e.set("waterN",e),e}function zp(){if(_e.has("fence"))return _e.get("fence");let s=dn(64),t=s.getContext("2d");t.clearRect(0,0,64,64),t.strokeStyle="rgba(200,205,210,0.9)",t.lineWidth=1.5,t.beginPath();for(let n=-64;n<128;n+=16)t.moveTo(n,0),t.lineTo(n+64,64),t.moveTo(n+64,0),t.lineTo(n,64);t.stroke();let e=an(s,{repeat:1});return _e.set("fence",e),e}function kp(s,t,e,n){let a=dn(1024,512),o=a.getContext("2d");o.fillStyle=s,o.fillRect(0,0,1024,512),o.fillStyle=t;let l=512*.5;o.fillRect(0,l-34,1024,22),o.fillRect(0,l+12,1024,22);let c=(f,p)=>{o.beginPath(),o.moveTo(1024*.12,f),o.lineTo(1024*.78,f),o.lineTo(1024*.9,f+p*46),o.lineTo(1024*.2,f+p*46),o.closePath(),o.fill()};c(512*.86,-1),c(512*.14,1);let h=(f,p,x)=>{o.save(),o.translate(1024*.47,f),o.scale(p?-1:1,x?-1:1),o.fillStyle="#f7f7f4",o.beginPath(),o.ellipse(0,0,70,58,0,0,Math.PI*2),o.fill(),o.lineWidth=6,o.strokeStyle=t,o.stroke(),o.fillStyle="#111418",o.font="900 84px Bahnschrift, Arial Narrow, Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(String(e),0,6,120),o.restore(),o.save(),o.translate(1024*.25,f),o.scale(p?-1:1,x?-1:1),o.fillStyle=t==="#ffffff"||t==="#e8ecef"?"#111418":"#ffffff",o.font="800 34px Bahnschrift, Arial Narrow, Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.globalAlpha=.9,o.fillText("ORBIT FUEL",0,0,180),o.restore()};h(512*.72,!0,!1),h(512*.28,!1,!0);let u=o.createLinearGradient(0,0,1024*.25,0);u.addColorStop(0,"rgba(0,0,0,0.22)"),u.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=u,o.fillRect(0,0,1024*.25,512);let d=an(a,{repeat:1});return d.wrapS=d.wrapT=fn,d}function Hp(){let s=dn(1024,512),t=s.getContext("2d"),e=oo(8);t.fillStyle="#000",t.fillRect(0,0,1024,512);for(let n=0;n<1600;n++){let i=e()**3;t.fillStyle=`rgba(255,255,255,${.2+i*.8})`,t.fillRect(e()*1024,e()*512,1+(i>.9?1:0),1)}return an(s)}var Gp={low:{shadow:0,pr:.75,msaa:0,bloom:!1},medium:{shadow:1024,pr:1,msaa:2,bloom:!0},high:{shadow:2048,pr:1.25,msaa:4,bloom:!0},ultra:{shadow:4096,pr:2,msaa:4,bloom:!0}},By={uniforms:{tDiffuse:{value:null},uSpeed:{value:0},uVignette:{value:.32},uTime:{value:0},uTint:{value:new D(1,1,1)},uBlur:{value:1},uFlash:{value:0},uFlashColor:{value:new D(1,.2,.1)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uSpeed; uniform float uVignette; uniform float uTime; uniform vec3 uTint; uniform float uBlur;
    uniform float uFlash; uniform vec3 uFlashColor;
    varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 c = vec2(0.5, 0.52);
      vec2 d = vUv - c;
      float r = length(d);
      vec4 col = texture2D(tDiffuse, vUv);
      // radial speed blur that grows toward the edges
      float amt = uSpeed * uBlur * smoothstep(0.18, 0.75, r) * 0.035;
      if (amt > 0.0005) {
        vec4 acc = col;
        for (int i = 1; i < 8; i++) { acc += texture2D(tDiffuse, vUv - d * amt * float(i)); }
        col = acc / 8.0;
      }
      col.rgb *= uTint;
      col.rgb = mix(col.rgb, uFlashColor, uFlash * smoothstep(0.25, 0.8, r));
      col.rgb *= 1.0 - uVignette * smoothstep(0.35, 0.95, r);
      col.rgb += (hash(vUv * 1000.0 + uTime) - 0.5) * 0.012;
      gl_FragColor = col;
    }`},zy={uniforms:{tDiffuse:{value:null},uMax:{value:12}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uMax; varying vec2 vUv;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float m = max(max(c.r, c.g), c.b);
      if (!(m < 65000.0)) c.rgb = vec3(0.0); // NaN / inf guard
      else if (m > uMax) c.rgb *= uMax / m;
      gl_FragColor = c; }`},Zc=class{constructor(t,e){this.cfg=e;let n=this.q=Gp[e.quality]||Gp.high,i=this.renderer=new Ac({canvas:t,antialias:n.msaa===0&&e.quality!=="low",powerPreference:"high-performance",stencil:!1});i.setPixelRatio(Math.min(window.devicePixelRatio||1,n.pr)*(e.resolution||1)),i.outputColorSpace=Ke,i.toneMapping=ds;let r=Vi[e.time]||Vi.golden,a=un[e.weather]||un.dry;this.time=r,this.weather=a,this.night=r.id==="night",i.toneMappingExposure=r.exposure*(a.cloud>.7?1.15:1),i.shadowMap.enabled=n.shadow>0&&e.shadows!==!1,i.shadowMap.type=hs;let o=this.scene=new Js,l=new D,c=Ei.degToRad(90-r.sunElevation),h=Ei.degToRad(r.sunAzimuth);l.setFromSphericalCoords(1,c,h),this.sunDir=l;let u=a.cloud,d;if(this.night){d=new Ut(725024),o.background=new Ut(329745);let v=new xt(new rr(9e3,32,16),new He({map:Hp(),side:Ve,fog:!1,color:u>.7?2236962:16777215}));o.add(v);let M=new xt(new rr(120,24,16),new He({color:15265013,fog:!1}));M.position.set(-3e3,2600,4200),o.add(M)}else{let v=new _r;v.scale.setScalar(2e4);let M=v.material.uniforms;M.turbidity.value=2+u*14,M.rayleigh.value=u>.7?.6:r.id==="golden"?2.4:1.4,M.mieCoefficient.value=.005+u*.02,M.mieDirectionalG.value=.8,M.sunPosition.value.copy(l),M.cloudCoverage&&(M.cloudCoverage.value=.2+u*.75,M.cloudDensity&&(M.cloudDensity.value=.4+u*.5));let w=v.material.clone();w.uniforms={...M,uSkyGain:{value:r.id==="golden"?.6:.38}},w.fragmentShader=`uniform float uSkyGain;
`+w.fragmentShader.replace("gl_FragColor = vec4( texColor, 1.0 );","gl_FragColor = vec4( texColor * uSkyGain, 1.0 );"),v.material=w,o.add(v),this.sky=v,d=u>.7?new Ut(9213340):r.id==="golden"?new Ut(14070927):r.id==="morning"?new Ut(12832211):new Ut(12110552)}this.fogColor=d;let f=u>.9?.0019:u>.7?.0011:this.night?9e-4:45e-5;o.fog=new ra(d,f);let p=r.id==="golden"?16761994:r.id==="morning"?16769732:16774374,x=this.sun=new Fa(this.night?10466559:p,this.night?.35:(r.id==="noon"?3.2:2.6)*(1-u*.6));if(x.position.copy(l.y>.05?l:new D(-.4,.8,.45)).multiplyScalar(400),x.castShadow=i.shadowMap.enabled&&!this.night,x.castShadow){x.shadow.mapSize.set(n.shadow,n.shadow);let v=n.shadow>=4096?110:85;Object.assign(x.shadow.camera,{left:-v,right:v,top:v,bottom:-v,near:10,far:900}),x.shadow.bias=-25e-5,x.shadow.normalBias=.035,x.shadow.radius=3}o.add(x,x.target);let m=this.hemi=new Ia(this.night?1713216:u>.7?12108492:12375807,this.night?658448:4016690,this.night?.35:.65+u*.5);o.add(m);let g=new fr(i),_=new Js;if(this.sky){let v=new _r;v.scale.setScalar(1e3),v.material.uniforms=this.sky.material.uniforms,_.add(v);let M=new xt(new Mi(900,32),new He({color:3949622}));M.rotation.x=-Math.PI/2,M.position.y=-5,_.add(M)}else{_.background=new Ut(659228);for(let v=0;v<10;v++){let M=new xt(new Ge(60,12),new He({color:16767392,side:Ue})),w=v/10*Math.PI*2;M.position.set(Math.cos(w)*200,60,Math.sin(w)*200),M.lookAt(0,0,0),_.add(M)}}if(this.envMap=g.fromScene(_,.02).texture,o.environment=this.envMap,o.environmentIntensity=this.night?.35:1,g.dispose(),this.lampLights=[],this.night||e.theme==="city")for(let v=0;v<6;v++){let M=new Na(16766624,this.night?320:0,40,1.7);o.add(M),this.lampLights.push(M)}if(this.composer=null,e.post!==!1){let v=i.getDrawingBufferSize(new st),M=new Ne(v.x,v.y,{type:We,samples:n.msaa}),w=this.composer=new kc(i,M);this.renderPass=new Hc(o,null),w.addPass(this.renderPass),n.bloom&&e.bloom!==!1&&(w.addPass(new _s(zy)),this.bloom=new yr(new st(v.x/2,v.y/2),this.night?.42:.2,.45,this.night?.82:1.6),w.addPass(this.bloom)),this.grade=new _s(By),this.grade.uniforms.uBlur.value=e.motionBlur?1:0;let b=r.id==="golden"?[1.05,.98,.9]:this.night?[.92,.96,1.08]:u>.7?[.96,.99,1.02]:[1,1,1];this.grade.uniforms.uTint.value.set(...b),w.addPass(this.grade),w.addPass(new Gc)}}resize(t,e,n){this.renderer.setSize(t,e,!1),this.composer&&this.composer.setSize(t,e),n.aspect=t/e,n.updateProjectionMatrix()}followShadow(t){if(!this.sun.castShadow)return;let e=this.sunDir.y>.05?this.sunDir:new D(-.4,.8,.45),n=this.sun.shadow.camera.right*2,i=n/this.sun.shadow.mapSize.x,r=Math.round(t.x/i)*i,a=Math.round(t.z/i)*i;this.sun.target.position.set(r,t.y,a),this.sun.position.set(r+e.x*400,t.y+e.y*400,a+e.z*400),this.sun.target.updateMatrixWorld()}placeLamps(t,e){if(!this.lampLights.length||!t||!t.length)return;let n=t.map(i=>[i.distanceToSquared(e),i]).sort((i,r)=>i[0]-r[0]);this.lampLights.forEach((i,r)=>{n[r]&&i.position.copy(n[r][1])})}render(t,e={}){if(this.composer){this.renderPass.camera=t;let n=this.grade.uniforms;n.uSpeed.value=e.speed||0,n.uTime.value=(n.uTime.value+.37)%100,n.uFlash.value=e.flash||0,this.composer.render()}else this.renderer.render(this.scene,t)}};function Wp(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<s.length;++d){let f=s[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Vp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);let p=Vp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Vp(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new ve(a,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let x=h.getComponent(d,p);o.setComponent(d+u,p,x)}}else a.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}function lo(s,t=new Set,{minCount:e=2}={}){s.updateMatrixWorld(!0);let n=new ae().copy(s.matrixWorld).invert(),i=new Map,r=l=>{if(!t.has(l)){if(l!==s&&l.isMesh&&!l.isInstancedMesh&&!l.isSkinnedMesh&&!Array.isArray(l.material)&&l.visible&&l.geometry&&!l.morphTargetInfluences){let c=l.geometry,h=Object.keys(c.attributes).sort().join(","),u=`${l.material.uuid}|${l.castShadow}|${l.receiveShadow}|${l.renderOrder}|${h}`;i.has(u)||i.set(u,[]),i.get(u).push(l)}for(let c of l.children.slice())r(c)}};r(s);let a=0;for(let l of i.values()){if(l.length<e)continue;let c=l.map(f=>{let p=f.geometry.clone();if(!p.index){let x=p.attributes.position.count;p.setIndex(Array.from({length:x},(m,g)=>g))}for(let x of Object.keys(p.attributes))p.attributes[x].isInterleavedBufferAttribute&&p.setAttribute(x,p.attributes[x].clone());return p.applyMatrix4(new ae().multiplyMatrices(n,f.matrixWorld)),p.morphAttributes={},p}),h=Wp(c,!1);if(c.forEach(f=>f.dispose()),!h)continue;let u=l[0],d=new xt(h,u.material);d.castShadow=u.castShadow,d.receiveShadow=u.receiveShadow,d.renderOrder=u.renderOrder,d.name="merged",s.add(d);for(let f of l)f.parent.remove(f);a+=l.length}let o=l=>{for(let c of l.children.slice())o(c),c.type==="Group"&&c.children.length===0&&!t.has(c)&&l.remove(c)};return o(s),a}var $u=(s,t,e)=>{let n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)};function Xp(s,t){let e=[],n=-1,i=0;for(;i<s&&t(i);)i++;if(i===s)return[[0,s]];for(let r=1;r<=s;r++){let a=(i+r)%s,o=r<s&&t(a);o&&n<0&&(n=r),!o&&n>=0&&(e.push([(i+n)%s,r-n]),n=-1)}return e}function Sr(s,t,e,n,i,{vScale:r=4,closed:a=!1}={}){let o=s.N,l=e+1,c=new Float32Array(l*(n+1)*3),h=new Float32Array(l*(n+1)*2),u=new Float32Array(l*(n+1)*3),d=0;for(let m=0;m<l;m++){let g=(t+m)%o;for(let _=0;_<=n;_++){let v=i(g,_/n,m);c[d*3]=s.px[g]+s.nx[g]*v.lat,c[d*3+1]=s.py[g]+(v.dy||0),c[d*3+2]=s.pz[g]+s.nz[g]*v.lat,h[d*2]=v.u??_/n,h[d*2+1]=(t+m)*s.ds/r;let M=v.shade??1;u[d*3]=u[d*3+1]=u[d*3+2]=M,d++}}let f=[];for(let m=0;m<e;m++)for(let g=0;g<n;g++){let _=m*(n+1)+g,v=_+1,M=_+n+1,w=M+1;f.push(_,v,M,v,w,M)}if(i.flat&&f.length){let m=_=>[c[_*3],c[_*3+1],c[_*3+2]],g=0;for(let _=0;_<f.length;_+=3*Math.max(1,Math.floor(f.length/300))){let v=m(f[_]),M=m(f[_+1]),w=m(f[_+2]),b=M[0]-v[0],y=M[2]-v[2],S=w[0]-v[0],P=w[2]-v[2];g+=y*S-b*P}if(g<0)for(let _=0;_<f.length;_+=3){let v=f[_+1];f[_+1]=f[_+2],f[_+2]=v}}let p=new fe;p.setAttribute("position",new ve(c,3)),p.setAttribute("uv",new ve(h,2)),p.setAttribute("color",new ve(u,3)),p.setIndex(f),p.computeVertexNormals();let x=p.getAttribute("normal");if(i.flat)for(let m=0;m<x.count;m++)x.getY(m)<0&&x.setXYZ(m,-x.getX(m),-x.getY(m),-x.getZ(m));return p}function Xi(s,t,e,n,i,r){return i.flat=!0,Sr(s,t,e,n,i,r)}function qp(s,t,e){let{theme:n,night:i,wet:r,quality:a}=e,o=a==="high"||a==="ultra",l=a==="ultra",c=t.N,h=t.halfW,u=t.ds,d=new Te;s.add(d);let f={root:d,marshals:[],lamps:[],startLights:null,update:null},p=t.bounds,x=n==="coast",m=n==="city",g=n==="forest",_=p.minX-140,v=(rt,lt)=>{let Pt=t.terrainHeight(rt,lt);if(x&&(Pt-=$u(_+80,_-160,rt)*14),m){let Lt=t.globalNearest(rt,lt,2);Pt=(Lt.i>=0?t.py[Lt.i]:0)-.08,lt<p.minZ-90&&(Pt-=$u(p.minZ-90,p.minZ-140,lt)*6)}return Pt},M=p.size+1600,w=l?360:o?280:180,b=new Ge(M,M,w,w);b.rotateX(-Math.PI/2),b.translate(p.cx,0,p.cz);let y=b.getAttribute("position"),S=new Float32Array(y.count*3);for(let rt=0;rt<y.count;rt++){let lt=y.getX(rt),Pt=y.getZ(rt),Lt=v(lt,Pt);y.setY(rt,Lt);let Ft=.82+Math.sin(lt*.013+Math.cos(Pt*.011)*2)*.1+Math.sin(lt*.051-Pt*.043)*.05,F=Ft,he=Ft,Vt=Ft;if(x&&Lt<.6&&lt<p.minX){let Jt=$u(.6,-1.2,Lt);F=Ft+Jt*.9,he=Ft+Jt*.55,Vt=Ft+Jt*.2}g&&(F*=.85,Vt*=.9),S[rt*3]=F,S[rt*3+1]=he,S[rt*3+2]=Vt}b.setAttribute("color",new ve(S,3)),b.computeVertexNormals();let P=m?qc():Cp(),C=M/(m?10:7),I=new Zt({map:P.map.clone(),normalMap:P.normalMap.clone(),roughnessMap:P.roughnessMap.clone(),vertexColors:!0,roughness:r?.7:1,color:m?7106678:16777215,normalScale:new st(.8,.8)});for(let rt of[I.map,I.normalMap,I.roughnessMap])rt.repeat.set(C,C),rt.needsUpdate=!0;let O=new xt(b,I);if(O.receiveShadow=!0,d.add(O),x||m){let rt=Bp();rt.repeat.set(60,60);let lt=new ei({color:m?727586:1922915,roughness:.06,metalness:.1,normalMap:rt,normalScale:new st(.35,.35),envMapIntensity:1.2,clearcoat:.5}),Pt=new xt(new Ge(M*2,M*2),lt);Pt.rotation.x=-Math.PI/2,Pt.position.set(p.cx,x?-2.2:-3.5,p.cz),d.add(Pt),f.water=rt}let H=Rp(),R=new Zt({map:H.map,normalMap:H.normalMap,roughnessMap:H.roughnessMap,vertexColors:!0,roughness:r?.32:1,metalness:0,envMapIntensity:r?1.6:.6,normalScale:new st(.9,.9),polygonOffset:!0,polygonOffsetFactor:-1}),L=new Float32Array(c);if(t.corners)for(let rt of t.corners)for(let lt=0;lt<60;lt++)L[t.wrap(rt.entry-lt)]=Math.max(L[t.wrap(rt.entry-lt)],1-lt/60);let z=Xi(t,0,c,10,(rt,lt)=>{let Pt=-h+lt*2*h,Lt=Pt-t.lineOff[rt],Ft=Math.exp(-(Lt*Lt)/1.6)*(.22+L[rt]*.18)+Math.exp(-((Math.abs(Pt)-h)**2)/.3)*.08;return{lat:Pt,u:Pt/4,shade:1-Ft}}),$=new xt(z,R);$.receiveShadow=!0,d.add($);let k=new Zt({color:15329764,roughness:r?.35:.65,polygonOffset:!0,polygonOffsetFactor:-3});for(let rt of[1,-1]){let lt=Xi(t,0,c,1,(Lt,Ft)=>({lat:rt*(h-.05-Ft*.22),dy:.003})),Pt=new xt(lt,k);Pt.receiveShadow=!0,d.add(Pt)}let q=Ip(),j=new Zt({map:q,roughness:r?.3:.55,polygonOffset:!0,polygonOffsetFactor:-2});for(let rt of[1,-1]){let lt=rt>0?t.kerbL:t.kerbR;for(let[Pt,Lt]of Xp(c,Ft=>lt[Ft])){let Ft=Xi(t,Pt,Lt,4,(he,Vt,Jt)=>{let dt=Math.min(1,Math.min(Jt,Lt-Jt)/2);return{lat:rt*(h+Vt*1.3),dy:.004+Math.sin(Vt*Math.PI*.9)*.05*dt,u:Vt}},{vScale:4}),F=new xt(Ft,j);F.receiveShadow=!0,F.castShadow=!1,d.add(F)}}let St=new Zt({map:H.map,normalMap:H.normalMap,color:12171700,roughness:r?.4:.95,polygonOffset:!0,polygonOffsetFactor:-1});for(let rt of[1,-1]){let lt=rt>0?t.kerbL:t.kerbR,Pt=rt>0?t.runL:t.runR,Lt=rt>0?t.barL:t.barR,Ft=Xi(t,0,c,2,(he,Vt)=>{let Jt=h+(lt[he]?1.3:0),dt=Pt[he]===be.RUNOFF?Math.max(Jt+.4,Lt[he]-.2):h+1.8;return{lat:rt*(Jt+Vt*(dt-Jt)),dy:-.004,u:Vt*(dt-Jt)/4}}),F=new xt(Ft,St);F.receiveShadow=!0,d.add(F)}let Nt=Pp(),K=new Zt({map:Nt.map,normalMap:Nt.normalMap,roughness:1,color:14273974,polygonOffset:!0,polygonOffsetFactor:-1});for(let rt of[1,-1]){let lt=rt>0?t.runL:t.runR,Pt=rt>0?t.barL:t.barR;for(let[Lt,Ft]of Xp(c,F=>lt[F]===be.GRAVEL)){let F=Xi(t,Lt,Ft,3,(Vt,Jt)=>{let dt=h+1.8,Me=Math.max(dt+1,Pt[Vt]-1.2);return{lat:rt*(dt+Jt*(Me-dt)),dy:-.02,u:Jt*(Me-dt)/4}}),he=new xt(F,K);he.receiveShadow=!0,d.add(he)}}let _t=Lp(),Ct=new Ge(t.width,1.2);Ct.rotateX(-Math.PI/2),_t.repeat.set(1,1);let Ot=new xt(Ct,new Zt({map:_t,roughness:.6,polygonOffset:!0,polygonOffsetFactor:-4})),ut=t.pointAt(0);Ot.position.set(ut.x,ut.y+.006,ut.z),Ot.rotation.y=ut.heading,Ot.receiveShadow=!0,d.add(Ot);for(let rt=0;rt<12;rt++){let lt=-10-rt*8,Pt=(rt%2===0?1:-1)*h*.38,Lt=Xi(t,t.wrap(Math.round(t.wrapS(lt+2.5)/u)),1,1,(Ft,F)=>({lat:Pt-1.1+F*2.2,dy:.005}));d.add(new xt(Lt,k))}let It=t.pit,xe=t.wrap(Math.round(t.wrapS(It.entry)/u)),Xt=Math.round((It.exit-It.entry)/u),ne=Xi(t,xe,Xt,3,(rt,lt,Pt)=>{let Lt=It.entry+Pt*u,Ft=Math.min(1,Math.min(Lt-It.entry,It.exit-Lt)/70),F=h+1.8+(Math.abs(It.offset)+3.5-h-1.8)*Ft;return{lat:-(h+1.8+lt*(F-h-1.8)),dy:-.003,u:lt*3}});d.add(new xt(ne,St));let jt=new Zt({map:qc().map,color:14146012,roughness:.85}),it=t.wrap(Math.round(t.wrapS(It.wallFrom)/u)),ht=Math.round((It.wallTo-It.wallFrom)/u),ft=Sr(t,it,ht,3,(rt,lt)=>{let Lt=[[-(h+4),-.1],[-(h+4),1.05],[-(h+4.45),1.05],[-(h+4.45),-.1]][Math.round(lt*3)];return{lat:Lt[0],dy:Lt[1],u:lt}}),pt=new xt(ft,jt);pt.castShadow=!0,pt.receiveShadow=!0,d.add(pt);let vt=new Zt({color:16765503,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-3});for(let rt=0;rt<12;rt++){let lt=It.boxStart+rt*It.boxGap,Pt=Xi(t,t.wrap(Math.round(t.wrapS(lt-2.5)/u)),3,1,(Lt,Ft)=>({lat:It.offset-1.4+Ft*.15,dy:.004}));d.add(new xt(Pt,vt))}return Hy(d,t,i),Gy(d,t,n,o),f.startLights=Vy(d,t),Wy(d,t),f.marshals=Xy(d,t),qy(d,t),m?Zy(d,t,v,o,i):Yy(d,t,v,g,a),(i||m)&&(f.lamps=$y(d,t,i)),m||Jy(d,t,g),f.update=rt=>{f.water&&(f.water.offset.x=rt*.004,f.water.offset.y=rt*.0025)},f.heightFn=v,lo(d),f}function ky(s,t,e,n=0){let i=s.pointAt(t,e);return{x:i.x,y:i.y+n,z:i.z,heading:i.heading}}function vs(s,t,e,n,i=0,r=0){let a=ky(t,e,n,i);return s.position.set(a.x,a.y,a.z),s.rotation.y=a.heading+r,s}function Hy(s,t,e){let n=t.halfW,i=t.pit,r=300,a=16,o=9,l=new Te,c=new Zt({color:15330286,roughness:.6,metalness:.1}),h=new ei({color:989732,roughness:.05,metalness:.3,envMapIntensity:1.5}),u=new Zt({color:1777444,emissive:16773852,emissiveIntensity:e?.9:.25,roughness:.8}),d=new xt(new ue(a,o,r),c);d.position.set(-a/2,o/2,0),d.castShadow=!0,d.receiveShadow=!0,l.add(d);let f=new xt(new ue(a*.9,3,r),h);f.position.set(-a*.45+.3,o+1.5,0),l.add(f);let p=new xt(new ue(a+4,.4,r+4),c);p.position.set(-a/2+1,o+3.2,0),p.castShadow=!0,l.add(p);for(let x=0;x<16;x++){let m=new xt(new Ge(14,5.5),u);m.position.set(.02,2.75,-r/2+10+x*18.5),m.rotation.y=Math.PI/2,l.add(m)}vs(l,t,(i.entry+i.exit)/2+10,-(n+16.5),-.05,0),s.add(l)}function Gy(s,t,e,n){let i=t.N,r=t.halfW,a=qc(),o=new Zt({color:12896719,metalness:.85,roughness:.35}),l=new Zt({map:a.map,normalMap:a.normalMap,color:e==="city"?14935008:13619924,roughness:.9}),c=zp();c.repeat.set(1,1);let h=new Zt({map:c,alphaTest:.4,transparent:!1,side:Ue,metalness:.6,roughness:.5});for(let u of[1,-1]){let d=u>0?t.barL:t.barR,f=x=>u*d[x]+u*.25;if(e==="city"){let x=Sr(t,0,i,3,(_,v)=>{let M=f(_),b=[[M-u*0,-.2],[M,1.1],[M+u*.45,1.1],[M+u*.45,-.2]][Math.round(v*3)];return{lat:b[0],dy:b[1],u:v}},{vScale:6}),m=new xt(x,l);m.castShadow=!0,m.receiveShadow=!0,s.add(m);let g=Sr(t,0,i,1,(_,v)=>({lat:f(_)+u*.2,dy:1.1+v*3.2,u:v*3.2/1.2}),{vScale:1.2});s.add(new xt(g,h))}else{for(let I of[.45,.75]){let O=Sr(t,0,i,1,(R,L)=>({lat:f(R),dy:I-.15+L*.3,u:L}),{vScale:4}),H=new xt(O,o);H.castShadow=!0,H.receiveShadow=!0,H.material.side=Ue,s.add(H)}let x=new vi(new ue(.12,1,.12),o,Math.ceil(i/2)),m=new ae,g=0;for(let I=0;I<i;I+=2){let O=f(I)+u*.15;m.makeTranslation(t.px[I]+t.nx[I]*O,t.py[I]+.4,t.pz[I]+t.nz[I]*O),x.setMatrixAt(g++,m)}x.count=g,x.castShadow=n,s.add(x);let _=u>0?t.runL:t.runR,v=new Mn(.33,.33,.26,12),M=new Zt({color:1579291,roughness:.9}),w=new Zt({color:15921904,roughness:.6}),b=i*3,y=new vi(v,M,b),S=0;for(let I=0;I<i;I++)if(!(_[I]!==be.GRAVEL||I%1))for(let O=0;O<3&&S<b;O++){let H=f(I)-u*.45;m.makeTranslation(t.px[I]+t.nx[I]*H,t.py[I]+.13+O*.26,t.pz[I]+t.nz[I]*H),y.setMatrixAt(S++,m)}y.count=S,y.castShadow=n,y.receiveShadow=!0,s.add(y);let P=Sr(t,0,i,1,(I,O)=>({lat:f(I)-u*.12,dy:_[I]===be.GRAVEL?.05+O*.75:0+O*.001,u:O}),{vScale:4}),C=new xt(P,w);C.material.side=Ue,s.add(C)}let p=new Ge(7.6,.95);for(let x of t.straights||[])for(let m=x.from+30;m<x.from+x.len-30;m+=9){let g=t.wrap(Math.round(t.wrapS(m)/t.ds));if(u<0&&t.pitWall[g])continue;let _=Math.floor(m/9)%Wc.length,v=new xt(p,new Zt({map:Yc(_),roughness:.55,emissive:16777215,emissiveMap:Yc(_),emissiveIntensity:.06})),M=u*(u>0?t.barL[g]:t.barR[g])-u*.05;vs(v,t,m,M,e==="city"?.55:.6,u>0?-Math.PI/2:Math.PI/2),s.add(v)}}}function Vy(s,t){let e=t.halfW,n=new Te,i=new Zt({color:2764598,metalness:.7,roughness:.4}),r=t.width+6;for(let h of[r/2,-r/2]){let u=new xt(new ue(.6,8,.6),i);u.position.set(h,4,0),u.castShadow=!0,n.add(u)}let a=new xt(new ue(r,1.4,.8),i);a.position.set(0,7.6,0),a.castShadow=!0,n.add(a);let o=new xt(new Ge(r-1,1.1),new Zt({map:Yc(4),roughness:.5}));o.position.set(0,7.6,-.42),o.rotation.y=Math.PI,n.add(o);let l=[],c=new Zt({color:723982,roughness:.6});for(let h=0;h<5;h++){let u=new xt(new ue(.7,1.6,.4),c),d=(h-2)*1;u.position.set(d,6.1,-.2),n.add(u);let f=new Zt({color:2228224,emissive:16718346,emissiveIntensity:0,roughness:.3});for(let p of[6.5,5.8]){let x=new xt(new Mi(.22,20),f);x.position.set(d,p,-.41),x.rotation.y=Math.PI,n.add(x)}l.push(f)}return vs(n,t,0,0,0,0),s.add(n),l}function Wy(s,t){let e=Op(),n=new Zt({map:e,roughness:.9}),i=new Zt({color:10134445,metalness:.4,roughness:.6}),r=new Zt({color:15922165,roughness:.5,metalness:.2});for(let a of[-130,-45,40,125]){let o=t.wrap(Math.round(t.wrapS(a)/t.ds)),l=t.barL[o]+5,c=new Te,h=70,u=10;for(let p=0;p<u;p++){let x=new xt(new ue(1.4,.7,h),n);x.position.set(p*1.2+.7,.35+p*.7,0),x.castShadow=!0,x.receiveShadow=!0,c.add(x)}let d=new xt(new ue(.4,u*.7+4,h),i);d.position.set(u*1.2+1,(u*.7+4)/2,0),d.castShadow=!0,c.add(d);let f=new xt(new ue(u*1.2+4,.25,h+2),r);f.position.set(u*1.2/2,u*.7+4,0),f.rotation.z=-.08,f.castShadow=!0,c.add(f);for(let p of[-h/2,0,h/2]){let x=new xt(new ue(.3,u*.7+4,.3),i);x.position.set(.2,(u*.7+4)/2,p),c.add(x)}vs(c,t,a,l,0,0),s.add(c)}}function Xy(s,t){let e=[],n=new Zt({color:15790316,roughness:.8}),i=t.length;for(let r=140;r<i-60;r+=260){let a=t.wrap(Math.round(r/t.ds)),o=t.curv[a]>0?-1:1,l=o>0?t.barL[a]:t.barR[a],c=new Te,h=new xt(new ue(1.6,2.2,1.6),n);h.position.y=1.1,h.castShadow=!0,c.add(h);let u=new Zt({color:1118481,emissive:65382,emissiveIntensity:0,roughness:.4}),d=new xt(new Ge(1.1,.7),u);d.position.set(-o*.81,1.6,0),d.rotation.y=-o*Math.PI/2,c.add(d),vs(c,t,r,o*(l+2.2),0,0),s.add(c),e.push({s:r,mat:u})}return e}function qy(s,t){let e=new Zt({color:7830400,metalness:.6,roughness:.5});for(let n of t.corners||[]){if(n.straightBefore<200)continue;let i=n.dir==="L"?-1:1;for(let r of[150,100,50]){let a=n.entryS-r,o=t.wrap(Math.round(t.wrapS(a)/t.ds)),l=i>0?t.barL[o]:t.barR[o],c=new Te,h=new xt(new Ge(.9,1.1),new Zt({map:Up(String(r)),roughness:.6}));h.position.y=1.25,h.rotation.y=Math.PI,c.add(h);let u=new xt(new ue(.08,.7,.08),e);u.position.y=.35,c.add(u),vs(c,t,a,i*Math.min(l-.6,t.halfW+4),0,0),s.add(c)}}}function Yy(s,t,e,n,i){let r=i==="ultra"?n?4200:1600:i==="high"?n?2800:1100:n?1300:500,a=t.bounds,o=new Mn(.16,.26,1,6);o.translate(0,.5,0);let l=n?new xa(1,1,9,3):new Aa(1,1);n&&l.translate(0,.5,0);let c=l.getAttribute("position");for(let S=0;S<c.count;S++){let P=1+Math.sin(S*12.9898)*.12;c.setXYZ(S,c.getX(S)*P,c.getY(S),c.getZ(S)*P)}l.computeVertexNormals();let h=new Zt({color:4863526,roughness:.95}),u=new Zt({color:16777215,roughness:.9,flatShading:!1}),d=new vi(o,h,r),f=new vi(l,u,r),p=new ae,x=new yn,m=new D,g=new D,_=new Ut,v=0,M=0,w=1234,b=()=>(w=w*16807%2147483647)/2147483647,y=a.size+900;for(;v<r&&M<r*8;){M++;let S=a.cx+(b()-.5)*y,P=a.cz+(b()-.5)*y,C=t.globalNearest(S,P,2),I=t.halfW+Math.max(t.barL[C.i]||20,t.barR[C.i]||20)+6;if(C.d<I||C.d<I+40&&b()<.3)continue;let O=e(S,P);if(O<.3&&S<a.minX)continue;let H=n?9+b()*12:5+b()*6,R=n?H*(.2+b()*.07):2+b()*1.6;x.setFromAxisAngle(new D(0,1,0),b()*6.28),g.set(S,O-.2,P),m.set(1,n?H*.35:H*.45,1),p.compose(g,x,m),d.setMatrixAt(v,p),n?(g.set(S,O+H*.2,P),m.set(R,H*.85,R)):(g.set(S,O+H*.45+R*.5,P),m.set(R,R*.85,R)),p.compose(g,x,m),f.setMatrixAt(v,p),_.setHSL(n?.3+b()*.05:.22+b()*.08,n?.35+b()*.2:.35+b()*.25,n?.14+b()*.07:.22+b()*.1),f.setColorAt(v,_),v++}d.count=f.count=v,d.castShadow=f.castShadow=i!=="low",f.receiveShadow=!0,s.add(d,f)}function Zy(s,t,e,n,i){let r=t.bounds,a=new ue(1,1,1);a.translate(0,.5,0);let o=[0,1,2].map(_=>{let v=Fp(_+3);return new Zt({map:v,emissiveMap:v,emissive:16777215,emissiveIntensity:i?1.3:.15,roughness:.6,metalness:.2})}),l=n?420:220,c=o.map(_=>new vi(a,_,l)),h=[0,0,0],u=new ae,d=new yn,f=new D,p=new D,x=99,m=()=>(x=x*16807%2147483647)/2147483647;for(let _=r.minX-500;_<r.maxX+500;_+=46)for(let v=r.minZ-400;v<r.maxZ+500;v+=46){if(v<r.minZ-110)continue;let M=_+(m()-.5)*12,w=v+(m()-.5)*12,b=t.globalNearest(M,w,2),y=t.halfW+Math.max(t.barL[b.i],t.barR[b.i])+22;if(b.d<y)continue;let S=Math.floor(m()*3);if(h[S]>=l)continue;let P=Math.min(1,b.d/300),C=10+m()*(20+P*70),I=18+m()*16,O=18+m()*16;d.setFromAxisAngle(new D(0,1,0),0),p.set(M,e(M,w)-.5,w),f.set(I,C,O),u.compose(p,d,f),c[S].setMatrixAt(h[S]++,u)}c.forEach((_,v)=>{_.count=h[v],_.castShadow=!0,_.receiveShadow=!0,s.add(_)});let g=new Zt({color:14240298,metalness:.5,roughness:.5});for(let _=r.minX;_<r.maxX;_+=160){let v=new Te;for(let w of[-5,5])for(let b of[-4,4]){let y=new xt(new ue(.8,30,.8),g);y.position.set(w,15,b),v.add(y)}let M=new xt(new ue(2,2,60),g);M.position.set(0,31,-14),v.add(M),v.position.set(_,-.5,r.minZ-125),s.add(v)}}function $y(s,t,e){let n=[],i=new Zt({color:3817286,metalness:.7,roughness:.4}),r=new Zt({color:16777215,emissive:16769712,emissiveIntensity:e?6:.3}),a=new He({map:Mr("rgba(255,214,150,0.55)","rgba(255,214,150,0)",128),transparent:!0,blending:Hn,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6}),o=new Mn(.1,.14,9,8);o.translate(0,4.5,0);let l=new ue(2.6,.12,.12),c=new ue(.9,.12,.4),h=new Ge(16,16);h.rotateX(-Math.PI/2);let u=t.length,d=0;for(let f=0;f<u;f+=42){let p=d++%2?1:-1,x=t.wrap(Math.round(f/t.ds)),m=p>0?t.barL[x]:t.barR[x],g=p*(Math.min(m,t.halfW+12)+.8),_=new Te;_.add(new xt(o,i));let v=new xt(l,i);v.position.set(-p*1.2,9,0),_.add(v);let M=new xt(c,r);M.position.set(-p*2.4,8.9,0),_.add(M),vs(_,t,f,g,0,0),s.add(_);let w=t.pointAt(f,g-p*3.5);if(e){let b=new xt(h,a);b.position.set(w.x,w.y+.03,w.z),b.renderOrder=2,s.add(b)}n.push(new D(w.x,w.y+8.5,w.z))}return n}function Jy(s,t,e){let n=t.bounds,i=new Zt({color:e?3097652:5925468,roughness:1,flatShading:!0}),r=n.size/2+1300,a=96,o=[];for(let h=0;h<a;h++){let u=h/a*Math.PI*2,d=(h+1)/a*Math.PI*2,f=60+Math.sin(u*5)*40+Math.sin(u*13+1)*25+(e?80:0),p=60+Math.sin(d*5)*40+Math.sin(d*13+1)*25+(e?80:0),x=[n.cx+Math.cos(u)*r,-20,n.cz+Math.sin(u)*r],m=[n.cx+Math.cos(d)*r,-20,n.cz+Math.sin(d)*r],g=[n.cx+Math.cos(u)*(r+300),f,n.cz+Math.sin(u)*(r+300)],_=[n.cx+Math.cos(d)*(r+300),p,n.cz+Math.sin(d)*(r+300)];o.push(...x,...g,...m,...m,...g,..._)}let l=new fe;l.setAttribute("position",new te(o,3)),l.computeVertexNormals();let c=new xt(l,i);c.material.side=Ue,s.add(c)}var Yp={gt:[[0,.86,.34,.74,.76,.8,0,0],[.04,.95,.22,.84,.87,.85,0,0],[.15,1,.13,.9,.93,.86,0,0],[.3,.99,.12,.9,.99,.62,0,0],[.4,.97,.12,.85,1.14,.55,1,0],[.52,.96,.12,.8,1.19,.55,1,1],[.6,.96,.12,.78,1.16,.56,1,1],[.73,.97,.12,.74,.86,.66,1,0],[.84,.98,.13,.7,.73,.8,0,0],[.95,.93,.15,.58,.6,.8,0,0],[1,.78,.2,.44,.46,.7,0,0]],proto:[[0,.9,.3,.8,.82,.85,0,0],[.05,.98,.16,.84,.86,.9,0,0],[.2,1,.1,.8,.84,.72,0,0],[.33,.88,.08,.66,.86,.34,0,0],[.44,.84,.08,.62,1,.3,1,0],[.54,.84,.08,.6,1.05,.32,1,1],[.63,.88,.08,.6,.99,.33,1,0],[.73,.96,.08,.62,.72,.36,1,0],[.84,1,.08,.64,.66,.82,0,0],[.95,.95,.1,.42,.44,.85,0,0],[1,.85,.12,.26,.27,.8,0,0]],super:[[0,.9,.3,.72,.74,.85,0,0],[.08,.98,.18,.82,.86,.88,0,0],[.22,1,.12,.84,.88,.84,0,0],[.35,.98,.12,.82,1,.58,1,0],[.47,.96,.12,.78,1.13,.54,1,1],[.58,.96,.12,.74,1.12,.55,1,1],[.7,.97,.12,.7,.82,.64,1,0],[.82,.98,.12,.64,.66,.8,0,0],[.93,.93,.13,.5,.52,.82,0,0],[1,.8,.16,.36,.37,.75,0,0]],rally:[[0,.92,.3,.9,.94,.85,0,0],[.04,.98,.22,.98,1.2,.8,1,0],[.12,1,.16,1,1.38,.78,1,1],[.5,1,.16,.98,1.4,.78,1,1],[.62,1,.16,.96,1.32,.78,1,0],[.73,1,.16,.93,.98,.8,1,0],[.86,1,.18,.9,.92,.84,0,0],[.96,.96,.2,.78,.8,.85,0,0],[1,.86,.24,.66,.68,.8,0,0]],ev:[[0,.9,.3,.86,.88,.85,0,0],[.06,.98,.2,.94,.98,.84,0,0],[.18,1,.16,.96,1.06,.74,1,0],[.38,1,.16,.92,1.25,.66,1,1],[.55,1,.16,.88,1.27,.66,1,1],[.66,1,.16,.85,1.18,.68,1,0],[.77,1,.16,.82,.86,.76,1,0],[.88,.99,.17,.78,.8,.84,0,0],[1,.86,.22,.58,.6,.78,0,0]]};function Ky(s,t){let e=0;for(;e<s.length-2&&s[e+1][0]<t;)e++;let n=s[e],i=s[e+1],r=Math.min(1,Math.max(0,(t-n[0])/(i[0]-n[0]))),a=r*r*(3-2*r),o=l=>n[l]+(i[l]-n[l])*a;return{w:o(1),ybC:o(2),belt:o(3),roof:o(4),cw:o(5),glass:n[6]&&i[6]&&r<1?1:r<.5?n[6]:i[6],roofPaint:r<.5?n[7]:i[7]}}function Qy(s,t,e,n,i){let r=i*i,a=r*i;return[0,1].map(o=>.5*(2*t[o]+(-s[o]+e[o])*i+(2*s[o]-5*t[o]+4*e[o]-n[o])*r+(-s[o]+3*t[o]-3*e[o]+n[o])*a))}var Ku=3;function jy(s,t){let e=s.w*t/2,n=e*.56,i=Math.max(s.ybO,s.ybC+.005),r=Math.max(i+.08,s.ybO+(s.belt-s.ybO)*.5),a=[[0,s.ybC],[n,s.ybC],[n,i],[e*.965,i]],o=[[e,i+.05],[e,r],[e*.975,s.belt-.04],[e*.9,s.belt],[s.cw*t/2,s.belt+(s.roof-s.belt)*.45],[s.cw*t/2*.78,s.roof-.015],[0,s.roof]],l=a.slice();for(let c=0;c<o.length-1;c++){let h=o[Math.max(0,c-1)],u=o[c],d=o[c+1],f=o[Math.min(o.length-1,c+2)];for(let p=0;p<Ku;p++)l.push(Qy(h,u,d,f,p/Ku))}return l.push(o[o.length-1]),l}function tM(s,t,e){if(s<=2)return 2;if(s===3)return 0;let n=Math.floor((s-4)/Ku),i=t.glass&&e.glass;return n>=3&&i?n===5&&t.roofPaint&&e.roofPaint?0:1:0}function eM(s,t){let e=Yp[s.style]||Yp.gt,n=s.dims.length,i=s.dims.width,r=s.dims.height,a=Math.max(...e.map(R=>R[4])),o=r/a,l=s.wheelbase*(1-s.frontWeight),c=s.wheelbase*s.frontWeight,h=(n-s.wheelbase)*.47,u=l+h,d=u-n,f=s.wheelRadius,p=f+.075,x=84,m=[];for(let R=0;R<=x;R++){let L=R/x,B=Ky(e,L);B.ybC*=1,B.belt*=o,B.roof*=o,B.z=d+L*n;let z=0;for(let $ of[l,-c]){let k=B.z-$;Math.abs(k)<p&&(z=Math.max(z,f+Math.sqrt(p*p-k*k)))}B.ybO=Math.max(B.ybC,z),B.belt<B.ybO+.12&&(B.belt=B.ybO+.12),B.roof<B.belt+.015&&(B.roof=B.belt+.015),B.t=L,m.push(B)}let g=m.map(R=>jy(R,i)),_=g[0].length,v=_*2-1,M=[],w=[];for(let R=0;R<=x;R++){let L=g[R],B=m[R].z;for(let z=0;z<v;z++){let $=z<_?L[z]:L[v-1-z],k=z<_?$[0]:-$[0];M.push(k,$[1],B),w.push(m[R].t,z/(v-1))}}let b=[[],[],[]];for(let R=0;R<x;R++)for(let L=0;L<v-1;L++){let B=L<_-1?L:v-2-L,z=tM(B,m[R],m[R+1]),$=R*v+L,k=$+1,q=$+v,j=q+1;L<_-1,b[z].push($,q,k,k,q,j)}let y=R=>{let L=m[R];return M.push(0,(L.ybC+L.roof)/2,L.z),w.push(L.t,.5),M.length/3-1},S=y(0),P=y(x);for(let R=0;R<v-1;R++){b[0].push(S,R+1,R);let L=x*v;b[0].push(P,L+R,L+R+1)}let C=new fe;C.setAttribute("position",new te(M,3)),C.setAttribute("uv",new te(w,2));let I=[],O=0;b.forEach((R,L)=>{I.push(...R),C.addGroup(O,R.length,L),O+=R.length}),C.setIndex(I),C.computeVertexNormals();let H=new xt(C,[t.paint,t.glass,t.dark]);return H.castShadow=!0,H.receiveShadow=!0,{mesh:H,sections:m,zF:u,zR:d,a:l,b:c,ys:o,sampleAt:R=>m[Math.round(Math.min(1,Math.max(0,R))*x)]}}function Dn(s,t,e,n,i,r,a,o,l=0){let c=new xt(new ue(s,t,e),n);return c.position.set(i,r,a),c.rotation.x=l,c.castShadow=!0,c.receiveShadow=!0,o.add(c),c}function Ju(s,t,e,n){let i=new ir;i.moveTo(0,0),i.bezierCurveTo(t*.1,e*1.2,t*.45,e*1.1,t,e*.15),i.lineTo(t,0),i.bezierCurveTo(t*.5,-e*.15,t*.15,-e*.5,0,0);let r=new Ea(i,{depth:s,bevelEnabled:!1,curveSegments:10});r.translate(-t*.5,0,-s/2),r.rotateY(-Math.PI/2),r.rotateY(Math.PI);let a=new xt(r,n);return a.castShadow=!0,a}function nM(s,t,e,n,i){let r=new Te,a=new Te;r.add(a);let o=s*.68,l=t/2,c=[],h=.05;c.push(new st(o,-l*.92));for(let y=0;y<=6;y++){let S=-Math.PI/2+y/6*(Math.PI/2);c.push(new st(s-h+Math.cos(S)*h,-l+h+Math.sin(S)*h))}for(let y=0;y<=6;y++){let S=y/6*(Math.PI/2);c.push(new st(s-h+Math.cos(S)*h,l-h+Math.sin(S)*h))}c.push(new st(o,l*.92));let u=new Ra(c,48);u.rotateZ(Math.PI/2);let d=new xt(u,n.tyre);d.castShadow=!0,d.receiveShadow=!0,a.add(d);let f=new xt(new Mn(o,o,t*.88,36,1,!0),n.rimInner);f.rotation.z=Math.PI/2,a.add(f);let p=e*l*.62,x=new Te;for(let y=0;y<10;y++){let S=new xt(new ue(.03,o*.92,.045),n.rim),P=y/10*Math.PI*2+(y%2?.12:-.12);S.position.set(p,Math.cos(P)*o*.48,Math.sin(P)*o*.48),S.rotation.x=-P,S.castShadow=!0,x.add(S)}a.add(x);let m=new xt(new Ca(o*.97,.018,8,40),n.rim);m.rotation.y=Math.PI/2,m.position.x=p+e*.02,a.add(m);let g=new xt(new Mn(o*.18,o*.2,.08,6),n.hub);g.rotation.z=Math.PI/2,g.position.x=p+e*.02,a.add(g);let _=new Zt({map:Mr("rgba(120,124,130,0.9)","rgba(60,62,66,0.95)",64),transparent:!0,opacity:0,roughness:.4,metalness:.8,depthWrite:!1}),v=new xt(new Mi(o*.97,32),_);v.rotation.y=e*Math.PI/2,v.position.x=p+e*.035,r.add(v);let M=new Zt({color:5593180,metalness:.9,roughness:.35,emissive:new Ut(16724736),emissiveIntensity:0}),w=new xt(new Mn(o*.82,o*.82,.032,32),M);w.rotation.z=Math.PI/2,w.position.x=-e*.02,a.add(w);let b=new xt(new ue(.07,.16,.12),n.caliper);return b.position.set(e*.03,o*.62,-o*.25),b.rotation.x=.4,r.add(b),{pivot:r,spin:a,spokes:x,blur:v,discMat:M,tyre:d}}function Qu(s,t,e,n={}){let i=new Te,r=new Te,a=new Te;i.add(r),r.add(a);let o=s.cgHeight;r.position.y=o,a.position.y=-o;let l=kp(t.body,t.accent,e,s.style),c={paint:new ei({map:l,metalness:.45,roughness:.3,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.25}),glass:new ei({color:658962,metalness:.2,roughness:.03,clearcoat:1,envMapIntensity:1.8}),dark:new Zt({color:921618,roughness:.75,metalness:.15}),carbon:new ei({map:Np(),roughness:.35,metalness:.35,clearcoat:.9,clearcoatRoughness:.1}),tyre:new Zt({color:1381911,roughness:.92,metalness:0}),rim:new Zt({color:s.style==="rally"?15263976:2763824,metalness:1,roughness:.28}),rimInner:new Zt({color:1710877,metalness:.8,roughness:.5,side:Ue}),hub:new Zt({color:13214247,metalness:1,roughness:.3}),caliper:new Zt({color:new Ut(t.accent).getHex()===1119256?16765503:t.accent,metalness:.3,roughness:.4}),head:new Zt({color:16777215,emissive:15397631,emissiveIntensity:.6,roughness:.1}),tail:new Zt({color:4194304,emissive:16718349,emissiveIntensity:1.2,roughness:.3}),rain:new Zt({color:3145728,emissive:16722448,emissiveIntensity:0,roughness:.3}),chrome:new Zt({color:12567753,metalness:1,roughness:.15})},h=eM(s,c);a.add(h.mesh);let u=s.dims.width,d=L=>h.sampleAt(L);Dn(u*.62,.02,s.dims.length*.86,c.dark,0,.09,(h.zF+h.zR)/2,a);let f=d(.985);Dn(u*.86,.025,.32,c.carbon,0,.075,h.zF-.14,a);for(let L of[-.45,-.15,.15,.45])Dn(.012,.16,.5,c.carbon,L*u*.9,.16,h.zR+.26,a,-.25);let p=d(.7);for(let L of[1,-1])Dn(.03,.03,.12,c.dark,L*(p.w*u/2+.02),p.belt+.05,p.z,a),Dn(.16,.07,.1,c.paint,L*(p.w*u/2+.11),p.belt+.09,p.z-.02,a);let x=d(s.style==="proto"?.94:.92),m={head:[],tail:[],rain:null};for(let L of[1,-1]){let B=Dn(s.style==="proto"?.2:.32,s.style==="proto"?.045:.06,.2,c.head,L*x.w*u/2*.66,x.belt-.02,x.z,a);B.rotation.x=-.35,B.castShadow=!1,m.head.push(B)}let g=d(.02),_=Dn(g.w*u*.92,.05,.04,c.tail,0,g.belt-.06,h.zR+.035,a);if(_.castShadow=!1,m.tail.push(_),s.style==="ev"){let L=Dn(x.w*u*.8,.025,.04,c.head,0,x.belt+.02,x.z+.08,a);L.castShadow=!1,m.head.push(L)}(s.style==="gt"||s.style==="proto")&&(m.rain=Dn(.08,.08,.03,c.rain,0,.32,h.zR+.02,a));let v=null,M=null,w=.05+(n.rearWing??6)*.022;if(s.style==="gt"||s.style==="proto"){let L=s.style==="proto"?u*.96:u*.86,B=s.style==="proto"?1.02:1.24,z=h.zR+(s.style==="proto"?.32:.28);v=new Te,v.position.set(0,B,z);let $=Ju(L,.34,.05,c.carbon);$.rotation.x=w,v.add($),M=new Te,M.position.set(0,.06,-.16);let k=Ju(L,.16,.025,c.carbon);M.add(k),M.rotation.x=w+.35,v.add(M);for(let q of[1,-1]){let j=new xt(new ue(.012,.34,.5),c.paint);j.position.set(q*L/2,-.02,-.02),j.castShadow=!0,v.add(j);let St=new xt(new ue(.02,B-d(.08).belt,.12),c.carbon);St.position.set(q*L*.22,-(B-d(.08).belt)/2,.06),St.castShadow=!0,v.add(St)}if(a.add(v),s.style==="proto"){let q=new xt(new ue(.02,.3,1.5),c.paint);q.position.set(0,d(.25).roof+.1,h.zR+1.15),q.castShadow=!0,a.add(q)}}else if(s.style==="super"){v=new Te;let L=d(.06);v.position.set(0,L.belt+.05,L.z);let B=Ju(u*.78,.26,.03,c.carbon);B.rotation.x=w*.6,v.add(B),a.add(v),M=v}else if(s.style==="rally"){let L=d(.06);Dn(u*.8,.04,.34,c.paint,0,L.roof+.05,L.z+.08,a,-.15);for(let B of[1,-1])for(let z of[h.a-.5,-h.b-.5])Dn(.3,.22,.01,c.dark,B*(s.trackR/2),.17,z,a)}else if(s.style==="ev"){let L=d(.03);Dn(u*.8,.02,.1,c.carbon,0,L.belt+.03,L.z+.06,a,-.2)}let b=[];if(s.engine.type!=="ev")for(let L of s.engine.cylinders>6?[1,-1]:[0]){let B=new xt(new Mn(.045,.05,.2,14,1,!0),c.chrome);B.rotation.x=Math.PI/2,B.position.set(L*.24,.3,h.zR+.02),a.add(B);let z=new ca(new Qs({map:Mr("rgba(255,220,140,1)","rgba(255,80,0,0)",64),color:16756832,blending:Hn,transparent:!0,depthWrite:!1,opacity:0}));z.position.set(L*.24,.3,h.zR-.18),z.scale.set(.35,.35,1),a.add(z),b.push(z)}let y=[],S=h.a,P=h.b,C=s.wheelRadius,I=[[s.trackF/2,S,!0],[-s.trackF/2,S,!0],[s.trackR/2,-P,!1],[-s.trackR/2,-P,!1]];for(let[L,B,z]of I){let k=nM(C,z?.29:.33,Math.sign(L),c,z);k.pivot.position.set(L,C,B),i.add(k.pivot),y.push(k)}let O=new xt(new Ge(u*1.35,s.dims.length*1.18),new He({map:Mr("rgba(0,0,0,0.78)","rgba(0,0,0,0)",128),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));O.rotation.x=-Math.PI/2,O.position.y=.025,O.position.z=(h.zF+h.zR)/2,O.renderOrder=1,i.add(O);let H=null;n.headlight&&(H=new Da(16054015,0,140,.45,.55,1.4),H.position.set(0,.7,h.zF-.3),H.target.position.set(0,0,h.zF+25),i.add(H,H.target)),lo(a,new Set([M].filter(Boolean)));for(let L of y)lo(L.spokes);return{root:i,body:r,wheels:y,mats:c,lights:m,exhaust:b,wing:v,flap:M,headlight:H,bounds:{zF:h.zF,zR:h.zR},flame:0,wingAngle:w,update(L,B={}){r.rotation.x=L.susp.pitch,r.rotation.z=-L.susp.roll,r.position.y=o+L.susp.heave+(L.susp.bump||0)*.008;for(let $=0;$<4;$++){let k=L.wheels[$],q=y[$];q.pivot.rotation.y=k.steer,q.spin.rotation.x=k.rot;let j=Math.abs(k.omega),St=Math.min(1,Math.max(0,(j-25)/40));q.blur.material.opacity=St*.85,q.spokes.visible=this.lod===0&&St<.95;let Nt=L.brakeTemp[$<2?0:1];q.discMat.emissiveIntensity=Math.max(0,(Nt-420)/320)*2.5}let z=L.controls.brake>.05;c.tail.emissiveIntensity=z?7:B.night?2.2:1.1,c.head.emissiveIntensity=B.night||B.wet?5:.5,m.rain&&(c.rain.emissiveIntensity=B.wet?Math.sin(performance.now()*.025)>0?8:.2:0),H&&(H.intensity=B.night?260:B.wet?60:0),M&&M!==v&&(M.rotation.x+=((L.drsOpen?w-.05:w+.35)-M.rotation.x)*.25),B.flame&&(this.flame=Math.max(this.flame,B.flame)),this.flame*=.86;for(let $ of b){$.material.opacity=Math.min(1,this.flame);let k=.25+this.flame*.45+Math.random()*.08;$.scale.set(k,k,1)}},lod:0,setDetail(L){if(L!==this.lod){this.lod=L;for(let B of y){for(let z of B.spin.children)z!==B.tyre&&(z.visible=L===0);B.blur.visible=L===0,B.pivot.traverse(z=>{z.isMesh&&(z.castShadow=L<2&&z===B.tyre)})}a.traverse(B=>{B.isMesh&&(B.castShadow=L<2)})}},dispose(){i.traverse(L=>{L.geometry&&L.geometry.dispose()}),l.dispose()}}}var $c=class{constructor(t,e=4e3){this.max=e,this.pos=new Float32Array(e*4*3),this.col=new Float32Array(e*4*4);let n=new Uint32Array(e*6);for(let r=0;r<e;r++){let a=r*4;n.set([a,a+2,a+1,a+1,a+2,a+3],r*6)}let i=new fe;i.setAttribute("position",new ve(this.pos,3).setUsage(wi)),i.setAttribute("color",new ve(this.col,4).setUsage(wi)),i.setIndex(new ve(n,1)),this.geo=i,this.mesh=new xt(i,new He({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,t.add(this.mesh),this.head=0,this.last=new Map}add(t,e,n,i,r,a,o,l=.3,c=[.03,.03,.035]){let h=this.last.get(t);if(o<.05){this.last.delete(t);return}let u=-a*l/2,d=r*l/2,f={x:e,y:n+.02,z:i,nx:u,nz:d,a:Math.min(.85,o)};if(h&&(e-h.x)**2+(i-h.z)**2>.16){if((e-h.x)**2+(i-h.z)**2<9){let p=this.head%this.max,x=p*4,m=this.pos,g=this.col,_=(v,M,w,b,y)=>{m[(x+v)*3]=M,m[(x+v)*3+1]=w,m[(x+v)*3+2]=b,g.set([c[0],c[1],c[2],y],(x+v)*4)};_(0,h.x-h.nx,h.y,h.z-h.nz,h.a),_(1,h.x+h.nx,h.y,h.z+h.nz,h.a),_(2,f.x-u,f.y,f.z-d,f.a),_(3,f.x+u,f.y,f.z+d,f.a),this.head++,this.dirty=!0}this.last.set(t,f)}else h||this.last.set(t,f)}flush(){this.dirty&&(this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.color.needsUpdate=!0,this.dirty=!1)}},iM=`
  attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
  varying float vAlpha; varying vec3 vColor; uniform float uScale;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.0);
    float dist = -mv.z;
    // fade puffs that drift into the lens instead of letting one sprite fill the screen
    vAlpha = aAlpha * smoothstep(1.2, 5.0, dist); vColor = aColor;
    gl_PointSize = min(aSize * uScale / max(0.1, dist), 700.0);
    gl_Position = projectionMatrix * mv; }`,sM=`
  uniform sampler2D uMap; varying float vAlpha; varying vec3 vColor;
  void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vColor, t.a * vAlpha); if (gl_FragColor.a < 0.01) discard; }`,rM=`
  varying float vAlpha; varying vec3 vColor;
  void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vColor * (1.0 + a), a * vAlpha); }`,br=class{constructor(t,e,n=!1){this.max=e,this.p=new Float32Array(e*3),this.v=new Float32Array(e*3),this.size=new Float32Array(e),this.alpha=new Float32Array(e),this.color=new Float32Array(e*3),this.life=new Float32Array(e),this.maxLife=new Float32Array(e),this.grow=new Float32Array(e),this.a0=new Float32Array(e);let i=new fe;i.setAttribute("position",new ve(this.p,3).setUsage(wi)),i.setAttribute("aSize",new ve(this.size,1).setUsage(wi)),i.setAttribute("aAlpha",new ve(this.alpha,1).setUsage(wi)),i.setAttribute("aColor",new ve(this.color,3).setUsage(wi)),this.geo=i;let r=new De({uniforms:{uMap:{value:Dp()},uScale:{value:600}},vertexShader:iM,fragmentShader:n?rM:sM,transparent:!0,depthWrite:!1,blending:n?Hn:ki});this.points=new da(i,r),this.points.frustumCulled=!1,this.points.renderOrder=5,t.add(this.points),this.head=0,this.drag=n?.6:1.6,this.gravity=n?-9.8:.6}emit(t,e,n,i,r,a,o,l,c,h,u,d,f=2){let p=this.head++%this.max;this.p.set([t,e,n],p*3),this.v.set([i,r,a],p*3),this.size[p]=o,this.life[p]=l,this.maxLife[p]=l,this.alpha[p]=c,this.a0[p]=c,this.grow[p]=f,this.color.set([h,u,d],p*3)}update(t,e){this.points.material.uniforms.uScale.value=e;let n=Math.exp(-this.drag*t);for(let r=0;r<this.max;r++){if(this.life[r]<=0){this.alpha[r]=0;continue}this.life[r]-=t;let a=Math.max(0,this.life[r]/this.maxLife[r]);this.v[r*3]*=n,this.v[r*3+1]=this.v[r*3+1]*n+this.gravity*t,this.v[r*3+2]*=n,this.p[r*3]+=this.v[r*3]*t,this.p[r*3+1]+=this.v[r*3+1]*t,this.p[r*3+2]+=this.v[r*3+2]*t,this.size[r]+=this.grow[r]*t,this.alpha[r]=this.a0[r]*a*Math.min(1,(1-a)*8)}let i=this.geo.attributes;i.position.needsUpdate=i.aSize.needsUpdate=i.aAlpha.needsUpdate=i.aColor.needsUpdate=!0}},Jc=class{constructor(t,e=6e3){this.count=e;let n=new Float32Array(e*6);this.seed=new Float32Array(e*3);for(let r=0;r<e;r++)this.seed[r*3]=Math.random(),this.seed[r*3+1]=Math.random(),this.seed[r*3+2]=Math.random();let i=new fe;i.setAttribute("position",new ve(n,3).setUsage(wi)),this.geo=i,this.pos=n,this.lines=new ua(i,new er({color:11188164,transparent:!0,opacity:.45,depthWrite:!1})),this.lines.frustumCulled=!1,t.add(this.lines),this.t=0}update(t,e,n){this.t+=t;let i=60,r=40,a=this.pos,o=this.seed;for(let l=0;l<this.count;l++){let c=(o[l*3+1]*r+this.t*(22+o[l*3+2]*6))%r,h=e.x+(((o[l*3]*997+0)*i*2-e.x)%(i*2)+i*2)%(i*2)-i,u=e.z+((o[l*3+2]*991*i*2-e.z)%(i*2)+i*2)%(i*2)-i,d=e.y+r/2-c,f=-n.x*.025,p=-n.z*.025;a[l*6]=h,a[l*6+1]=d,a[l*6+2]=u,a[l*6+3]=h+f,a[l*6+4]=d-.7,a[l*6+5]=u+p}this.geo.attributes.position.needsUpdate=!0}};var Kc=(s,t,e)=>s<t?t:s>e?e:s,co=(s,t,e,n,i)=>t>s?Math.min(t,s+e*i):Math.max(t,s-n*i),Qc=class{constructor(t){this.settings=t,this.keys=new Set,this.raw={throttle:0,brake:0,steer:0,handbrake:0},this.analog=!1,this.handlers={},this.padPrev=[],this.lookBack=!1,window.addEventListener("keydown",e=>{let n=e.code;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(n)&&e.preventDefault(),e.repeat||this.action(n),this.keys.add(n),this.analog=!1}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("blur",()=>this.keys.clear())}on(t,e){this.handlers[t]=e}emit(t){this.handlers[t]&&this.handlers[t]()}action(t){let e={KeyE:"shiftUp",ShiftRight:"shiftUp",KeyQ:"shiftDown",ControlRight:"shiftDown",ShiftLeft:"shiftUp",ControlLeft:"shiftDown",KeyC:"camera",Escape:"pause",KeyP:"pit",KeyR:"reset",KeyF:"drs",KeyM:"mute",Tab:"tower",KeyH:"help",KeyV:"camera"};e[t]&&this.emit(e[t])}has(...t){return t.some(e=>this.keys.has(e))}update(t,e){let n=this.settings,i=navigator.getGamepads?navigator.getGamepads():[],r=i&&Array.from(i).find(h=>h&&h.connected),a=0,o=0,l=0,c=0;if(r){let h=n.deadzone??.08,u=r.axes[0]||0;u=Math.abs(u)<h?0:Math.sign(u)*(Math.abs(u)-h)/(1-h);let d=r.buttons[7]?r.buttons[7].value:0,f=r.buttons[6]?r.buttons[6].value:0;(Math.abs(u)>0||d>.02||f>.02)&&(this.analog=!0),this.analog&&(l=-Math.sign(u)*Math.pow(Math.abs(u),1.6)*(n.sensitivity||1),a=d,o=f,c=r.buttons[1]?.pressed?1:0);let p=(x,m)=>{let g=!!r.buttons[x]?.pressed;g&&!this.padPrev[x]&&this.emit(m),this.padPrev[x]=g};p(5,"shiftUp"),p(4,"shiftDown"),p(3,"camera"),p(9,"pause"),p(8,"reset"),p(2,"drs"),p(0,"pit"),this.lookBack=!!r.buttons[10]?.pressed}if(!this.analog){let h=this.has("KeyW","ArrowUp"),u=this.has("KeyS","ArrowDown"),d=this.has("KeyA","ArrowLeft"),f=this.has("KeyD","ArrowRight"),p=this.raw;a=co(p.throttle,h?1:0,4.5,9,t),o=co(p.brake,u?1:0,6,10,t);let x=(d?1:0)-(f?1:0),m=Kc(3.4-e*.035,1.3,3.4)*(n.sensitivity||1),g=4.2;l=x===0?co(p.steer,0,g,g,t):Math.sign(x)!==Math.sign(p.steer)&&p.steer!==0?co(p.steer,x,g+m,g+m,t):co(p.steer,x,m,m,t),c=this.has("Space")?1:0,this.lookBack=this.has("KeyB")}return this.raw={throttle:a,brake:o,steer:l,handbrake:c},this.raw}};function Zp(s,t,e,n,i){let r=s.controls,a=s.p,o=s.speed,l=t.steer;if(n.steeringAid){let u=a.compound.mu*a.gripScale*9.81*(1+.6125*s.clA*o*o/(s.mass*9.81)),d=Math.atan(a.wb*u*1.05/Math.max(o*o,1)),f=Kc((d+.04)/a.steerLock,.1,1);if(l*=o>8?f:1,o>6){let p=Math.atan2(s.v,Math.abs(s.u));l+=Kc(p*.9/a.steerLock,-.6,.6)*(1-Math.min(1,Math.abs(t.steer))*.4)}}r.steer=Kc(l,-1,1);let c=n.autoGears;s.gear===-1?(r.throttle=t.brake,r.brake=t.throttle,t.throttle>.3&&o<1.5&&(s.gear=1)):(r.throttle=t.throttle,r.brake=t.brake,c&&o<.8&&t.brake>.6&&t.throttle<.05?(i.reverseHold=(i.reverseHold||0)+e,i.reverseHold>.6&&(s.gear=-1,s.shiftTimer=0,i.reverseHold=0)):i.reverseHold=0),r.handbrake=t.handbrake,c&&s.gear!==-1&&s.autoGearbox(e),!s.drsAvailable||r.brake>.05?s.drsOpen=!1:n.autoDrs&&r.throttle>.8&&(s.drsOpen=!0)}var jc=["chase","far","bonnet","cockpit","tv"],aM={chase:"Chase",far:"Far chase",bonnet:"Bonnet",cockpit:"Cockpit",tv:"TV"},Ai=(s,t,e,n)=>s+(t-s)*(1-Math.exp(-e*n));function $p(s,t,e,n){let i=t-s;for(;i>Math.PI;)i-=2*Math.PI;for(;i<-Math.PI;)i+=2*Math.PI;return s+i*(1-Math.exp(-e*n))}var th=class{constructor(t,e){this.track=t,this.settings=e,this.camera=new Qe(e.fov||62,1,.08,24e3),this.mode=jc.includes(e.camera)?e.camera:"chase",this.pos=new D,this.look=new D,this.yaw=0,this.init=!1,this.shakeT=0,this.tv=[];for(let n=0;n<t.length;n+=170){let i=t.wrap(Math.round(n/t.ds)),r=t.curv[i]>0?-1:1,a=r>0?t.barL[i]:t.barR[i],o=t.pointAt(n,r*(a+6));this.tv.push({s:n,pos:new D(o.x,o.y+4.5+Math.random()*3,o.z)})}}get name(){return aM[this.mode]}next(){return this.mode=jc[(jc.indexOf(this.mode)+1)%jc.length],this.init=!1,this.mode}update(t,e,n,i,r={}){let a=this.camera,o=Math.sin(n.yaw),l=Math.cos(n.yaw),c=e.speed,h=r.lookBack?Math.PI:0,u=this.settings.fov||62,d=(this.settings.shake??.6)*(Math.min(1,c/80)*.02+Math.abs(e.susp.bump)*.05);this.shakeT+=t*30;let f=p=>Math.sin(this.shakeT*(1.3+p)+p*7)*d;if(this.mode==="chase"||this.mode==="far"){let p=this.mode==="far",x=p?9.5:6.2,m=p?3:2,g=c>3?Math.atan2(e.vx,e.vz):n.yaw,_=$p(n.yaw,g,1,1)*.35+n.yaw*.65;this.init||(this.yaw=n.yaw,this.init=!0,this.pos.set(n.x-o*x,n.y+m,n.z-l*x)),this.yaw=$p(this.yaw,_+h,7.5,t);let v=x+Math.min(1.2,c*.012),M=new D(n.x-Math.sin(this.yaw)*v,n.y+m+e.susp.heave,n.z-Math.cos(this.yaw)*v);this.pos.x=Ai(this.pos.x,M.x,18,t),this.pos.z=Ai(this.pos.z,M.z,18,t),this.pos.y=Ai(this.pos.y,M.y,6,t);let w=(r.groundAt?r.groundAt(this.pos.x,this.pos.z):n.y)+.6;this.pos.y<w&&(this.pos.y=w),this.look.set(n.x+Math.sin(this.yaw)*4,n.y+.9,n.z+Math.cos(this.yaw)*4),a.position.copy(this.pos),a.position.y+=f(1),a.position.x+=f(2)*.5,a.lookAt(this.look),a.fov=Ai(a.fov,u+Math.min(14,c*.11),3,t)}else if(this.mode==="bonnet"||this.mode==="cockpit"){let p=this.mode==="cockpit",x=p?new D(.36,1.02*(e.car.dims.height/1.2),-.25):new D(0,e.car.dims.height*.82,i.bounds.zF-1.2);p&&(x.x+=-e.gLat*.035,x.z+=-e.gLong*.03,x.y+=-Math.abs(e.gLong)*.01),i.body.updateMatrixWorld();let m=x.clone().applyMatrix4(i.body.children[0].matrixWorld);a.position.copy(m);let g=new D(x.x*.2,x.y-(p?.25:.4),x.z+30*(h?-1:1)).applyMatrix4(i.body.children[0].matrixWorld);a.lookAt(g),a.position.y+=f(3)*.6,a.fov=Ai(a.fov,(p?u+6:u)+Math.min(8,c*.06),3,t)}else{let p=e.q.s,x=this.tv[0],m=1/0;for(let _ of this.tv){let v=_.s-p,M=this.track.length;v<-M/2&&(v+=M),v>M/2&&(v-=M);let w=v>-60&&v<120?Math.abs(v-30):1e9;w<m&&(m=w,x=_)}this.tvCam!==x&&(this.tvCam=x,a.position.copy(x.pos)),this.look.set(Ai(this.look.x,n.x,10,t),Ai(this.look.y,n.y+.6,10,t),Ai(this.look.z,n.z,10,t)),this.init||(this.look.set(n.x,n.y,n.z),this.init=!0),a.lookAt(this.look);let g=a.position.distanceTo(this.look);a.fov=Ai(a.fov,Ei.clamp(2*Math.atan(7/g)*180/Math.PI,8,60),4,t)}a.updateProjectionMatrix()}};var eh=class{constructor(t){this.settings=t,this.ctx=null,this.muted=!1}start(t){if(this.ctx){this.ctx.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let n=this.ctx=new e;this.master=n.createGain(),this.master.gain.value=this.settings.volume??.8;let i=n.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=4,this.master.connect(i),i.connect(n.destination),this.noise=this.makeNoise(),this.engine=this.makeEngine(t,this.settings.engineVolume??.9),this.rival=this.makeEngine(t,0),this.squeal=this.noiseVoice("bandpass",950,9,0),this.squeal2=this.noiseVoice("bandpass",1500,12,0),this.wind=this.noiseVoice("lowpass",500,.7,0),this.gravel=this.noiseVoice("lowpass",1400,.8,0);let r=n.createOscillator();r.type="square",r.frequency.value=38;let a=n.createBiquadFilter();a.type="lowpass",a.frequency.value=160,this.kerbGain=n.createGain(),this.kerbGain.gain.value=0,r.connect(a),a.connect(this.kerbGain),this.kerbGain.connect(this.master),r.start(),this.kerbOsc=r}makeNoise(){let t=this.ctx,e=t.sampleRate*2,n=t.createBuffer(1,e,t.sampleRate),i=n.getChannelData(0);for(let r=0;r<e;r++)i[r]=Math.random()*2-1;return n}noiseVoice(t,e,n,i){let r=this.ctx,a=r.createBufferSource();a.buffer=this.noise,a.loop=!0;let o=r.createBiquadFilter();o.type=t,o.frequency.value=e,o.Q.value=n;let l=r.createGain();return l.gain.value=i,a.connect(o),o.connect(l),l.connect(this.master),a.start(),{src:a,f:o,g:l}}makeEngine(t,e){let n=this.ctx,i=t.engine.type==="ev",r=n.createGain();r.gain.value=0;let a=n.createStereoPanner?n.createStereoPanner():null,o=n.createBiquadFilter();o.type="lowpass",o.frequency.value=1200,o.Q.value=.8;let l=n.createWaveShaper(),c=new Float32Array(1024);for(let x=0;x<1024;x++){let m=x/512-1;c[x]=Math.tanh(m*(i?1.2:2.6))}l.curve=c;let h=[],u=i?[["sine",1,.5],["triangle",2,.18],["sine",3.01,.08]]:[["sawtooth",1,.45],["square",.5,.35],["sawtooth",2.003,.18],["triangle",4.01,.08]];for(let[x,m,g]of u){let _=n.createOscillator();_.type=x;let v=n.createGain();v.gain.value=g,_.connect(v),v.connect(l),_.start(),h.push({o:_,mult:m})}let d=n.createBufferSource();d.buffer=this.noise,d.loop=!0;let f=n.createBiquadFilter();f.type="bandpass",f.frequency.value=600,f.Q.value=1.2;let p=n.createGain();return p.gain.value=0,d.connect(f),f.connect(p),p.connect(o),d.start(),l.connect(o),o.connect(r),a?(r.connect(a),a.connect(this.master)):r.connect(this.master),{out:r,lp:o,oscs:h,ng:p,nf:f,pan:a,vol:e,ev:i,cyl:t.engine.cylinders||6}}setEngine(t,e,n,i,r){let a=this.ctx.currentTime,o=t.ev?Math.max(20,e/60*3.2):Math.max(25,e/60*(t.cyl/2)*.5);for(let{o:c,mult:h}of t.oscs)c.frequency.setTargetAtTime(o*h,a,.012);t.lp.frequency.setTargetAtTime((t.ev?900:500)+n*(t.ev?2600:4200)+e*.12,a,.04),t.ng.gain.setTargetAtTime(t.ev?.02:.05+n*.25,a,.05),t.nf.frequency.setTargetAtTime(300+e*.18,a,.05);let l=i&&Math.random()<.5?.35:1;t.out.gain.setTargetAtTime(r*(.35+n*.65)*l,a,.03)}update(t,e,n,i){if(!this.ctx||this.ctx.state!=="running")return;let r=e,a=this.ctx.currentTime,o=this.muted?0:1;this.master.gain.setTargetAtTime((this.settings.volume??.8)*o,a,.05),this.setEngine(this.engine,r.rpm,r.controls.throttle,r.limiter>0,(this.settings.engineVolume??.9)*.5);let l=0,c=0,h=0;for(let f of r.wheels){let p=Math.max(0,f.slip-.85)*Math.min(1,f.fz/3e3);l=Math.max(l,p),f.surface===1&&(c+=.25),(f.surface===3||f.surface===2)&&(h+=.25)}let u=this.settings.sfxVolume??.8,d=Math.min(.5,l*.6)*(r.speed>3?1:0)*u;if(this.squeal.g.gain.setTargetAtTime(d,a,.04),this.squeal2.g.gain.setTargetAtTime(d*.35,a,.04),this.squeal.f.frequency.setTargetAtTime(800+l*300,a,.05),this.wind.g.gain.setTargetAtTime(Math.min(.35,r.speed*r.speed*4e-5)*u,a,.1),this.wind.f.frequency.setTargetAtTime(300+r.speed*8,a,.1),this.kerbGain.gain.setTargetAtTime(c*Math.min(1,r.speed/15)*.25*u,a,.03),this.kerbOsc.frequency.setTargetAtTime(20+r.speed*.9,a,.05),this.gravel.g.gain.setTargetAtTime(h*Math.min(1,r.speed/10)*.4*u,a,.05),n){let f=n.x-i.x,p=n.z-i.z,x=Math.hypot(f,p),m=Math.max(0,1-x/90)**2*.35*(this.settings.engineVolume??.9);this.setEngine(this.rival,n.rpm,n.controls.throttle,n.limiter>0,m),this.rival.pan&&this.rival.pan.pan.setTargetAtTime(Math.max(-1,Math.min(1,(f*Math.cos(i.yaw)-p*Math.sin(i.yaw))/Math.max(x,1))),a,.05)}else this.rival.out.gain.setTargetAtTime(0,a,.1)}oneShot(t,e=1){if(!this.ctx||this.muted)return;let n=this.ctx,i=n.currentTime,r=this.settings.sfxVolume??.8;if(t==="beep"||t==="go"){let c=n.createOscillator(),h=n.createGain();c.type="sine",c.frequency.value=t==="go"?1320:880,h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(.25*r,i+.01),h.gain.exponentialRampToValueAtTime(1e-4,i+(t==="go"?.6:.25)),c.connect(h),h.connect(this.master),c.start(i),c.stop(i+.7);return}let a=n.createBufferSource();a.buffer=this.noise;let o=n.createBiquadFilter(),l=n.createGain();t==="impact"?(o.type="lowpass",o.frequency.value=500+e*40,l.gain.setValueAtTime(Math.min(1,.15+e*.05)*r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.35)):t==="pop"?(o.type="bandpass",o.frequency.value=180+Math.random()*120,o.Q.value=2,l.gain.setValueAtTime(.35*r*e,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.08)):t==="shift"&&(o.type="highpass",o.frequency.value=1800,l.gain.setValueAtTime(.05*r,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.05)),a.connect(o),o.connect(l),l.connect(this.master),a.start(i,Math.random()),a.stop(i+.5)}toggleMute(){return this.muted=!this.muted,this.muted}suspend(){this.ctx&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.resume()}};var Ri=(s,t)=>s.querySelector(t);function ce(s,t){s._t!==t&&(s._t=t,s.textContent=t)}function je(s,t){s._c!==t&&(s._c=t,s.className=t)}function oM(s,t,e){let n=s-t;return n<-e*2?"#3a7bff":n<-e?"#38c6ff":n<=e?"#38e07b":n<=e*2?"#ffb02e":"#ff3b2f"}var nh=class{constructor(t,e,n){this.root=t,this.race=e,this.track=e.track,this.settings=n,this.t=0,this.slow=0,t.innerHTML=`
      <div class="hud-tower" id="tower"><div class="tower-head"><span id="lapLabel">LAP</span><b id="lapCount">1/5</b></div><ol id="towerList"></ol></div>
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
      <div id="fps" class="fps"></div>`,this.el={};for(let o of["lapCount","lapLabel","towerList","lapTime","delta","s0","s1","s2","lastLap","bestLap","flag","feed","startLights","banner","hint","compound","aDf","aBal","aBalT","aRide","aDrag","aTow","gLat","gLong","shift","speed","unit","gear","rpmFill","rpmRed","rpm","drs","abs","tc","pitLim","fuel","bb","camName","pen","dmg","fps","posBig"])this.el[o]=Ri(t,"#"+o);for(let o=0;o<4;o++)this.el["tf"+o]=Ri(t,"#tf"+o),this.el["tt"+o]=Ri(t,"#tt"+o),this.el["tw"+o]=Ri(t,"#tw"+o);this.el.bt0=Ri(t,"#bt0"),this.el.bt1=Ri(t,"#bt1"),this.shiftLeds=Array.from(this.el.shift.children),this.lightCols=Array.from(this.el.startLights.children),this.map=Ri(t,"#minimap"),this.g=Ri(t,"#gcanvas"),this.gTrail=[],this.msgSeen=0,this.bannerT=0,this.buildMap();let i=e.player.vehicle,r=i.p.engine.redline,a=i.p.engine.limiter;this.el.rpmRed.style.left=r/(a+300)*100+"%",ce(this.el.unit,n.units==="mph"?"MPH":"KM/H"),this.towerRows=[],e.timeTrial&&Ri(t,"#tower").classList.add("hidden")}buildMap(){let t=this.track,e=this.map,n=e.width,i=t.bounds,r=14,a=(n-r*2)/i.size;this.mx=u=>r+(i.cx-u)*a+(n-r*2)/2,this.mz=u=>r+(i.cz-u)*a+(n-r*2)/2;let o=document.createElement("canvas");o.width=n,o.height=n;let l=o.getContext("2d");l.lineJoin="round",l.lineCap="round";let c=u=>{l.beginPath();for(let d=0;d<=t.N;d+=2){let f=d%t.N,p=t.px[f]+t.nx[f]*u,x=t.pz[f]+t.nz[f]*u;d===0?l.moveTo(this.mx(p),this.mz(x)):l.lineTo(this.mx(p),this.mz(x))}l.closePath()};l.strokeStyle="rgba(0,0,0,0.55)",l.lineWidth=9,c(0),l.stroke(),l.strokeStyle="rgba(235,240,245,0.85)",l.lineWidth=4.5,c(0),l.stroke(),l.strokeStyle="#2ee6c5",l.lineWidth=4.5;for(let u of t.drsZones){l.beginPath();let d=Math.round(u.start/t.ds),f=Math.round((u.end-u.start+t.length)%t.length/t.ds);for(let p=0;p<=f;p+=2){let x=t.wrap(d+p),m=this.mx(t.px[x]),g=this.mz(t.pz[x]);p?l.lineTo(m,g):l.moveTo(m,g)}l.stroke()}let h=0;l.strokeStyle="#fff",l.lineWidth=2,l.beginPath(),l.moveTo(this.mx(t.px[h]+t.nx[h]*14),this.mz(t.pz[h]+t.nz[h]*14)),l.lineTo(this.mx(t.px[h]-t.nx[h]*14),this.mz(t.pz[h]-t.nz[h]*14)),l.stroke(),this.mapBg=o}drawMap(){let t=this.map,e=t.getContext("2d"),n=this.race,i=this.track;e.clearRect(0,0,t.width,t.height),e.drawImage(this.mapBg,0,0);for(let l=0;l<3;l++){if(n.sectorYellow[l]<=0)continue;e.strokeStyle="#ffd23f",e.lineWidth=4.5,e.beginPath();let c=Math.round(i.sectors[l]/i.ds),h=Math.round((l<2?i.sectors[l+1]:i.length)/i.ds);for(let u=c;u<=h;u+=2){let d=i.wrap(u),f=this.mx(i.px[d]),p=this.mz(i.pz[d]);u===c?e.moveTo(f,p):e.lineTo(f,p)}e.stroke()}for(let l of n.entries){if(l.isPlayer)continue;let c=l.vehicle;e.fillStyle=l.color,e.strokeStyle="rgba(0,0,0,0.8)",e.lineWidth=1.5,e.beginPath(),e.arc(this.mx(c.x),this.mz(c.z),3.6,0,Math.PI*2),e.fill(),e.stroke()}let r=n.player.vehicle,a=this.mx(r.x),o=this.mz(r.z);e.save(),e.translate(a,o),e.rotate(-r.yaw),e.fillStyle="#ff3b2f",e.strokeStyle="#fff",e.lineWidth=1.5,e.beginPath(),e.moveTo(0,-7),e.lineTo(5,5),e.lineTo(-5,5),e.closePath(),e.fill(),e.stroke(),e.restore()}drawG(t){let e=this.g,n=e.getContext("2d"),i=e.width,r=i/2-6;n.clearRect(0,0,i,i),n.strokeStyle="rgba(255,255,255,0.12)",n.lineWidth=1;for(let l of[1,2,3])n.beginPath(),n.arc(i/2,i/2,r*l/3,0,Math.PI*2),n.stroke();n.beginPath(),n.moveTo(i/2,4),n.lineTo(i/2,i-4),n.moveTo(4,i/2),n.lineTo(i-4,i/2),n.stroke();let a=i/2+Math.max(-3,Math.min(3,t.gLat))/3*r,o=i/2+Math.max(-3,Math.min(3,t.gLong))/3*r;this.gTrail.push([a,o]),this.gTrail.length>40&&this.gTrail.shift(),n.strokeStyle="rgba(46,230,197,0.35)",n.lineWidth=2,n.beginPath(),this.gTrail.forEach(([l,c],h)=>h?n.lineTo(l,c):n.moveTo(l,c)),n.stroke(),n.fillStyle="#2ee6c5",n.beginPath(),n.arc(a,o,5,0,Math.PI*2),n.fill()}delta(t){let e=t.bestTelemetry;if(!e||e.length<3)return null;let n=t.dist-(t.nextLine-this.track.length);if(n<0)return null;let i=Math.min(e.length-2,Math.max(0,Math.floor(n/10)));for(;i>0&&e[i][0]>n;)i--;for(;i<e.length-2&&e[i+1][0]<=n;)i++;let r=e[i],a=e[i+1],o=Math.max(0,Math.min(1,(n-r[0])/Math.max(1,a[0]-r[0]))),l=r[4]+(a[4]-r[4])*o;return this.race.time-t.lapStart-l}showBanner(t,e="",n=2.2){this.el.banner.innerHTML=t,je(this.el.banner,"banner show "+e),this.bannerT=n}update(t,e={}){let n=this.race,i=n.player,r=i.vehicle,a=this.settings;this.t+=t;let o=Math.round(Sp(r.speed,a.units));ce(this.el.speed,String(o));let l=r.shiftTimer>0?r.targetGear:r.gear;ce(this.el.gear,l===-1?"R":l===0?"N":String(l));let c=r.p.engine,h=c.limiter+300;this.el.rpmFill.style.transform=`scaleX(${Math.min(1,r.rpm/h).toFixed(3)})`;let u=c.redline*(r.p.ev?.9:.8),d=(r.rpm-u)/(c.redline-u),f=r.p.ev?0:Math.round(Math.max(0,Math.min(1,d))*12),p=d>=1&&Math.floor(this.t*14)%2===0;this.shiftLeds.forEach((S,P)=>je(S,p?"on blue":P<f?P<4?"on green":P<8?"on red":"on blue":"")),je(this.el.gear,"gear"+(d>=1&&!r.p.ev?" shift":""));let x=n.phase==="green"||n.phase==="chequered"?Math.max(0,n.time-i.lapStart):0;if(ce(this.el.lapTime,i.finished?wn(i.lastLap):wn(x)),this.drawG(r),this.bannerT>0&&(this.bannerT-=t,this.bannerT<=0&&je(this.el.banner,"banner")),n.phase==="lights"||n.phase==="grid"?(je(this.el.startLights,"start-lights show"),this.lightCols.forEach((S,P)=>je(S,"sl-col"+(P<n.lights?" on":"")))):this.el.startLights._c==="start-lights show"&&(this.lightCols.forEach(S=>je(S,"sl-col")),this.lightsHide=(this.lightsHide||0)+t,this.lightsHide>.9&&(je(this.el.startLights,"start-lights"),this.lightsHide=0)),this.slow-=t,this.slow>0)return;this.slow=1/12,ce(this.el.rpm,String(Math.round(r.rpm/10)*10)),n.timeTrial?(ce(this.el.lapLabel,"LAP"),ce(this.el.lapCount,String(Math.max(1,i.lap+1)))):ce(this.el.lapCount,`${Math.min(n.laps,i.lap+1)}/${n.laps}`);let m=this.delta(i);m==null||n.phase!=="green"?(ce(this.el.delta,"--"),je(this.el.delta,"delta")):(ce(this.el.delta,(m>=0?"+":"\u2212")+Math.abs(m).toFixed(2)),je(this.el.delta,"delta "+(m>=0?"slower":"faster")+(i.lapValid?"":" invalid")));for(let S=0;S<3;S++){let P=i.sectorColors&&(S<i.sector||i.sector===0&&i.lap>0&&n.time-i.lapStart<4);je(this.el["s"+S],P?i.sectorColors[S]||"yellow":S===i.sector?"live":"")}ce(this.el.lastLap,i.lastLap!=null?wn(i.lastLap):"--"),ce(this.el.bestLap,i.bestLap!=null?wn(i.bestLap):"--"),n.timeTrial?this.el.posBig.innerHTML=`<b>${i.lapValid?"VALID":"INVALID"}</b>`:this.el.posBig.innerHTML=`<b>P${i.position}</b><span>/${n.entries.length}</span>`,n.timeTrial||this.updateTower();let g="",_="flag";n.phase==="chequered"||i.finished?(g="CHEQUERED FLAG",_+=" show chequered"):i.yellow?(g="YELLOW \u2014 NO OVERTAKING",_+=" show yellow"):i.blue?(g="BLUE FLAG",_+=" show blue"):i.bwFlag&&n.wallTime-i.bwFlag<6?(g="TRACK LIMITS \u2014 FINAL WARNING",_+=" show bw"):i.pitState?(g=i.pitState==="stopped"?`PIT STOP ${Math.max(0,i.pitTimer).toFixed(1)}s`:"PIT LANE \u2014 80 KM/H",_+=" show pit"):i.pitRequested?(g="BOX THIS LAP",_+=" show pit"):n.phase==="grid"&&(g="FORMATION COMPLETE",_+=" show info"),ce(this.el.flag,g),je(this.el.flag,_),this.updateFeed();let v=r.p.compound;ce(this.el.compound,v.name[0]),this.el.compound.style.background=v.color,r.wheels.forEach((S,P)=>{this.el["tf"+P].style.background=oM(S.temp,v.tOpt,v.window),this.el["tf"+P].style.transform=`scaleY(${(1-S.wear*.9).toFixed(3)})`,ce(this.el["tt"+P],Math.round(S.temp)+"\xB0"),ce(this.el["tw"+P],Math.round((1-S.wear)*100)+"%")});for(let S=0;S<2;S++){let P=r.brakeTemp[S];ce(this.el["bt"+S],Math.round(P)+"\xB0"),this.el["bt"+S].style.color=P>780?"#ff3b2f":P>600?"#ffb02e":P<150?"#38c6ff":"#e8ecef"}let M=(r.downforceF+r.downforceR)/9.81;ce(this.el.aDf,`${Math.round(M)} kg`);let w=r.downforceF/Math.max(1,r.downforceF+r.downforceR);if(this.el.aBal.style.left=(w*100).toFixed(1)+"%",ce(this.el.aBalT,`F ${(w*100).toFixed(1)}%`),ce(this.el.aRide,`RH ${Math.round(r.rideHF*1e3)}/${Math.round(r.rideHR*1e3)} mm`),ce(this.el.aDrag,`${(r.drag/1e3).toFixed(2)} kN`),ce(this.el.aTow,`${Math.round(r.tow*100)}%`),ce(this.el.gLat,`LAT ${Math.abs(r.gLat).toFixed(2)}g`),ce(this.el.gLong,`LON ${r.gLong.toFixed(2)}g`),je(this.el.drs,"tag"+(r.drsOpen?" active":r.drsAvailable?" ready":i.drsEligible&&n.drsEnabled?" armed":"")),je(this.el.abs,"tag"+(r.opts.abs?r.absActive?" active-y":"":" off")),je(this.el.tc,"tag"+(r.opts.tc?r.tcActive?" active-y":"":" off")),je(this.el.pitLim,"tag"+(i.pitState?" active-y":" hidden")),n.rules.fuel&&r.p.fuel0>0){let S=i.lap>0?(r.p.fuel0-r.fuel)/i.lap:null;ce(this.el.fuel,`${(r.fuel/.74).toFixed(1)} L${S>.05?` \xB7 ${(r.fuel/S).toFixed(1)} laps`:""}`)}else ce(this.el.fuel,"OFF");ce(this.el.bb,`${Math.round(r.p.bias*100)}%`),ce(this.el.camName,e.camera||""),ce(this.el.pen,i.penalties?`+${i.penalties}s PEN`:i.warnings?`TL ${Math.min(i.warnings,3)}/3`:"");let b=r.totalDamage();ce(this.el.dmg,b>.03?`DMG ${Math.round(b*100)}%`:""),ce(this.el.fps,a.showFps&&e.fps?`${e.fps} FPS`:""),this.drawMap();let y="";n.phase==="grid"||n.phase==="lights"?y="Hold <kbd>S</kbd> brake + <kbd>W</kbd> throttle \xB7 release the brake when the lights go out":i.offExcursion&&(y="Four wheels off \u2014 rejoin safely"),this.el.hint._h!==y&&(this.el.hint._h=y,this.el.hint.innerHTML=y)}updateTower(){let t=this.race,e=this.el.towerList,n=t.order||t.entries;for(;this.towerRows.length<n.length;){let i=document.createElement("li");i.innerHTML='<span class="p"></span><i class="c"></i><span class="code"></span><span class="tyre"></span><span class="gap"></span>',e.appendChild(i),this.towerRows.push({li:i,p:i.children[0],c:i.children[1],code:i.children[2],tyre:i.children[3],gap:i.children[4]})}n.forEach((i,r)=>{let a=this.towerRows[r];ce(a.p,String(r+1)),a.c.style.background=i.color,ce(a.code,i.code);let o=Ln[i.compound];ce(a.tyre,o?o.name[0]:""),a.tyre.style.color=o?o.color:"#fff";let l;if(r===0)l=i.finished?"FIN":"LEADER";else if(i.pitState)l="PIT";else{let c=n[r-1];c.lap>i.lap+(c.dist-i.dist>this.track.length?1:0)&&c.dist-i.dist>this.track.length?l="+1 LAP":l="+"+t.gapBetween(c,i).toFixed(1)}i.finished&&r>0&&(l=i.dnfTime?"DNF":"FIN"),ce(a.gap,l),je(a.li,(i.isPlayer?"me":"")+(t.bestLap&&t.bestLap.entry===i?" fl":"")+(i.penalties?" pen":""))})}updateFeed(){let t=this.race.messages,e=this.race.wallTime,i=t.filter(r=>e-r.t<6).slice(-4).map(r=>`<div class="msg ${r.type}">${r.text}</div>`).join("");this.el.feed._h!==i&&(this.el.feed._h=i,this.el.feed.innerHTML=i)}};var lM=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0))),Er=(s,t,e)=>s<t?t:s>e?e:s,cM=document.getElementById("loadBar"),nm=document.getElementById("loadText");async function qi(s,t){nm.textContent=s,cM.style.transform=`scaleX(${t})`,await lM()}var Zi=gr(),Ce=Zi.settings,An=Zi.event,gn=An.mode,im=An.trackId,ho=gn==="championship"?Zi.championship:null;if(gn==="championship"){if(!ho||ho.round>=ho.tracks.length)throw location.href="events.html",new Error("no championship");im=ho.tracks[ho.round]}var wr=ku(im),Zn=Pc(Zi.garage.carId),hM=Zi.garage.colors[Zn.id]||{body:Zn.color,accent:Zn.accent},Cr=Mp(),oh=An.time==="auto"||!Vi[An.time]?wr.defaultTime:An.time,$n=un[An.weather]?An.weather:"dry",$i=An.laps,lh={...An.rules};gn==="sprint"&&($i=Math.min($i,3));gn==="endurance"&&($i=Math.max($i,10),lh.tyreWear=!0,lh.fuel=!0);gn==="championship"&&($i=wr.laps);$n==="rain"&&Cr.compound!=="wet"&&(Cr.compound="wet");var sm={mode:gn==="championship"?"grandprix":gn,laps:$i,rules:lh,weather:$n,time:oh,assists:{abs:Ce.abs,tc:Ce.tc},profile:Zi.profile,car:Zn,setup:Cr,colors:hM,opponents:gn==="timetrial"?0:An.opponents,difficulty:An.difficulty,startPos:gn==="championship"?"back":An.startPos,pitCompound:null},ye,Et,Oe,ys,Le,mn,Rn,Ms,uo=new Map,fo,Pr,Ir,Lr,Tr,Yn=null,Ar=null,ai=!1,ed=!1,Yi=!1,Jp=!1,Rr=0,uM={};async function dM(){document.getElementById("evTitle").textContent=`${wr.name} \xB7 ${Ic[gn].name}`,document.getElementById("evSub").textContent=`${Zn.name} \xB7 ${$i} lap${$i>1?"s":""} \xB7 ${un[$n].name} \xB7 ${Vi[oh].name}`,await qi("Surveying circuit\u2026",.1),ye=new Dc(wr),await qi("Gridding cars\u2026",.22),Et=new Bc(ye,sm);for(let i of Et.entries)i.posHist=[i.position],i._lapSeen=0;await qi("Lighting the scene\u2026",.35);let s=document.getElementById("scene");Oe=new Zc(s,{...Ce,time:oh,weather:$n,theme:wr.theme});let t=Oe.night,e=un[$n].wet>0;await qi("Building terrain, barriers and grandstands\u2026",.5),ys=qp(Oe.scene,ye,{theme:wr.theme,night:t,wet:e,quality:Ce.quality}),await qi("Preparing cars\u2026",.7);for(let i of Et.entries){let r=Qu(i.car,{body:i.color,accent:i.accent},i.number,{rearWing:i.setup.rearWing,headlight:i.isPlayer&&(t||e)});r.root.rotation.order="YXZ",Oe.scene.add(r.root),uo.set(i,r)}await qi("Particles, skid marks and weather\u2026",.82);let n=Ce.particles!==!1;fo=new $c(Oe.scene,Ce.quality==="low"?1500:4e3),Pr=new br(Oe.scene,n?900:120),Ir=new br(Oe.scene,n?400:80,!0),Lr=e?new br(Oe.scene,n?1400:200):null,Tr=e?new Jc(Oe.scene,Ce.quality==="low"?2500:6e3):null,Tr&&t&&(Tr.lines.material.color.setHex(4871526),Tr.lines.material.opacity=.35),rm(),gn==="timetrial"&&lh.ghost&&fM(),await qi("Calibrating controls\u2026",.94),Le=new th(ye,Ce),mn=new Qc(Ce),Rn=new eh(Ce),Ms=new nh(document.getElementById("hud"),Et,Ce),mM(),Kp(),window.addEventListener("resize",Kp),Le.update(.016,Et.player.vehicle,nd(Et.player),uo.get(Et.player),{}),am(0),Oe.renderer.compile(Oe.scene,Le.camera),window.__hr={race:Et,track:ye,env:Oe,world:ys,rig:Le,models:uo,hud:Ms,audio:Rn,input:mn,fx:{skids:fo,smoke:Pr,sparks:Ir,spray:Lr},tick:(i,r=1/60)=>{for(let a=0;a<i;a+=r)lm(r)}},await qi("Ready",1),document.getElementById("loading").classList.add("done"),document.getElementById("startCard").classList.add("show")}function Kp(){let s=window.innerWidth,t=window.innerHeight;Oe.resize(s,t,Le.camera)}function nd(s){let t=s.vehicle,e=s.prev||t,n=Et.alpha,i=t.yaw-e.yaw;return i>Math.PI?i-=Math.PI*2:i<-Math.PI&&(i+=Math.PI*2),{x:e.x+(t.x-e.x)*n,y:e.y+(t.y-e.y)*n,z:e.z+(t.z-e.z)*n,yaw:e.yaw+i*n}}function rm(){if(Ce.racingLine==="off")return;let s=ye.N,t=Uc(ye,Et.player.vehicle,.97),e=[],n=[],i=[],r=.45;for(let o=0;o<=s;o++){let l=o%s,c=(l+1)%s,h=ye.lineX[c]-ye.lineX[l],u=ye.lineZ[c]-ye.lineZ[l],d=Math.hypot(h,u)||1,f=u/d*r,p=-h/d*r,x=ye.py[l]+.045;e.push(ye.lineX[l]+f,x,ye.lineZ[l]+p,ye.lineX[l]-f,x,ye.lineZ[l]-p);let m=t[(l+8)%s],g=t[l],_=m<g-.4,v=Ce.racingLine==="full"&&Math.abs(ye.lineCurv[l])>.012&&!_,M;if(_?M=[1,.16,.12,.75]:v?M=[1,.78,.15,.6]:M=Ce.racingLine==="full"?[.2,.9,.45,.45]:[.2,.9,.45,0],n.push(...M,...M),o<s){let w=o*2;i.push(w,w+1,w+2,w+1,w+3,w+2)}}let a=new fe;a.setAttribute("position",new te(e,3)),a.setAttribute("color",new te(n,4)),a.setIndex(i),Ar=new xt(a,new He({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ue,polygonOffset:!0,polygonOffsetFactor:-4})),Ar.renderOrder=2,Oe.scene.add(Ar)}function fM(){let s=Zi.ghosts[Gu(ye.def.id,Zn.id)];if(!s||!s.trace||s.trace.length<10)return;let t=Qu(Zn,{body:"#9fe8ff",accent:"#ffffff"},Zi.profile.number,{rearWing:Cr.rearWing});t.root.traverse(e=>{if(e.isMesh||e.isSprite){e.castShadow=!1;let n=Array.isArray(e.material)?e.material:[e.material];e.material=n.map(i=>{let r=i.clone();return r.transparent=!0,r.opacity=.28,r.depthWrite=!1,r}),e.material.length===1&&(e.material=e.material[0])}}),t.root.rotation.order="YXZ",Oe.scene.add(t.root),t.root.name="ghost",Yn={model:t,trace:s.trace,time:s.time,k:0}}function pM(){if(!Yn)return;let s=Et.player,t=Et.time-s.lapStart,e=Yn.trace;if(s.lap===0&&s.nextLine===0){Yn.model.root.visible=!1;return}t<Yn.k&&Yn.k>0&&(Yn.k=0);let n=Yn.k;for(;n<e.length-2&&e[n+1][0]<=t;)n++;if(t<e[0][0]||t>e[e.length-1][0]){Yn.model.root.visible=!1;return}Yn.k=n;let i=e[n],r=e[n+1],a=Er((t-i[0])/Math.max(.001,r[0]-i[0]),0,1),o=i[1]+(r[1]-i[1])*a,l=i[2]+(r[2]-i[2])*a,c=r[3]-i[3];c>Math.PI&&(c-=Math.PI*2),c<-Math.PI&&(c+=Math.PI*2);let h=ye.project(o,l,-1,{}),u=Yn.model.root;u.visible=!0,u.position.set(o,h.y,l),u.rotation.y=i[3]+c*a}function mM(){let s=()=>Et.player.vehicle;mn.on("shiftUp",()=>{(!Ce.autoGears||s().p.ev)&&s().shift(1)}),mn.on("shiftDown",()=>{(!Ce.autoGears||s().p.ev)&&s().shift(-1)}),mn.on("camera",()=>{Le.next(),Ce.camera=Le.mode,ih()}),mn.on("pause",()=>sh()),mn.on("pit",()=>{let r=Et.player;Et.timeTrial||r.pitState||(r.pitRequested=!r.pitRequested,Et.message(r.pitRequested?"Box, box \u2014 pit this lap":"Pit request cancelled","info"))}),mn.on("reset",()=>{let r=Et.player;Et.phase==="green"&&!r.pitState&&!r.finished&&r.vehicle.speed<8&&Et.recoverCar(r)}),mn.on("drs",()=>{let r=s();r.drsAvailable&&(r.drsOpen=!r.drsOpen)}),mn.on("mute",()=>{let r=Rn.toggleMute();Et.message(r?"Audio muted":"Audio on","info")}),mn.on("tower",()=>document.getElementById("hud").classList.toggle("compact")),document.getElementById("btnStart").addEventListener("click",Qp),document.addEventListener("keydown",r=>{!Yi&&(r.code==="Enter"||r.code==="Space")&&document.getElementById("startCard").classList.contains("show")&&Qp()}),document.getElementById("btnResume").addEventListener("click",()=>sh(!1)),document.getElementById("btnRestart").addEventListener("click",()=>location.reload()),document.getElementById("btnRetire").addEventListener("click",()=>{sh(!1),MM()}),document.getElementById("btnQuit").addEventListener("click",()=>{location.href="index.html"}),document.getElementById("btnResults").addEventListener("click",()=>{location.href="results.html"});let t=document.getElementById("pitCompound");t.innerHTML=Object.values(Ln).map(r=>`<option value="${r.id}">${r.name}</option>`).join(""),t.value=$n==="rain"?"wet":Cr.compound==="soft"?"medium":Cr.compound,sm.pitCompound=t.value,t.addEventListener("change",()=>{Et.cfg.pitCompound=t.value});let e=document.getElementById("pauseCam");e.value=Le.mode,e.addEventListener("change",()=>{Le.mode=e.value,Le.init=!1,Ce.camera=Le.mode,ih()});let n=document.getElementById("pauseLine");n.value=Ce.racingLine,n.addEventListener("change",()=>{Ce.racingLine=n.value,ih(),Ar&&(Oe.scene.remove(Ar),Ar=null),rm()});for(let r of["abs","tc"]){let a=document.getElementById("pause_"+r);a.checked=Ce[r],a.addEventListener("change",()=>{Ce[r]=a.checked,Et.player.vehicle.opts[r]=a.checked,ih()})}document.getElementById("btnPit").addEventListener("click",()=>{let r=Et.player;!Et.timeTrial&&!r.pitState&&(r.pitRequested=!0,Et.message("Box, box \u2014 pit this lap","info")),sh(!1)})}function ih(){let s=gr();s.settings=Ce,Hu(s)}function Qp(){Yi||(Yi=!0,document.getElementById("hud").classList.add("live"),document.getElementById("startCard").classList.remove("show"),Rn.start(Zn),ch=performance.now())}function sh(s){!Yi||ed||(ai=s===void 0?!ai:s,document.getElementById("pause").classList.toggle("show",ai),document.getElementById("pauseInfo").innerHTML=gM(),ai?Rn.suspend():(Rn.resume(),ch=performance.now()))}function gM(){let s=Et.player,t=s.vehicle;return`<div><span>Position</span><b>${Et.timeTrial?"\u2014":"P"+s.position}</b></div>
    <div><span>Lap</span><b>${Math.min(Et.laps,s.lap+1)} / ${Et.laps}</b></div>
    <div><span>Best lap</span><b>${wn(s.bestLap)}</b></div>
    <div><span>Penalties</span><b>${s.penalties?"+"+s.penalties+"s":"None"}</b></div>
    <div><span>Track limits</span><b>${s.warnings} / 3</b></div>
    <div><span>Tyres</span><b>${Ln[s.compound].name} \xB7 ${Math.round((1-Math.max(...t.wheels.map(e=>e.wear)))*100)}%</b></div>`}var rh=new D,ju=0;function am(s){let t=Oe.night,e=un[$n].wet>0;for(let n of Et.entries){let i=uo.get(n),r=n.vehicle,a=nd(n);i.root.position.set(a.x,a.y,a.z),i.root.rotation.y=a.yaw;let o=Math.cos(a.yaw-ye.heading[r.q.i>=0?r.q.i:0]);i.root.rotation.x=-Math.atan(r.q.grade*o),i.root.visible=!0;let l=0;for(let h of r.events)h.type==="shift"&&h.dir>0&&!r.p.ev&&(l=1,n.isPlayer&&Rn.oneShot("pop",.6)),h.type==="wall"&&h.speed>2.5&&xM(n,h.speed,h.x,h.z),h.type==="shiftDenied"&&n.isPlayer&&Et.message("Downshift refused \u2014 over-rev protection","warn");r.events.length=0,!r.p.ev&&r.limiter>.05&&(l=Math.max(l,.6)),!r.p.ev&&r.controls.throttle<.05&&r.rpm>r.p.engine.redline*.7&&Math.random()<.08&&(l=Math.max(l,.7),n.isPlayer&&Rn.oneShot("pop",.35));let c=po(a.x,a.z);i.setDetail(n.isPlayer||c<45?0:c<160?1:2),i.update(r,{night:t,wet:e,flame:l}),n.vehicle.ghost!==i._ghost&&(i._ghost=n.vehicle.ghost,i.mats.paint.transparent=i._ghost,i.mats.paint.opacity=i._ghost?.55:1)}}function xM(s,t,e,n){let i=s.vehicle.y+.4,r=Math.min(40,Math.round(t*2));for(let a=0;a<r;a++)Ir.emit(e,i,n,(Math.random()-.5)*10+s.vehicle.vx*.4,Math.random()*6,(Math.random()-.5)*10+s.vehicle.vz*.4,.22,.25+Math.random()*.4,1,1,.55,.2,0);for(let a=0;a<6;a++)Pr.emit(e,i,n,(Math.random()-.5)*2,1,(Math.random()-.5)*2,1.2,1.4,.35,.55,.55,.55,2.5);(s.isPlayer||po(e,n)<60)&&Rn.oneShot("impact",t),s.isPlayer&&(Rr=Math.min(.5,t*.03))}function po(s,t){let e=Le.camera.position;return Math.hypot(e.x-s,e.z-t)}var jp={[be.GRASS]:[.36,.34,.22],[be.GRAVEL]:[.62,.56,.45],[be.RUNOFF]:[.5,.5,.5]};function _M(s){let t=un[$n].wet>0,e=Oe.night?.2:un[$n].cloud>.7?.62:1;for(let n of Et.entries){let i=n.vehicle,r=po(i.x,i.z);if(r>220){for(let c=0;c<4;c++)fo.add(n.id+c,0,0,0,0,0,0);continue}let a=Math.sin(i.yaw),o=Math.cos(i.yaw),l=i.mass*9.81/4;for(let c=0;c<4;c++){let h=i.wheels[c],u=i.x+a*h.pF+o*h.pL,d=i.z+o*h.pF-a*h.pL,f=Math.sin(i.yaw+h.steer),p=Math.cos(i.yaw+h.steer),x=h.surface===be.GRASS||h.surface===be.GRAVEL,m=Er((h.slip-.92)*1.6,0,1)*Er(h.fz/l,.3,1.4),g=h.omega===0&&i.speed>3?1:0,_=Math.max(m,g)*(i.speed>2?1:0);x&&i.speed>2&&(_=Math.max(_,.35));let v=x?jp[h.surface]:[.03,.03,.035];if(fo.add(n.id+c,u,i.y,d,f,p,_*(t&&!x?.4:1),.3,v),!x&&!t&&h.slipV>4&&h.slip>1.15&&Math.random()<.55){let M=Er((h.slipV-4)/12,.1,.55);Pr.emit(u,i.y+.3,d,i.vx*.25+(Math.random()-.5),.6+Math.random()*.6,i.vz*.25+(Math.random()-.5),1,1.6+Math.random(),M,.86*e,.86*e,.88*e,3.2)}if(x&&i.speed>6&&Math.random()<.6){let M=jp[h.surface];Pr.emit(u,i.y+.2,d,i.vx*.3+(Math.random()-.5)*2,1+Math.random(),i.vz*.3+(Math.random()-.5)*2,.9,1.6,.45,M[0]*1.2*e,M[1]*1.2*e,M[2]*1.2*e,3)}if(Lr&&!h.front&&i.speed>12&&r<160){let M=Math.min(3,Math.floor(i.speed/18));for(let w=0;w<M;w++)Lr.emit(u-a*.4,i.y+.25,d-o*.4,i.vx*.55+(Math.random()-.5)*3,.6+Math.random()*1.6,i.vz*.55+(Math.random()-.5)*3,.9,.7+Math.random()*.5,.1,.82*e,.85*e,.9*e,3.2)}}if(i.bottoming>.5&&i.speed>40&&Math.random()<.5)for(let c=0;c<4;c++)Ir.emit(i.x-a*1.2,i.y+.05,i.z-o*1.2,i.vx*.6+(Math.random()-.5)*4,Math.random()*3,i.vz*.6+(Math.random()-.5)*4,.16,.2+Math.random()*.25,1,1,.62,.25,0)}fo.flush()}function vM(){for(let s of Et.events)if(s.type==="light")Rn.oneShot("beep");else if(s.type==="go")Rn.oneShot("go"),Ms.showBanner("GO GO GO","go",1.4);else if(s.type==="contact"&&s.speed>1.5){(s.player||po(s.x,s.z)<80)&&Rn.oneShot("impact",s.speed);for(let t=0;t<Math.min(20,s.speed*2);t++)Ir.emit(s.x,.4+ye.py[ye.project(s.x,s.z,-1,{}).i],s.z,(Math.random()-.5)*8,Math.random()*4,(Math.random()-.5)*8,.2,.3,1,1,.6,.2,0);s.player&&(Rr=Math.min(.45,s.speed*.03))}else if(s.type==="penalty"){Rr=.5;let t=Et.player.penaltyLog.at(-1);Ms.showBanner(`+${t.seconds}s PENALTY<small>${t.reason}</small>`,"penalty",3)}else s.type==="bestLap"?Ms.showBanner(`PERSONAL BEST<small>${wn(s.time)}</small>`,"best",2.5):s.type==="finish"&&yM();Et.events.length=0;for(let s of Et.entries)s.lap!==s._lapSeen&&(s._lapSeen=s.lap,s.posHist.push(s.position))}function yM(){let s=Et.player;Ms.showBanner(Et.timeTrial?`SESSION COMPLETE<small>Best ${wn(s.bestLap)}</small>`:`P${s.position} \xB7 CHEQUERED FLAG`,"finish",6),Et.timeTrial&&(Et.done=!0)}function MM(){let s=Et.player;s.retired=!0,s.vehicle.retired=!0,Et.message("Retired from the session","warn");for(let t of Et.entries)t.finished||(t.finished=!0,t.finishTime=null,t.dnfTime=!0,Et.finishOrder.push(t));Et.done=!0}function SM(){if(ed)return;ed=!0;let s=Et.player,t=Et.classification(),e=t.find(c=>c.isPlayer),n={date:Date.now(),mode:gn,trackId:ye.def.id,carId:Zn.id,laps:Et.laps,weather:$n,time:oh,difficulty:An.difficulty,trackLength:ye.length,classification:t.map(c=>({...c,penaltyLog:c.penaltyLog})),player:{pos:e.pos,startPos:s.startPos,laps:s.laps,bestLap:s.bestLap,topSpeed:s.topSpeed,maxG:s.maxG,penalties:s.penalties,penaltyLog:s.penaltyLog,warnings:s.warnings,pitStops:s.pitStops,retired:!!s.retired,telemetry:s.bestTelemetry||s.lastTrace||[],damage:s.vehicle.totalDamage(),tyreWear:s.vehicle.wheels.map(c=>c.wear),fuelLeft:s.vehicle.fuel/.74},lapChart:Et.entries.map(c=>({code:c.code,color:c.color,isPlayer:c.isPlayer,positions:c.posHist})),fastest:Et.bestLap?{code:Et.bestLap.entry.code,name:Et.bestLap.entry.name,time:Et.bestLap.time,isPlayer:Et.bestLap.entry.isPlayer}:null},i=gr(),r=i.profile;Et.timeTrial||(r.races++,e.pos===1&&!s.retired&&r.wins++,e.pos<=3&&!s.retired&&r.podiums++,s.startPos===1&&r.poles++,n.fastest&&n.fastest.isPlayer&&r.fastestLaps++),r.distance+=Math.max(0,s.dist)/1e3,r.penalties+=s.penaltyLog.length;let a=Gu(ye.def.id,Zn.id);if(s.bestLap&&(!r.records[a]||s.bestLap<r.records[a].time)&&(r.records[a]={time:s.bestLap,date:Date.now(),weather:$n},n.newRecord=!0),Et.timeTrial&&s.bestTelemetry&&s.bestLap&&(!i.ghosts[a]||s.bestLap<i.ghosts[a].time)&&(i.ghosts[a]={time:s.bestLap,trace:s.bestTelemetry.map(c=>[c[4],c[6],c[7],c[8]])}),r.history.unshift({date:Date.now(),mode:gn,trackId:ye.def.id,carId:Zn.id,pos:e.pos,field:t.length,bestLap:s.bestLap,penalties:s.penalties,retired:!!s.retired}),r.history=r.history.slice(0,40),gn==="championship"&&i.championship){let c=i.championship,h=[];t.forEach((u,d)=>{let f=u.retired||u.total==null?0:mp[d]||0;u.fastest&&d<10&&f>0&&(f+=1);let p=c.standings[u.code]||(c.standings[u.code]={name:u.name,code:u.code,color:u.color,isPlayer:u.isPlayer,points:0,wins:0,podiums:0});p.points+=f,d===0&&p.wins++,d<3&&p.podiums++,h.push({code:u.code,pts:f})}),c.results.push({trackId:ye.def.id,awarded:h,pos:e.pos}),c.round++,n.championship={round:c.round,of:c.tracks.length,awarded:h}}i.lastResult=n,Hu(i);let o=document.getElementById("finish"),l=t.slice(0,10).map(c=>`<tr class="${c.isPlayer?"me":""}"><td>${c.pos}</td><td><i style="background:${c.color}"></i>${c.code}</td><td>${c.retired?"DNF":c.pos===1?wn(c.total):typeof c.gap=="number"?"+"+c.gap.toFixed(3):c.gap||"DNF"}</td><td>${wn(c.bestLap)}</td><td>${c.penalties?"+"+c.penalties+"s":""}</td></tr>`).join("");document.getElementById("finishTitle").textContent=s.retired?"RETIRED":Et.timeTrial?"SESSION COMPLETE":`P${e.pos}`,document.getElementById("finishSub").textContent=Et.timeTrial?`Best lap ${wn(s.bestLap)}${n.newRecord?" \xB7 NEW RECORD":""}`:`${ye.def.name} \xB7 ${Et.laps} lap${Et.laps>1?"s":""}${n.newRecord?" \xB7 NEW LAP RECORD":""}`,document.getElementById("finishTable").innerHTML=Et.timeTrial?s.laps.map(c=>`<tr><td>${c.n}</td><td>Lap</td><td>${wn(c.time)}</td><td>${c.valid?"":"DELETED"}</td><td></td></tr>`).join(""):l,o.classList.add("show")}var ch=performance.now(),ah=0,td=0,tm=0,em=0;function om(s){if(requestAnimationFrame(om),!Et)return;let t=(s-ch)/1e3;ch=s,lm(Er(t,0,.05),s)}function lm(s,t=performance.now()){ah+=s,td++,ah>.5&&(tm=Math.round(td/ah),ah=0,td=0);let e=Et.player.vehicle;if(Yi&&!ai){mn.update(s,e.speed);let l=mn.raw;Et.update(s,(c,h,u)=>{Zp(c,l,h,Ce,uM),(u.phase==="grid"||u.phase==="lights")&&l.throttle<.05&&(c.controls.brake=Math.max(c.controls.brake,1))}),Et.frame(s),vM(),em+=s,Et.done&&!Jp&&(Jp=!0,setTimeout(SM,Et.timeTrial?2500:1500))}let n=Et.player;am(s),pM(),Yi&&!ai&&_M(s);let i=nd(n);Le.update(s,e,i,uo.get(n),{lookBack:mn.lookBack,groundAt:ys.heightFn});let r=window.innerHeight/(2*Math.tan(Ei.degToRad(Le.camera.fov)/2));ai||(Pr.update(s,r),Ir.update(s,r),Lr&&Lr.update(s,r)),Tr&&!ai&&Tr.update(s,Le.camera.position,{x:e.vx,z:e.vz}),ys.update(em),rh.set(i.x,i.y,i.z),Oe.followShadow(rh),ju-=s,ju<=0&&(ju=.4,Oe.placeLamps(ys.lamps,Le.camera.position));let a=Et.phase==="lights"?Et.lights:0;ys.startLights.forEach((l,c)=>{l.emissiveIntensity=c<a?6:0});for(let l of ys.marshals){let c=Et.sectorOf(l.s),h=Et.sectorYellow[c]>0,u=Et.phase==="green"&&Et.time<12,d=h?16765503:Et.phase==="chequered"?16777215:u?3727483:0;l._c!==d?(l._c=d,l.mat.emissive.setHex(d||0),l.mat.emissiveIntensity=d?Math.sin(t*.012)>0?2.5:1.2:0):d&&(l.mat.emissiveIntensity=Math.sin(t*.012)>0?2.5:1.2)}if(Yi&&!ai){let l=null,c=1/0;for(let d of Et.entries){if(d.isPlayer)continue;let f=po(d.vehicle.x,d.vehicle.z);f<c&&(c=f,l=d.vehicle)}let h=Le.camera,u=Math.atan2(h.getWorldDirection(rh).x,rh.z);Rn.update(s,e,l,{x:h.position.x,z:h.position.z,yaw:u})}Yi&&Ms.update(ai?0:s,{camera:Le.name,fps:tm}),Rr=Math.max(0,Rr-s*1.6);let o=Le.mode==="chase"||Le.mode==="far"||Le.mode==="bonnet"||Le.mode==="cockpit";Oe.render(Le.camera,{speed:o?Er((e.speed-45)/45,0,1):0,flash:Rr})}dM().then(()=>requestAnimationFrame(om)).catch(s=>{console.error(s),nm.textContent="Could not start the race: "+s.message,document.getElementById("loading").classList.add("error")});})();
