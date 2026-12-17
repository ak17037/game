(()=>{var wd=0,Uh=1,Ad=2;var Fo=1,Rd=2,Ir=3,ds=0,Qe=1,Ye=2,Bn=0,Lr=1,nn=2,Fh=3,Oh=4,Cd=5;var Vs=100,Pd=101,Id=102,Ld=103,Dd=104,Nd=200,Ud=201,Fd=202,Od=203,Bh=204,zh=205,Bd=206,zd=207,kd=208,Hd=209,Gd=210,Vd=211,Wd=212,Xd=213,qd=214,Ga=0,Va=1,Wa=2,yr=3,Xa=4,qa=5,Ya=6,Za=7,kh=0,Yd=1,Zd=2,Xi=0,Hh=1,Gh=2,Vh=3,Oo=4,Wh=5,Xh=6,qh=7;var Yh=300,Ws=301,Dr=302,Sl=303,bl=304,Mr=1e3,Vi=1001,$a=1002,qe=1003,$d=1004;var Bo=1005;var De=1006,Tl=1007;var sn=1008;var Mi=1009,Zh=1010,$h=1011,Nr=1012,El=1013,rn=1014,qi=1015,Ae=1016,wl=1017,Al=1018,Xs=1020,Jh=35902,Kh=35899,Qh=1021,jh=1022,mi=1023,Ln=1026,zn=1027,Rl=1028,Cl=1029,ps=1030,Pl=1031;var Il=1033,zo=33776,ko=33777,Ho=33778,Go=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,Vo=37490,Hl=37491,Gl=37808,Vl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,$l=37815,Jl=37816,Kl=37817,Ql=37818,jl=37819,tc=37820,ec=37821,ic=36492,nc=36494,sc=36495,rc=36283,oc=36284,Wo=36285,ac=36286;var po=2300,Ja=2301,ka=2302,wh=2303,Ah=2400,Rh=2401,Ch=2402;var Jd=3200;var lc=0,Kd=1,Yi="",Le="srgb",mo="srgb-linear",go="linear",ne="srgb";var Ha=7680;var Qd=519,jd=512,tp=513,ep=514,tu=515,ip=516,np=517,eu=518,iu=519,sp=35044,li=35048;var nu="300 es",Wi=2e3,Sr=2001;function W0(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function X0(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function _o(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function rp(){let s=_o("canvas");return s.style.display="block",s}var Zf={},br=null;function su(...s){let t="THREE."+s.shift();br?br("log",t,...s):console.log(t,...s)}function op(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function It(...s){s=op(s);let t="THREE."+s.shift();if(br)br("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Nt(...s){s=op(s);let t="THREE."+s.shift();if(br)br("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Bs(...s){let t=s.join(" ");t in Zf||(Zf[t]=!0,It(...s))}function ap(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var lp={[Ga]:Ga,[Wa]:Ya,[Xa]:Xa,[yr]:qa,[Va]:Va,[Ya]:Wa,[Za]:Za,[qa]:yr},un=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,o=n.length;r<o;r++)n[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=1234567,uo=Math.PI/180,zs=180/Math.PI;function Ur(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[s&255]+si[s>>8&255]+si[s>>16&255]+si[s>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function Vt(s,t,e){return Math.max(t,Math.min(e,s))}function ru(s,t){return(s%t+t)%t}function q0(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Y0(s,t,e){return s!==t?(e-s)/(t-s):0}function fo(s,t,e){return(1-e)*s+e*t}function Z0(s,t,e,i){return fo(s,t,1-Math.exp(-e*i))}function $0(s,t=1){return t-Math.abs(ru(s,t*2)-t)}function J0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function K0(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Q0(s,t){return s+Math.floor(Math.random()*(t-s+1))}function j0(s,t){return s+Math.random()*(t-s)}function tg(s){return s*(.5-Math.random())}function eg(s){s!==void 0&&($f=s);let t=$f+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ig(s){return s*uo}function ng(s){return s*zs}function sg(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function rg(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ou(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function og(s,t,e,i,n){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(n){case"XYX":s.set(a*h,l*u,l*f,a*c);break;case"YZY":s.set(l*f,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*f,a*h,a*c);break;case"XZX":s.set(a*h,l*p,l*d,a*c);break;case"YXY":s.set(l*d,a*h,l*p,a*c);break;case"ZYZ":s.set(l*p,l*d,a*h,a*c);break;default:It("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function au(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cp(s,t){if(t.constructor===Float32Array)return s;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function hp(s,t){if(t.constructor===Float32Array)return s;let e=au(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Fe={DEG2RAD:uo,RAD2DEG:zs,generateUUID:Ur,clamp:Vt,euclideanModulo:ru,mapLinear:q0,inverseLerp:Y0,lerp:fo,damp:Z0,pingpong:$0,smoothstep:J0,smootherstep:K0,randInt:Q0,randFloat:j0,randFloatSpread:tg,seededRandom:eg,degToRad:ig,radToDeg:ng,isPowerOfTwo:sg,ceilPowerOfTwo:rg,floorPowerOfTwo:ou,setQuaternionFromProperEuler:og,normalize:hp,denormalize:cp},fu=class fu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*n+t.x,this.y=r*n+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};fu.prototype.isVector2=!0;var Mt=fu,pe=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[o+0],d=r[o+1],p=r[o+2],m=r[o+3];if(u!==m||l!==f||c!==d||h!==p){let g=l*f+c*d+h*p+u*m;g<0&&(f=-f,d=-d,p=-p,m=-m,g=-g);let _=1-a;if(g<.9995){let v=Math.acos(g),M=Math.sin(v);_=Math.sin(_*v)/M,a=Math.sin(a*v)/M,l=l*_+f*a,c=c*_+d*a,h=h*_+p*a,u=u*_+m*a}else{l=l*_+f*a,c=c*_+d*a,h=h*_+p*a,u=u*_+m*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),u=a(r/2),f=l(i/2),d=l(n/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:It("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-n)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(n+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+n*c-r*l,this._y=n*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,n=-n,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},du=class du{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*n-a*i),h=2*(a*e-r*n),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=n+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=n*l-r*a,this.y=r*o-i*l,this.z=i*a-n*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rh.copy(this).projectOnVector(t),this.sub(rh)}reflect(t){return this.sub(rh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};du.prototype.isVector3=!0;var D=du,rh=new D,Jf=new pe,pu=class pu{constructor(t,e,i,n,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c)}set(t,e,i,n,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],m=n[0],g=n[3],_=n[6],v=n[1],M=n[4],y=n[7],b=n[2],T=n[5],x=n[8];return r[0]=o*m+a*v+l*b,r[3]=o*g+a*M+l*T,r[6]=o*_+a*y+l*x,r[1]=c*m+h*v+u*b,r[4]=c*g+h*M+u*T,r[7]=c*_+h*y+u*x,r[2]=f*m+d*v+p*b,r[5]=f*g+d*M+p*T,r[8]=f*_+d*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+n*r*c-n*o*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+n*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(n*c-h*i)*m,t[2]=(a*i-n*o)*m,t[3]=f*m,t[4]=(h*e-n*l)*m,t[5]=(n*r-a*e)*m,t[6]=d*m,t[7]=(i*l-c*e)*m,t[8]=(o*e-i*r)*m,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-n*c,n*l,-n*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(oh.makeScale(t,e)),this}rotate(t){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(oh.makeRotation(-t)),this}translate(t,e){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(oh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var Ut=pu,oh=new Ut,Kf=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qf=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ag(){let s={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(n,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ne&&(n.r=In(n.r),n.g=In(n.g),n.b=In(n.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ne&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Yi?go:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[mo]:{primaries:t,whitePoint:i,transfer:go,toXYZ:Kf,fromXYZ:Qf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:i,transfer:ne,toXYZ:Kf,fromXYZ:Qf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),s}var Zt=ag();function In(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function vr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var rr,Ka=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{rr===void 0&&(rr=_o("canvas")),rr.width=t.width,rr.height=t.height;let n=rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_o("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let o=0;o<r.length;o++)r[o]=In(r[o]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return It("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Ur(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?r.push(ah(n[o].image)):r.push(ah(n[o]))}else r=ah(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function ah(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ka.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(It("Texture: Unable to serialize Texture."),{})}var cg=0,lh=new D,pi=class s extends un{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Vi,n=Vi,r=De,o=sn,a=mi,l=Mi,c=s.DEFAULT_ANISOTROPY,h=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Ur(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lh).x}get height(){return this.source.getSize(lh).y}get depth(){return this.source.getSize(lh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){It(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){It(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Yh;pi.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*n+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*n+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*n+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*n+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],m=l[2],g=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,b=(_+1)/2,T=(h+f)/4,x=(u+m)/4,S=(p+g)/4;return M>y&&M>b?M<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(M),n=T/i,r=x/i):y>b?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=T/n,r=S/n):b<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(b),i=x/r,n=S/r),this.set(i,n,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(u-m)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var me=mu,Qa=class extends un{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new pi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ye=class extends Qa{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},xo=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ja=class extends pi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=qe,this.minFilter=qe,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,i,n,r,o,a,l,c,h,u,f,d,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,m,g)}set(t,e,i,n,r,o,a,l,c,h,u,f,d,p,m,g){let _=this.elements;return _[0]=t,_[4]=e,_[8]=i,_[12]=n,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=d,_[7]=p,_[11]=m,_[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-m*c,e[9]=-a*l,e[2]=m-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f+m*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=m+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,m=c*u;e[0]=f-m*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,m=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+m,e[1]=l*u,e[5]=m*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=m-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-m*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,m=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+m,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,i){let n=this.elements;return Ri.subVectors(t,e),Ri.lengthSq()===0&&(Ri.z=1),Ri.normalize(),es.crossVectors(i,Ri),es.lengthSq()===0&&(Math.abs(i.z)===1?Ri.x+=1e-4:Ri.z+=1e-4,Ri.normalize(),es.crossVectors(i,Ri)),es.normalize(),ma.crossVectors(Ri,es),n[0]=es.x,n[4]=ma.x,n[8]=Ri.x,n[1]=es.y,n[5]=ma.y,n[9]=Ri.y,n[2]=es.z,n[6]=ma.z,n[10]=Ri.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],m=i[6],g=i[10],_=i[14],v=i[3],M=i[7],y=i[11],b=i[15],T=n[0],x=n[4],S=n[8],A=n[12],R=n[1],I=n[5],U=n[9],z=n[13],P=n[2],B=n[6],G=n[10],F=n[14],et=n[3],W=n[7],$=n[11],j=n[15];return r[0]=o*T+a*R+l*P+c*et,r[4]=o*x+a*I+l*B+c*W,r[8]=o*S+a*U+l*G+c*$,r[12]=o*A+a*z+l*F+c*j,r[1]=h*T+u*R+f*P+d*et,r[5]=h*x+u*I+f*B+d*W,r[9]=h*S+u*U+f*G+d*$,r[13]=h*A+u*z+f*F+d*j,r[2]=p*T+m*R+g*P+_*et,r[6]=p*x+m*I+g*B+_*W,r[10]=p*S+m*U+g*G+_*$,r[14]=p*A+m*z+g*F+_*j,r[3]=v*T+M*R+y*P+b*et,r[7]=v*x+M*I+y*B+b*W,r[11]=v*S+M*U+y*G+b*$,r[15]=v*A+M*z+y*F+b*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],m=t[7],g=t[11],_=t[15],v=l*d-c*f,M=a*d-c*u,y=a*f-l*u,b=o*d-c*h,T=o*f-l*h,x=o*u-a*h;return e*(m*v-g*M+_*y)-i*(p*v-g*b+_*T)+n*(p*M-m*b+_*x)-r*(p*y-m*T+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+n*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],m=t[13],g=t[14],_=t[15],v=e*a-i*o,M=e*l-n*o,y=e*c-r*o,b=i*l-n*a,T=i*c-r*a,x=n*c-r*l,S=h*m-u*p,A=h*g-f*p,R=h*_-d*p,I=u*g-f*m,U=u*_-d*m,z=f*_-d*g,P=v*z-M*U+y*I+b*R-T*A+x*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(a*z-l*U+c*I)*B,t[1]=(n*U-i*z-r*I)*B,t[2]=(m*x-g*T+_*b)*B,t[3]=(f*T-u*x-d*b)*B,t[4]=(l*R-o*z-c*A)*B,t[5]=(e*z-n*R+r*A)*B,t[6]=(g*y-p*x-_*M)*B,t[7]=(h*x-f*y+d*M)*B,t[8]=(o*U-a*R+c*S)*B,t[9]=(i*R-e*U-r*S)*B,t[10]=(p*T-m*y+_*v)*B,t[11]=(u*y-h*T-d*v)*B,t[12]=(a*A-o*I-l*S)*B,t[13]=(e*I-i*A+n*S)*B,t[14]=(m*M-p*b-g*v)*B,t[15]=(h*b-u*M+f*v)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,o){return this.set(1,i,r,0,t,1,o,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,m=o*h,g=o*u,_=a*u,v=l*c,M=l*h,y=l*u,b=i.x,T=i.y,x=i.z;return n[0]=(1-(m+_))*b,n[1]=(d+y)*b,n[2]=(p-M)*b,n[3]=0,n[4]=(d-y)*T,n[5]=(1-(f+_))*T,n[6]=(g+v)*T,n[7]=0,n[8]=(p+M)*x,n[9]=(g-v)*x,n[10]=(1-(f+m))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=or.set(n[0],n[1],n[2]).length(),a=or.set(n[4],n[5],n[6]).length(),l=or.set(n[8],n[9],n[10]).length();r<0&&(o=-o),Qi.copy(this);let c=1/o,h=1/a,u=1/l;return Qi.elements[0]*=c,Qi.elements[1]*=c,Qi.elements[2]*=c,Qi.elements[4]*=h,Qi.elements[5]*=h,Qi.elements[6]*=h,Qi.elements[8]*=u,Qi.elements[9]*=u,Qi.elements[10]*=u,e.setFromRotationMatrix(Qi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,n,r,o,a=Wi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),p,m;if(l)p=r/(o-r),m=o*r/(o-r);else if(a===Wi)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Sr)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,o,a=Wi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),p,m;if(l)p=1/(o-r),m=o/(o-r);else if(a===Wi)p=-2/(o-r),m=-(o+r)/(o-r);else if(a===Sr)p=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ml.prototype.isMatrix4=!0;var Ht=Ml,or=new D,Qi=new Ht,hg=new D(0,0,0),ug=new D(1,1,1),es=new D,ma=new D,Ri=new D,jf=new Ht,td=new pe,Dn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:It("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return td.setFromEuler(this),this.setFromQuaternion(td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Dn.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fg=0,ed=new D,ar=new pe,wn=new Ht,ga=new D,so=new D,dg=new D,pg=new pe,id=new D(1,0,0),nd=new D(0,1,0),sd=new D(0,0,1),rd={type:"added"},mg={type:"removed"},lr={type:"childadded",child:null},ch={type:"childremoved",child:null},ge=class s extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Ur(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Dn,i=new pe,n=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ht},normalMatrix:{value:new Ut}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(id,t)}rotateY(t){return this.rotateOnAxis(nd,t)}rotateZ(t){return this.rotateOnAxis(sd,t)}translateOnAxis(t,e){return ed.copy(t).applyQuaternion(this.quaternion),this.position.add(ed.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(id,t)}translateY(t){return this.translateOnAxis(nd,t)}translateZ(t){return this.translateOnAxis(sd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ga.copy(t):ga.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wn.lookAt(so,ga,this.up):wn.lookAt(ga,so,this.up),this.quaternion.setFromRotationMatrix(wn),n&&(wn.extractRotation(n.matrixWorld),ar.setFromRotationMatrix(wn),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rd),lr.child=t,this.dispatchEvent(lr),lr.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rd),lr.child=t,this.dispatchEvent(lr),lr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,o=n.length;r<o;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,t,dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));n.material=a}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ge.DEFAULT_UP=new D(0,1,0);ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Je=class extends ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let m of t.hand.values()){let g=e.getJointPose(m,i),_=this._getHandJoint(c,m);g!==null&&(_.matrix.fromArray(g.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=g.radius),_.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},up={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},_a={h:0,s:0,l:0};function hh(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Zt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Zt.workingColorSpace){if(t=ru(t,1),e=Vt(e,0,1),i=Vt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=hh(o,r,t+1/3),this.g=hh(o,r,t),this.b=hh(o,r,t-1/3)}return Zt.colorSpaceToWorking(this,n),this}setStyle(t,e=Le){function i(r){r!==void 0&&parseFloat(r)<1&&It("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:It("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);It("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){let i=up[t.toLowerCase()];return i!==void 0?this.setHex(i,e):It("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return Zt.workingToColorSpace(ri.copy(this),t),Math.round(Vt(ri.r*255,0,255))*65536+Math.round(Vt(ri.g*255,0,255))*256+Math.round(Vt(ri.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.workingToColorSpace(ri.copy(this),e);let i=ri.r,n=ri.g,r=ri.b,o=Math.max(i,n,r),a=Math.min(i,n,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Zt.workingColorSpace){return Zt.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Le){Zt.workingToColorSpace(ri.copy(this),t);let e=ri.r,i=ri.g,n=ri.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(_a);let i=fo(is.h,_a.h,e),n=fo(is.s,_a.s,e),r=fo(is.l,_a.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new rt;rt.NAMES=up;var yo=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new rt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var as=class extends ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new D,An=new D,uh=new D,Rn=new D,cr=new D,hr=new D,od=new D,fh=new D,dh=new D,ph=new D,mh=new me,gh=new me,_h=new me,os=class s{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ji.subVectors(t,e),n.cross(ji);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ji.subVectors(n,e),An.subVectors(i,e),uh.subVectors(t,e);let o=ji.dot(ji),a=ji.dot(An),l=ji.dot(uh),c=An.dot(An),h=An.dot(uh),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Rn)===null?!1:Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(t,e,i,n,r,o,a,l){return this.getBarycoord(t,e,i,n,Rn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rn.x),l.addScaledVector(o,Rn.y),l.addScaledVector(a,Rn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,o){return mh.setScalar(0),gh.setScalar(0),_h.setScalar(0),mh.fromBufferAttribute(t,e),gh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,n),o.setScalar(0),o.addScaledVector(mh,r.x),o.addScaledVector(gh,r.y),o.addScaledVector(_h,r.z),o}static isFrontFacing(t,e,i,n){return ji.subVectors(i,e),An.subVectors(t,e),ji.cross(An).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),An.subVectors(this.a,this.b),ji.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,o,a;cr.subVectors(n,i),hr.subVectors(r,i),fh.subVectors(t,i);let l=cr.dot(fh),c=hr.dot(fh);if(l<=0&&c<=0)return e.copy(i);dh.subVectors(t,n);let h=cr.dot(dh),u=hr.dot(dh);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(cr,o);ph.subVectors(t,r);let d=cr.dot(ph),p=hr.dot(ph);if(p>=0&&d<=p)return e.copy(r);let m=d*c-l*p;if(m<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(hr,a);let g=h*p-d*u;if(g<=0&&u-h>=0&&d-p>=0)return od.subVectors(r,n),a=(u-h)/(u-h+(d-p)),e.copy(n).addScaledVector(od,a);let _=1/(g+m+f);return o=m*_,a=f*_,e.copy(i).addScaledVector(cr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,tn):tn.fromBufferAttribute(r,o),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xa.copy(i.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let n=t.children;for(let r=0,o=n.length;r<o;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ro),va.subVectors(this.max,ro),ur.subVectors(t.a,ro),fr.subVectors(t.b,ro),dr.subVectors(t.c,ro),ns.subVectors(fr,ur),ss.subVectors(dr,fr),Ns.subVectors(ur,dr);let e=[0,-ns.z,ns.y,0,-ss.z,ss.y,0,-Ns.z,Ns.y,ns.z,0,-ns.x,ss.z,0,-ss.x,Ns.z,0,-Ns.x,-ns.y,ns.x,0,-ss.y,ss.x,0,-Ns.y,Ns.x,0];return!xh(e,ur,fr,dr,va)||(e=[1,0,0,0,1,0,0,0,1],!xh(e,ur,fr,dr,va))?!1:(ya.crossVectors(ns,ss),e=[ya.x,ya.y,ya.z],xh(e,ur,fr,dr,va))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new D,new D,new D,new D,new D,new D,new D,new D],tn=new D,xa=new fn,ur=new D,fr=new D,dr=new D,ns=new D,ss=new D,Ns=new D,ro=new D,va=new D,ya=new D,Us=new D;function xh(s,t,e,i,n){for(let r=0,o=s.length-3;r<=o;r+=3){Us.fromArray(s,r);let a=n.x*Math.abs(Us.x)+n.y*Math.abs(Us.y)+n.z*Math.abs(Us.z),l=t.dot(Us),c=e.dot(Us),h=i.dot(Us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ie=new D,Ma=new Mt,_g=0,te=class extends un{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=sp,this.updateRanges=[],this.gpuType=qi,this.version=0,this._normalizationScale=t!==void 0?au(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ma.fromBufferAttribute(this,e),Ma.applyMatrix3(t),this.setXY(e,Ma.x,Ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):hp(t,this.array)}};var Mo=class extends te{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var So=class extends te{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Dt=class extends te{constructor(t,e,i){super(new Float32Array(t),e,i)}},xg=new fn,oo=new D,vh=new D,dn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xg.setFromPoints(t).getCenter(i);let n=0;for(let r=0,o=t.length;r<o;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(oo,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(vh)),this.expandByPoint(oo.copy(t.center).sub(vh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},vg=0,Gi=new Ht,yh=new ge,pr=new D,Ci=new fn,ao=new fn,We=new D,$t=class s extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=Ur(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(W0(t)?So:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ut().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,i){return Gi.makeTranslation(t,e,i),this.applyMatrix4(Gi),this}scale(t,e,i){return Gi.makeScale(t,e,i),this.applyMatrix4(Gi),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pr).negate(),this.translate(pr.x,pr.y,pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let o=t[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&It("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ao.setFromBufferAttribute(a),this.morphTargetsRelative?(We.addVectors(Ci.min,ao.min),Ci.expandByPoint(We),We.addVectors(Ci.max,ao.max),Ci.expandByPoint(We)):(Ci.expandByPoint(ao.min),Ci.expandByPoint(ao.max))}Ci.getCenter(i);let n=0;for(let r=0,o=t.count;r<o;r++)We.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(We));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)We.fromBufferAttribute(a,c),l&&(pr.fromBufferAttribute(t,c),We.add(pr)),n=Math.max(n,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new te(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let A=0;A<i.count;A++)a[A]=new D,l[A]=new D;let h=new D,u=new D,f=new D,d=new Mt,p=new Mt,m=new Mt,g=new D,_=new D;function v(A,R,I){c[A]=c[R]=c[I]=1,h.fromBufferAttribute(i,A),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,I),d.fromBufferAttribute(r,A),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,I),u.sub(h),f.sub(h),p.sub(d),m.sub(d);let U=1/(p.x*m.y-m.x*p.y);isFinite(U)&&(g.copy(u).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(U),_.copy(f).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(U),a[A].add(g),a[R].add(g),a[I].add(g),l[A].add(_),l[R].add(_),l[I].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let A=0,R=M.length;A<R;++A){let I=M[A],U=I.start,z=I.count;for(let P=U,B=U+z;P<B;P+=3)v(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let y=new D,b=new D,T=new D,x=new D;function S(A){T.fromBufferAttribute(n,A),x.copy(T);let R=a[A];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),b.crossVectors(x,R);let U=b.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,U)}for(let A=0,R=i.count;A<R;++A)c[A]&&S(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let m=0,g=l.length;m<g;m++){a.isInterleavedBufferAttribute?d=l[m]*a.data.stride+a.offset:d=l[m]*h;for(let _=0;_<h;_++)f[p++]=c[d++]}return new te(f,h,u)}if(this.index===null)return It("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mh=new D,yg=new D,Mg=new Ut,en=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Mh.subVectors(i,e).cross(yg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Mh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Mg.getNormalMatrix(t),n=this.coplanarPoint(Mh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Sg=0,pn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ur(),this.name="",this.type="Material",this.blending=Lr,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bh,this.blendDst=zh,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){It(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){It(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=n(t.textures),o=n(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new en().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Pn=new D,Sh=new D,Sa=new D,ba=new D,wr=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Sh.copy(t).add(e).multiplyScalar(.5),Sa.copy(e).sub(t).normalize(),ba.copy(this.origin).sub(Sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Sa),a=ba.dot(this.direction),l=-ba.dot(Sa),c=ba.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let m=1/h;u*=m,f*=m,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Sh).addScaledVector(Sa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Pn.subVectors(t.center,this.origin);let i=Pn.dot(this.direction),n=Pn.dot(Pn)-i*i,r=t.radius*t.radius;if(n>r)return null;let o=Math.sqrt(r-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>n||((r>i||isNaN(i))&&(i=r),(o<n||isNaN(n))&&(n=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,i,n,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,m=e.y-o.y,g=e.z-o.z,_=i.x-o.x,v=i.y-o.y,M=i.z-o.z,y=Math.abs(l),b=Math.abs(c),T=Math.abs(h),x,S,A,R,I,U,z,P,B,G,F,et;if(y>=b&&y>=T?(A=l,U=u,B=p,et=_,l>=0?(x=c,S=h,R=f,I=d,z=m,P=g,G=v,F=M):(x=h,S=c,R=d,I=f,z=g,P=m,G=M,F=v)):b>=T?(A=c,U=f,B=m,et=v,c>=0?(x=h,S=l,R=d,I=u,z=g,P=p,G=M,F=_):(x=l,S=h,R=u,I=d,z=p,P=g,G=_,F=M)):(A=h,U=d,B=g,et=M,h>=0?(x=l,S=c,R=u,I=f,z=p,P=m,G=_,F=v):(x=c,S=l,R=f,I=u,z=m,P=p,G=v,F=_)),A===0)return null;let W=x/A,$=S/A,j=1/A,_t=R-W*U,Rt=I-$*U,q=z-W*B,Q=P-$*B,it=G-W*et,vt=F-$*et,nt=it*Q-vt*q,bt=_t*vt-Rt*it,ee=q*Rt-Q*_t;if(n){if(nt<0||bt<0||ee<0)return null}else if((nt<0||bt<0||ee<0)&&(nt>0||bt>0||ee>0))return null;let Pt=nt+bt+ee;if(Pt===0)return null;let se=j*(nt*U+bt*B+ee*et);return(Pt>0?se<0:se>0)?null:this.at(se/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ad=new Ht,Fs=new wr,Ta=new dn,ld=new D,Ea=new D,wa=new D,Aa=new D,bh=new D,Ra=new D,cd=new D,Ca=new D,Wt=class extends ge{constructor(t=new $t,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let a=this.morphTargetInfluences;if(r&&a){Ra.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(bh.fromBufferAttribute(u,t),o?Ra.addScaledVector(bh,h):Ra.addScaledVector(bh.sub(e),h))}e.add(Ra)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ta.copy(i.boundingSphere),Ta.applyMatrix4(r),Fs.copy(t.ray).recast(t.near),!(Ta.containsPoint(Fs.origin)===!1&&(Fs.intersectSphere(Ta,ld)===null||Fs.origin.distanceToSquared(ld)>(t.far-t.near)**2))&&(ad.copy(r).invert(),Fs.copy(t.ray).applyMatrix4(ad),!(i.boundingBox!==null&&Fs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Fs)))}_computeIntersections(t,e,i){let n,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){let T=a.getX(y),x=a.getX(y+1),S=a.getX(y+2);n=Pa(this,_,t,i,c,h,u,T,x,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);n=Pa(this,o,t,i,c,h,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,m=f.length;p<m;p++){let g=f[p],_=o[g.materialIndex],v=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=v,b=M;y<b;y+=3){let T=y,x=y+1,S=y+2;n=Pa(this,_,t,i,c,h,u,T,x,S),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,d.start),m=Math.min(l.count,d.start+d.count);for(let g=p,_=m;g<_;g+=3){let v=g,M=g+1,y=g+2;n=Pa(this,o,t,i,c,h,u,v,M,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function bg(s,t,e,i,n,r,o,a){let l;if(t.side===Qe?l=i.intersectTriangle(o,r,n,!0,a):l=i.intersectTriangle(n,r,o,t.side===ds,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ca);return c<e.near||c>e.far?null:{distance:c,point:Ca.clone(),object:s}}function Pa(s,t,e,i,n,r,o,a,l,c){s.getVertexPosition(a,Ea),s.getVertexPosition(l,wa),s.getVertexPosition(c,Aa);let h=bg(s,t,e,i,Ea,wa,Aa,cd);if(h){let u=new D;os.getBarycoord(cd,Ea,wa,Aa,u),n&&(h.uv=os.getInterpolatedAttribute(n,a,l,c,u,new Mt)),r&&(h.uv1=os.getInterpolatedAttribute(r,a,l,c,u,new Mt)),o&&(h.normal=os.getInterpolatedAttribute(o,a,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};os.getNormal(Ea,wa,Aa,f.normal),h.face=f,h.barycoord=u}return h}var Nn=class extends pi{constructor(t=null,e=1,i=1,n,r,o,a,l,c=qe,h=qe,u,f){super(null,o,a,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ar=class extends te{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},mr=new Ht,hd=new Ht,Ia=[],ud=new fn,Tg=new Ht,lo=new Wt,co=new dn,Pi=class extends Wt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ar(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),ud.copy(t.boundingBox).applyMatrix4(mr),this.boundingBox.union(ud)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,mr),co.copy(t.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(co)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),t.ray.intersectsSphere(co)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,mr),hd.multiplyMatrices(i,mr),lo.matrixWorld=hd,lo.raycast(t,Ia);for(let o=0,a=Ia.length;o<a;o++){let l=Ia[o];l.instanceId=r,l.object=this,e.push(l)}Ia.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nn(new Float32Array(n*this.count),n,this.count,Rl,qi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Os=new dn,Eg=new Mt(.5,.5),La=new D,ls=class{constructor(t=new en,e=new en,i=new en,n=new en,r=new en,o=new en){this.planes=[t,e,i,n,r,o]}set(t,e,i,n,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(n),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Wi,i=!1){let n=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],m=r[9],g=r[10],_=r[11],v=r[12],M=r[13],y=r[14],b=r[15];if(n[0].setComponents(c-o,d-h,_-p,b-v).normalize(),n[1].setComponents(c+o,d+h,_+p,b+v).normalize(),n[2].setComponents(c+a,d+u,_+m,b+M).normalize(),n[3].setComponents(c-a,d-u,_-m,b-M).normalize(),i)n[4].setComponents(l,f,g,y).normalize(),n[5].setComponents(c-l,d-f,_-g,b-y).normalize();else if(n[4].setComponents(c-l,d-f,_-g,b-y).normalize(),e===Wi)n[5].setComponents(c+l,d+f,_+g,b+y).normalize();else if(e===Sr)n[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Os)}intersectsSprite(t){Os.center.set(0,0,0);let e=Eg.distanceTo(t.center);return Os.radius=.7071067811865476+e,Os.applyMatrix4(t.matrixWorld),this.intersectsSphere(Os)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(La.x=n.normal.x>0?t.max.x:t.min.x,La.y=n.normal.y>0?t.max.y:t.min.y,La.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(La)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fd=new Ht,tl=class s{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];fd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ls),i[n].setFromProjectionMatrix(fd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ls),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var el=class extends pn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},il=new D,nl=new D,dd=new Ht,ho=new wr,Da=new dn,Th=new D,pd=new D,sl=class extends ge{constructor(t=new $t,e=new el){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)il.fromBufferAttribute(e,n-1),nl.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=il.distanceTo(nl);t.setAttribute("lineDistance",new Dt(i,1))}else It("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Da.copy(i.boundingSphere),Da.applyMatrix4(n),Da.radius+=r,t.ray.intersectsSphere(Da)===!1)return;dd.copy(n).invert(),ho.copy(t.ray).applyMatrix4(dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let _=h.getX(m),v=h.getX(m+1),M=Na(this,t,ho,l,_,v,m);M&&e.push(M)}if(this.isLineLoop){let m=h.getX(p-1),g=h.getX(d),_=Na(this,t,ho,l,m,g,p-1);_&&e.push(_)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let m=d,g=p-1;m<g;m+=c){let _=Na(this,t,ho,l,m,m+1,m);_&&e.push(_)}if(this.isLineLoop){let m=Na(this,t,ho,l,p-1,d,p-1);m&&e.push(m)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Na(s,t,e,i,n,r,o){let a=s.geometry.attributes.position;if(il.fromBufferAttribute(a,n),nl.fromBufferAttribute(a,r),e.distanceSqToSegment(il,nl,Th,pd)>i)return;Th.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Th);if(!(c<t.near||c>t.far))return{distance:c,point:pd.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var md=new D,gd=new D,bo=class extends sl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)md.fromBufferAttribute(e,n),gd.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+md.distanceTo(gd);t.setAttribute("lineDistance",new Dt(i,1))}else It("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rl=class extends pn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_d=new Ht,Ph=new wr,Ua=new dn,Fa=new D,To=class extends ge{constructor(t=new $t,e=new rl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ua.copy(i.boundingSphere),Ua.applyMatrix4(n),Ua.radius+=r,t.ray.intersectsSphere(Ua)===!1)return;_d.copy(n).invert(),Ph.copy(t.ray).applyMatrix4(_d);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,m=d;p<m;p++){let g=c.getX(p);Fa.fromBufferAttribute(u,g),xd(Fa,g,l,n,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,m=d;p<m;p++)Fa.fromBufferAttribute(u,p),xd(Fa,p,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=n.length;r<o;r++){let a=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xd(s,t,e,i,n,r,o){let a=Ph.distanceSqToPoint(s);if(a<e){let l=new D;Ph.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Eo=class extends pi{constructor(t=[],e=Ws,i,n,r,o,a,l,c,h){super(t,e,i,n,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wo=class extends pi{constructor(t,e,i,n,r,o,a,l,c){super(t,e,i,n,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Un=class extends pi{constructor(t,e,i=rn,n,r,o,a=qe,l=qe,c,h=Ln,u=1){if(h!==Ln&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ao=class extends Un{constructor(t,e=rn,i=Ws,n,r,o=qe,a=qe,l,c=Ln){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ro=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},we=class s extends $t{constructor(t=1,e=1,i=1,n=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:o};let a=this;n=Math.floor(n),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,n,o,2),p("x","z","y",1,-1,t,i,-e,n,o,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function p(m,g,_,v,M,y,b,T,x,S,A){let R=y/x,I=b/S,U=y/2,z=b/2,P=T/2,B=x+1,G=S+1,F=0,et=0,W=new D;for(let $=0;$<G;$++){let j=$*I-z;for(let _t=0;_t<B;_t++){let Rt=_t*R-U;W[m]=Rt*v,W[g]=j*M,W[_]=P,c.push(W.x,W.y,W.z),W[m]=0,W[g]=0,W[_]=T>0?1:-1,h.push(W.x,W.y,W.z),u.push(_t/x),u.push(1-$/S),F+=1}}for(let $=0;$<S;$++)for(let j=0;j<x;j++){let _t=f+j+B*$,Rt=f+j+B*($+1),q=f+(j+1)+B*($+1),Q=f+(j+1)+B*$;l.push(_t,Rt,Q),l.push(Rt,q,Q),et+=6}a.addGroup(d,et,A),d+=et,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fn=class s extends $t{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new D,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ke=class s extends $t{constructor(t=1,e=1,i=1,n=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,m=[],g=i/2,_=0;v(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(f,3)),this.setAttribute("uv",new Dt(d,2));function v(){let y=new D,b=new D,T=0,x=(e-t)/i;for(let S=0;S<=r;S++){let A=[],R=S/r,I=R*(e-t)+t;for(let U=0;U<=n;U++){let z=U/n,P=z*l+a,B=Math.sin(P),G=Math.cos(P);b.x=I*B,b.y=-R*i+g,b.z=I*G,u.push(b.x,b.y,b.z),y.set(B,x,G).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-R),A.push(p++)}m.push(A)}for(let S=0;S<n;S++)for(let A=0;A<r;A++){let R=m[A][S],I=m[A+1][S],U=m[A+1][S+1],z=m[A][S+1];(t>0||A!==0)&&(h.push(R,I,z),T+=3),(e>0||A!==r-1)&&(h.push(I,U,z),T+=3)}c.addGroup(_,T,0),_+=T}function M(y){let b=p,T=new Mt,x=new D,S=0,A=y===!0?t:e,R=y===!0?1:-1;for(let U=1;U<=n;U++)u.push(0,g*R,0),f.push(0,R,0),d.push(.5,.5),p++;let I=p;for(let U=0;U<=n;U++){let P=U/n*l+a,B=Math.cos(P),G=Math.sin(P);x.x=A*G,x.y=g*R,x.z=A*B,u.push(x.x,x.y,x.z),f.push(0,R,0),T.x=B*.5+.5,T.y=G*.5*R+.5,d.push(T.x,T.y),p++}for(let U=0;U<n;U++){let z=b+U,P=I+U;y===!0?h.push(P,P+1,z):h.push(P+1,P,z),S+=3}c.addGroup(_,S,y===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ks=class s extends Ke{constructor(t=1,e=1,i=32,n=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,n,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ol=class s extends $t{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],o=[];a(n),c(i),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let M=new D,y=new D,b=new D;for(let T=0;T<e.length;T+=3)d(e[T+0],M),d(e[T+1],y),d(e[T+2],b),l(M,y,b,v)}function l(v,M,y,b){let T=b+1,x=[];for(let S=0;S<=T;S++){x[S]=[];let A=v.clone().lerp(y,S/T),R=M.clone().lerp(y,S/T),I=T-S;for(let U=0;U<=I;U++)U===0&&S===T?x[S][U]=A:x[S][U]=A.clone().lerp(R,U/I)}for(let S=0;S<T;S++)for(let A=0;A<2*(T-S)-1;A++){let R=Math.floor(A/2);A%2===0?(f(x[S][R+1]),f(x[S+1][R]),f(x[S][R])):(f(x[S][R+1]),f(x[S+1][R+1]),f(x[S+1][R]))}}function c(v){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(v),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let v=new D;for(let M=0;M<r.length;M+=3){v.x=r[M+0],v.y=r[M+1],v.z=r[M+2];let y=g(v)/2/Math.PI+.5,b=_(v)/Math.PI+.5;o.push(y,1-b)}p(),u()}function u(){for(let v=0;v<o.length;v+=6){let M=o[v+0],y=o[v+2],b=o[v+4],T=Math.max(M,y,b),x=Math.min(M,y,b);T>.9&&x<.1&&(M<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),b<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,M){let y=v*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function p(){let v=new D,M=new D,y=new D,b=new D,T=new Mt,x=new Mt,S=new Mt;for(let A=0,R=0;A<r.length;A+=9,R+=6){v.set(r[A+0],r[A+1],r[A+2]),M.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),T.set(o[R+0],o[R+1]),x.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),b.copy(v).add(M).add(y).divideScalar(3);let I=g(b);m(T,R+0,v,I),m(x,R+2,M,I),m(S,R+4,y,I)}}function m(v,M,y,b){b<0&&v.x===1&&(o[M]=v.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Hs=class s extends ol{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Co=class s extends $t{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,n=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:n},e=Math.floor(e),n=Vt(n,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new D,f=new Mt,d=new D,p=new D,m=new D,g=0,_=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,d.x=_*1,d.y=-g,d.z=_*0,m.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:g=t[v+1].x-t[v].x,_=t[v+1].y-t[v].y,d.x=_*1,d.y=-g,d.z=_*0,p.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),l.push(d.x,d.y,d.z),m.copy(p)}for(let v=0;v<=e;v++){let M=i+v*h*n,y=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*y,u.y=t[T].y,u.z=t[T].x*b,o.push(u.x,u.y,u.z),f.x=v/e,f.y=T/(t.length-1),a.push(f.x,f.y);let x=l[3*T+0]*y,S=l[3*T+1],A=l[3*T+0]*b;c.push(x,S,A)}}for(let v=0;v<e;v++)for(let M=0;M<t.length-1;M++){let y=M+v*t.length,b=y,T=y+t.length,x=y+t.length+1,S=y+1;r.push(b,T,S),r.push(x,S,T)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var yi=class s extends $t{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],m=[],g=[];for(let _=0;_<h;_++){let v=_*f-o;for(let M=0;M<c;M++){let y=M*u-r;p.push(y,-v,0),m.push(0,0,1),g.push(M/a),g.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let M=v+c*_,y=v+c*(_+1),b=v+1+c*(_+1),T=v+1+c*_;d.push(M,y,T),d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(m,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var mn=class s extends $t{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new D,f=new D,d=[],p=[],m=[],g=[];for(let _=0;_<=i;_++){let v=[],M=_/i,y=o+M*a,b=t*Math.cos(y),T=Math.sqrt(t*t-b*b),x=0;_===0&&o===0?x=.5/e:_===i&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let A=S/e,R=n+A*r;u.x=-T*Math.cos(R),u.y=b,u.z=T*Math.sin(R),p.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),g.push(A+x,1-M),v.push(c++)}h.push(v)}for(let _=0;_<i;_++)for(let v=0;v<e;v++){let M=h[_][v+1],y=h[_][v],b=h[_+1][v],T=h[_+1][v+1];(_!==0||o>0)&&d.push(M,y,T),(_!==i-1||l<Math.PI)&&d.push(y,b,T)}this.setIndex(d),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(m,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Po=class s extends $t{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new D,d=new D,p=new D;for(let m=0;m<=i;m++){let g=o+m/i*a;for(let _=0;_<=n;_++){let v=_/n*r;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(_/n),u.push(m/i)}}for(let m=1;m<=i;m++)for(let g=1;g<=n;g++){let _=(n+1)*m+g-1,v=(n+1)*(m-1)+g-1,M=(n+1)*(m-1)+g,y=(n+1)*m+g;l.push(_,v,y),l.push(v,M,y)}this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function qs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(vd(n))n.isRenderTargetTexture?(It("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(vd(n[0])){let r=[];for(let o=0,a=n.length;o<a;o++)r[o]=n[o].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ci(s){let t={};for(let e=0;e<s.length;e++){let i=qs(s[e]);for(let n in i)t[n]=i[n]}return t}function vd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wg(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function lu(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}var Li={clone:qs,merge:ci},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jt=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=wg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?e.uniforms[n]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[n]={type:"m4",value:o.toArray()}:e.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new D().fromArray(n.value);break;case"v4":this.uniforms[i].value=new me().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ut().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Ht().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},al=class extends jt{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ai=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Rr=class extends ai{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Bs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var ll=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function gr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Oa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var cs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let o;e:{n:if(!(t<n)){for(let a=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=n,n=e[++i],t<n)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break i}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let o=0;o!==n;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends cs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ah,endingEnd:Ah}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,o=t+1,a=n[r],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:r=t,a=2*e-i;break;case Ch:r=n.length-2,a=e+n[r]-n[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*i-e;break;case Ch:o=1,l=i+n[1]-n[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(n-e),m=p*p,g=m*p,_=-f*g+2*f*m-f*p,v=(1+f)*g+(-1.5-2*f)*m+(-.5+f)*p+1,M=(-1-d)*g+(1.5+d)*m+.5*p,y=d*g-d*m;for(let b=0;b!==a;++b)r[b]=_*o[h+b]+v*o[c+b]+M*o[l+b]+y*o[u+b];return r}},ul=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fl=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},dl=class extends cs{interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),m=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*m+o[l+g]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let m=o[c+p],g=o[l+p],_=d*f+p*2,v=u[_],M=u[_+1],y=t*f+p*2,b=h[y],T=h[y+1],x=Pg(i,e,v,b,n);r[p]=fp(x,m,M,T,g)}return r}};function fp(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Cg(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Pg(s,t,e,i,n){let r=(s-t)/(n-t);for(let o=0;o<8;o++){let a=fp(r,t,e,i,n)-s;if(Math.abs(a)<1e-10)break;let l=Cg(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=gr(e,this.TimeBufferType),this.values=gr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:gr(t.times,Array),values:gr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Oa(t.settings)&&(i.settings={inTangents:gr(t.settings.inTangents,Array),outTangents:gr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new dl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case po:e=this.InterpolantFactoryMethodDiscrete;break;case Ja:e=this.InterpolantFactoryMethodLinear;break;case ka:e=this.InterpolantFactoryMethodSmooth;break;case wh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return It("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return po;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return ka;case this.InterpolantFactoryMethodBezier:return wh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Oa(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Oa(this.settings)&&(Md(this.settings.inTangents,t),Md(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,o=n-1;for(;r!==n&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==n){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Nt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(n!==void 0&&X0(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Nt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===ka,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(n)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let m=e[u+p];if(m!==e[f+p]||m!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Oa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function yd(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Md(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Ja;var hs=class extends Ii{constructor(t,e,i){super(t,e,i)}};hs.prototype.ValueTypeName="bool";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=po;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};pl.prototype.ValueTypeName="color";var ml=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};ml.prototype.ValueTypeName="number";var gl=class extends cs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(n-e),c=t*a;for(let h=c+a;c!==h;c+=4)pe.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends Ii{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=po;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Ii{constructor(t,e,i,n){super(t,e,i,n)}};_l.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,i){let n=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&n.onStart!==void 0&&n.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new xl,vl=class{constructor(t){this.manager=t!==void 0?t:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends ge{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Gs=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eh=new Ht,Sd=new D,bd=new D,Lo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Sd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Sd),bd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=n?n.z/r.x:1,a=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===Sr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ba=new D,za=new pe,hn=new D,Do=class extends ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ba,za,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ba,za,hn),hn.x===1&&hn.y===1&&hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,hn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new D,Td=new Mt,Ed=new Mt,Xe=class extends Do{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=zs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zs*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rs.x,rs.y).multiplyScalar(-t/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(rs.x,rs.y).multiplyScalar(-t/rs.z)}getViewSize(t,e){return this.getViewBounds(t,Td,Ed),e.subVectors(Ed,Td)}setViewOffset(t,e,i,n,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*n/l,e-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ih=class extends Lo{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=zs*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},No=class extends Cr{constructor(t,e,i=0,n=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.distance=i,this.angle=n,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ih}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var On=class extends Do{constructor(t=-1,e=1,i=1,n=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,o=i+t,a=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lh=class extends Lo{constructor(){super(new On(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ge.DEFAULT_UP),this.updateMatrix(),this.target=new ge,this.shadow=new Lh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var _r=-90,xr=1,Pr=class extends ge{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Xe(_r,xr,t,e);n.layers=this.layers,this.add(n);let r=new Xe(_r,xr,t,e);r.layers=this.layers,this.add(r);let o=new Xe(_r,xr,t,e);o.layers=this.layers,this.add(o);let a=new Xe(_r,xr,t,e);a.layers=this.layers,this.add(a);let l=new Xe(_r,xr,t,e);l.layers=this.layers,this.add(l);let c=new Xe(_r,xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Sr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let m=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=m,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},yl=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Uo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Ig.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Ig(){this._document.hidden===!1&&this.reset()}var cu="\\[\\]\\.:\\/",Lg=new RegExp("["+cu+"]","g"),hu="[^"+cu+"]",Dg="[^"+cu.replace("\\.","")+"]",Ng=/((?:WC+[\/:])*)/.source.replace("WC",hu),Ug=/(WCOD+)?/.source.replace("WCOD",Dg),Fg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hu),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hu),Bg=new RegExp("^"+Ng+Ug+Fg+Og+"$"),zg=["material","materials","bones","map"],Dh=class{constructor(t,e,i){let n=i||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ue=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){It("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[n];if(o===void 0){let c=e.nodeName;Nt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Dh;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Hb=new Float32Array(1);var gu=class gu{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};gu.prototype.isMatrix2=!0;var Nh=gu;function uu(s,t,e,i){let n=kg(i);switch(e){case Qh:return s*t;case Rl:return s*t/n.components*n.byteLength;case Cl:return s*t/n.components*n.byteLength;case ps:return s*t*2/n.components*n.byteLength;case Pl:return s*t*2/n.components*n.byteLength;case jh:return s*t*3/n.components*n.byteLength;case mi:return s*t*4/n.components*n.byteLength;case Il:return s*t*4/n.components*n.byteLength;case zo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ho:case Go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(s,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(s,8)*Math.max(t,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bl:case Vo:case Hl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Gl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $l:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ic:case nc:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case rc:case oc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Wo:case ac:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(s){switch(s){case Mi:case Zh:return{byteLength:1,components:1};case Nr:case $h:case Ae:return{byteLength:2,components:1};case wl:case Al:return{byteLength:2,components:4};case rn:case El:case qi:return{byteLength:4,components:1};case Jh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?It("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Up(){let s=null,t=!1,e=null,i=null;function n(r,o){i=s.requestAnimationFrame(n),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Yg(s){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],m=u[d];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let m=u[d];s.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:r,update:o}}var Zg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,t_=`#ifdef USE_AOMAP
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
#endif`,e_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i_=`#ifdef USE_BATCHING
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
#endif`,n_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,s_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,r_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,o_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a_=`#ifdef USE_IRIDESCENCE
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
#endif`,l_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,p_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,m_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,g_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,__=`#define PI 3.141592653589793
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
} // validated`,x_=`vec3 transformedNormal = objectNormal;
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
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,R_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,L_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N_=`#ifdef USE_GRADIENTMAP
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
}`,U_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,B_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,z_=`#ifdef USE_ENVMAP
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
#endif`,k_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,X_=`uniform sampler2D dfgLUT;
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
}`,q_=`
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
#endif`,Y_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,J_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ex=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nx=`#if defined( USE_POINTS_UV )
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
#endif`,sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,rx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ax=`#if defined( USE_MORPHCOLORS )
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
#endif`,lx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cx=`#ifdef USE_MORPHTARGETS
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
#endif`,hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gx=`#ifdef USE_NORMALMAP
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
#endif`,_x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ex=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ax=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ix=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lx=`float getShadowMask() {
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
}`,Dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nx=`#ifdef USE_SKINNING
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
#endif`,Ux=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fx=`#ifdef USE_SKINNING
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
#endif`,Ox=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hx=`#ifdef USE_TRANSMISSION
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
#endif`,Gx=`#ifdef USE_TRANSMISSION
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
#endif`,Vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Yx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zx=`uniform sampler2D t2D;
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
}`,$x=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jx=`uniform float backgroundBlurriness;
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
}`,Kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jx=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,iv=`#define DISTANCE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,dv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,vv=`#define TOON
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
}`,yv=`#define TOON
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
}`,Mv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,wv=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Zg,alphahash_pars_fragment:$g,alphamap_fragment:Jg,alphamap_pars_fragment:Kg,alphatest_fragment:Qg,alphatest_pars_fragment:jg,aomap_fragment:t_,aomap_pars_fragment:e_,batching_pars_vertex:i_,batching_vertex:n_,begin_vertex:s_,beginnormal_vertex:r_,bsdfs:o_,iridescence_fragment:a_,bumpmap_pars_fragment:l_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:h_,clipping_planes_pars_vertex:u_,clipping_planes_vertex:f_,color_fragment:d_,color_pars_fragment:p_,color_pars_vertex:m_,color_vertex:g_,common:__,defaultnormal_vertex:x_,displacementmap_pars_vertex:v_,displacementmap_vertex:y_,emissivemap_fragment:M_,emissivemap_pars_fragment:S_,colorspace_fragment:b_,colorspace_pars_fragment:T_,envmap_fragment:E_,envmap_common_pars_fragment:w_,envmap_pars_fragment:A_,envmap_pars_vertex:R_,envmap_physical_pars_fragment:z_,envmap_vertex:C_,fog_vertex:P_,fog_pars_vertex:I_,fog_fragment:L_,fog_pars_fragment:D_,gradientmap_pars_fragment:N_,lightmap_pars_fragment:U_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:O_,lights_pars_begin:B_,lights_toon_fragment:k_,lights_toon_pars_fragment:H_,lights_phong_fragment:G_,lights_phong_pars_fragment:V_,lights_physical_fragment:W_,lights_physical_pars_fragment:X_,lights_fragment_begin:q_,lights_fragment_maps:Y_,lights_fragment_end:Z_,lightprobes_pars_fragment:$_,logdepthbuf_fragment:J_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:Q_,logdepthbuf_vertex:j_,map_fragment:tx,map_pars_fragment:ex,map_particle_fragment:ix,map_particle_pars_fragment:nx,metalnessmap_fragment:sx,metalnessmap_pars_fragment:rx,morphinstance_vertex:ox,morphcolor_vertex:ax,morphnormal_vertex:lx,morphtarget_pars_vertex:cx,morphtarget_vertex:hx,normal_fragment_begin:ux,normal_fragment_maps:fx,normal_pars_fragment:dx,normal_pars_vertex:px,normal_vertex:mx,normalmap_pars_fragment:gx,clearcoat_normal_fragment_begin:_x,clearcoat_normal_fragment_maps:xx,clearcoat_pars_fragment:vx,iridescence_pars_fragment:yx,opaque_fragment:Mx,packing:Sx,premultiplied_alpha_fragment:bx,project_vertex:Tx,dithering_fragment:Ex,dithering_pars_fragment:wx,roughnessmap_fragment:Ax,roughnessmap_pars_fragment:Rx,shadowmap_pars_fragment:Cx,shadowmap_pars_vertex:Px,shadowmap_vertex:Ix,shadowmask_pars_fragment:Lx,skinbase_vertex:Dx,skinning_pars_vertex:Nx,skinning_vertex:Ux,skinnormal_vertex:Fx,specularmap_fragment:Ox,specularmap_pars_fragment:Bx,tonemapping_fragment:zx,tonemapping_pars_fragment:kx,transmission_fragment:Hx,transmission_pars_fragment:Gx,uv_pars_fragment:Vx,uv_pars_vertex:Wx,uv_vertex:Xx,worldpos_vertex:qx,background_vert:Yx,background_frag:Zx,backgroundCube_vert:$x,backgroundCube_frag:Jx,cube_vert:Kx,cube_frag:Qx,depth_vert:jx,depth_frag:tv,distance_vert:ev,distance_frag:iv,equirect_vert:nv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:hv,meshmatcap_vert:uv,meshmatcap_frag:fv,meshnormal_vert:dv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:_v,meshphysical_frag:xv,meshtoon_vert:vv,meshtoon_frag:yv,points_vert:Mv,points_frag:Sv,shadow_vert:bv,shadow_frag:Tv,sprite_vert:Ev,sprite_frag:wv},mt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},_n={basic:{uniforms:ci([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:ci([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:ci([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:ci([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:ci([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new rt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:ci([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:ci([mt.points,mt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:ci([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:ci([mt.common,mt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:ci([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:ci([mt.sprite,mt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:ci([mt.common,mt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:ci([mt.lights,mt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};_n.physical={uniforms:ci([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var cc={r:0,b:0,g:0},Av=new Ht,Fp=new Ut;Fp.set(-1,0,0,0,1,0,0,0,1);function Rv(s,t,e,i,n,r){let o=new rt(0),a=n===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let M=v.isScene===!0?v.background:null;if(M&&M.isTexture){let y=v.backgroundBlurriness>0;M=t.get(M,y)}return M}function p(v){let M=!1,y=d(v);y===null?g(o,a):y&&y.isColor&&(g(y,1),M=!0);let b=s.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(v,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Wt(new we(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:qs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,T,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fp),c.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ne,(h!==y||u!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Wt(new yi(2,2),new jt({name:"BackgroundMaterial",uniforms:qs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(y.colorSpace)!==ne,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function g(v,M){v.getRGB(cc,lu(s)),e.buffers.color.setClear(cc.r,cc.g,cc.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,g(o,a)},render:p,addToRenderList:m,dispose:_}}function Cv(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,o=!1;function a(I,U,z,P,B){let G=!1,F=u(I,P,z,U);r!==F&&(r=F,c(r.object)),G=d(I,P,z,B),G&&p(I,P,z,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(I,U,z,P),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function u(I,U,z,P){let B=P.wireframe===!0,G=i[U.id];G===void 0&&(G={},i[U.id]=G);let F=I.isInstancedMesh===!0?I.id:0,et=G[F];et===void 0&&(et={},G[F]=et);let W=et[z.id];W===void 0&&(W={},et[z.id]=W);let $=W[B];return $===void 0&&($=f(l()),W[B]=$),$}function f(I){let U=[],z=[],P=[];for(let B=0;B<e;B++)U[B]=0,z[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:z,attributeDivisors:P,object:I,attributes:{},index:null}}function d(I,U,z,P){let B=r.attributes,G=U.attributes,F=0,et=z.getAttributes();for(let W in et)if(et[W].location>=0){let j=B[W],_t=G[W];if(_t===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(_t=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(_t=I.instanceColor)),j===void 0||j.attribute!==_t||_t&&j.data!==_t.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function p(I,U,z,P){let B={},G=U.attributes,F=0,et=z.getAttributes();for(let W in et)if(et[W].location>=0){let j=G[W];j===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(j=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(j=I.instanceColor));let _t={};_t.attribute=j,j&&j.data&&(_t.data=j.data),B[W]=_t,F++}r.attributes=B,r.attributesNum=F,r.index=P}function m(){let I=r.newAttributes;for(let U=0,z=I.length;U<z;U++)I[U]=0}function g(I){_(I,0)}function _(I,U){let z=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;z[I]=1,P[I]===0&&(s.enableVertexAttribArray(I),P[I]=1),B[I]!==U&&(s.vertexAttribDivisor(I,U),B[I]=U)}function v(){let I=r.newAttributes,U=r.enabledAttributes;for(let z=0,P=U.length;z<P;z++)U[z]!==I[z]&&(s.disableVertexAttribArray(z),U[z]=0)}function M(I,U,z,P,B,G,F){F===!0?s.vertexAttribIPointer(I,U,z,B,G):s.vertexAttribPointer(I,U,z,P,B,G)}function y(I,U,z,P){m();let B=P.attributes,G=z.getAttributes(),F=U.defaultAttributeValues;for(let et in G){let W=G[et];if(W.location>=0){let $=B[et];if($===void 0&&(et==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),et==="instanceColor"&&I.instanceColor&&($=I.instanceColor)),$!==void 0){let j=$.normalized,_t=$.itemSize,Rt=t.get($);if(Rt===void 0)continue;let q=Rt.buffer,Q=Rt.type,it=Rt.bytesPerElement,vt=Q===s.INT||Q===s.UNSIGNED_INT||$.gpuType===El;if($.isInterleavedBufferAttribute){let nt=$.data,bt=nt.isInterleavedBuffer===!0?nt.stride:nt.itemSize,ee=$.offset;if(nt.isInstancedInterleavedBuffer||nt.isInstancedBufferAttribute){for(let Pt=0;Pt<W.locationSize;Pt++)_(W.location+Pt,nt.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Pt=0;Pt<W.locationSize;Pt++)g(W.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let Pt=0;Pt<W.locationSize;Pt++)M(W.location+Pt,_t/W.locationSize,Q,j,bt*it,(ee+_t/W.locationSize*Pt)*it,vt)}else{if($.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)_(W.location+nt,$.meshPerAttribute);I.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt);s.bindBuffer(s.ARRAY_BUFFER,q);for(let nt=0;nt<W.locationSize;nt++)M(W.location+nt,_t/W.locationSize,Q,j,_t*it,_t/W.locationSize*nt*it,vt)}}else if(F!==void 0){let j=F[et];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(W.location,j);break;case 3:s.vertexAttrib3fv(W.location,j);break;case 4:s.vertexAttrib4fv(W.location,j);break;default:s.vertexAttrib1fv(W.location,j)}}}}v()}function b(){A();for(let I in i){let U=i[I];for(let z in U){let P=U[z];for(let B in P){let G=P[B];for(let F in G)h(G[F].object),delete G[F];delete P[B]}}delete i[I]}}function T(I){if(i[I.id]===void 0)return;let U=i[I.id];for(let z in U){let P=U[z];for(let B in P){let G=P[B];for(let F in G)h(G[F].object),delete G[F];delete P[B]}}delete i[I.id]}function x(I){for(let U in i){let z=i[U];for(let P in z){let B=z[P];if(B[I.id]===void 0)continue;let G=B[I.id];for(let F in G)h(G[F].object),delete G[F];delete B[I.id]}}}function S(I){for(let U in i){let z=i[U],P=I.isInstancedMesh===!0?I.id:0,B=z[P];if(B!==void 0){for(let G in B){let F=B[G];for(let et in F)h(F[et].object),delete F[et];delete B[G]}delete z[P],Object.keys(z).length===0&&delete i[U]}}}function A(){R(),o=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:A,resetDefaultState:R,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function Pv(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Iv(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==mi&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Ae&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Mi&&x!==qi&&!S&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(It("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&It("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&It("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),T=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:T}}function Lv(s){let t=this,e=null,i=0,n=!1,r=!1,o=new en,a=new Ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,m=u.clipIntersection,g=u.clipShadows,_=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,M=v*4,y=_.clippingState||null;l.value=y,y=h(p,f,M,d);for(let b=0;b!==M;++b)y[b]=e[b];_.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let m=u!==null?u.length:0,g=null;if(m!==0){if(g=l.value,p!==!0||g===null){let _=d+m*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<_)&&(g=new Float32Array(_));for(let M=0,y=d;M!==m;++M,y+=4)o.copy(u[M]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}var Yo=class extends ye{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Eo(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new we(5,5,5),r=new jt({name:"CubemapFromEquirect",uniforms:qs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Bn});r.uniforms.tEquirect.value=e;let o=new Wt(n,r),a=e.minFilter;return e.minFilter===sn&&(e.minFilter=De),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,n);t.setRenderTarget(r)}},pp=256,Dv=3,Nv=20,Op=256,Bp=16,Uv=3,Fv=new D,Ov=new rt,Or=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new Wt(new we(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:o=256,position:a=Fv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,m=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(t.background=l.getClearColor(Ov));let g=new Pr(i,n,h);return g.position.copy(a),g.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=m,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_p(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pp,ou(t))}_fromTexture(t,e){t.mapping===Ws||t.mapping===Dr?this._setSize(t.image.length===0?pp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=mp(t,!1,!1),i=Math.log2(t)-Dv;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=mp(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ws||t.mapping===Dr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_p()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bv(),this._integrationMaterial=zv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bp);for(let o=0;o<=i;o++){let a=s.lodToRoughness(o,i);if(o>i-Uv)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Op*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function mp(s,t,e){return new Yo(s,{minFilter:sn,generateMipmaps:t,type:Ae,colorSpace:mo,depthBuffer:e})}function Zo(s,t,e){return new jt({name:s,uniforms:t,vertexShader:Gt.cube_vert,fragmentShader:e,side:Qe,blending:Bn,depthTest:!1,depthWrite:!1})}function Bv(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function zv(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function kv(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nv}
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
	`)}function gp(){return Zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _p(){return Zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Hv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Sl||d===bl)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let m=new Yo(p.height);return m.fromEquirectangularTexture(s,f),t.set(f,m),f.addEventListener("dispose",c),a(m.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Sl||d===bl,m=d===Ws||d===Dr;if(p||m){let g=e.get(f),_=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return i===null&&(i=new Or(s)),g=p?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return p&&v&&v.height>0||m&&v&&l(v)?(i===null&&(i=new Or(s)),g=p?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,d){return d===Sl?f.mapping=Ws:d===bl&&(f.mapping=Dr),f}function l(f){let d=0,p=6;for(let m=0;m<p;m++)f[m]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Gv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Bs("WebGLRenderer: "+i+" extension not supported."),n}}}function Vv(s,t,e,i){let n={},r=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let m=r.get(p);m&&(t.remove(m),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,m){return n[m.id]!==void 0||(m.addEventListener("dispose",a),n[m.id]=new WeakRef(m),o.register(m,m.id,m),e.memory.geometries++),m}function h(p){let m=p.attributes;for(let g in m)t.update(m[g],s.ARRAY_BUFFER)}function u(p){let m=p.index,g=p.attributes.position,_=0;if(g===void 0)return;let v=m!==null?m.array.length:g.array.length/3-1,M=g.count>=65535?So:Mo,y=new M(Math.ceil(v/3)*6,1),b=y.array;if(m!==null){let x=m.array;_=m.version;for(let S=0,A=0;S<v;S+=3){let R=x[S+0],I=x[S+1],U=x[S+2];b[A++]=R,b[A++]=I,b[A++]=I,b[A++]=U,b[A++]=U,b[A++]=R}}else{_=g.version;for(let x=0,S=0;x<v;x+=3){let A=x+0,R=x+1,I=x+2;b[S++]=A,b[S++]=R,b[S++]=R,b[S++]=I,b[S++]=I,b[S++]=A}}y.version=_;let T=r.get(p);T&&t.remove(T),r.set(p,y)}function f(p){let m=r.get(p);if(m){let g=p.index;g!==null&&m.version<g.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in n){let m=n[p].deref();m!==void 0&&l(m)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Wv(s,t,e){let i;function n(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let m=0;for(let g=0;g<d;g++)m+=f[g];e.update(m,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xv(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Nt("WebGLInfo: Unknown draw mode:",o);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function qv(s,t,e){let i=new WeakMap,n=new me;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let A=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),m===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let T=new Float32Array(y*b*4*u),x=new xo(T,y,b,u);x.type=qi,x.needsUpdate=!0;let S=M*4;for(let R=0;R<u;R++){let I=g[R],U=_[R],z=v[R],P=y*b*4*R;for(let B=0;B<I.count;B++){let G=B*S;d===!0&&(n.fromBufferAttribute(I,B),T[P+G+0]=n.x,T[P+G+1]=n.y,T[P+G+2]=n.z,T[P+G+3]=0),p===!0&&(n.fromBufferAttribute(U,B),T[P+G+4]=n.x,T[P+G+5]=n.y,T[P+G+6]=n.z,T[P+G+7]=0),m===!0&&(n.fromBufferAttribute(z,B),T[P+G+8]=n.x,T[P+G+9]=n.y,T[P+G+10]=n.z,T[P+G+11]=z.itemSize===4?n.w:1)}}f={count:u,texture:x,size:new Mt(y,b)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let d=0;for(let m=0;m<c.length;m++)d+=c[m];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Yv(s,t,e,i,n){let r=new WeakMap;function o(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Zv={[Hh]:"LINEAR_TONE_MAPPING",[Gh]:"REINHARD_TONE_MAPPING",[Vh]:"CINEON_TONE_MAPPING",[Oo]:"ACES_FILMIC_TONE_MAPPING",[Xh]:"AGX_TONE_MAPPING",[qh]:"NEUTRAL_TONE_MAPPING",[Wh]:"CUSTOM_TONE_MAPPING"};function $v(s,t,e,i,n,r){let o=new ye(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $t;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let u=new al({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Wt(h,u),d=new On(-1,1,1,-1,0,1),p=null,m=null,g=!1,_,v=null,M=[],y=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),l!==null&&l.setSize(b,T);for(let x=0;x<M.length;x++){let S=M[x];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let T=o.width,x=o.height;M.length>0&&a===null&&(a=new ye(T,x,{type:Ae,depthBuffer:!1,stencilBuffer:!1}),l=new ye(T,x,{type:Ae,depthBuffer:!1,stencilBuffer:!1}));let S=n===!0&&M.some(A=>A.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Un(T,x),r===!0&&(c.format=zn,c.type=Xs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let A=0;A<M.length;A++){let R=M[A];R.setSize&&R.setSize(T,x),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(b,T){if(g||b.toneMapping===Xi&&M.length===0)return!1;if(v=T,T!==null){let x=T.width,S=T.height;(o.width!==x||o.height!==S)&&this.setSize(x,S)}return y===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=Xi,!0},this.hasRenderPass=function(){return y},this.end=function(b,T){b.toneMapping=_,g=!0;let x=o,S=a;for(let A=0;A<M.length;A++){let R=M[A];R.enabled!==!1&&(R.render(b,S,x,T),R.needsSwap!==!1&&(x=S,S=S===a?l:a))}if(p!==b.outputColorSpace||m!==b.toneMapping){p=b.outputColorSpace,m=b.toneMapping,u.defines={},Zt.getTransfer(p)===ne&&(u.defines.SRGB_TRANSFER="");let A=Zv[m];A&&(u.defines[A]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(v),b.render(f,d),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var zp=new pi,kp=new Un(1,1),Hp=new Ao(1),Gp=new xo,Vp=new ja,Wp=new Eo,xp=[],vp=[],yp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function Br(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=xp[n];if(r===void 0&&(r=new Float32Array(n),xp[n]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Oe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function fc(s,t){let e=vp[t];e===void 0&&(e=new Int32Array(t),vp[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Jv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Kv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function Qv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function jv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function ty(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Sp.set(i),s.uniformMatrix2fv(this.addr,!1,Sp),Be(e,i)}}function ey(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;Mp.set(i),s.uniformMatrix3fv(this.addr,!1,Mp),Be(e,i)}}function iy(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,i))return;yp.set(i),s.uniformMatrix4fv(this.addr,!1,yp),Be(e,i)}}function ny(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function ry(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function oy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function ay(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ly(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function cy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function hy(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function dc(s){return s.version===0&&(s.compareFunction=iu,s.needsUpdate=!0),s}function uy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=dc(kp):r=zp,e.setTexture2D(t||r,n)}function fy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Vp,n)}function dy(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=dc(Hp):r=Wp,e.setTextureCube(t||r,n)}function py(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Gp,n)}function my(s){switch(s){case 5126:return Jv;case 35664:return Kv;case 35665:return Qv;case 35666:return jv;case 35674:return ty;case 35675:return ey;case 35676:return iy;case 5124:case 35670:return ny;case 35667:case 35671:return sy;case 35668:case 35672:return ry;case 35669:case 35673:return oy;case 5125:return ay;case 36294:return ly;case 36295:return cy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return uy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return dy;case 36289:case 36303:case 36311:case 36292:return py}}function gy(s,t){s.uniform1fv(this.addr,t)}function _y(s,t){let e=Br(t,this.size,2);s.uniform2fv(this.addr,e)}function xy(s,t){let e=Br(t,this.size,3);s.uniform3fv(this.addr,e)}function vy(s,t){let e=Br(t,this.size,4);s.uniform4fv(this.addr,e)}function yy(s,t){let e=Br(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function My(s,t){let e=Br(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Sy(s,t){let e=Br(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function by(s,t){s.uniform1iv(this.addr,t)}function Ty(s,t){s.uniform2iv(this.addr,t)}function Ey(s,t){s.uniform3iv(this.addr,t)}function wy(s,t){s.uniform4iv(this.addr,t)}function Ay(s,t){s.uniform1uiv(this.addr,t)}function Ry(s,t){s.uniform2uiv(this.addr,t)}function Cy(s,t){s.uniform3uiv(this.addr,t)}function Py(s,t){s.uniform4uiv(this.addr,t)}function Iy(s,t,e){let i=this.cache,n=t.length,r=fc(e,n);Oe(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=dc(kp):o=zp;for(let a=0;a!==n;++a)e.setTexture2D(t[a]||o,r[a])}function Ly(s,t,e){let i=this.cache,n=t.length,r=fc(e,n);Oe(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture3D(t[o]||Vp,r[o])}function Dy(s,t,e){let i=this.cache,n=t.length,r=fc(e,n);Oe(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=dc(Hp):o=Wp;for(let a=0;a!==n;++a)e.setTextureCube(t[a]||o,r[a])}function Ny(s,t,e){let i=this.cache,n=t.length,r=fc(e,n);Oe(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let o=0;o!==n;++o)e.setTexture2DArray(t[o]||Gp,r[o])}function Uy(s){switch(s){case 5126:return gy;case 35664:return _y;case 35665:return xy;case 35666:return vy;case 35674:return yy;case 35675:return My;case 35676:return Sy;case 5124:case 35670:return by;case 35667:case 35671:return Ty;case 35668:case 35672:return Ey;case 35669:case 35673:return wy;case 5125:return Ay;case 36294:return Ry;case 36295:return Cy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Iy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var vu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=my(e.type)}},yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Uy(e.type)}},Mu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,o=n.length;r!==o;++r){let a=n[r];a.setValue(t,e[a.id],i)}}},_u=/(\w+)(\])?(\[|\.)?/g;function bp(s,t){s.seq.push(t),s.map[t.id]=t}function Fy(s,t,e){let i=s.name,n=i.length;for(_u.lastIndex=0;;){let r=_u.exec(i),o=_u.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){bp(e,c===void 0?new vu(a,s,t):new yu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Mu(a),bp(e,u)),e=u}}}var Fr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Fy(a,l,this)}let n=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(o):r.push(o);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let o=t[n];o.id in e&&i.push(o)}return i}};function Tp(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Oy=37297,By=0;function zy(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=n;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ep=new Ut;function ky(s){Zt._getMatrix(Ep,Zt.workingColorSpace,s);let t=`mat3( ${Ep.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case go:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return It("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function wp(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+zy(s.getShaderSource(t),a)}else return r}function Hy(s,t){let e=ky(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gy={[Hh]:"Linear",[Gh]:"Reinhard",[Vh]:"Cineon",[Oo]:"ACESFilmic",[Xh]:"AgX",[qh]:"Neutral",[Wh]:"Custom"};function Vy(s,t){let e=Gy[t];return e===void 0?(It("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new D;function Wy(){Zt.getLuminanceCoefficients(hc);let s=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function qy(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Yy(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function qo(s){return s!==""}function Ap(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rp(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(s){return s.replace(Zy,$y)}function $y(s,t){let e=Gt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Su(e)}var Jy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(s){return s.replace(Jy,Ky)}function Ky(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pp(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Qy={[Fo]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function jy(s){return Qy[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[Dr]:"ENVMAP_MODE_REFRACTION"};function eM(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[kh]:"ENVMAP_BLENDING_MULTIPLY",[Yd]:"ENVMAP_BLENDING_MIX",[Zd]:"ENVMAP_BLENDING_ADD"};function nM(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iM[s.combine]||"ENVMAP_BLENDING_NONE"}function sM(s,t,e,i){let n=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jy(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eM(e),u=nM(e),f=Xy(e),d=qy(r),p=n.createProgram(),m,g,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qo).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(qo).join(`
`),g.length>0&&(g+=`
`)):(m=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),g=[Pp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xi?"#define TONE_MAPPING":"",e.toneMapping!==Xi?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Xi?Vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,Hy("linearToOutputTexel",e.outputColorSpace),Wy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=Su(o),o=Ap(o,e),o=Rp(o,e),a=Su(a),a=Ap(a,e),a=Rp(a,e),o=Cp(o),a=Cp(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",e.glslVersion===nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=_+m+o,M=_+g+a,y=Tp(n,n.VERTEX_SHADER,v),b=Tp(n,n.FRAGMENT_SHADER,M);n.attachShader(p,y),n.attachShader(p,b),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function T(R){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(p)||"",U=n.getShaderInfoLog(y)||"",z=n.getShaderInfoLog(b)||"",P=I.trim(),B=U.trim(),G=z.trim(),F=!0,et=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,b);else{let W=wp(n,y,"vertex"),$=wp(n,b,"fragment");Nt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?It("WebGLProgram: Program Info Log:",P):(B===""||G==="")&&(et=!1);et&&(R.diagnostics={runnable:F,programLog:P,vertexShader:{log:B,prefix:m},fragmentShader:{log:G,prefix:g}})}n.deleteShader(y),n.deleteShader(b),x=new Fr(n,p),S=Yy(n,p)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=n.getProgramParameter(p,Oy)),A},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=By++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=b,this}var rM=0,bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Tu(t),e.set(t,i)),i}},Tu=class{constructor(t){this.id=rM++,this.code=t,this.usedTimes=0}};function oM(s){return s===ps||s===Vo||s===Wo}function aM(s,t,e,i,n,r){let o=new vo,a=new bu,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,S,A,R,I,U){let z=R.fog,P=I.geometry,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,G=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||B,G),et=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&It("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=$!==void 0?$.length:0,_t=0;P.morphAttributes.position!==void 0&&(_t=1),P.morphAttributes.normal!==void 0&&(_t=2),P.morphAttributes.color!==void 0&&(_t=3);let Rt,q,Q,it;if(et){let xt=_n[et];Rt=xt.vertexShader,q=xt.fragmentShader}else{Rt=x.vertexShader,q=x.fragmentShader;let xt=a.getVertexShaderStage(x),re=a.getFragmentShaderStage(x);a.update(x,xt,re),Q=xt.id,it=re.id}let vt=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),bt=I.isInstancedMesh===!0,ee=I.isBatchedMesh===!0,Pt=!!x.map,se=!!x.matcap,ae=!!F,Xt=ae&&F.isPMREMTexture===!0,Ze=!!x.aoMap,Ne=!!x.lightMap,vi=!!x.bumpMap&&x.wireframe===!1,xe=!!x.normalMap,cn=!!x.displacementMap,He=!!x.emissiveMap,Bi=!!x.metalnessMap,zi=!!x.roughnessMap,ki=x.anisotropy>0,O=x.clearcoat>0,Hi=x.diffuseRoughness>0,fe=x.dispersion>0,de=x.retroreflectivity>0,gt=x.iridescence>0,Ue=x.sheen>0,Lt=x.transmission>0,Ft=ki&&!!x.anisotropyMap,C=O&&!!x.clearcoatMap,E=O&&!!x.clearcoatNormalMap,H=O&&!!x.clearcoatRoughnessMap,st=Hi&&!!x.diffuseRoughnessMap,tt=gt&&!!x.iridescenceMap,lt=gt&&!!x.iridescenceThicknessMap,dt=Ue&&!!x.sheenColorMap,Z=Ue&&!!x.sheenRoughnessMap,J=!!x.specularMap,ht=!!x.specularColorMap,L=!!x.specularIntensityMap,K=Lt&&!!x.transmissionMap,Y=Lt&&!!x.thicknessMap,ut=!!x.gradientMap,at=!!x.alphaMap,ct=x.alphaTest>0,At=!!x.alphaHash,kt=!!x.extensions,ot=Xi;x.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(ot=s.toneMapping);let Ct=Xt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,zt={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:q,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:ee,batchingColor:ee&&I._colorsTexture!==null,instancing:bt,instancingColor:bt&&I.instanceColor!==null,instancingMorph:bt&&I.morphTexture!==null,outputColorSpace:vt===null?s.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Pt,matcap:se,envMap:ae,envMapMode:ae&&F.mapping,envMapPMREM:Xt,envMapMaxLod:Xt?Ct.length-1:null,envMapSize:Xt?Ct[0].width:null,aoMap:Ze,lightMap:Ne,bumpMap:vi,normalMap:xe,displacementMap:cn,emissiveMap:He,normalMapObjectSpace:xe&&x.normalMapType===Kd,normalMapTangentSpace:xe&&x.normalMapType===lc,packedNormalMap:xe&&x.normalMapType===lc&&oM(x.normalMap.format),metalnessMap:Bi,roughnessMap:zi,anisotropy:ki,anisotropyMap:Ft,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:H,diffuseRoughness:Hi,diffuseRoughnessMap:st,dispersion:fe,retroreflection:de,iridescence:gt,iridescenceMap:tt,iridescenceThicknessMap:lt,sheen:Ue,sheenColorMap:dt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:ht,specularIntensityMap:L,transmission:Lt,transmissionMap:K,thicknessMap:Y,gradientMap:ut,opaque:x.transparent===!1&&x.blending===Lr&&x.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:At,combine:x.combine,mapUv:Pt&&d(x.map.channel),aoMapUv:Ze&&d(x.aoMap.channel),lightMapUv:Ne&&d(x.lightMap.channel),bumpMapUv:vi&&d(x.bumpMap.channel),normalMapUv:xe&&d(x.normalMap.channel),displacementMapUv:cn&&d(x.displacementMap.channel),emissiveMapUv:He&&d(x.emissiveMap.channel),metalnessMapUv:Bi&&d(x.metalnessMap.channel),roughnessMapUv:zi&&d(x.roughnessMap.channel),anisotropyMapUv:Ft&&d(x.anisotropyMap.channel),clearcoatMapUv:C&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(x.sheenRoughnessMap.channel),specularMapUv:J&&d(x.specularMap.channel),specularColorMapUv:ht&&d(x.specularColorMap.channel),specularIntensityMapUv:L&&d(x.specularIntensityMap.channel),transmissionMapUv:K&&d(x.transmissionMap.channel),thicknessMapUv:Y&&d(x.thicknessMap.channel),alphaMapUv:at&&d(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(xe||ki),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!P.attributes.uv&&(Pt||at),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&xe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:nt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:_t,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:U.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:Pt&&x.map.isVideoTexture===!0&&Zt.getTransfer(x.map.colorSpace)===ne,decodeVideoTextureEmissive:He&&x.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(x.emissiveMap.colorSpace)===ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===Qe,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function m(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)S.push(A),S.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(g(S,x),_(S,x),S.push(s.outputColorSpace)),S.push(x.customProgramCacheKey),S.join()}function g(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbes),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let S=f[x.type],A;if(S){let R=_n[S];A=Li.clone(R.uniforms)}else A=x.uniforms;return A}function M(x,S){let A=h.get(S);return A!==void 0?++A.usedTimes:(A=new sM(s,S,x,n),c.push(A),h.set(S,A)),A}function y(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function T(){a.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:T}}function lM(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function i(o){s.delete(o)}function n(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function cM(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Ip(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Lp(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,m,g,_){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:m,renderOrder:f.renderOrder,z:g,group:_},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=p,v.materialVariant=o(f),v.groupOrder=m,v.renderOrder=f.renderOrder,v.z=g,v.group=_),t++,v}function l(f,d,p,m,g,_,v){v.reversedDepth===!0&&(g=-g);let M=a(f,d,p,m,g,_);p.transmission>0?i.push(M):p.transparent===!0?n.push(M):e.push(M)}function c(f,d,p,m,g,_){let v=a(f,d,p,m,g,_);p.transmission>0?i.unshift(v):p.transparent===!0?n.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||cM),i.length>1&&i.sort(d||Ip),n.length>1&&n.sort(d||Ip)}function u(){for(let f=t,d=s.length;f<d;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function hM(){let s=new WeakMap;function t(i,n){let r=s.get(i),o;return r===void 0?(o=new Lp,s.set(i,[o])):n>=r.length?(o=new Lp,r.push(o)):o=r[n],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function uM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new rt};break;case"SpotLight":e={position:new D,direction:new D,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function fM(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var dM=0;function pM(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mM(s){let t=new uM,e=fM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let n=new D,r=new Ht,o=new Ht;function a(c){let h=0,u=0,f=0;for(let U=0;U<9;U++)i.probe[U].set(0,0,0);let d=0,p=0,m=0,g=0,_=0,v=0,M=0,y=0,b=0,T=0,x=0,S=0,A=0,R=0;c.sort(pM);for(let U=0,z=c.length;U<z;U++){let P=c[U],B=P.color,G=P.intensity,F=P.distance,et=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ps?et=P.shadow.map.texture:et=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=B.r*G,u+=B.g*G,f+=B.b*G;else if(P.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(P.sh.coefficients[W],G);R++}else if(P.isSunLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=et;let _t=$.getViewportCount();for(let Rt=0;Rt<_t;Rt++)i.sunShadowMatrix[m+Rt]=$.getMatrix(Rt),i.sunShadowCascade[m+Rt]=$._cascadeData[Rt];m+=_t,p++}i.sun[d]=W,d++}else if(P.isDirectionalLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.directionalShadow[g]=j,i.directionalShadowMap[g]=et,i.directionalShadowMatrix[g]=P.shadow.matrix,b++}i.directional[g]=W,g++}else if(P.isSpotLight){let W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(B).multiplyScalar(G),W.distance=F,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,i.spot[v]=W;let $=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,$.updateMatrices(P),P.castShadow&&A++),i.spotLightMatrix[v]=$.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=et,x++}v++}else if(P.isRectAreaLight){let W=t.get(P);W.color.copy(B).multiplyScalar(G),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),i.rectArea[M]=W,M++}else if(P.isPointLight){let W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,j=e.get(P);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=et,i.pointShadowMatrix[_]=P.shadow.matrix,T++}i.point[_]=W,_++}else if(P.isHemisphereLight){let W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(G),W.groundColor.copy(P.groundColor).multiplyScalar(G),i.hemi[y]=W,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let I=i.hash;(I.sunLength!==d||I.directionalLength!==g||I.pointLength!==_||I.spotLength!==v||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==p||I.numDirectionalShadows!==b||I.numPointShadows!==T||I.numSpotShadows!==x||I.numSpotMaps!==S||I.numLightProbes!==R)&&(i.sun.length=d,i.directional.length=g,i.spot.length=v,i.rectArea.length=M,i.point.length=_,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=m,i.sunShadowCascade.length=m,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+S-A,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,I.sunLength=d,I.directionalLength=g,I.pointLength=_,I.spotLength=v,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=p,I.numDirectionalShadows=b,I.numPointShadows=T,I.numSpotShadows=x,I.numSpotMaps=S,I.numLightProbes=R,i.version=dM++)}function l(c,h){let u=0,f=0,d=0,p=0,m=0,g=0,_=h.matrixWorldInverse;for(let v=0,M=c.length;v<M;v++){let y=c[v];if(y.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),u++}else if(y.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(_),f++}else if(y.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let b=i.rectArea[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),d++}else if(y.isHemisphereLight){let b=i.hemi[g];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),g++}}}return{setup:a,setupView:l,state:i}}function Dp(s){let t=new mM(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function o(u){u.isLightProbeGrid?n.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gM(s){let t=new WeakMap;function e(n,r=0){let o=t.get(n),a;return o===void 0?(a=new Dp(s),t.set(n,[a])):r>=o.length?(a=new Dp(s),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xM=`uniform sampler2D shadow_pass;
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
}`,vM=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],yM=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Np=new Ht,Xo=new D,xu=new D;function MM(s,t,e){let i=new ls,n=new Mt,r=new Mt,o=new me,a=new ll,l=new cl,c={},h=e.maxTextureSize,u={[ds]:Qe,[Qe]:ds,[Ye]:Ye},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:_M,fragmentShader:xM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new $t;p.setAttribute("position",new te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Wt(p,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let _=this.type;this.render=function(T,x,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Rd&&(It("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fo);let A=s.getRenderTarget(),R=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Bn),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let z=_!==this.type;z&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=T.length;P<B;P++){let G=T[P],F=G.shadow;if(F===void 0){It("WebGLShadowMap:",G,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;n.copy(F.mapSize);let et=F.getFrameExtents();n.multiply(et),r.copy(F.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/et.x),n.x=r.x*et.x,F.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/et.y),n.y=r.y*et.y,F.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(F.camera._reversedDepth=W,F.map===null||z===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ir){if(G.isPointLight){It("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new ye(n.x,n.y,{format:ps,type:Ae,minFilter:De,magFilter:De,generateMipmaps:!1}),F.map.texture.name=G.name+".shadowMap",F.map.depthTexture=new Un(n.x,n.y,qi),F.map.depthTexture.name=G.name+".shadowMapDepth",F.map.depthTexture.format=Ln,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qe,F.map.depthTexture.magFilter=qe}else G.isPointLight?(F.map=new Yo(n.x),F.map.depthTexture=new Ao(n.x,rn)):(F.map=new ye(n.x,n.y),F.map.depthTexture=new Un(n.x,n.y,rn)),F.map.depthTexture.name=G.name+".shadowMap",F.map.depthTexture.format=Ln,this.type===Fo?(F.map.depthTexture.compareFunction=W?eu:tu,F.map.depthTexture.minFilter=De,F.map.depthTexture.magFilter=De):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=qe,F.map.depthTexture.magFilter=qe);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==n.x||F.map.height!==n.y)&&F.map.setSize(n.x,n.y);let $=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();G.isPointLight!==!0&&F.updateMatrices(G,S);let j=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:S.layers;for(let _t=0;_t<$;_t++){let Rt=F.getCamera(_t);if(G.isPointLight){let q=F.camera,Q=F.matrix,it=G.distance||q.far;it!==q.far&&(q.far=it,q.updateProjectionMatrix()),Xo.setFromMatrixPosition(G.matrixWorld),q.position.copy(Xo),xu.copy(q.position),xu.add(vM[_t]),q.up.copy(yM[_t]),q.lookAt(xu),q.updateMatrixWorld(),Q.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Np.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Np,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)s.setRenderTarget(F.map,_t),s.clear();else{_t===0&&(s.setRenderTarget(F.map),s.clear());let q=F.getViewport(_t);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(o)}i=F.getFrustum(_t),y(x,S,Rt,G,j,this.type)}F.isPointLightShadow!==!0&&this.type===Ir&&v(F,S),F.needsUpdate=!1}_=this.type,g.needsUpdate=!1,s.setRenderTarget(A,R,I)};function v(T,x){let S=t.update(m);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new ye(n.x,n.y,{format:ps,type:Ae}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,s.setRenderTarget(T.mapPass),s.clear(),s.renderBufferDirect(x,null,S,f,m,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,s.setRenderTarget(T.map),s.clear(),s.renderBufferDirect(x,null,S,d,m,null)}function M(T,x,S,A){let R=null,I=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)R=I;else if(R=S.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let U=R.uuid,z=x.uuid,P=c[U];P===void 0&&(P={},c[U]=P);let B=P[z];B===void 0&&(B=R.clone(),P[z]=B,x.addEventListener("dispose",b)),R=B}if(R.visible=x.visible,R.wireframe=x.wireframe,A===Ir?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=s.properties.get(R);U.light=S}return R}function y(T,x,S,A,R,I){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&I===Ir)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let P=t.update(T),B=T.material;if(Array.isArray(B)){let G=P.groups;for(let F=0,et=G.length;F<et;F++){let W=G[F],$=B[W.materialIndex];if($&&$.visible){let j=M(T,$,A,I);T.onBeforeShadow(s,T,x,S,P,j,W),s.renderBufferDirect(S,null,P,j,T,W),T.onAfterShadow(s,T,x,S,P,j,W)}}}else if(B.visible){let G=M(T,B,A,I);T.onBeforeShadow(s,T,x,S,P,G,null),s.renderBufferDirect(S,null,P,G,T,null),T.onAfterShadow(s,T,x,S,P,G,null)}}let z=T.children;for(let P=0,B=z.length;P<B;P++)y(z[P],x,S,A,R,I)}function b(T){T.target.removeEventListener("dispose",b);for(let S in c){let A=c[S],R=T.target.uuid;R in A&&(A[R].dispose(),delete A[R])}}}function SM(s,t){function e(){let L=!1,K=new me,Y=null,ut=new me(0,0,0,0);return{setMask:function(at){Y!==at&&!L&&(s.colorMask(at,at,at,at),Y=at)},setLocked:function(at){L=at},setClear:function(at,ct,At,kt,ot){ot===!0&&(at*=kt,ct*=kt,At*=kt),K.set(at,ct,At,kt),ut.equals(K)===!1&&(s.clearColor(at,ct,At,kt),ut.copy(K))},reset:function(){L=!1,Y=null,ut.set(-1,0,0,0)}}}function i(){let L=!1,K=!1,Y=null,ut=null,at=null;return{setReversed:function(ct){if(K!==ct){let At=t.get("EXT_clip_control");ct?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT),K=ct;let kt=at;at=null,this.setClear(kt)}},getReversed:function(){return K},setTest:function(ct){ct?nt(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(ct){Y!==ct&&!L&&(s.depthMask(ct),Y=ct)},setFunc:function(ct){if(K&&(ct=lp[ct]),ut!==ct){switch(ct){case Ga:s.depthFunc(s.NEVER);break;case Va:s.depthFunc(s.ALWAYS);break;case Wa:s.depthFunc(s.LESS);break;case yr:s.depthFunc(s.LEQUAL);break;case Xa:s.depthFunc(s.EQUAL);break;case qa:s.depthFunc(s.GEQUAL);break;case Ya:s.depthFunc(s.GREATER);break;case Za:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ut=ct}},setLocked:function(ct){L=ct},setClear:function(ct){at!==ct&&(at=ct,K&&(ct=1-ct),s.clearDepth(ct))},reset:function(){L=!1,Y=null,ut=null,at=null,K=!1}}}function n(){let L=!1,K=null,Y=null,ut=null,at=null,ct=null,At=null,kt=null,ot=null;return{setTest:function(Ct){L||(Ct?nt(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(Ct){K!==Ct&&!L&&(s.stencilMask(Ct),K=Ct)},setFunc:function(Ct,zt,xt){(Y!==Ct||ut!==zt||at!==xt)&&(s.stencilFunc(Ct,zt,xt),Y=Ct,ut=zt,at=xt)},setOp:function(Ct,zt,xt){(ct!==Ct||At!==zt||kt!==xt)&&(s.stencilOp(Ct,zt,xt),ct=Ct,At=zt,kt=xt)},setLocked:function(Ct){L=Ct},setClear:function(Ct){ot!==Ct&&(s.clearStencil(Ct),ot=Ct)},reset:function(){L=!1,K=null,Y=null,ut=null,at=null,ct=null,At=null,kt=null,ot=null}}}let r=new e,o=new i,a=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],m=null,g=!1,_=null,v=null,M=null,y=null,b=null,T=null,x=null,S=new rt(0,0,0),A=0,R=!1,I=null,U=null,z=null,P=null,B=null,G=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,et=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=et>=2);let $=null,j={},_t=s.getParameter(s.SCISSOR_BOX),Rt=s.getParameter(s.VIEWPORT),q=new me().fromArray(_t),Q=new me().fromArray(Rt);function it(L,K,Y,ut){let at=new Uint8Array(4),ct=s.createTexture();s.bindTexture(L,ct),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let At=0;At<Y;At++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(K,0,s.RGBA,1,1,ut,0,s.RGBA,s.UNSIGNED_BYTE,at):s.texImage2D(K+At,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,at);return ct}let vt={};vt[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(s.DEPTH_TEST),o.setFunc(yr),vi(!1),xe(Uh),nt(s.CULL_FACE),Ze(Bn);function nt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function bt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function ee(L,K){return f[L]!==K?(s.bindFramebuffer(L,K),f[L]=K,L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=K),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=K),!0):!1}function Pt(L,K){let Y=p,ut=!1;if(L){Y=d.get(K),Y===void 0&&(Y=[],d.set(K,Y));let at=L.textures;if(Y.length!==at.length||Y[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,At=at.length;ct<At;ct++)Y[ct]=s.COLOR_ATTACHMENT0+ct;Y.length=at.length,ut=!0}}else Y[0]!==s.BACK&&(Y[0]=s.BACK,ut=!0);ut&&s.drawBuffers(Y)}function se(L){return m!==L?(s.useProgram(L),m=L,!0):!1}let ae={[Vs]:s.FUNC_ADD,[Pd]:s.FUNC_SUBTRACT,[Id]:s.FUNC_REVERSE_SUBTRACT};ae[Ld]=s.MIN,ae[Dd]=s.MAX;let Xt={[Nd]:s.ZERO,[Ud]:s.ONE,[Fd]:s.SRC_COLOR,[Bh]:s.SRC_ALPHA,[Gd]:s.SRC_ALPHA_SATURATE,[kd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[zh]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[zd]:s.ONE_MINUS_DST_ALPHA,[Vd]:s.CONSTANT_COLOR,[Wd]:s.ONE_MINUS_CONSTANT_COLOR,[Xd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ze(L,K,Y,ut,at,ct,At,kt,ot,Ct){if(L===Bn){g===!0&&(bt(s.BLEND),g=!1);return}if(g===!1&&(nt(s.BLEND),g=!0),L!==Cd){if(L!==_||Ct!==R){if((v!==Vs||b!==Vs)&&(s.blendEquation(s.FUNC_ADD),v=Vs,b=Vs),Ct)switch(L){case Lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nn:s.blendFunc(s.ONE,s.ONE);break;case Fh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Oh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Nt("WebGLState: Invalid blending: ",L);break}else switch(L){case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Fh:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",L);break}M=null,y=null,T=null,x=null,S.set(0,0,0),A=0,_=L,R=Ct}return}at=at||K,ct=ct||Y,At=At||ut,(K!==v||at!==b)&&(s.blendEquationSeparate(ae[K],ae[at]),v=K,b=at),(Y!==M||ut!==y||ct!==T||At!==x)&&(s.blendFuncSeparate(Xt[Y],Xt[ut],Xt[ct],Xt[At]),M=Y,y=ut,T=ct,x=At),(kt.equals(S)===!1||ot!==A)&&(s.blendColor(kt.r,kt.g,kt.b,ot),S.copy(kt),A=ot),_=L,R=!1}function Ne(L,K){L.side===Ye?bt(s.CULL_FACE):nt(s.CULL_FACE);let Y=L.side===Qe;K&&(Y=!Y),vi(Y),L.blending===Lr&&L.transparent===!1?Ze(Bn):Ze(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ut=L.stencilWrite;a.setTest(ut),ut&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),He(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function vi(L){I!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),I=L)}function xe(L){L!==wd?(nt(s.CULL_FACE),L!==U&&(L===Uh?s.cullFace(s.BACK):L===Ad?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),U=L}function cn(L){L!==z&&(F&&s.lineWidth(L),z=L)}function He(L,K,Y){L?(nt(s.POLYGON_OFFSET_FILL),(P!==K||B!==Y)&&(P=K,B=Y,o.getReversed()&&(K=-K,Y=-Y),s.polygonOffset(K,Y))):bt(s.POLYGON_OFFSET_FILL)}function Bi(L){L?nt(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function zi(L){L===void 0&&(L=s.TEXTURE0+G-1),$!==L&&(s.activeTexture(L),$=L)}function ki(L,K,Y){Y===void 0&&($===null?Y=s.TEXTURE0+G-1:Y=$);let ut=j[Y];ut===void 0&&(ut={type:void 0,texture:void 0},j[Y]=ut),(ut.type!==L||ut.texture!==K)&&($!==Y&&(s.activeTexture(Y),$=Y),s.bindTexture(L,K||vt[L]),ut.type=L,ut.texture=K)}function O(){let L=j[$];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Hi(){try{s.compressedTexImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function fe(){try{s.compressedTexImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function de(){try{s.texSubImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function gt(){try{s.texSubImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Ue(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Lt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function Ft(){try{s.texStorage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function C(){try{s.texStorage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function E(){try{s.texImage2D(...arguments)}catch(L){Nt("WebGLState:",L)}}function H(){try{s.texImage3D(...arguments)}catch(L){Nt("WebGLState:",L)}}function st(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function tt(L,K){u[L]!==K&&(s.pixelStorei(L,K),u[L]=K)}function lt(L){q.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),q.copy(L))}function dt(L){Q.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Q.copy(L))}function Z(L,K){let Y=c.get(K);Y===void 0&&(Y=new WeakMap,c.set(K,Y));let ut=Y.get(L);ut===void 0&&(ut=s.getUniformBlockIndex(K,L.name),s.uniformBlockBinding(K,ut,ut),Y.set(L,ut))}function J(L,K,Y){let at=c.get(K).get(L);l[at]!==Y&&(s.bindBufferBase(s.UNIFORM_BUFFER,at,Y),l[at]=Y)}function ht(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},$=null,j={},f={},l={},d=new WeakMap,p=[],m=null,g=!1,_=null,v=null,M=null,y=null,b=null,T=null,x=null,S=new rt(0,0,0),A=0,R=!1,I=null,U=null,z=null,P=null,B=null,q.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:bt,bindFramebuffer:ee,drawBuffers:Pt,useProgram:se,setBlending:Ze,setMaterial:Ne,setFlipSided:vi,setCullFace:xe,setLineWidth:cn,setPolygonOffset:He,setScissorTest:Bi,activeTexture:zi,bindTexture:ki,unbindTexture:O,compressedTexImage2D:Hi,compressedTexImage3D:fe,texImage2D:E,texImage3D:H,pixelStorei:tt,getParameter:st,updateUBOMapping:Z,uniformBlockBinding:J,texStorage2D:Ft,texStorage3D:C,texSubImage2D:de,texSubImage3D:gt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Lt,scissor:lt,viewport:dt,reset:ht}}function bM(s,t,e,i,n,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,m=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,E){return g?new OffscreenCanvas(C,E):_o("canvas")}function v(C,E,H){let st=1,tt=Ft(C);if((tt.width>H||tt.height>H)&&(st=H/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let lt=Math.floor(st*tt.width),dt=Math.floor(st*tt.height);f===void 0&&(f=_(lt,dt));let Z=E?_(lt,dt):f;return Z.width=lt,Z.height=dt,Z.getContext("2d").drawImage(C,0,0,lt,dt),It("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+lt+"x"+dt+")."),Z}else return"data"in C&&It("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function M(C){return C.generateMipmaps}function y(C){s.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(C,E,H,st,tt,lt=!1){if(C!==null){if(s[C]!==void 0)return s[C];It("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt;st&&(dt=t.get("EXT_texture_norm16"),dt||It("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===s.RED&&(H===s.FLOAT&&(Z=s.R32F),H===s.HALF_FLOAT&&(Z=s.R16F),H===s.UNSIGNED_BYTE&&(Z=s.R8),H===s.UNSIGNED_SHORT&&dt&&(Z=dt.R16_EXT),H===s.SHORT&&dt&&(Z=dt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.R8UI),H===s.UNSIGNED_SHORT&&(Z=s.R16UI),H===s.UNSIGNED_INT&&(Z=s.R32UI),H===s.BYTE&&(Z=s.R8I),H===s.SHORT&&(Z=s.R16I),H===s.INT&&(Z=s.R32I)),E===s.RG&&(H===s.FLOAT&&(Z=s.RG32F),H===s.HALF_FLOAT&&(Z=s.RG16F),H===s.UNSIGNED_BYTE&&(Z=s.RG8),H===s.UNSIGNED_SHORT&&dt&&(Z=dt.RG16_EXT),H===s.SHORT&&dt&&(Z=dt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RG8UI),H===s.UNSIGNED_SHORT&&(Z=s.RG16UI),H===s.UNSIGNED_INT&&(Z=s.RG32UI),H===s.BYTE&&(Z=s.RG8I),H===s.SHORT&&(Z=s.RG16I),H===s.INT&&(Z=s.RG32I)),E===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),H===s.UNSIGNED_INT&&(Z=s.RGB32UI),H===s.BYTE&&(Z=s.RGB8I),H===s.SHORT&&(Z=s.RGB16I),H===s.INT&&(Z=s.RGB32I)),E===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),H===s.UNSIGNED_INT&&(Z=s.RGBA32UI),H===s.BYTE&&(Z=s.RGBA8I),H===s.SHORT&&(Z=s.RGBA16I),H===s.INT&&(Z=s.RGBA32I)),E===s.RGB&&(H===s.UNSIGNED_SHORT&&dt&&(Z=dt.RGB16_EXT),H===s.SHORT&&dt&&(Z=dt.RGB16_SNORM_EXT),H===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),H===s.UNSIGNED_INT_10F_11F_11F_REV&&(Z=s.R11F_G11F_B10F)),E===s.RGBA){let J=lt?go:Zt.getTransfer(tt);H===s.FLOAT&&(Z=s.RGBA32F),H===s.HALF_FLOAT&&(Z=s.RGBA16F),H===s.UNSIGNED_BYTE&&(Z=J===ne?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT&&dt&&(Z=dt.RGBA16_EXT),H===s.SHORT&&dt&&(Z=dt.RGBA16_SNORM_EXT),H===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(C,E){let H;return C?E===null||E===rn||E===Xs?H=s.DEPTH24_STENCIL8:E===qi?H=s.DEPTH32F_STENCIL8:E===Nr&&(H=s.DEPTH24_STENCIL8,It("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===rn||E===Xs?H=s.DEPTH_COMPONENT24:E===qi?H=s.DEPTH_COMPONENT32F:E===Nr&&(H=s.DEPTH_COMPONENT16),H}function S(C,E){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==qe&&C.minFilter!==De?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function A(C){let E=new WeakRef(C);i.get(C).__ref=E,p.add(E),m.register(C,E,E)}function R(C){let E=i.get(C).__ref;E!==void 0&&(p.delete(E),m.unregister(E))}function I(C){z(C.target)}function U(C){P(C.target)}function z(C){C.removeEventListener("dispose",I),R(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function P(C){C.removeEventListener("dispose",U),R(C),et(C)}function B(){for(let C of p){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):z(E))}p.clear(),u.clear()}function G(C){let E=i.get(C);if(E.__webglInit===void 0)return;let H=C.source,st=d.get(H);if(st){let tt=st[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&F(C),Object.keys(st).length===0&&d.delete(H)}i.remove(C)}function F(C){let E=i.get(C);s.deleteTexture(E.__webglTexture);let H=C.source,st=d.get(H);delete st[E.__cacheKey],o.memory.textures--}function et(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&z(H),C.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(E.__webglFramebuffer[tt]))for(let lt=0;lt<E.__webglFramebuffer[tt].length;lt++)s.deleteFramebuffer(E.__webglFramebuffer[tt][lt]);else s.deleteFramebuffer(E.__webglFramebuffer[tt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[tt])}else{if(Array.isArray(E.__webglFramebuffer))for(let tt=0;tt<E.__webglFramebuffer.length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[tt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let tt=0;tt<E.__webglColorRenderbuffer.length;tt++)E.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[tt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let st=C.textures;for(let tt=0,lt=st.length;tt<lt;tt++){let dt=i.get(st[tt]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(st[tt])}i.remove(C)}let W=0;function $(){W=0}function j(){return W}function _t(C){W=C}function Rt(){let C=W;return C>=n.maxTextures&&It("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,C}function q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function Q(C,E){let H=i.get(C);if(C.isVideoTexture&&Ue(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let st=C.image;if(st===null)It("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)It("WebGLRenderer: Texture marked for update but image is incomplete");else{Ne(H,C,E);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+E)}function it(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ne(H,C,E);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+E)}function vt(C,E){let H=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ne(H,C,E);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+E)}function nt(C,E){let H=i.get(C);if(C.version>0&&H.__version!==C.version){vi(H,C,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+E)}let bt={[Mr]:s.REPEAT,[Vi]:s.CLAMP_TO_EDGE,[$a]:s.MIRRORED_REPEAT},ee={[qe]:s.NEAREST,[$d]:s.NEAREST_MIPMAP_NEAREST,[Bo]:s.NEAREST_MIPMAP_LINEAR,[De]:s.LINEAR,[Tl]:s.LINEAR_MIPMAP_NEAREST,[sn]:s.LINEAR_MIPMAP_LINEAR},Pt={[jd]:s.NEVER,[iu]:s.ALWAYS,[tp]:s.LESS,[tu]:s.LEQUAL,[ep]:s.EQUAL,[eu]:s.GEQUAL,[ip]:s.GREATER,[np]:s.NOTEQUAL};function se(C,E){if(E.type===qi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===De||E.magFilter===Tl||E.magFilter===Bo||E.magFilter===sn||E.minFilter===De||E.minFilter===Tl||E.minFilter===Bo||E.minFilter===sn)&&It("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,bt[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,bt[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,bt[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,ee[E.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,ee[E.minFilter]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===qe||E.minFilter!==Bo&&E.minFilter!==sn||E.type===qi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,n.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ae(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",I),A(E));let st=E.source,tt=d.get(st);tt===void 0&&(tt={},d.set(st,tt));let lt=q(E);if(lt!==C.__cacheKey){tt[lt]===void 0&&(tt[lt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),tt[lt].usedTimes++;let dt=tt[C.__cacheKey];dt!==void 0&&(tt[C.__cacheKey].usedTimes--,dt.usedTimes===0&&F(E)),C.__cacheKey=lt,C.__webglTexture=tt[lt].texture}return H}function Xt(C,E,H){return Math.floor(Math.floor(C/H)/E)}function Ze(C,E,H,st){let lt=C.updateRanges;if(lt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,H,st,E.data);else{lt.sort((L,K)=>L.start-K.start);let dt=0;for(let L=1;L<lt.length;L++){let K=lt[dt],Y=lt[L],ut=K.start+K.count,at=Xt(Y.start,E.width,4),ct=Xt(K.start,E.width,4);Y.start<=ut+1&&at===ct&&Xt(Y.start+Y.count-1,E.width,4)===at?K.count=Math.max(K.count,Y.start+Y.count-K.start):(++dt,lt[dt]=Y)}lt.length=dt+1;let Z=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let L=0,K=lt.length;L<K;L++){let Y=lt[L],ut=Math.floor(Y.start/4),at=Math.ceil(Y.count/4),ct=ut%E.width,At=Math.floor(ut/E.width),kt=at,ot=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,ct,At,kt,ot,H,st,E.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,Z),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function Ne(C,E,H){let st=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=s.TEXTURE_3D);let tt=ae(C,E),lt=E.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+H);let dt=i.get(lt);if(lt.version!==dt.__version||tt===!0){if(e.activeTexture(s.TEXTURE0+H),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ot=Zt.getPrimaries(Zt.workingColorSpace),Ct=E.colorSpace===Yi?null:Zt.getPrimaries(E.colorSpace),zt=E.colorSpace===Yi||ot===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let J=v(E.image,!1,n.maxTextureSize);J=Lt(E,J);let ht=r.convert(E.format,E.colorSpace),L=r.convert(E.type),K=T(E.internalFormat,ht,L,E.normalized,E.colorSpace,E.isVideoTexture);se(st,E);let Y,ut=E.mipmaps,at=E.isVideoTexture!==!0,ct=dt.__version===void 0||tt===!0,At=lt.dataReady,kt=S(E,J);if(E.isDepthTexture)K=x(E.format===zn,E.type),ct&&(at?e.texStorage2D(s.TEXTURE_2D,1,K,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,ht,L,null));else if(E.isDataTexture)if(ut.length>0){at&&ct&&e.texStorage2D(s.TEXTURE_2D,kt,K,ut[0].width,ut[0].height);for(let ot=0,Ct=ut.length;ot<Ct;ot++)Y=ut[ot],at?At&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Y.width,Y.height,ht,L,Y.data):e.texImage2D(s.TEXTURE_2D,ot,K,Y.width,Y.height,0,ht,L,Y.data);E.generateMipmaps=!1}else at?(ct&&e.texStorage2D(s.TEXTURE_2D,kt,K,J.width,J.height),At&&Ze(E,J,ht,L)):e.texImage2D(s.TEXTURE_2D,0,K,J.width,J.height,0,ht,L,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){at&&ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,K,ut[0].width,ut[0].height,J.depth);for(let ot=0,Ct=ut.length;ot<Ct;ot++)if(Y=ut[ot],E.format!==mi)if(ht!==null)if(at){if(At)if(E.layerUpdates.size>0){let zt=uu(Y.width,Y.height,E.format,E.type);for(let xt of E.layerUpdates){let re=Y.data.subarray(xt*zt/Y.data.BYTES_PER_ELEMENT,(xt+1)*zt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,xt,Y.width,Y.height,1,ht,re)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,J.depth,ht,Y.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ot,K,Y.width,Y.height,J.depth,0,Y.data,0,0);else It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ot,0,0,0,Y.width,Y.height,J.depth,ht,L,Y.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ot,K,Y.width,Y.height,J.depth,0,ht,L,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(s.TEXTURE_2D,kt,K,ut[0].width,ut[0].height);for(let ot=0,Ct=ut.length;ot<Ct;ot++)Y=ut[ot],E.format!==mi?ht!==null?at?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,ot,0,0,Y.width,Y.height,ht,Y.data):e.compressedTexImage2D(s.TEXTURE_2D,ot,K,Y.width,Y.height,0,Y.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?At&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,Y.width,Y.height,ht,L,Y.data):e.texImage2D(s.TEXTURE_2D,ot,K,Y.width,Y.height,0,ht,L,Y.data)}else if(E.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,K,J.width,J.height,J.depth),At)if(E.layerUpdates.size>0){let ot=uu(J.width,J.height,E.format,E.type);for(let Ct of E.layerUpdates){let zt=J.data.subarray(Ct*ot/J.data.BYTES_PER_ELEMENT,(Ct+1)*ot/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ct,J.width,J.height,1,ht,L,zt)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,L,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,K,J.width,J.height,J.depth,0,ht,L,J.data);else if(E.isData3DTexture)at?(ct&&e.texStorage3D(s.TEXTURE_3D,kt,K,J.width,J.height,J.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,L,J.data)):e.texImage3D(s.TEXTURE_3D,0,K,J.width,J.height,J.depth,0,ht,L,J.data);else if(E.isFramebufferTexture){if(ct)if(at)e.texStorage2D(s.TEXTURE_2D,kt,K,J.width,J.height);else{let ot=J.width,Ct=J.height;for(let zt=0;zt<kt;zt++)e.texImage2D(s.TEXTURE_2D,zt,K,ot,Ct,0,ht,L,null),ot>>=1,Ct>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ot=s.canvas;if(ot.hasAttribute("layoutsubtree")||ot.setAttribute("layoutsubtree","true"),J.parentNode!==ot){ot.appendChild(J),u.add(E),ot.onpaint=Ct=>{let zt=Ct.changedElements;for(let xt of u)zt.includes(xt.image)&&(xt.needsUpdate=!0)},ot.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,J);else{let zt=s.RGBA,xt=s.RGBA,re=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,zt,xt,re,J)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ut.length>0){if(at&&ct){let ot=Ft(ut[0]);e.texStorage2D(s.TEXTURE_2D,kt,K,ot.width,ot.height)}for(let ot=0,Ct=ut.length;ot<Ct;ot++)Y=ut[ot],at?At&&e.texSubImage2D(s.TEXTURE_2D,ot,0,0,ht,L,Y):e.texImage2D(s.TEXTURE_2D,ot,K,ht,L,Y);E.generateMipmaps=!1}else if(at){if(ct){let ot=Ft(J);e.texStorage2D(s.TEXTURE_2D,kt,K,ot.width,ot.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,L,J)}else e.texImage2D(s.TEXTURE_2D,0,K,ht,L,J);M(E)&&E.mipmapsAutoUpdate===!0&&y(st),dt.__version=lt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function vi(C,E,H){if(E.image.length!==6)return;let st=ae(C,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);let lt=i.get(tt);if(tt.version!==lt.__version||st===!0){e.activeTexture(s.TEXTURE0+H);let dt=Zt.getPrimaries(Zt.workingColorSpace),Z=E.colorSpace===Yi?null:Zt.getPrimaries(E.colorSpace),J=E.colorSpace===Yi||dt===Z?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=E.isCompressedTexture||E.image[0].isCompressedTexture,L=E.image[0]&&E.image[0].isDataTexture,K=[];for(let xt=0;xt<6;xt++)!ht&&!L?K[xt]=v(E.image[xt],!0,n.maxCubemapSize):K[xt]=L?E.image[xt].image:E.image[xt],K[xt]=Lt(E,K[xt]);let Y=K[0],ut=r.convert(E.format,E.colorSpace),at=r.convert(E.type),ct=T(E.internalFormat,ut,at,E.normalized,E.colorSpace),At=E.isVideoTexture!==!0,kt=lt.__version===void 0||st===!0,ot=tt.dataReady,Ct=S(E,Y);se(s.TEXTURE_CUBE_MAP,E);let zt;if(E.isDepthTexture){if(ct=x(E.format===zn,E.type),kt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ct,Y.width,Y.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,Y.width,Y.height,0,ut,at,null)}else if(ht){At&&kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ct,Y.width,Y.height);for(let xt=0;xt<6;xt++){zt=K[xt].mipmaps;for(let re=0;re<zt.length;re++){let Ge=zt[re];E.format!==mi?ut!==null?At?ot&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re,0,0,Ge.width,Ge.height,ut,Ge.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re,ct,Ge.width,Ge.height,0,Ge.data):It("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re,0,0,Ge.width,Ge.height,ut,at,Ge.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re,ct,Ge.width,Ge.height,0,ut,at,Ge.data)}}}else{if(zt=E.mipmaps,At&&kt){zt.length>0&&Ct++;let xt=Ft(K[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Ct,ct,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(L){At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,K[xt].width,K[xt].height,ut,at,K[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,K[xt].width,K[xt].height,0,ut,at,K[xt].data);for(let re=0;re<zt.length;re++){let jn=zt[re].image[xt].image;At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re+1,0,0,jn.width,jn.height,ut,at,jn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re+1,ct,jn.width,jn.height,0,ut,at,jn.data)}}else{At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ut,at,K[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ct,ut,at,K[xt]);for(let re=0;re<zt.length;re++){let Ge=zt[re];At?ot&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re+1,0,0,ut,at,Ge.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,re+1,ct,ut,at,Ge.image[xt])}}}M(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),lt.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function xe(C,E,H,st,tt,lt){let dt=r.convert(H.format,H.colorSpace),Z=r.convert(H.type),J=T(H.internalFormat,dt,Z,H.normalized,H.colorSpace),ht=i.get(E),L=i.get(H);if(L.__renderTarget=E,!ht.__hasExternalTextures){let K=Math.max(1,E.width>>lt),Y=Math.max(1,E.height>>lt);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,lt,J,K,Y,E.depth,0,dt,Z,null):e.texImage2D(tt,lt,J,K,Y,0,dt,Z,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),gt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,tt,L.__webglTexture,0,de(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,tt,L.__webglTexture,lt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function cn(C,E,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){let st=E.depthTexture,tt=st&&st.isDepthTexture?st.type:null,lt=x(E.stencilBuffer,tt),dt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;gt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(E),lt,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(E),lt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,lt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,C)}else{let st=E.textures;for(let tt=0;tt<st.length;tt++){let lt=st[tt],dt=r.convert(lt.format,lt.colorSpace),Z=r.convert(lt.type),J=T(lt.internalFormat,dt,Z,lt.normalized,lt.colorSpace);gt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,de(E),J,E.width,E.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,de(E),J,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,J,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function He(C,E,H){let st=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(E.depthTexture);tt.__renderTarget=E;let lt=st?E.depthTexture.image[0]:E.depthTexture.image;(!tt.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),st?nt(E.depthTexture,0):Q(E.depthTexture,0);let dt=tt.__webglTexture,Z=de(E),J=st?s.TEXTURE_CUBE_MAP_POSITIVE_X+H:s.TEXTURE_2D,ht=E.depthTexture.format===zn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ln)gt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,dt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,dt,0);else if(E.depthTexture.format===zn)gt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,dt,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bi(C){let E=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let st=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=st}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(H)for(let st=0;st<6;st++)He(E.__webglFramebuffer[st],C,st);else C.texture.mipmaps.length>0?He(E.__webglFramebuffer[0],C,0):He(E.__webglFramebuffer,C,0);else if(H){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=s.createRenderbuffer(),cn(E.__webglDepthbuffer[st],C,!1);else{let tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,lt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),cn(E.__webglDepthbuffer,C,!1);else{let tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,lt),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,lt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zi(C,E,H){let st=i.get(C);E!==void 0&&xe(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Bi(C)}function ki(C){let E=C.texture,H=i.get(C),st=i.get(E);C.addEventListener("dispose",U),A(C);let tt=C.textures,lt=C.isWebGLCubeRenderTarget===!0,dt=tt.length>1;if(dt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=E.version,o.memory.textures++),lt){H.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){H.__webglFramebuffer[Z]=[];for(let J=0;J<E.mipmaps.length;J++)H.__webglFramebuffer[Z][J]=s.createFramebuffer()}else H.__webglFramebuffer[Z]=s.createFramebuffer()}else{if(E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)H.__webglFramebuffer[Z]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(dt)for(let Z=0,J=tt.length;Z<J;Z++){let ht=i.get(tt[Z]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Z=0;Z<tt.length;Z++){let J=tt[Z];H.__webglColorRenderbuffer[Z]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Z]);let ht=r.convert(J.format,J.colorSpace),L=r.convert(J.type),K=T(J.internalFormat,ht,L,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=de(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,K,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Z,s.RENDERBUFFER,H.__webglColorRenderbuffer[Z])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),cn(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(lt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),se(s.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)xe(H.__webglFramebuffer[Z][J],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else xe(H.__webglFramebuffer[Z],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);M(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let Z=0,J=tt.length;Z<J;Z++){let ht=tt[Z],L=i.get(ht),K=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,L.__webglTexture),se(K,ht),xe(H.__webglFramebuffer,C,ht,s.COLOR_ATTACHMENT0+Z,K,0),M(ht)&&y(K)}e.unbindTexture()}else{let Z=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Z,st.__webglTexture),se(Z,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)xe(H.__webglFramebuffer[J],C,E,s.COLOR_ATTACHMENT0,Z,J);else xe(H.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,Z,0);M(E)?y(Z):E.mipmaps.length>0&&s.texParameteri(Z,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&Bi(C)}function O(C){let E=C.textures;for(let H=0,st=E.length;H<st;H++){let tt=E[H];if(M(tt)&&tt.mipmapsAutoUpdate===!0){let lt=b(C),dt=i.get(tt).__webglTexture;e.bindTexture(lt,dt),y(lt),e.unbindTexture()}}}let Hi=[];function fe(C){if(C.samples>0){if(gt(C)===!1){let E=C.textures,H=C.width,st=C.height,tt=s.COLOR_BUFFER_BIT,lt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(C),Z=E.length>1;if(Z)for(let ht=0;ht<E.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<E.length;ht++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),Z){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let L=i.get(E[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,H,st,0,0,H,st,tt,s.NEAREST),l===!0&&(Hi.length=0,Hi.push(s.COLOR_ATTACHMENT0+ht),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Hi.push(lt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Hi))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Z)for(let ht=0;ht<E.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let L=i.get(E[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,L,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function de(C){return Math.min(n.maxSamples,C.samples)}function gt(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(C){let E=o.render.frame;h.get(C)!==E&&(h.set(C,E),C.update())}function Lt(C,E){let H=C.colorSpace,st=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==mo&&H!==Yi&&(Zt.getTransfer(H)===ne?(st!==mi||tt!==Mi)&&It("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",H)),E}function Ft(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Rt,this.resetTextureUnits=$,this.getTextureUnits=j,this.setTextureUnits=_t,this.setTexture2D=Q,this.setTexture2DArray=it,this.setTexture3D=vt,this.setTextureCube=nt,this.rebindTextures=zi,this.setupRenderTarget=ki,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=Bi,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=gt,this.dispose=B}function TM(s,t){function e(i,n=Yi){let r,o=Zt.getTransfer(n);if(i===Mi)return s.UNSIGNED_BYTE;if(i===wl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Al)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Jh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Kh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zh)return s.BYTE;if(i===$h)return s.SHORT;if(i===Nr)return s.UNSIGNED_SHORT;if(i===El)return s.INT;if(i===rn)return s.UNSIGNED_INT;if(i===qi)return s.FLOAT;if(i===Ae)return s.HALF_FLOAT;if(i===Qh)return s.ALPHA;if(i===jh)return s.RGB;if(i===mi)return s.RGBA;if(i===Ln)return s.DEPTH_COMPONENT;if(i===zn)return s.DEPTH_STENCIL;if(i===Rl)return s.RED;if(i===Cl)return s.RED_INTEGER;if(i===ps)return s.RG;if(i===Pl)return s.RG_INTEGER;if(i===Il)return s.RGBA_INTEGER;if(i===zo||i===ko||i===Ho||i===Go)if(o===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ll||i===Dl||i===Nl||i===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Vo||i===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fl||i===Ol)return o===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Bl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===zl)return r.COMPRESSED_R11_EAC;if(i===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gl||i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Jl||i===Kl||i===Ql||i===jl||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Gl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Vl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ql)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Yl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$l)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return o===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ic||i===nc||i===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ic)return o===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rc||i===oc||i===Wo||i===ac)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ac)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xs?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`,Eu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ro(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jt({vertexShader:EM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new yi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wu=class extends un{constructor(t,e){super();let i=this,n=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,m=typeof XRWebGLBinding<"u",g=new Eu,_={},v=e.getContextAttributes(),M=null,y=null,b=[],T=[],x=new Mt,S=null,A=null,R=new Xe;R.viewport=new me;let I=new Xe;I.viewport=new me;let U=[R,I],z=new yl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let Q=b[q];return Q===void 0&&(Q=new Er,b[q]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(q){let Q=b[q];return Q===void 0&&(Q=new Er,b[q]=Q),Q.getGripSpace()},this.getHand=function(q){let Q=b[q];return Q===void 0&&(Q=new Er,b[q]=Q),Q.getHandSpace()};function G(q){let Q=T.indexOf(q.inputSource);if(Q===-1)return;let it=b[Q];it!==void 0&&(it.update(q.inputSource,q.frame,c||o),it.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){n.removeEventListener("select",G),n.removeEventListener("selectstart",G),n.removeEventListener("selectend",G),n.removeEventListener("squeeze",G),n.removeEventListener("squeezestart",G),n.removeEventListener("squeezeend",G),n.removeEventListener("end",F),n.removeEventListener("inputsourceschange",et);for(let q=0;q<b.length;q++){let Q=T[q];Q!==null&&(T[q]=null,b[q].disconnect(Q))}P=null,B=null,g.reset();for(let q in _)delete _[q];if(t.setRenderTarget(M),d=null,f=null,u=null,n=null,y=null,Rt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),A!==null){let q=A.camera;q.fov=A.fov,q.zoom=A.zoom,q.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&It("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&It("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(q){if(n=q,n!==null){if(M=t.getRenderTarget(),n.addEventListener("select",G),n.addEventListener("selectstart",G),n.addEventListener("selectend",G),n.addEventListener("squeeze",G),n.addEventListener("squeezestart",G),n.addEventListener("squeezeend",G),n.addEventListener("end",F),n.addEventListener("inputsourceschange",et),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,vt=null,nt=null;v.depth&&(nt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=v.stencil?zn:Ln,vt=v.stencil?Xs:rn);let bt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(bt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new ye(f.textureWidth,f.textureHeight,{format:mi,type:Mi,depthTexture:new Un(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let it={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,it),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new ye(d.framebufferWidth,d.framebufferHeight,{format:mi,type:Mi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Rt.setContext(n),Rt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function et(q){for(let Q=0;Q<q.removed.length;Q++){let it=q.removed[Q],vt=T.indexOf(it);vt>=0&&(T[vt]=null,b[vt].disconnect(it))}for(let Q=0;Q<q.added.length;Q++){let it=q.added[Q],vt=T.indexOf(it);if(vt===-1){for(let bt=0;bt<b.length;bt++)if(bt>=T.length){T.push(it),vt=bt;break}else if(T[bt]===null){T[bt]=it,vt=bt;break}if(vt===-1)break}let nt=b[vt];nt&&nt.connect(it)}}function W(q,Q){Q===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(Q.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(n===null)return;let Q=q.near,it=q.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(it=g.depthFar)),z.near=I.near=R.near=Q,z.far=I.far=R.far=it,(P!==z.near||B!==z.far)&&(n.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,B=z.far),z.layers.mask=q.layers.mask|6,R.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let vt=q.parent,nt=z.cameras;W(z,vt);for(let bt=0;bt<nt.length;bt++)W(nt[bt],vt);z.projectionMatrix.copy(R.projectionMatrix),z.projectionMatrixInverse.copy(R.projectionMatrixInverse),A===null&&q.isPerspectiveCamera&&(A={camera:q,fov:q.fov,zoom:q.zoom}),$(q,z,vt)};function $(q,Q,it){it===null?q.matrix.copy(Q.matrixWorld):(q.matrix.copy(it.matrixWorld),q.matrix.invert(),q.matrix.multiply(Q.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(Q.projectionMatrix),q.projectionMatrixInverse.copy(Q.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=zs*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(q){return _[q]};let j=null;function _t(q,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){let it=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let vt=!1;it.length!==z.cameras.length&&(z.cameras.length=0,vt=!0);for(let Pt=0;Pt<it.length;Pt++){let se=it[Pt],ae=null;if(d!==null)ae=d.getViewport(se);else{let Ze=u.getViewSubImage(f,se);ae=Ze.viewport,Pt===0&&(t.setRenderTargetTextures(y,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(y))}let Xt=U[Pt];Xt===void 0&&(Xt=new Xe,Xt.layers.enable(Pt),Xt.viewport=new me,U[Pt]=Xt),Xt.matrix.fromArray(se.transform.matrix),Xt.matrix.decompose(Xt.position,Xt.quaternion,Xt.scale),Xt.projectionMatrix.fromArray(se.projectionMatrix),Xt.projectionMatrixInverse.copy(Xt.projectionMatrix).invert(),Xt.viewport.set(ae.x,ae.y,ae.width,ae.height),Pt===0&&(z.matrix.copy(Xt.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),vt===!0&&z.cameras.push(Xt)}let nt=n.enabledFeatures;if(nt&&nt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&m){u=i.getBinding();let Pt=u.getDepthInformation(it[0]);Pt&&Pt.isValid&&Pt.texture&&g.init(Pt,n.renderState)}if(nt&&nt.includes("camera-access")&&m){t.state.unbindTexture(),u=i.getBinding();for(let Pt=0;Pt<it.length;Pt++){let se=it[Pt].camera;if(se){let ae=_[se];ae||(ae=new Ro,_[se]=ae);let Xt=u.getCameraImage(se);ae.sourceTexture=Xt}}}}for(let it=0;it<b.length;it++){let vt=T[it],nt=b[it];vt!==null&&nt!==void 0&&nt.update(vt,Q,c||o)}j&&j(q,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Rt=new Up;Rt.setAnimationLoop(_t),this.setAnimationLoop=function(q){j=q},this.dispose=function(){}}},AM=new Ht,Xp=new Ut;Xp.set(-1,0,0,0,1,0,0,0,1);function RM(s,t){function e(g,_){g.matrixAutoUpdate===!0&&g.updateMatrix(),_.value.copy(g.matrix)}function i(g,_){_.color.getRGB(g.fogColor.value,lu(s)),_.isFog?(g.fogNear.value=_.near,g.fogFar.value=_.far):_.isFogExp2&&(g.fogDensity.value=_.density)}function n(g,_,v,M,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(g,_):_.isMeshLambertMaterial?(r(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(g,_),u(g,_)):_.isMeshPhongMaterial?(r(g,_),h(g,_),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(g,_),f(g,_),_.isMeshPhysicalMaterial&&d(g,_,y)):_.isMeshMatcapMaterial?(r(g,_),p(g,_)):_.isMeshDepthMaterial?r(g,_):_.isMeshDistanceMaterial?(r(g,_),m(g,_)):_.isMeshNormalMaterial?r(g,_):_.isLineBasicMaterial?(o(g,_),_.isLineDashedMaterial&&a(g,_)):_.isPointsMaterial?l(g,_,v,M):_.isSpriteMaterial?c(g,_):_.isShadowMaterial?(g.color.value.copy(_.color),g.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(g,_){g.opacity.value=_.opacity,_.color&&g.diffuse.value.copy(_.color),_.emissive&&g.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.bumpMap&&(g.bumpMap.value=_.bumpMap,e(_.bumpMap,g.bumpMapTransform),g.bumpScale.value=_.bumpScale,_.side===Qe&&(g.bumpScale.value*=-1)),_.normalMap&&(g.normalMap.value=_.normalMap,e(_.normalMap,g.normalMapTransform),g.normalScale.value.copy(_.normalScale),_.side===Qe&&g.normalScale.value.negate()),_.displacementMap&&(g.displacementMap.value=_.displacementMap,e(_.displacementMap,g.displacementMapTransform),g.displacementScale.value=_.displacementScale,g.displacementBias.value=_.displacementBias),_.emissiveMap&&(g.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,g.emissiveMapTransform)),_.specularMap&&(g.specularMap.value=_.specularMap,e(_.specularMap,g.specularMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest);let v=t.get(_),M=v.envMap,y=v.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Xp),g.reflectivity.value=_.reflectivity,g.ior.value=_.ior,g.refractionRatio.value=_.refractionRatio),_.lightMap&&(g.lightMap.value=_.lightMap,g.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,g.lightMapTransform)),_.aoMap&&(g.aoMap.value=_.aoMap,g.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,g.aoMapTransform))}function o(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform))}function a(g,_){g.dashSize.value=_.dashSize,g.totalSize.value=_.dashSize+_.gapSize,g.scale.value=_.scale}function l(g,_,v,M){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.size.value=_.size*v,g.scale.value=M*.5,_.map&&(g.map.value=_.map,e(_.map,g.uvTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function c(g,_){g.diffuse.value.copy(_.color),g.opacity.value=_.opacity,g.rotation.value=_.rotation,_.map&&(g.map.value=_.map,e(_.map,g.mapTransform)),_.alphaMap&&(g.alphaMap.value=_.alphaMap,e(_.alphaMap,g.alphaMapTransform)),_.alphaTest>0&&(g.alphaTest.value=_.alphaTest)}function h(g,_){g.specular.value.copy(_.specular),g.shininess.value=Math.max(_.shininess,1e-4)}function u(g,_){_.gradientMap&&(g.gradientMap.value=_.gradientMap)}function f(g,_){g.metalness.value=_.metalness,_.metalnessMap&&(g.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,g.metalnessMapTransform)),g.roughness.value=_.roughness,_.roughnessMap&&(g.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,g.roughnessMapTransform)),_.envMap&&(g.envMapIntensity.value=_.envMapIntensity)}function d(g,_,v){g.ior.value=_.ior,_.diffuseRoughness>0&&(g.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),_.sheen>0&&(g.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),g.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(g.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,g.sheenColorMapTransform)),_.sheenRoughnessMap&&(g.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,g.sheenRoughnessMapTransform))),_.clearcoat>0&&(g.clearcoat.value=_.clearcoat,g.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(g.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,g.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(g.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Qe&&g.clearcoatNormalScale.value.negate())),_.dispersion>0&&(g.dispersion.value=_.dispersion),_.retroreflectivity>0&&(g.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(g.iridescence.value=_.iridescence,g.iridescenceIOR.value=_.iridescenceIOR,g.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(g.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,g.iridescenceMapTransform)),_.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),_.transmission>0&&(g.transmission.value=_.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(g.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,g.transmissionMapTransform)),g.thickness.value=_.thickness,_.thicknessMap&&(g.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=_.attenuationDistance,g.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(g.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(g.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=_.specularIntensity,g.specularColor.value.copy(_.specularColor),_.specularColorMap&&(g.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,g.specularColorMapTransform)),_.specularIntensityMap&&(g.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,_){_.matcap&&(g.matcap.value=_.matcap)}function m(g,_){let v=t.get(_).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function CM(s,t,e,i){let n={},r={};function o(v,M){let y=M.program;i.uniformBlockBinding(v,y,n[v.id])}function a(v,M){let y=n[v.id];y===void 0&&(p(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",g));let b=M.program;i.updateUBOMapping(v,b);let T=t.render.frame;r[v.id]!==T&&(c(v),r[v.id]=T)}function l(v){let M=s.createBuffer(),y=v.__size,b=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(v){let M=n[v.id],y=v.uniforms,b=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let T=0,x=y.length;T<x;T++){let S=y[T];if(Array.isArray(S))for(let A=0,R=S.length;A<R;A++)h(S[A],T,A,b);else h(S,T,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,M,y,b){if(f(v,M,y,b)===!0){let T=v.__offset,x=v.value;if(Array.isArray(x)){let S=0;for(let A=0;A<x.length;A++){let R=x[A],I=m(R,!0);u(R,v.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,T,v.__data)}}function u(v,M,y){typeof v=="number"||typeof v=="boolean"?M[y]=v:v.isMatrix3?(M[y]=v.elements[0],M[y+1]=v.elements[1],M[y+2]=v.elements[2],M[y+3]=0,M[y+4]=v.elements[3],M[y+5]=v.elements[4],M[y+6]=v.elements[5],M[y+7]=0,M[y+8]=v.elements[6],M[y+9]=v.elements[7],M[y+10]=v.elements[8],M[y+11]=0):ArrayBuffer.isView(v)?M.set(v.subarray(0,M.length-y),y):v.toArray(M,y)}function f(v,M,y,b){let T=v.value,x=M+"_"+y;if(Array.isArray(T)){b[x]===void 0&&(b[x]=[]);let S=b[x],A=!1;for(let R=0;R<T.length;R++)d(T[R],S,R)===!0&&(A=!0);return A}return d(T,b,x)}function d(v,M,y){if(M[y]===void 0)return typeof v=="number"||typeof v=="boolean"?M[y]=v:ArrayBuffer.isView(v)?M[y]=v.slice():M[y]=v.clone(),!0;{let b=M[y];if(typeof v=="number"||typeof v=="boolean"){if(b!==v)return M[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(b.equals(v)===!1)return b.copy(v),!0}}return!1}function p(v){let M=v.uniforms,y=0,b=16;for(let x=0,S=M.length;x<S;x++){let A=Array.isArray(M[x])?M[x]:[M[x]];for(let R=0,I=A.length;R<I;R++){let U=A[R],z=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(M[x])||Array.isArray(U.value),B=y;for(let F=0,et=z.length;F<et;F++){let W=z[F],$=m(W,P),j=y%b,_t=j%$.boundary,Rt=j+_t;y+=_t,Rt!==0&&b-Rt<$.storage&&(y+=b-Rt),F===0&&(B=y),y+=$.storage}let G=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new G((y-B)/Float32Array.BYTES_PER_ELEMENT),U.__offset=B}}let T=y%b;return T>0&&(y+=b-T),v.__size=y,v.__cache={},this}function m(v,M){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?It("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):It("WebGLRenderer: Unsupported uniform value type.",v),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let M=v.target;M.removeEventListener("dispose",g),s.deleteBuffer(n[M.id]),delete n[M.id],delete r[M.id]}function _(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:o,update:a,dispose:_}}var PM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gn=null;function IM(){return gn===null&&(gn=new Nn(PM,16,16,ps,Ae),gn.name="DFG_LUT",gn.minFilter=De,gn.magFilter=De,gn.wrapS=Vi,gn.wrapT=Vi,gn.generateMipmaps=!1,gn.needsUpdate=!0),gn}var uc=class{constructor(t={}){let{canvas:e=rp(),context:i=null,depth:n=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let m=d,g=new Set([Il,Pl,Cl]),_=new Set([Mi,rn,Nr,Xs,wl,Al]),v=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,T=null,x=[],S=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,I=!1,U=null,z=null,P=null,B=null;this._outputColorSpace=Le;let G=0,F=0,et=null,W=-1,$=null,j=new me,_t=new me,Rt=null,q=new rt(0),Q=0,it=e.width,vt=e.height,nt=1,bt=null,ee=null,Pt=new me(0,0,it,vt),se=new me(0,0,it,vt),ae=!1,Xt=new ls,Ze=new tl,Ne=!1,vi=!1,xe=new Ht,cn=new D,He=new me,Bi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zi=!1;function ki(){return et===null?nt:1}let O=i;function Hi(w,N){return e.getContext(w,N)}let fe,de,gt,Ue,Lt,Ft,C,E,H,st,tt,lt,dt,Z,J,ht,L,K,Y,ut,at,ct,At;try{let w={alpha:!0,depth:n,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),O===null){let N="webgl2";if(O=Hi(N,w),O===null)throw Hi(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(w){throw e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Nt("WebGLRenderer: "+w.message),w}function kt(){fe=new Gv(O),fe.init(),at=new TM(O,fe),de=new Iv(O,fe,t,at),gt=new SM(O,fe),de.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),z=O.createFramebuffer(),P=O.createFramebuffer(),B=O.createFramebuffer(),Ue=new Xv(O),Lt=new lM,Ft=new bM(O,fe,gt,Lt,de,at,Ue),C=new Hv(R),E=new Yg(O),ct=new Cv(O,E),H=new Vv(O,E,Ue,ct),st=new Yv(O,H,E,ct,Ue),K=new qv(O,de,Ft),J=new Lv(Lt),tt=new aM(R,C,fe,de,ct,J),lt=new RM(R,Lt),dt=new hM,Z=new gM(fe),L=new Rv(R,C,gt,st,p,l),ht=new MM(R,st,de),At=new CM(O,Ue,de,gt),Y=new Pv(O,fe,Ue),ut=new Wv(O,fe,Ue),Ue.programs=tt.programs,R.capabilities=de,R.extensions=fe,R.properties=Lt,R.renderLists=dt,R.shadowMap=ht,R.state=gt,R.info=Ue}m!==Mi&&(A=new $v(m,e.width,e.height,a,n,r));let ot=new wu(R,O);this.xr=ot,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w!==void 0&&(nt=w,this.setSize(it,vt,!1))},this.getSize=function(w){return w.set(it,vt)},this.setSize=function(w,N,X=!0){if(ot.isPresenting){It("WebGLRenderer: Can't change size while VR device is presenting.");return}it=w,vt=N,e.width=Math.floor(w*nt),e.height=Math.floor(N*nt),X===!0&&(e.style.width=w+"px",e.style.height=N+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(it*nt,vt*nt).floor()},this.setDrawingBufferSize=function(w,N,X){it=w,vt=N,nt=X,e.width=Math.floor(w*X),e.height=Math.floor(N*X),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(m===Mi){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){It("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(j)},this.getViewport=function(w){return w.copy(Pt)},this.setViewport=function(w,N,X,k){w.isVector4?Pt.set(w.x,w.y,w.z,w.w):Pt.set(w,N,X,k),gt.viewport(j.copy(Pt).multiplyScalar(ki()).round())},this.getScissor=function(w){return w.copy(se)},this.setScissor=function(w,N,X,k){w.isVector4?se.set(w.x,w.y,w.z,w.w):se.set(w,N,X,k),gt.scissor(_t.copy(se).multiplyScalar(ki()).round())},this.getScissorTest=function(){return ae},this.setScissorTest=function(w){gt.setScissorTest(ae=w)},this.setOpaqueSort=function(w){bt=w},this.setTransparentSort=function(w){ee=w},this.getClearColor=function(w){return w.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,X=!0){let k=0;if(w){let V=!1;if(et!==null){let pt=et.texture.format;V=g.has(pt)}if(V){let pt=et.texture.type,St=_.has(pt),ft=L.getClearColor(),yt=L.getClearAlpha(),wt=ft.r,Ot=ft.g,qt=ft.b;St?(v[0]=wt,v[1]=Ot,v[2]=qt,v[3]=yt,O.clearBufferuiv(O.COLOR,0,v)):(M[0]=wt,M[1]=Ot,M[2]=qt,M[3]=yt,O.clearBufferiv(O.COLOR,0,M))}else k|=O.COLOR_BUFFER_BIT}N&&(k|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(k|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&O.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),L.dispose(),dt.dispose(),Z.dispose(),Ft.dispose(),Lt.dispose(),C.dispose(),st.dispose(),H.dispose(),ct.dispose(),At.dispose(),tt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Bf),ot.removeEventListener("sessionend",zf),Is.stop()};function Ct(w){w.preventDefault(),su("WebGLRenderer: Context Lost."),I=!0}function zt(){su("WebGLRenderer: Context Restored."),I=!1;let w=Ue.autoReset,N=ht.enabled,X=ht.autoUpdate,k=ht.needsUpdate,V=ht.type;kt(),Ue.autoReset=w,ht.enabled=N,ht.autoUpdate=X,ht.needsUpdate=k,ht.type=V}function xt(w){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function re(w){let N=w.target;N.removeEventListener("dispose",re),Ge(N)}function Ge(w){jn(w),Lt.remove(w)}function jn(w){let N=Lt.get(w).programs;N!==void 0&&(N.forEach(function(X){tt.releaseProgram(X)}),w.isShaderMaterial&&tt.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,X,k,V,pt){N===null&&(N=Bi);let St=V.isMesh&&V.matrixWorld.determinantAffine()<0,ft=H0(w,N,X,k,V);gt.setMaterial(k,St);let yt=X.index,wt=1;if(k.wireframe===!0){if(yt=H.getWireframeAttribute(X),yt===void 0)return;wt=2}let Ot=X.drawRange,qt=X.attributes.position,Tt=Ot.start*wt,Yt=(Ot.start+Ot.count)*wt;pt!==null&&(Tt=Math.max(Tt,pt.start*wt),Yt=Math.min(Yt,(pt.start+pt.count)*wt)),yt!==null?(Tt=Math.max(Tt,0),Yt=Math.min(Yt,yt.count)):qt!=null&&(Tt=Math.max(Tt,0),Yt=Math.min(Yt,qt.count));let Pe=Yt-Tt;if(Pe<0||Pe===1/0)return;ct.setup(V,k,ft,X,yt);let he,le=Y;if(yt!==null&&(he=E.get(yt),le=ut,le.setIndex(he)),V.isMesh)k.wireframe===!0?(gt.setLineWidth(k.wireframeLinewidth*ki()),le.setMode(O.LINES)):le.setMode(O.TRIANGLES);else if(V.isLine){let ii=k.linewidth;ii===void 0&&(ii=1),gt.setLineWidth(ii*ki()),V.isLineSegments?le.setMode(O.LINES):V.isLineLoop?le.setMode(O.LINE_LOOP):le.setMode(O.LINE_STRIP)}else V.isPoints?le.setMode(O.POINTS):V.isSprite&&le.setMode(O.TRIANGLES);if(V.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))le.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let ii=V._multiDrawStarts,Et=V._multiDrawCounts,di=V._multiDrawCount,ie=yt?E.get(yt).bytesPerElement:1,Ls=Lt.get(k).currentProgram.getUniforms();for(let ni=0;ni<di;ni++)Ls.setValue(O,"_gl_DrawID",ni),le.render(ii[ni]/ie,Et[ni])}else if(V.isInstancedMesh)le.renderInstances(Tt,Pe,V.count);else if(X.isInstancedBufferGeometry){let ii=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Et=Math.min(X.instanceCount,ii);le.renderInstances(Tt,Pe,Et)}else le.render(Tt,Pe)};function Of(w,N,X,k){U!==null&&w.isNodeMaterial&&U.setObject(k,w),Ne===!0&&J.setState(w,X,!1),w.transparent===!0&&w.side===Ye&&w.forceSinglePass===!1?(w.side=Qe,w.needsUpdate=!0,no(w,N,k),w.side=ds,w.needsUpdate=!0,no(w,N,k),w.side=Ye):no(w,N,k)}this.compile=function(w,N,X=null){X===null&&(X=w),U!==null&&U.renderStart(w,N,X),T=Z.get(X),T.init(N),S.push(T),X.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(N.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),vi=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,vi),Ne===!0&&J.setGlobalState(this.clippingPlanes,N),U!==null&&ht.render(T.state.shadowsArray,X,N);let k=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let pt=V.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){let ft=pt[St];Of(ft,X,N,V),k.add(ft)}else Of(pt,X,N,V),k.add(pt)}),T=S.pop(),U!==null&&U.renderEnd(),k},this.compileAsync=function(w,N,X=null){let k=this.compile(w,N,X);return new Promise(V=>{function pt(){if(k.forEach(function(St){let yt=Lt.get(St).currentProgram;(yt===void 0||yt.isReady())&&k.delete(St)}),k.size===0){V(w);return}setTimeout(pt,10)}fe.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let nh=null;function z0(w){nh&&nh(w)}function Bf(){Is.stop()}function zf(){Is.start()}let Is=new Up;Is.setAnimationLoop(z0),typeof self<"u"&&Is.setContext(self),this.setAnimationLoop=function(w){nh=w,ot.setAnimationLoop(w),w===null?Is.stop():Is.start()},ot.addEventListener("sessionstart",Bf),ot.addEventListener("sessionend",zf),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;U!==null&&U.renderStart(w,N);let X=ot.enabled===!0&&ot.isPresenting===!0,k=A!==null&&(et===null||X)&&A.begin(R,et);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,et),T=Z.get(w,S.length),T.init(N),T.state.textureUnits=Ft.getTextureUnits(),S.push(T),xe.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?Ze.setFromArrayCamera(N):Xt.setFromProjectionMatrix(xe,Wi,N.reversedDepth),vi=this.localClippingEnabled,Ne=J.init(this.clippingPlanes,vi),b=dt.get(w,x.length),b.init(),x.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&sh(St,N,-1/0,R.sortObjects)}sh(w,N,0,R.sortObjects),b.finish(),U!==null&&U.updateLights(T.state.lightsArray),R.sortObjects===!0&&b.sort(bt,ee),zi=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,zi&&L.addToRenderList(b,w),this.info.autoReset===!0&&this.info.reset(),Ne===!0&&J.beginShadows();let V=T.state.shadowsArray;if(ht.render(V,w,N),Ne===!0&&J.endShadows(),(k&&A.hasRenderPass())===!1){let St=b.opaque,ft=b.transmissive;if(T.setupLights(),N.isArrayCamera){let yt=N.cameras;if(ft.length>0)for(let wt=0,Ot=yt.length;wt<Ot;wt++){let qt=yt[wt];Hf(St,ft,w,qt)}zi&&L.render(w);for(let wt=0,Ot=yt.length;wt<Ot;wt++){let qt=yt[wt];kf(b,w,qt,qt.viewport)}}else ft.length>0&&Hf(St,ft,w,N),zi&&L.render(w),kf(b,w,N)}et!==null&&F===0&&(Ft.updateMultisampleRenderTarget(et),Ft.updateRenderTargetMipmap(et)),k&&A.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),ct.resetDefaultState(),W=-1,$=null,S.pop(),S.length>0?(T=S[S.length-1],Ft.setTextureUnits(T.state.textureUnits),Ne===!0&&J.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,U!==null&&U.renderEnd()};function sh(w,N,X,k){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)T.pushLight(w),w.castShadow&&T.pushShadow(w);else if(w.isSprite){let St=N.isArrayCamera?Ze:Xt;if(!w.frustumCulled||w.intersectsFrustum(St)){k&&He.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xe);let ft=st.update(w),yt=w.material;yt.visible&&b.push(w,ft,yt,X,He.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let St=N.isArrayCamera?Ze:Xt;if(!w.frustumCulled||w.intersectsFrustum(St)){let ft=st.update(w),yt=w.material;if(k&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),He.copy(w.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),He.copy(ft.boundingSphere.center)),He.applyMatrix4(w.matrixWorld).applyMatrix4(xe)),Array.isArray(yt)){let wt=ft.groups;for(let Ot=0,qt=wt.length;Ot<qt;Ot++){let Tt=wt[Ot],Yt=yt[Tt.materialIndex];Yt&&Yt.visible&&b.push(w,ft,Yt,X,He.z,Tt,N)}}else yt.visible&&b.push(w,ft,yt,X,He.z,null,N)}}}let pt=w.children;for(let St=0,ft=pt.length;St<ft;St++)sh(pt[St],N,X,k)}function kf(w,N,X,k){let{opaque:V,transmissive:pt,transparent:St}=w;T.setupLightsView(X),Ne===!0&&J.setGlobalState(R.clippingPlanes,X),k&&gt.viewport(j.copy(k)),V.length>0&&da(V,N,X),pt.length>0&&da(pt,N,X),St.length>0&&da(St,N,X),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Hf(w,N,X,k){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Tt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new ye(1,1,{generateMipmaps:!0,type:Tt?Ae:Mi,minFilter:sn,samples:Math.max(4,de.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Zt.workingColorSpace})}let pt=T.state.transmissionRenderTarget[k.id],St=k.viewport||j;pt.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),yt=R.getActiveCubeFace(),wt=R.getActiveMipmapLevel();R.setRenderTarget(pt),R.getClearColor(q),Q=R.getClearAlpha(),Q<1&&R.setClearColor(16777215,.5),R.clear(),zi&&L.render(X);let Ot=R.toneMapping;R.toneMapping=Xi;let qt=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),Ne===!0&&J.setGlobalState(R.clippingPlanes,k),da(w,X,k),Ft.updateMultisampleRenderTarget(pt),Ft.updateRenderTargetMipmap(pt),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Yt=0,Pe=N.length;Yt<Pe;Yt++){let he=N[Yt],{object:le,geometry:ii,material:Et,group:di}=he;if(Et.side===Ye&&le.layers.test(k.layers)){let ie=Et.side;Et.side=Qe,Et.needsUpdate=!0,Gf(le,X,k,ii,Et,di),Et.side=ie,Et.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ft.updateMultisampleRenderTarget(pt),Ft.updateRenderTargetMipmap(pt))}R.setRenderTarget(ft,yt,wt),R.setClearColor(q,Q),qt!==void 0&&(k.viewport=qt),R.toneMapping=Ot}function da(w,N,X){let k=N.isScene===!0?N.overrideMaterial:null;for(let V=0,pt=w.length;V<pt;V++){let St=w[V],{object:ft,geometry:yt,group:wt}=St,Ot=St.material;Ot.allowOverride===!0&&k!==null&&(Ot=k),ft.layers.test(X.layers)&&Gf(ft,N,X,yt,Ot,wt)}}function Gf(w,N,X,k,V,pt){U!==null&&V.isNodeMaterial&&U.setObject(w,V),w.onBeforeRender(R,N,X,k,V,pt),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(R,N,X,k,w,pt),V.transparent===!0&&V.side===Ye&&V.forceSinglePass===!1?(V.side=Qe,V.needsUpdate=!0,R.renderBufferDirect(X,N,k,V,w,pt),V.side=ds,V.needsUpdate=!0,R.renderBufferDirect(X,N,k,V,w,pt),V.side=Ye):R.renderBufferDirect(X,N,k,V,w,pt),w.onAfterRender(R,N,X,k,V,pt)}function Vf(w){let N=0;for(let X of w)X.texture!==null&&N++;return N}function no(w,N,X){N.isScene!==!0&&(N=Bi);let k=Lt.get(w),V=T.state.lights,pt=T.state.shadowsArray,St=V.state.version,ft=tt.getParameters(w,V.state,pt,N,X,T.state.lightProbeGridArray),yt=tt.getProgramCacheKey(ft),wt=k.programs;k.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,k.fog=N.fog;let Ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;k.envMap=C.get(w.envMap||k.environment,Ot),k.envMapRotation=k.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,wt===void 0&&(w.addEventListener("dispose",re),wt=new Map,k.programs=wt,k.programVariants=new Map);let qt=wt.get(yt);if(qt!==void 0){if(k.currentProgram===qt&&k.lightsStateVersion===St)return Xf(w,ft),qt}else ft.uniforms=tt.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,X,ft),w.onBeforeCompile(ft,R),qt=tt.acquireProgram(ft,yt),wt.set(yt,qt),k.uniforms=ft.uniforms;let Tt=k.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=J.uniform),Xf(w,ft),k.needsLights=V0(w),k.lightsStateVersion=St,k.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.sunLights.value=V.state.sun,Tt.sunLightShadows.value=V.state.sunShadow,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.sunShadowMatrix.value=V.state.sunShadowMatrix,Tt.sunShadowCascade.value=V.state.sunShadowCascade,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),k.numLightProbeGrids=Vf(T.state.lightProbeGridArray),k.currentProgram=qt,k.uniformsList=null,qt}function k0(w,N,X,k,V){let pt=Lt.get(w),St=pt.currentProgram.id+","+k+","+V,ft=pt.programVariants.get(St);return ft===void 0?(ft=no(w,N,X),pt.programVariants.set(St,ft)):(pt.currentProgram=ft,pt.uniformsList=null,pt.outputColorSpace=k,pt.toneMapping=V),ft}function Wf(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Fr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function Xf(w,N){let X=Lt.get(w);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function H0(w,N,X,k,V){N.isScene!==!0&&(N=Bi),Ft.resetTextureUnits();let pt=N.fog,St=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?N.environment:null,ft=et===null?R.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Zt.workingColorSpace,yt=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,wt=C.get(k.envMap||St,yt),Ot=k.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qt=!!X.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Tt=!!X.morphAttributes.position,Yt=!!X.morphAttributes.normal,Pe=!!X.morphAttributes.color,he=Xi;k.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(he=R.toneMapping);let le=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ii=le!==void 0?le.length:0,Et=Lt.get(k),di=T.state.lights;if(Ne===!0&&(vi===!0||w!==$)){let ve=w===$&&k.id===W;J.setState(k,w,ve)}let ie=!1,Ls=!1;k.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==di.state.version||V.isBatchedMesh&&Et.batching===!1||!V.isBatchedMesh&&Et.batching===!0||V.isBatchedMesh&&Et.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Et.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Et.instancing===!1||!V.isInstancedMesh&&Et.instancing===!0||V.isSkinnedMesh&&Et.skinning===!1||!V.isSkinnedMesh&&Et.skinning===!0||V.isInstancedMesh&&Et.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Et.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Et.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Et.instancingMorph===!1&&V.morphTexture!==null||Et.envMap!==wt||k.fog===!0&&Et.fog!==pt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==J.numPlanes||Et.numIntersection!==J.numIntersection)||Et.vertexAlphas!==Ot||Et.vertexTangents!==qt||Et.morphTargets!==Tt||Et.morphNormals!==Yt||Et.morphColors!==Pe||Et.morphTargetsCount!==ii||Et.numLightProbeGrids!==Vf(T.state.lightProbeGridArray)?ie=!0:(Et.outputColorSpace!==ft||Et.toneMapping!==he)&&(Ls=!0):(ie=!0,Et.__version=k.version);let ni=Et.currentProgram;(ie===!0||Ls===!0)&&(ni=Ls===!0?k0(k,N,V,ft,he):no(k,N,V),U&&k.isNodeMaterial&&U.onUpdateProgram(k,ni,Et));let pa=!1,ts=!1,Ds=!1,Qt=ni.getUniforms(),$e=Et.uniforms;if(gt.useProgram(ni.program)&&(pa=!0,ts=!0,Ds=!0),k.id!==W&&(W=k.id,ts=!0),pa||$!==w){gt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Qt.setValue(O,"projectionMatrix",w.projectionMatrix),Qt.setValue(O,"viewMatrix",w.matrixWorldInverse);let Ve=Qt.map.cameraPosition;Ve!==void 0&&Ve.setValue(O,cn.setFromMatrixPosition(w.matrixWorld)),de.logarithmicDepthBuffer&&Qt.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Qt.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),$!==w&&($=w,ts=!0,Ds=!0)}if(Et.needsLights&&(di.state.sunShadowMap.length>0&&Qt.setValue(O,"sunShadowMap",di.state.sunShadowMap,Ft),di.state.directionalShadowMap.length>0&&Qt.setValue(O,"directionalShadowMap",di.state.directionalShadowMap,Ft),di.state.spotShadowMap.length>0&&Qt.setValue(O,"spotShadowMap",di.state.spotShadowMap,Ft),di.state.pointShadowMap.length>0&&Qt.setValue(O,"pointShadowMap",di.state.pointShadowMap,Ft)),V.isSkinnedMesh){Qt.setOptional(O,V,"bindMatrix"),Qt.setOptional(O,V,"bindMatrixInverse");let ve=V.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),Qt.setValue(O,"boneTexture",ve.boneTexture,Ft))}V.isBatchedMesh&&(Qt.setOptional(O,V,"batchingTexture"),Qt.setValue(O,"batchingTexture",V._matricesTexture,Ft),Qt.setOptional(O,V,"batchingIdTexture"),Qt.setValue(O,"batchingIdTexture",V._indirectTexture,Ft),Qt.setOptional(O,V,"batchingColorTexture"),V._colorsTexture!==null&&Qt.setValue(O,"batchingColorTexture",V._colorsTexture,Ft));let Ki=X.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&K.update(V,X,ni),(ts||Et.receiveShadow!==V.receiveShadow)&&(Et.receiveShadow=V.receiveShadow,Qt.setValue(O,"receiveShadow",V.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&N.environment!==null&&($e.envMapIntensity.value=N.environmentIntensity),$e.dfgLUT!==void 0&&($e.dfgLUT.value=IM()),ts){if(Qt.setValue(O,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&G0($e,Ds),pt&&k.fog===!0&&lt.refreshFogUniforms($e,pt),lt.refreshMaterialUniforms($e,k,nt,vt,T.state.transmissionRenderTarget[w.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ve=y,Ve=0;for(let En of T.state.lightProbeGridArray)En.texture!==null&&(ve.textures[Ve]=En.texture,ve.min[Ve]=En.boundingBox.min,ve.max[Ve]=En.boundingBox.max,ve.resolution[Ve]=En.resolution,Ve++);for(let En in ve)ve[En].length=Ve;$e.probesSH.value=ve.textures,$e.probesMin.value=ve.min,$e.probesMax.value=ve.max,$e.probesResolution.value=ve.resolution}Fr.upload(O,Wf(Et),$e,Ft)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Fr.upload(O,Wf(Et),$e,Ft),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Qt.setValue(O,"center",V.center),Qt.setValue(O,"modelViewMatrix",V.modelViewMatrix),Qt.setValue(O,"normalMatrix",V.normalMatrix),Qt.setValue(O,"modelMatrix",V.matrixWorld),k.uniformsGroups!==void 0){let ve=k.uniformsGroups;for(let Ve=0,En=ve.length;Ve<En;Ve++){let Yf=ve[Ve];At.update(Yf,ni),At.bind(Yf,ni)}}return ni}function G0(w,N){w.ambientLightColor.needsUpdate=N,w.lightProbe.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function V0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(w,N,X){let k=Lt.get(w);k.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),Lt.get(w.texture).__webglTexture=N,Lt.get(w.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:X,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let X=Lt.get(w);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,X=0){et=w,G=N,F=X;let k=null,V=!1,pt=!1;if(w){let ft=Lt.get(w);if(ft.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(O.FRAMEBUFFER,ft.__webglFramebuffer),j.copy(w.viewport),_t.copy(w.scissor),Rt=w.scissorTest,gt.viewport(j),gt.scissor(_t),gt.setScissorTest(Rt),W=-1;return}else if(ft.__webglFramebuffer===void 0)Ft.setupRenderTarget(w);else if(ft.__hasExternalTextures)Ft.rebindTextures(w,Lt.get(w.texture).__webglTexture,Lt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(ft.__boundDepthTexture!==Ot){if(Ot!==null&&Lt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(w)}}let yt=w.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(pt=!0);let wt=Lt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(wt[N])?k=wt[N][X]:k=wt[N],V=!0):w.samples>0&&Ft.useMultisampledRTT(w)===!1?k=Lt.get(w).__webglMultisampledFramebuffer:Array.isArray(wt)?k=wt[X]:k=wt,j.copy(w.viewport),_t.copy(w.scissor),Rt=w.scissorTest}else j.copy(Pt).multiplyScalar(nt).floor(),_t.copy(se).multiplyScalar(nt).floor(),Rt=ae;if(X!==0&&(k=z),gt.bindFramebuffer(O.FRAMEBUFFER,k)&&gt.drawBuffers(w,k),gt.viewport(j),gt.scissor(_t),gt.setScissorTest(Rt),V){let ft=Lt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+N,ft.__webglTexture,X)}else if(pt){let ft=N;for(let yt=0;yt<w.textures.length;yt++){let wt=Lt.get(w.textures[yt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+yt,wt.__webglTexture,X,ft)}}else if(w!==null&&X!==0){let ft=Lt.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ft.__webglTexture,X)}W=-1};function qf(w){let N=Lt.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=de.textureFormatReadable(w.format),N.__typeReadable=de.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,X,k,V,pt,St,ft=0){if(!(w&&w.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(O.FRAMEBUFFER,yt);try{let wt=w.textures[ft],Ot=wt.format,qt=wt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Tt=qf(wt);if(Tt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-k&&X>=0&&X<=w.height-V&&O.readPixels(N,X,k,V,at.convert(Ot),at.convert(qt),pt)}finally{let wt=et!==null?Lt.get(et).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,N,X,k,V,pt,St,ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(yt=yt[St],Array.isArray(yt)&&(yt=yt[0])),yt)if(N>=0&&N<=w.width-k&&X>=0&&X<=w.height-V){gt.bindFramebuffer(O.FRAMEBUFFER,yt);let wt=w.textures[ft],Ot=wt.format,qt=wt.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+ft);let Tt=qf(wt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Yt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(N,X,k,V,at.convert(Ot),at.convert(qt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);let Pe=et!==null?Lt.get(et).__webglFramebuffer:null;gt.bindFramebuffer(O.FRAMEBUFFER,Pe);let he=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ap(O,he,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Yt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Yt),O.deleteSync(he),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,X=0){let k=Math.pow(2,-X),V=Math.floor(w.image.width*k),pt=Math.floor(w.image.height*k),St=N!==null?N.x:0,ft=N!==null?N.y:0;Ft.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,St,ft,V,pt),gt.unbindTexture()},this.copyTextureToTexture=function(w,N,X=null,k=null,V=0,pt=0){let St,ft,yt,wt,Ot,qt,Tt,Yt,Pe,he=w.isCompressedTexture?w.mipmaps[pt]:w.image;if(X!==null)St=X.max.x-X.min.x,ft=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,wt=X.min.x,Ot=X.min.y,qt=X.isBox3?X.min.z:0;else{let Qt=Math.pow(2,-V);St=Math.floor(he.width*Qt),ft=Math.floor(he.height*Qt),w.isDataArrayTexture?yt=he.depth:w.isData3DTexture?yt=Math.floor(he.depth*Qt):yt=1,wt=0,Ot=0,qt=0}k!==null?(Tt=k.x,Yt=k.y,Pe=k.z):(Tt=0,Yt=0,Pe=0);let le=at.convert(N.format),ii=at.convert(N.type),Et;N.isData3DTexture?(Ft.setTexture3D(N,0),Et=O.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),Et=O.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),Et=O.TEXTURE_2D),gt.activeTexture(O.TEXTURE0),gt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,N.flipY),gt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),gt.pixelStorei(O.UNPACK_ALIGNMENT,N.unpackAlignment);let di=gt.getParameter(O.UNPACK_ROW_LENGTH),ie=gt.getParameter(O.UNPACK_IMAGE_HEIGHT),Ls=gt.getParameter(O.UNPACK_SKIP_PIXELS),ni=gt.getParameter(O.UNPACK_SKIP_ROWS),pa=gt.getParameter(O.UNPACK_SKIP_IMAGES);gt.pixelStorei(O.UNPACK_ROW_LENGTH,he.width),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,he.height),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,wt),gt.pixelStorei(O.UNPACK_SKIP_ROWS,Ot),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,qt);let ts=w.isDataArrayTexture||w.isData3DTexture,Ds=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let Qt=Lt.get(w),$e=Lt.get(N),Ki=Lt.get(Qt.__renderTarget),ve=Lt.get($e.__renderTarget);gt.bindFramebuffer(O.READ_FRAMEBUFFER,Ki.__webglFramebuffer),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ve=0;Ve<yt;Ve++)ts&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(w).__webglTexture,V,qt+Ve),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,pt,Pe+Ve)),O.blitFramebuffer(wt,Ot,wt+St,Ot+ft,Tt,Yt,Tt+St,Yt+ft,O.DEPTH_BUFFER_BIT,O.NEAREST);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Lt.has(w)){let Qt=Lt.get(w),$e=Lt.get(N);gt.bindFramebuffer(O.READ_FRAMEBUFFER,P),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,B);for(let Ki=0;Ki<yt;Ki++)ts?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Qt.__webglTexture,V,qt+Ki):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Qt.__webglTexture,V),Ds?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,$e.__webglTexture,pt,Pe+Ki):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,$e.__webglTexture,pt),V!==0?O.blitFramebuffer(wt,Ot,wt+St,Ot+ft,Tt,Yt,Tt+St,Yt+ft,O.COLOR_BUFFER_BIT,O.NEAREST):Ds?O.copyTexSubImage3D(Et,pt,Tt,Yt,Pe+Ki,wt,Ot,St,ft):O.copyTexSubImage2D(Et,pt,Tt,Yt,wt,Ot,St,ft);gt.bindFramebuffer(O.READ_FRAMEBUFFER,null),gt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else Ds?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Et,pt,Tt,Yt,Pe,St,ft,yt,le,ii,he.data):N.isCompressedArrayTexture?O.compressedTexSubImage3D(Et,pt,Tt,Yt,Pe,St,ft,yt,le,he.data):O.texSubImage3D(Et,pt,Tt,Yt,Pe,St,ft,yt,le,ii,he):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,Tt,Yt,St,ft,le,ii,he.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,Tt,Yt,he.width,he.height,le,he.data):O.texSubImage2D(O.TEXTURE_2D,pt,Tt,Yt,St,ft,le,ii,he);gt.pixelStorei(O.UNPACK_ROW_LENGTH,di),gt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ie),gt.pixelStorei(O.UNPACK_SKIP_PIXELS,Ls),gt.pixelStorei(O.UNPACK_SKIP_ROWS,ni),gt.pixelStorei(O.UNPACK_SKIP_IMAGES,pa),pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&O.generateMipmap(Et),gt.unbindTexture()},this.initRenderTarget=function(w){Lt.get(w).__webglFramebuffer===void 0&&Ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ft.setTextureCube(w,0):w.isData3DTexture?Ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ft.setTexture2DArray(w,0):Ft.setTexture2D(w,0),gt.unbindTexture()},this.resetState=function(){G=0,F=0,et=null,gt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}};var pc=class{constructor({canvas:t,fixedStep:e=1/60,maxDelta:i=.05,maxDpr:n=2,antialias:r=!0,toneMapping:o=Xi,toneMappingExposure:a=1}){this.canvas=t,this.fixedStep=e,this.maxDelta=i,this.maxDpr=n,this.scene=new as,this.renderer=new uc({canvas:t,antialias:r,alpha:!1,stencil:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Le,this.renderer.toneMapping=o,this.renderer.toneMappingExposure=a,this.renderer.shadowMap.enabled=!1,this.camera=null,this.composer=null,this.timeScale=1,this._rafId=null,this._running=!1,this._lastTime=0,this._accumulator=0,this._elapsed=0,this.simElapsed=0,this._fixedCallbacks=new Set,this._renderCallbacks=new Set,this._resizeCallbacks=new Set,this._interpolated=[],this._onTick=this._tick.bind(this),this._onResize=this.resize.bind(this),this._onVisibilityChange=this._handleVisibilityChange.bind(this),window.addEventListener("resize",this._onResize,{passive:!0}),document.addEventListener("visibilitychange",this._onVisibilityChange),this.resize()}setCamera(t){this.camera=t,this.resize()}setComposer(t){this.composer=t,this.resize()}setMaxDpr(t){this.maxDpr=t,this.resize()}onFixedUpdate(t){return this._fixedCallbacks.add(t),()=>this._fixedCallbacks.delete(t)}onRender(t){return this._renderCallbacks.add(t),()=>this._renderCallbacks.delete(t)}onResize(t){return this._resizeCallbacks.add(t),()=>this._resizeCallbacks.delete(t)}registerDynamic(t,e){let i={mesh:t,body:e,prevPos:new D().copy(e.position),currPos:new D().copy(e.position),prevQuat:new pe().copy(e.quaternion),currQuat:new pe().copy(e.quaternion)};return this._interpolated.push(i),()=>{let n=this._interpolated.indexOf(i);n!==-1&&this._interpolated.splice(n,1)}}snapDynamic(t){for(let e=0;e<this._interpolated.length;e++){let i=this._interpolated[e];i.body===t&&(i.prevPos.copy(t.position),i.currPos.copy(t.position),i.prevQuat.copy(t.quaternion),i.currQuat.copy(t.quaternion),i.mesh.position.copy(t.position),i.mesh.quaternion.copy(t.quaternion))}}prewarm(t=[]){for(let e=0;e<t.length;e++)this.renderer.initTexture(t[e]);this.camera&&this.renderer.compile(this.scene,this.camera.instance)}async prewarmAsync(t=[]){for(let e=0;e<t.length;e++)this.renderer.initTexture(t[e]);this.camera&&await this.renderer.compileAsync(this.scene,this.camera.instance)}resize(){let t=window.innerWidth,e=window.innerHeight,i=Math.min(window.devicePixelRatio||1,this.maxDpr);this.renderer.setPixelRatio(i),this.renderer.setSize(t,e,!1),this.composer&&(this.composer.setPixelRatio(i),this.composer.setSize(t,e)),this.camera?.resize&&this.camera.resize(t,e),this._resizeCallbacks.forEach(n=>n(t,e,i))}start(){this._running||(this._running=!0,this._lastTime=performance.now(),this._rafId=requestAnimationFrame(this._onTick))}stop(){this._running=!1,this._rafId!==null&&(cancelAnimationFrame(this._rafId),this._rafId=null)}_handleVisibilityChange(){document.hidden?this._accumulator=0:this._lastTime=performance.now()}_capturePhysicsTransforms(){for(let t=0;t<this._interpolated.length;t++){let e=this._interpolated[t];e.prevPos.copy(e.currPos),e.prevQuat.copy(e.currQuat),e.currPos.set(e.body.position.x,e.body.position.y,e.body.position.z),e.currQuat.set(e.body.quaternion.x,e.body.quaternion.y,e.body.quaternion.z,e.body.quaternion.w)}}_interpolateMeshes(t){for(let e=0;e<this._interpolated.length;e++){let i=this._interpolated[e];i.mesh.position.lerpVectors(i.prevPos,i.currPos,t),i.mesh.quaternion.slerpQuaternions(i.prevQuat,i.currQuat,t)}}_tick(t){if(!this._running||(this._rafId=requestAnimationFrame(this._onTick),document.hidden))return;let e=(t-this._lastTime)*.001;this._lastTime=t;let i=Math.min(Math.max(e,0),this.maxDelta);for(this._elapsed+=i,this._accumulator+=i*this.timeScale;this._accumulator>=this.fixedStep;)this._fixedCallbacks.forEach(r=>r(this.fixedStep)),this._capturePhysicsTransforms(),this._accumulator-=this.fixedStep,this.simElapsed+=this.fixedStep;let n=this._accumulator/this.fixedStep;this._interpolateMeshes(n),this._renderCallbacks.forEach(r=>r(i,this._elapsed,n)),this.camera&&(this.composer?this.composer.render(i):this.renderer.render(this.scene,this.camera.instance))}dispose(){this.stop(),window.removeEventListener("resize",this._onResize),document.removeEventListener("visibilitychange",this._onVisibilityChange),this.renderer.dispose()}};var on=(s,t,e,i)=>Fe.lerp(s,t,1-Math.exp(-e*i)),mc=class{constructor({fov:t=35,offset:e=new D(14,18,16),followDamping:i=6,zoomDamping:n=8,panDamping:r=7,minZoom:o=.55,maxZoom:a=1.8,lookAheadStrength:l=.25}={}){this.instance=new Xe(t,window.innerWidth/window.innerHeight,.5,250),this.baseOffset=e.clone(),this.followDamping=i,this.zoomDamping=n,this.panDamping=r,this.minZoom=o,this.maxZoom=a,this.lookAheadStrength=l,this.enabled=!0,this._targetObject=null,this._targetVelocity=null,this._currentFocus=new D,this._desiredFocus=new D,this._panOffset=new D,this._desiredPan=new D,this._scratchOffset=new D,this._zoom=1,this._desiredZoom=1,this._isDragging=!1,this._dragStartX=0,this._dragStartY=0,this._panSensitivity=.025}setTarget(t,e=null,i=!1){if(this._targetObject=t,this._targetVelocity=e,i&&t){let n=t.position||t;this._currentFocus.copy(n),this._desiredFocus.copy(n),this._applyTransform()}}attachControls(t){this._dom=t,this._onWheel=e=>{if(!this.enabled)return;e.preventDefault();let i=Math.sign(e.deltaY)*.1;this._desiredZoom=Fe.clamp(this._desiredZoom+i,this.minZoom,this.maxZoom)},this._onPointerDown=e=>{!this.enabled||e.button!==0||(this._isDragging=!0,this._dragStartX=e.clientX,this._dragStartY=e.clientY)},this._onPointerMove=e=>{if(!this._isDragging)return;let i=e.clientX-this._dragStartX,n=e.clientY-this._dragStartY;this._dragStartX=e.clientX,this._dragStartY=e.clientY,this._desiredPan.x-=(i+n)*this._panSensitivity*this._zoom,this._desiredPan.z-=(n-i)*this._panSensitivity*this._zoom},this._onPointerUp=()=>{this._isDragging=!1,this._desiredPan.set(0,0,0)},t.addEventListener("wheel",this._onWheel,{passive:!1}),t.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),window.addEventListener("pointerup",this._onPointerUp)}resize(t,e){this.instance.aspect=t/e,this.instance.updateProjectionMatrix()}update(t){if(this._targetObject){let e=this._targetObject.position||this._targetObject;this._desiredFocus.copy(e),this._targetVelocity&&(this._desiredFocus.x+=this._targetVelocity.x*this.lookAheadStrength,this._desiredFocus.z+=this._targetVelocity.z*this.lookAheadStrength)}this._currentFocus.x=on(this._currentFocus.x,this._desiredFocus.x,this.followDamping,t),this._currentFocus.y=on(this._currentFocus.y,this._desiredFocus.y,this.followDamping,t),this._currentFocus.z=on(this._currentFocus.z,this._desiredFocus.z,this.followDamping,t),this._panOffset.x=on(this._panOffset.x,this._desiredPan.x,this.panDamping,t),this._panOffset.z=on(this._panOffset.z,this._desiredPan.z,this.panDamping,t),this._zoom=on(this._zoom,this._desiredZoom,this.zoomDamping,t),this._applyTransform()}_applyTransform(){this._scratchOffset.copy(this.baseOffset).multiplyScalar(this._zoom),this.instance.position.copy(this._currentFocus).add(this._panOffset).add(this._scratchOffset),this.instance.lookAt(this._currentFocus.x+this._panOffset.x,this._currentFocus.y,this._currentFocus.z+this._panOffset.z)}dispose(){this._dom&&(this._dom.removeEventListener("wheel",this._onWheel),this._dom.removeEventListener("pointerdown",this._onPointerDown),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp))}};var qp=new D(0,1,0),gc=class{constructor(){this.instance=new Xe(55,window.innerWidth/window.innerHeight,.1,5e3),this.showcase=new mc({fov:30,offset:new D(5.8,1.7,7.6),followDamping:5,zoomDamping:6,panDamping:5,minZoom:.7,maxZoom:1.7,lookAheadStrength:0}),this.showcaseFov=30,this.orbitSpeed=.06,this.focusLift=.75,this.mode="CHASE",this.blend=0,this.frameShift=0,this._w=window.innerWidth,this._h=window.innerHeight,this.shake=0,this.speedFov=0,this.boostKick=0,this._chasePos=new D,this._chaseLook=new D,this._chaseQuat=new pe,this._camYaw=0,this._height=2.3,this._dist=7,this._fov=60,this._m=new Ht,this._focus=new D,this._q=new pe,this._p=new D,this._t=0}attachControls(t){this.showcase.attachControls(t)}setTarget(t){this._target=t,this._focus.copy(t.position),this._focus.y+=this.focusLift,this.showcase.setTarget(this._focus,null,!0),this._camYaw=t.rotation.y}resize(t,e){this._w=t,this._h=e,this.instance.aspect=t/e,this.instance.updateProjectionMatrix(),this.showcase.resize(t,e)}addShake(t){this.shake=Math.min(1.2,this.shake+t)}update(t,e,i,n){let r=this._target;if(!r)return;this._t+=t,this._focus.copy(r.position),this._focus.y+=this.focusLift,this.showcase.enabled=this.blend<.5,this.orbitSpeed!==0&&this.showcase.baseOffset.applyAxisAngle(qp,this.orbitSpeed*t),this.showcase.update(t);let o=this.mode==="HOOD",a=this.mode==="FAR",l=i*3.6;this.boostKick=on(this.boostKick,n?1:0,3.2,t);let c=o?0:(a?10.5:6.4)+Math.min(l/300,1)*(a?2.2:1.6)+this.boostKick*.9,h=o?1.12:a?3.6:2.05;this._dist=on(this._dist,c,4,t),this._height=on(this._height,h,4,t);let u=e-this._camYaw;u=Math.atan2(Math.sin(u),Math.cos(u)),this._camYaw+=u*(1-Math.exp(-(o?18:4.2)*t));let f=Math.sin(this._camYaw),d=Math.cos(this._camYaw),p=r.position;this._chasePos.set(p.x-f*this._dist,p.y+this._height,p.z-d*this._dist),o&&(this._chasePos.x+=f*.35,this._chasePos.z+=d*.35);let m=o?40:9+Math.min(l/300,1)*4;this._chaseLook.set(p.x+f*m,p.y+(o?.9:.95),p.z+d*m),this.shake=on(this.shake,0,4.5,t);let g=Math.min(l/320,1)*.012+this.boostKick*.012,_=this.shake*.22+g;if(_>5e-4){let S=this._t;this._chasePos.x+=(Math.sin(S*41.3)+Math.sin(S*23.7))*_*.5,this._chasePos.y+=(Math.sin(S*37.1+1.3)+Math.sin(S*19.9))*_*.5}this._m.lookAt(this._chasePos,this._chaseLook,qp),this._chaseQuat.setFromRotationMatrix(this._m);let v=(o?68:56)+Math.min(l/300,1)*9+this.boostKick*7,M=this.blend,y=this.instance;y.position.lerpVectors(this.showcase.instance.position,this._chasePos,M),y.quaternion.slerpQuaternions(this.showcase.instance.quaternion,this._chaseQuat,M);let b=this.showcaseFov+(v-this.showcaseFov)*M,T=Math.abs(b-y.fov)>.01;y.fov=b;let x=this.frameShift*(this._w<800?.25:1);x>.001?y.setViewOffset(this._w,this._h,-this._w*.17*x,0,this._w,this._h):y.view&&y.view.enabled?y.clearViewOffset():T&&y.updateProjectionMatrix()}};var zr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var an=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},LM=new On(-1,1,1,-1,0,1),Au=class extends $t{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},DM=new Au,kr=class{constructor(t){this._mesh=new Wt(DM,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,LM)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Hr=class extends an{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof jt?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Li.clone(t.uniforms),this.material=new jt({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new kr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $o=class extends an{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},_c=class extends an{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var xc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Mt);this._width=i.width,this._height=i.height,e=new ye(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ae}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Hr(zr),this.copyPass.material.blending=Bn,this.timer=new Uo}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$o!==void 0&&(o instanceof $o?i=!0:o instanceof _c&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vc=class extends an{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new rt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=n}};var Yp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Gr=class s extends an{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new ye(r,o,{type:Ae,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new ye(r,o,{type:Ae,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new ye(r,o,{type:Ae,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Yp;this.highPassUniforms=Li.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Mt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Li.clone(zr.uniforms),this.blendMaterial=new jt({uniforms:this.copyUniforms,vertexShader:zr.vertexShader,fragmentShader:zr.fragmentShader,premultipliedAlpha:!0,blending:nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new rt,this._oldClearAlpha=1,this._basic=new oi,this._fsQuad=new kr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),r.push(c)}return new jt({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new jt({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Gr.BlurDirectionX=new Mt(1,0);Gr.BlurDirectionY=new Mt(0,1);var NM={uniforms:{tDiffuse:{value:null},uTime:{value:0},uSpeedBlur:{value:0},uAberration:{value:.0015},uVignette:{value:.32},uGrain:{value:.035},uFlash:{value:0},uFade:{value:0},uSaturation:{value:1.14},uContrast:{value:1.1},uTint:{value:new rt(1,1,1)},uExposure:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime, uSpeedBlur, uAberration, uVignette, uGrain, uFlash, uFade, uSaturation, uContrast;
    uniform vec3 uTint;
    uniform float uExposure;
    varying vec2 vUv;

    vec3 hrRRTODT(vec3 v) {
      vec3 a = v * (v + 0.0245786) - 0.000090537;
      vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
      return a / b;
    }
    vec3 hrAces(vec3 color) {
      const mat3 inM = mat3(vec3(0.59719, 0.07600, 0.02840), vec3(0.35458, 0.90834, 0.13383), vec3(0.04823, 0.01566, 0.83777));
      const mat3 outM = mat3(vec3(1.60475, -0.10208, -0.00327), vec3(-0.53108, 1.10813, -0.07276), vec3(-0.07367, -0.00605, 1.07602));
      color *= uExposure / 0.6;
      color = outM * hrRRTODT(inM * color);
      return clamp(color, 0.0, 1.0);
    }
    vec3 hrToSRGB(vec3 v) {
      return mix(pow(v, vec3(0.41666)) * 1.055 - vec3(0.055), v * 12.92, vec3(lessThanEqual(v, vec3(0.0031308))));
    }

    float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

    void main() {
      vec2 c = vec2(0.5, 0.56);
      vec2 d = vUv - c;
      float r = length(d);

      // Chromatic aberration grows toward the edges
      float ca = uAberration * (0.4 + r * 2.0) * (1.0 + uSpeedBlur * 3.0);
      vec3 col;
      col.r = texture2D(tDiffuse, vUv - d * ca).r;
      col.g = texture2D(tDiffuse, vUv).g;
      col.b = texture2D(tDiffuse, vUv + d * ca).b;

      // Radial (zoom) blur at speed \u2014 strongest at the periphery, centre stays crisp
      if (uSpeedBlur > 0.002) {
        float amt = uSpeedBlur * smoothstep(0.12, 0.6, r) * 0.085;
        vec3 acc = col;
        float jitter = hash(vUv * 917.0 + uTime) * 0.5;
        for (int i = 1; i <= 7; i++) {
          float k = (float(i) + jitter) / 7.0;
          acc += texture2D(tDiffuse, vUv - d * amt * k).rgb;
        }
        col = acc / 8.0;
      }

      col = hrToSRGB(hrAces(col));

      // Grade: saturation + gentle S-curve contrast around mid grey
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;
      col *= uTint;

      // Vignette
      float vig = smoothstep(0.95, 0.25, r * (1.0 + uVignette * 0.6));
      col *= mix(1.0, vig, uVignette * 1.6);

      // Impact flash (warm red at edges)
      col = mix(col, vec3(1.0, 0.25, 0.18), uFlash * smoothstep(0.15, 0.75, r) * 0.55);

      // Film grain (luma-weighted so blacks stay clean)
      float g = hash(vUv * vec2(1931.0, 1117.0) + fract(uTime * 7.13)) - 0.5;
      col += g * uGrain * (0.35 + l);

      col = mix(col, vec3(0.0), uFade);
      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `},yc=class{constructor(t,e,i,{samples:n=4}={}){this.renderer=t;let r=t.getDrawingBufferSize(new Mt);this.target=new ye(r.x,r.y,{type:Ae,samples:n}),this.composer=new xc(t,this.target),this.renderPass=new vc(e,i),this.bloom=new Gr(new Mt(r.x/2,r.y/2),.42,.6,1),this.finish=new Hr(NM),this.finish.needsSwap=!1,this.composer.addPass(this.renderPass),this.composer.addPass(this.bloom),this.composer.addPass(this.finish),this.uniforms=this.finish.uniforms}setQuality(t){this.bloom.enabled=t!=="PERFORMANCE";let e=t==="PERFORMANCE"?0:4;this.composer.renderTarget1.samples=e,this.composer.renderTarget2.samples=0,this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.uniforms.uGrain.value=t==="PERFORMANCE"?0:.035}render(t){this.uniforms.uTime.value+=t,this.uniforms.uExposure.value=this.renderer.toneMappingExposure,this.composer.render(t)}setSize(t,e){this.composer.setSize(t,e)}setPixelRatio(t){this.composer.setPixelRatio(t)}};var Mc=class{constructor(t,e=160){this.count=e,this.pos=new Float32Array(e*3),this.vel=new Float32Array(e*3),this.age=new Float32Array(e).fill(-1),this.life=new Float32Array(e).fill(1),this.tint=new Float32Array(e*3),this.cursor=0;let i=new $t;this.posAttr=new te(this.pos,3).setUsage(li),this.ageAttr=new te(new Float32Array(e).fill(-1),1).setUsage(li),this.tintAttr=new te(this.tint,3).setUsage(li),i.setAttribute("position",this.posAttr),i.setAttribute("aAge",this.ageAttr),i.setAttribute("aTint",this.tintAttr),this.material=new jt({uniforms:Li.merge([mt.fog,{uSprite:{value:t},uScale:{value:600},uLight:{value:new rt(1,1,1)}}]),vertexShader:`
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
      `,fragmentShader:`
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
      `,transparent:!0,depthWrite:!1,fog:!0}),this.points=new To(i,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5}emit(t,e,i,n,r,o,a,l,c,h){let u=this.cursor;this.cursor=(this.cursor+1)%this.count,this.pos[u*3]=t,this.pos[u*3+1]=e,this.pos[u*3+2]=i,this.vel[u*3]=n,this.vel[u*3+1]=r,this.vel[u*3+2]=o,this.tint[u*3]=l,this.tint[u*3+1]=c,this.tint[u*3+2]=h,this.age[u]=0,this.life[u]=a}update(t){let e=this.ageAttr.array;for(let i=0;i<this.count;i++){if(this.age[i]<0){e[i]=-1;continue}if(this.age[i]+=t/this.life[i],this.age[i]>=1){this.age[i]=-1,e[i]=-1;continue}let n=Math.exp(-1.8*t);this.vel[i*3]*=n,this.vel[i*3+2]*=n,this.vel[i*3+1]=this.vel[i*3+1]*n+.6*t,this.pos[i*3]+=this.vel[i*3]*t,this.pos[i*3+1]+=this.vel[i*3+1]*t,this.pos[i*3+2]+=this.vel[i*3+2]*t,e[i]=this.age[i]}this.posAttr.needsUpdate=!0,this.ageAttr.needsUpdate=!0,this.tintAttr.needsUpdate=!0}clear(){this.age.fill(-1),this.ageAttr.array.fill(-1),this.ageAttr.needsUpdate=!0}};function Zp(s=3200){let t=new Float32Array(s*2*3),e=new Float32Array(s*2);for(let o=0;o<s;o++){let a=Math.random(),l=Math.random(),c=Math.random();for(let h=0;h<2;h++)t.set([a,l,c],(o*2+h)*3),e[o*2+h]=h}let i=new $t;i.setAttribute("position",new te(t,3)),i.setAttribute("aEnd",new te(e,1));let n=new jt({uniforms:{uTime:{value:0},uCenter:{value:new D},uVel:{value:new D},uAmount:{value:0},uColor:{value:new rt(.75,.8,.88)}},vertexShader:`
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
    `,fragmentShader:`
      uniform float uAmount;
      uniform vec3 uColor;
      varying float vA;
      void main() { gl_FragColor = vec4(uColor, 0.32 * uAmount * vA); }
    `,transparent:!0,depthWrite:!1,blending:nn}),r=new bo(i,n);return r.frustumCulled=!1,r.renderOrder=6,r.visible=!1,{mesh:r,material:n}}var Sc=class{constructor(t,e=24){this.mesh=new Pi(new yi(1,1).rotateX(-Math.PI/2),new oi({color:"#000000",alphaMap:t,transparent:!0,depthWrite:!1,opacity:.78,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),e),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.count=e,this._m=new Ht,this._s=new D,this._p=new D,this.clear()}clear(){this._m.makeScale(0,0,0);for(let t=0;t<this.count;t++)this.mesh.setMatrixAt(t,this._m);this.mesh.instanceMatrix.needsUpdate=!0}set(t,e,i,n){this._p.set(e.position.x,.09,e.position.z),this._s.set(i*1.25,1,n*1.12),this._m.compose(this._p,e.quaternion,this._s),this.mesh.setMatrixAt(t,this._m)}hide(t){this._m.makeScale(0,0,0),this.mesh.setMatrixAt(t,this._m)}commit(){this.mesh.instanceMatrix.needsUpdate=!0}};function $p(){let s=new ks(.075,.7,12,1,!0);s.rotateX(-Math.PI/2).translate(0,0,-.35);let t=new oi({color:new rt(3.2,1.3,.45),transparent:!0,opacity:.9,depthWrite:!1,blending:nn}),e=new oi({color:new rt(1.6,2.6,6),transparent:!0,opacity:.9,depthWrite:!1,blending:nn}),i=new Je,n=[];for(let r of[-1,1]){let o=new Wt(s,t),a=new Wt(s,e);a.scale.set(.55,.55,.6),o.position.x=a.position.x=r*.36,i.add(o,a),n.push(o,a)}return i.visible=!1,{group:i,cones:n}}var UM=`
  varying vec2 vUv;

  void main() {
    vUv = uv;
    // Render as screen-aligned full-viewport background plane (zero overdraw, never clips)
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,FM=`
  uniform sampler2D uGradientMap;
  varying vec2 vUv;

  // Lightweight screen-space hash to eliminate 8-bit color banding
  float dither(vec2 coord) {
    return fract(sin(dot(coord, vec2(12.9898, 78.233))) * 43758.5453) - 0.5;
  }

  void main() {
    vec4 color = texture2D(uGradientMap, vUv);
    color.rgb += dither(gl_FragCoord.xy) / 255.0;
    gl_FragColor = color;
    #include <colorspace_fragment>
  }
`;function Jp({bottomLeft:s="#1f2937",bottomRight:t="#111827",topLeft:e="#0f172a",topRight:i="#020617"}={}){let n=new Uint8Array(16),r=new Nn(n,2,2,mi);r.colorSpace=Le,r.magFilter=De,r.minFilter=De;let o=new rt,a={r:0,g:0,b:0};function l(f,d,p,m){let g=[f,d,p,m];for(let _=0;_<4;_++)o.set(g[_]),o.getRGB(a,Le),n[_*4+0]=Math.round(a.r*255),n[_*4+1]=Math.round(a.g*255),n[_*4+2]=Math.round(a.b*255),n[_*4+3]=255;r.needsUpdate=!0}l(s,t,e,i);let c=new yi(2,2),h=new jt({vertexShader:UM,fragmentShader:FM,uniforms:{uGradientMap:{value:r}},depthWrite:!1,depthTest:!1}),u=new Wt(c,h);return u.frustumCulled=!1,u.renderOrder=-1e3,{mesh:u,material:h,texture:r,setColors:l}}var Ru=()=>({uZenith:{value:new rt},uHorizon:{value:new rt},uGround:{value:new rt},uSunDir:{value:new D(0,1,0)},uSunColor:{value:new rt},uSunDisc:{value:20},uGlow:{value:1},uCloudCover:{value:.4},uCloudLit:{value:new rt},uCloudShade:{value:new rt},uStars:{value:0},uTime:{value:0}}),Cu=`
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uGround;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uSunDisc;
  uniform float uGlow;

  vec3 skyGradient(vec3 dir) {
    float h = dir.y;
    float up = pow(clamp(h, 0.0, 1.0), 0.36);
    vec3 col = mix(uHorizon, uZenith, up);
    // Thin bright band right at the horizon line
    col += uHorizon * 0.18 * exp(-abs(h) * 28.0);
    col = mix(col, uGround, smoothstep(0.0, -0.12, h));
    float sd = max(dot(dir, uSunDir), 0.0);
    col += uSunColor * (pow(sd, 8.0) * 0.3 + pow(sd, 64.0) * 0.9) * uGlow;
    return col;
  }

  vec3 sunDisc(vec3 dir, float size) {
    float sd = dot(dir, uSunDir);
    return uSunColor * smoothstep(cos(size * 1.25), cos(size), sd) * uSunDisc;
  }
`,OM=`
  varying vec3 vDir;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = world.xyz - cameraPosition;
    gl_Position = projectionMatrix * viewMatrix * world;
    gl_Position.z = gl_Position.w; // pin to far plane
  }
`,BM=`
  ${Cu}
  uniform float uCloudCover;
  uniform vec3 uCloudLit;
  uniform vec3 uCloudShade;
  uniform float uStars;
  uniform float uTime;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { s += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
    return s;
  }

  void main() {
    vec3 dir = normalize(vDir);
    vec3 col = skyGradient(dir);
    float h = dir.y;

    // Stars (night)
    if (uStars > 0.001 && h > 0.0) {
      vec2 sp = vec2(atan(dir.z, dir.x) * 220.0, h * 360.0);
      vec2 cell = floor(sp);
      float rnd = hash(cell);
      if (rnd > 0.9965) {
        vec2 f = fract(sp) - 0.5;
        float tw = 0.6 + 0.4 * sin(uTime * (2.0 + rnd * 6.0) + rnd * 40.0);
        col += vec3(0.9, 0.95, 1.0) * smoothstep(0.35, 0.0, length(f)) * tw * uStars * 2.5 * smoothstep(0.0, 0.25, h);
      }
    }

    // Sun / moon disc (HDR \u2192 feeds bloom)
    col += sunDisc(dir, 0.012);

    // Cloud deck projected on a plane above the camera
    if (h > 0.0 && uCloudCover > 0.01) {
      vec2 uv = dir.xz / (h + 0.12) * 0.75 + vec2(uTime * 0.006, uTime * 0.002);
      float n = fbm(uv);
      float c = smoothstep(1.0 - uCloudCover, 1.0 - uCloudCover + 0.32, n);
      float thick = smoothstep(0.35, 0.9, n);
      float sd = max(dot(dir, uSunDir), 0.0);
      vec3 cloud = mix(uCloudLit, uCloudShade, thick * 0.8);
      cloud += uSunColor * pow(sd, 6.0) * (1.0 - thick) * 0.9; // silver lining
      c *= smoothstep(0.0, 0.16, h);
      col = mix(col, cloud, c * 0.92);
    }

    // Dither to kill banding in the gradient
    col += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 255.0;
    gl_FragColor = vec4(col, 1.0);
  }
`;function Kp(s=Ru()){let t=new jt({vertexShader:OM,fragmentShader:BM,uniforms:s,side:Qe,depthWrite:!1,fog:!1}),e=new Wt(new mn(100,48,24),t);return e.frustumCulled=!1,e.renderOrder=-999,{mesh:e,material:t,uniforms:s}}function Jt(s){return Math.sin(s*.0032)*17+Math.sin(s*.00125+1.4)*13+Math.sin(s*.008)*2.2}function zM(s){return Math.cos(s*.0032)*17*.0032+Math.cos(s*.00125+1.4)*13*.00125+Math.cos(s*.008)*2.2*.008}function xn(s){return Math.atan(zM(s))}function bc(s,t){let e=Math.sin(s*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function kM(s,t){let e=Math.floor(s),i=Math.floor(t),n=s-e,r=t-i;n=n*n*(3-2*n),r=r*r*(3-2*r);let o=bc(e,i),a=bc(e+1,i),l=bc(e,i+1),c=bc(e+1,i+1);return o+(a-o)*n+(l-o)*r+(o-a-l+c)*n*r}function ms(s,t,e=4){let i=0,n=.5,r=1,o=0;for(let a=0;a<e;a++)i+=kM(s*r,t*r)*n,o+=n,n*=.5,r*=2.03;return i/o}var kn=(s,t,e)=>{let i=Math.min(1,Math.max(0,(e-s)/(t-s)));return i*i*(3-2*i)};function Qp(s){return-kn(14,72,s)*7.5-kn(6.8,9,s)*.25}function vn(s,t){let e=Jt(t),i=s-e,n=Math.abs(i);if(i<0){let c=kn(9,18,n)*(1-kn(26,50,n))*(ms(s*.06,t*.06,3)-.35)*2.2;return Qp(n)+c}let r=-kn(6.8,8.2,n)*.35*(1-kn(9,13,n)),o=kn(9,40,n)*(ms(s*.018,t*.018,3)-.2)*6,a=kn(60,260,n)*(ms(s*.004+3.1,t*.004,4)*120-20),l=kn(20,900,n)*n*.05;return r+o+Math.max(a,0)+l}var HM=`
  varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vec4 mvPosition = viewMatrix * world;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,GM=`
  ${Cu}
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uShallow;
  uniform float uRough;
  varying vec3 vWorld;
  #include <fog_pars_fragment>

  float centerX(float s) {
    return sin(s * 0.0032) * 17.0 + sin(s * 0.00125 + 1.4) * 13.0 + sin(s * 0.008) * 2.2;
  }
  float beach(float d) {
    return -smoothstep(14.0, 72.0, d) * 7.5 - smoothstep(6.8, 9.0, d) * 0.25;
  }
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  // Sum of directional waves \u2192 analytic gradient
  vec2 waveGrad(vec2 p, float t) {
    vec2 g = vec2(0.0);
    vec2 d1 = normalize(vec2(0.8, 0.6));  g += d1 * cos(dot(p, d1) * 0.21 + t * 1.10) * 0.21 * 0.30;
    vec2 d2 = normalize(vec2(-0.4, 1.0)); g += d2 * cos(dot(p, d2) * 0.37 + t * 1.45) * 0.37 * 0.16;
    vec2 d3 = normalize(vec2(1.0, -0.2)); g += d3 * cos(dot(p, d3) * 0.83 + t * 2.10) * 0.83 * 0.06;
    vec2 d4 = normalize(vec2(-0.7, -0.6));g += d4 * cos(dot(p, d4) * 1.70 + t * 2.90) * 1.70 * 0.025;
    vec2 d5 = normalize(vec2(0.2, 0.9));  g += d5 * cos(dot(p, d5) * 3.10 + t * 3.70) * 3.10 * 0.010;
    return g;
  }

  void main() {
    vec3 V = normalize(cameraPosition - vWorld);
    float dist = length(cameraPosition - vWorld);
    vec2 g = waveGrad(vWorld.xz, uTime);
    // micro ripples fade with distance to avoid shimmer
    float micro = 1.0 - smoothstep(30.0, 220.0, dist);
    g += (vec2(noise(vWorld.xz * 1.7 + uTime * 0.9), noise(vWorld.zx * 1.9 - uTime * 0.8)) - 0.5) * 0.35 * micro;
    g *= mix(1.0, 0.35, smoothstep(80.0, 900.0, dist));
    vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 R = reflect(-V, N);
    R.y = abs(R.y);
    vec3 refl = skyGradient(R);
    // Sun glitter (HDR)
    float sd = max(dot(R, uSunDir), 0.0);
    vec3 glitter = uSunColor * (pow(sd, 900.0) * 60.0 + pow(sd, 120.0) * 1.2) * uSunDisc / 20.0;

    // Depth from analytic beach profile \u2192 shallow turquoise near shore, foam band
    float d = max(centerX(vWorld.z) - vWorld.x, 0.0);
    float depth = ${(-1.8).toFixed(2)} - beach(d);
    float shallow = 1.0 - smoothstep(0.0, 4.5, depth);
    vec3 body = mix(uDeep, uShallow, shallow * 0.85);
    body *= 0.75 + 0.25 * max(dot(N, uSunDir), 0.0);

    vec3 col = mix(body, refl, fres) + glitter * (1.0 - uRough);
    float foamN = noise(vWorld.xz * 0.9 + vec2(uTime * 0.4, 0.0)) * 0.6 + noise(vWorld.xz * 3.1 - uTime * 0.3) * 0.4;
    float surge = 0.5 + 0.5 * sin(uTime * 0.9 + vWorld.z * 0.05);
    float foam = (1.0 - smoothstep(0.0, 0.35 + surge * 0.35, depth)) * smoothstep(0.35, 0.65, foamN);
    col = mix(col, vec3(0.85, 0.9, 0.92) * (uHorizon * 0.6 + 0.4), foam * 0.8);

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function jp(s){let t=Li.merge([mt.fog,{uTime:{value:0},uDeep:{value:new rt("#0b3a4a")},uShallow:{value:new rt("#2aa39c")},uRough:{value:0}}]);for(let r of["uZenith","uHorizon","uGround","uSunDir","uSunColor","uSunDisc","uGlow"])t[r]=s[r];let e=new jt({vertexShader:HM,fragmentShader:GM,uniforms:t,fog:!0}),i=new yi(9e3,9e3,1,1);i.rotateX(-Math.PI/2);let n=new Wt(i,e);return n.position.y=-1.8,n.frustumCulled=!1,{mesh:n,material:e,uniforms:t}}var VM=`
  attribute float aLayer;
  varying float vLayer;
  varying float vHeight;
  varying vec3 vNormalW;
  varying vec3 vDir;
  void main() {
    vLayer = aLayer;
    vHeight = position.y;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 world = modelMatrix * vec4(position, 1.0);
    vDir = normalize(world.xyz - cameraPosition);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,WM=`
  uniform vec3 uHorizon;
  uniform vec3 uZenith;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform vec3 uRock;
  uniform float uHaze;
  varying float vLayer;
  varying float vHeight;
  varying vec3 vNormalW;
  varying vec3 vDir;
  void main() {
    vec3 n = normalize(vNormalW);
    float lit = max(dot(n, uSunDir), 0.0);
    vec3 base = uRock * (0.45 + 0.75 * lit) + uSunColor * pow(lit, 3.0) * 0.08;
    // snow / pale caps on the tallest peaks of the far ring
    base = mix(base, vec3(0.75, 0.78, 0.82) * (0.5 + 0.6 * lit), smoothstep(260.0, 340.0, vHeight) * step(1.5, vLayer));
    float haze = clamp(uHaze * (0.42 + vLayer * 0.22) + (1.0 - smoothstep(0.0, 120.0, vHeight)) * 0.18, 0.0, 0.95);
    vec3 col = mix(base, uHorizon, haze);
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;function tm(s){let t=[],e=[],i=[],n=[{r:1700,h:140,seg:220,seed:1},{r:2300,h:230,seg:220,seed:7},{r:3100,h:360,seg:240,seed:13}],r=0;n.forEach((h,u)=>{for(let f=0;f<=h.seg;f++){let d=f/h.seg*Math.PI*2,p=Math.sin(d),m=Math.cos(d),g=Math.max(0,-p),_=ms(Math.cos(d)*3+h.seed,Math.sin(d)*3-h.seed,5),v=Math.pow(_,1.6)*h.h*2.1*(1-g*.82)+6;if(t.push(p*h.r,-30,m*h.r),t.push(p*h.r*.985,v,m*h.r*.985),e.push(u,u),f<h.seg){let M=r+f*2;i.push(M,M+2,M+1,M+1,M+2,M+3)}}r+=(h.seg+1)*2});let o=new $t;o.setAttribute("position",new Dt(t,3)),o.setAttribute("aLayer",new Dt(e,1)),o.setIndex(i),o.computeVertexNormals();let a={uHorizon:s.uHorizon,uZenith:s.uZenith,uSunDir:s.uSunDir,uSunColor:s.uSunColor,uRock:{value:new rt("#5d6a66")},uHaze:{value:.8}},l=new jt({vertexShader:VM,fragmentShader:WM,uniforms:a,side:Ye,fog:!1}),c=new Wt(o,l);return c.frustumCulled=!1,c.renderOrder=-900,{mesh:c,material:l,uniforms:a}}var em={"GOLDEN HOUR":{zenith:"#1f4f93",horizon:"#e9b98c",ground:"#4a4636",sunDir:[-.42,.13,1],sunColor:"#ffc994",sunI:3.1,disc:22,glow:.9,hemiSky:"#9cb4d2",hemiGround:"#5c4d36",hemiI:.5,fogColor:"#c9a988",fog:.0013,clouds:.42,cloudLit:"#ffe1bf",cloudShade:"#8d7f8c",stars:0,exposure:1,lamps:0,deep:"#123a4a",shallow:"#3a9f96",rock:"#6c6866",bounce:"#6a5a34",tint:[1.03,.99,.94],env:1},NOON:{zenith:"#2766b8",horizon:"#bcd7ec",ground:"#5a6350",sunDir:[.32,.9,.28],sunColor:"#fff5e6",sunI:3.5,disc:14,glow:.55,hemiSky:"#b6d0ee",hemiGround:"#6a6853",hemiI:.65,fogColor:"#b9cfdf",fog:.0012,clouds:.36,cloudLit:"#ffffff",cloudShade:"#a5b0c0",stars:0,exposure:.92,lamps:0,deep:"#0d4258",shallow:"#33b0a6",rock:"#7c8583",bounce:"#56642e",tint:[1,1,1],env:1},NIGHT:{zenith:"#02050c",horizon:"#141d33",ground:"#07090d",sunDir:[.38,.42,.82],sunColor:"#9fb7ff",sunI:.42,disc:5,glow:.35,hemiSky:"#27355a",hemiGround:"#0c1016",hemiI:.4,fogColor:"#0f1626",fog:.0021,clouds:.3,cloudLit:"#25314c",cloudShade:"#0b101d",stars:1,exposure:1.2,lamps:1,deep:"#040b14",shallow:"#0a2630",rock:"#1b2330",bounce:"#2a2010",tint:[.94,.98,1.07],env:.6}},im={CLEAR:{clouds:0,sunMul:1,discMul:1,glowMul:1,grey:0,dark:0,fogMul:1,wet:0,rain:0},OVERCAST:{clouds:.85,sunMul:.35,discMul:.08,glowMul:.35,grey:.55,dark:.12,fogMul:1.5,wet:0,rain:0},RAIN:{clouds:1,sunMul:.2,discMul:0,glowMul:.15,grey:.7,dark:.3,fogMul:2.6,wet:1,rain:1}},nm=new rt("#8b949b"),Tc=["zenith","horizon","ground","sunColor","hemiSky","hemiGround","fogColor","cloudLit","cloudShade","deep","shallow","rock","bounce"],Iu=["sunI","disc","glow","hemiI","fog","clouds","stars","exposure","lamps","wet","rain","env"];function Pu(){let s={sunDir:new D,tint:new D};for(let t of Tc)s[t]=new rt;for(let t of Iu)s[t]=0;return s}function sm(s,t,e){let i=em[s]||em["GOLDEN HOUR"],n=im[t]||im.CLEAR;for(let o of Tc)e[o].set(i[o]);e.sunDir.set(...i.sunDir).normalize(),e.tint.set(...i.tint),e.sunI=i.sunI*n.sunMul,e.disc=i.disc*n.discMul,e.glow=i.glow*n.glowMul,e.hemiI=i.hemiI*(1+n.grey*.35),e.fog=i.fog*n.fogMul,e.clouds=Math.max(i.clouds,n.clouds),e.stars=i.stars*(1-n.clouds),e.exposure=i.exposure,e.lamps=i.lamps,e.wet=n.wet,e.rain=n.rain,e.env=i.env;let r=n.grey*(s==="NIGHT"?.25:1);for(let o of["zenith","horizon","fogColor","cloudLit","cloudShade","hemiSky","deep","shallow"])e[o].lerp(nm,r*(o==="cloudShade"?.4:.75)).multiplyScalar(1-n.dark);return e.sunColor.lerp(nm,r*.5),e}var Ec=class{constructor({renderer:t,scene:e,lights:i,world:n,ocean:r,mountains:o,post:a,floor:l}){this.renderer=t,this.scene=e,this.lights=i,this.world=n,this.ocean=r,this.mountains=o,this.post=a,this.floor=l,this.skyUniforms=Ru(),this.sky=Kp(this.skyUniforms),e.add(this.sky.mesh),e.fog=new yo("#ffffff",.002),this.current=Pu(),this.from=Pu(),this.to=Pu(),this.t=1,this.duration=2.6,this.listeners=new Set,this.pmrem=new Or(t),this.envScene=new as,this.envSky=new Wt(new mn(50,32,16),this.sky.material),this.envGroundMat=new oi({color:"#333"});let c=new Wt(new Fn(48,32).rotateX(-Math.PI/2),this.envGroundMat);c.position.y=-2.5,this.envScene.add(this.envSky,c),this.envRT=null,this.matcapRT=new ye(256,256,{type:Ae}),this.matcapScene=new as,this.matcapSun=new fs("#fff",1),this.matcapHemi=new Gs("#fff","#000",.5),this.matcapFill=new fs("#fff",.8),this.matcapFill.position.set(.35,.6,-1),this.matcapScene.add(this.matcapFill),this.matcapScene.add(new Wt(new mn(1,64,32),new ai({color:"#ffffff",roughness:.82,metalness:0})),this.matcapSun,this.matcapHemi);let h=1/.99;this.matcapCam=new On(-h,h,h,-h,.1,20);let u=Fe.degToRad(9);this.matcapCam.position.set(0,Math.sin(u)*6,-Math.cos(u)*6),this.matcapCam.lookAt(0,0,0)}get matcap(){return this.matcapRT.texture}onChange(t){this.listeners.add(t)}set(t,e){sm(t,e,this.to),this._copy(this.to,this.current),this.t=1,this._apply(),this.bake()}transition(t,e,i=2.6){this._copy(this.current,this.from),sm(t,e,this.to),this.duration=i,this.t=0}_copy(t,e){for(let i of Tc)e[i].copy(t[i]);for(let i of Iu)e[i]=t[i];e.sunDir.copy(t.sunDir),e.tint.copy(t.tint)}update(t,e,i){if(this.skyUniforms.uTime.value=e,this.ocean.uniforms.uTime.value=e,i&&(this.sky.mesh.position.copy(i),this.ocean.mesh.position.x=i.x,this.ocean.mesh.position.z=i.z,this.mountains.mesh.position.x=i.x,this.mountains.mesh.position.z=i.z),this.t>=1)return;this.t=Math.min(1,this.t+t/this.duration);let n=this.t<.5?4*this.t**3:1-(-2*this.t+2)**3/2,r=this.current;for(let o of Tc)r[o].lerpColors(this.from[o],this.to[o],n);for(let o of Iu)r[o]=this.from[o]+(this.to[o]-this.from[o])*n;r.sunDir.lerpVectors(this.from.sunDir,this.to.sunDir,n).normalize(),r.tint.lerpVectors(this.from.tint,this.to.tint,n),this._apply(),this.t>=1&&this.bake()}_apply(){let t=this.current,e=this.skyUniforms;e.uZenith.value.copy(t.zenith),e.uHorizon.value.copy(t.horizon),e.uGround.value.copy(t.ground),e.uSunDir.value.copy(t.sunDir),e.uSunColor.value.copy(t.sunColor),e.uSunDisc.value=t.disc,e.uGlow.value=t.glow,e.uCloudCover.value=t.clouds,e.uCloudLit.value.copy(t.cloudLit),e.uCloudShade.value.copy(t.cloudShade),e.uStars.value=t.stars,this.scene.fog.color.copy(t.fogColor),this.scene.fog.density=t.fog;let{sun:i,hemi:n}=this.lights;if(i.position.copy(t.sunDir).multiplyScalar(100),i.color.copy(t.sunColor),i.intensity=t.sunI,n.color.copy(t.hemiSky),n.groundColor.copy(t.hemiGround),n.intensity=t.hemiI,this.scene.environmentIntensity=t.env,this.renderer.toneMappingExposure=t.exposure,this.ocean.uniforms.uDeep.value.copy(t.deep),this.ocean.uniforms.uShallow.value.copy(t.shallow),this.ocean.uniforms.uRough.value=t.rain*.8,this.mountains.uniforms.uRock.value.copy(t.rock),this.mountains.uniforms.uHaze.value=.75+t.rain*.2,this.world){this.world.setConditions({lamps:t.lamps,wet:t.wet});let r=this.world.foliageMat.uniforms;r.uBounceColor.value.copy(t.bounce),r.uSunDir.value.copy(t.sunDir),r.uSunColor.value.copy(t.sunColor).multiplyScalar(t.sunI*.32),r.uTranslucency.value=1}if(this.post.uniforms.uTint.value.set(t.tint.x,t.tint.y,t.tint.z),this.floor){let r="#"+t.horizon.getHexString(),o="#"+t.zenith.getHexString();this.floor.setColors(r,r,o,o)}this.listeners.forEach(r=>r(t))}bake(){let t=this.current;this.envGroundMat.color.copy(t.ground).lerp(t.hemiGround,.5);let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,.015,.1,200),this.scene.environment=this.envRT.texture,e&&e.dispose(),this.matcapScene.environment=this.envRT.texture,this.matcapScene.environmentIntensity=t.env,this.matcapSun.position.copy(t.sunDir),this.matcapSun.color.copy(t.sunColor),this.matcapSun.intensity=t.sunI,this.matcapHemi.color.copy(t.hemiSky),this.matcapHemi.groundColor.copy(t.hemiGround),this.matcapHemi.intensity=t.hemiI*1.4,this.matcapFill.color.copy(t.sunColor).lerp(t.hemiSky,.5),this.matcapFill.intensity=.35+t.sunI*.28;let i=this.renderer.getRenderTarget();this.renderer.setRenderTarget(this.matcapRT),this.renderer.clear(),this.renderer.render(this.matcapScene,this.matcapCam),this.renderer.setRenderTarget(i)}};function Di(s){let t=s>>>0;return function(){t=t+1831565813>>>0;let i=t;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296}}function Ac(s,t){let e=new Float32Array(s*s);for(let i=0;i<e.length;i++)e[i]=t();return function(n,r){let o=n*s,a=r*s,l=Math.floor(o),c=Math.floor(a),h=o-l,u=a-c;h=h*h*(3-2*h),u=u*u*(3-2*u);let f=(l%s+s)%s,d=(c%s+s)%s,p=(f+1)%s,m=(d+1)%s,g=e[d*s+f],_=e[d*s+p],v=e[m*s+f],M=e[m*s+p];return g+(_-g)*h+(v-g)*u+(g-_-v+M)*h*u}}function Lu(s,t,e){let i=[];for(let n=0;n<t;n++)i.push(Ac(s<<n,e));return function(r,o){let a=0,l=.5,c=0;for(let h=0;h<t;h++)a+=i[h](r,o)*l,c+=l,l*=.5;return a/c}}function om(s,t,e,i,n){for(let r=0;r<e;r++){let o=(r-1+e)%e*t,a=(r+1)%e*t,l=r*t;for(let c=0;c<t;c++){let h=(c-1+t)%t,u=(c+1)%t,f=(s[l+u]-s[l+h])*i,d=(s[a+c]-s[o+c])*i,p=1/Math.sqrt(f*f+d*d+1),m=(l+c)*4;n[m]=(-f*p*.5+.5)*255,n[m+1]=(d*p*.5+.5)*255,n[m+2]=(p*.5+.5)*255,n[m+3]=255}}}function Vr(s,t,e,{srgb:i=!1,repeat:n=!0,anisotropy:r=8}={}){let o=new Nn(s,t,e,mi);return o.colorSpace=i?Le:Yi,o.wrapS=o.wrapT=n?Mr:Vi,o.magFilter=De,o.minFilter=sn,o.generateMipmaps=!0,o.anisotropy=r,o.flipY=!1,o.needsUpdate=!0,o}var wc=(s,t,e)=>{let i=Math.min(1,Math.max(0,(e-s)/(t-s)));return i*i*(3-2*i)},Hn=7.2,Du=12,rm=3.6;function am(s=1024,t=8){let e=s,i=s,n=Di(1337),r=Ac(Math.max(64,s/6)|0,n),o=Ac(Math.max(128,s/3)|0,n),a=Lu(3,4,n),l=Lu(8,3,n),c=document.createElement("canvas");c.width=e,c.height=i;let h=c.getContext("2d");h.fillStyle="#000",h.fillRect(0,0,e,i),h.strokeStyle="#fff",h.lineCap="round";for(let _=0;_<14;_++){let v=n()*e,M=n()*i,y=n()*Math.PI*2;h.lineWidth=.6+n()*1.3,h.globalAlpha=.35+n()*.5,h.beginPath(),h.moveTo(v,M);let b=20+n()*50;for(let T=0;T<b;T++)y+=(n()-.5)*.9,v+=Math.cos(y)*6,M+=Math.sin(y)*6,h.lineTo(v,M),n()<.08&&(h.stroke(),h.beginPath(),h.moveTo(v,M),h.lineWidth*=.7);h.stroke()}let u=h.getImageData(0,0,e,i).data,f=new Uint8Array(e*i*4),d=new Uint8Array(e*i*4),p=new Uint8Array(e*i*4),m=new Float32Array(e*i),g=Hn*2/e;for(let _=0;_<i;_++){let v=_/i,M=v*Du;for(let y=0;y<e;y++){let b=y/e,T=b*Hn*2-Hn,x=Math.abs(T),S=_*e+y,A=r(b,v),R=o(b,v),I=n(),U=a(b,v),z=u[S*4]/255,P=0;for(let nt=-1;nt<=1;nt++){let bt=nt*rm,ee=(T-(bt-.82))/.34,Pt=(T-(bt+.82))/.34;P+=Math.exp(-ee*ee)+Math.exp(-Pt*Pt)}P=Math.min(1,P);let B=0;for(let nt=-1;nt<=1;nt++){let bt=(T-nt*rm)/.32;B+=Math.exp(-bt*bt)}B*=wc(.45,.8,a(b*2%1,v*3%1));let G=wc(5.45,5.6,x),F=wc(6.6,7.2,x),et=A*.55+R*.3+I*.15;et*=1-P*.35,et-=z*.9,et+=F*(I*.5+A*.4);let W=58+A*20+R*10+(I-.5)*22;I>.985&&(W+=40),W-=(U-.5)*26,W-=P*9+B*10,W-=z*30,W+=G*10+F*(14+I*26);let $=W,j=W,_t=W+2;$+=G*4,j+=G*2;let Rt=.92-P*.18-B*.12+F*.05,q=1-z*.6-(1-A)*.12,Q=l(b,v),it=0;if(x>5.32&&x<5.5&&(it=1),x>1.72&&x<1.88&&M>1&&M<5&&(it=1),it){let nt=Math.min(x>5?Math.min(x-5.32,5.5-x):Math.min(x-1.72,1.88-x),x>5?1:Math.min(M-1,5-M))/g;it*=Math.min(1,nt/1.5),it*=wc(.22,.42,Q+(I-.5)*.25);let bt=218+I*18-P*30;$=$+(bt-$)*it,j=j+(bt-2-j)*it,_t=_t+(bt-12-_t)*it,Rt=Rt+(.55-Rt)*it,et+=it*.35}let vt=S*4;f[vt]=Math.max(0,Math.min(255,$)),f[vt+1]=Math.max(0,Math.min(255,j)),f[vt+2]=Math.max(0,Math.min(255,_t)),f[vt+3]=255,d[vt]=Math.max(0,Math.min(255,q*255)),d[vt+1]=Math.max(0,Math.min(255,Rt*255)),d[vt+2]=0,d[vt+3]=255,m[S]=et}}return om(m,e,i,2.2,p),{map:Vr(f,e,i,{srgb:!0,anisotropy:t}),orm:Vr(d,e,i,{anisotropy:t}),normal:Vr(p,e,i,{anisotropy:t})}}function lm(s=512,t=8){let e=s,i=s,n=Di(4242),r=Lu(6,4,n),o=Ac(s/2,n),a=new Uint8Array(e*i*4),l=new Uint8Array(e*i*4),c=new Float32Array(e*i),h=document.createElement("canvas");h.width=e,h.height=i;let u=h.getContext("2d");u.fillStyle="#000",u.fillRect(0,0,e,i),u.lineCap="round";for(let d=0;d<s*9;d++){let p=n()*e,m=n()*i,g=-Math.PI/2+(n()-.5)*1.1,_=3+n()*9;u.strokeStyle=`rgba(255,255,255,${.15+n()*.45})`,u.lineWidth=.6+n()*.9,u.beginPath(),u.moveTo(p,m),u.lineTo(p+Math.cos(g)*_,m+Math.sin(g)*_),u.stroke()}let f=u.getImageData(0,0,e,i).data;for(let d=0;d<i;d++)for(let p=0;p<e;p++){let m=p/e,g=d/i,_=d*e+p,v=r(m,g),M=o(m,g),y=f[_*4]/255,b=150+v*70+M*25+y*30-n()*18,T=_*4;a[T]=b,a[T+1]=b,a[T+2]=b*.96,a[T+3]=255,c[_]=v*.6+y*.8+M*.3}return om(c,e,i,3,l),{map:Vr(a,e,i,{srgb:!0,anisotropy:t}),normal:Vr(l,e,i,{anisotropy:t})}}function cm(s=256){let t=Di(99),e=new Uint8Array(s*s*4);for(let i=0;i<s;i++)for(let n=0;n<s;n++){let r=n>>1,o=i>>1,a=Di(r*7919+o*104729>>>0)(),l=Di(r*3571+o*15485863>>>0)(),c=(a-.5)*.5,h=(l-.5)*.5,u=Math.sqrt(Math.max(0,1-c*c-h*h)),f=(i*s+n)*4;e[f]=(c*.5+.5)*255,e[f+1]=(h*.5+.5)*255,e[f+2]=(u*.5+.5)*255,e[f+3]=255}return Vr(e,s,s,{anisotropy:4})}function Nu(s,t){let e=document.createElement("canvas");e.width=e.height=s;let i=e.getContext("2d"),n=i.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);for(let[o,a]of t)n.addColorStop(o,a);i.fillStyle=n,i.fillRect(0,0,s,s);let r=new wo(e);return r.colorSpace=Yi,r}function hm(){return Nu(128,[[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,0.75)"],[.75,"rgba(255,255,255,0.25)"],[1,"rgba(255,255,255,0)"]])}function um(){return Nu(64,[[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.6)"],[1,"rgba(255,255,255,0)"]])}function fm(){return Nu(128,[[0,"rgba(255,255,255,1)"],[.3,"rgba(255,255,255,0.55)"],[.7,"rgba(255,255,255,0.12)"],[1,"rgba(255,255,255,0)"]])}function yn(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new $t;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==s[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=dm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][f]);let p=dm(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function dm(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=h.gpuType),n!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new te(o,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let m=h.getComponent(f,p);a.setComponent(f+u,p,m)}}else o.set(h.array,l);l+=h.count*e}return n!==void 0&&(a.gpuType=n),a}function mm(s,t=1e-4){t=Math.max(t,Number.EPSILON);let e={},i=s.getIndex(),n=s.getAttribute("position"),r=i?i.count:n.count,o=0,a=Object.keys(s.attributes),l=[],c=new Map,h=[],u=["getX","getY","getZ","getW"],f=t*.5,d=Math.log10(1/t),p=Math.pow(10,d),m=f*p;for(let _=0;_<r;_++){let v=i?i.getX(_):_,M="";for(let y=0,b=a.length;y<b;y++){let T=a[y],x=s.getAttribute(T),S=x.itemSize;for(let A=0;A<S;A++)M+=`${Math.trunc(x[u[A]](v)*p+m)},`}M in e?h.push(e[M]):(l.push(v),e[M]=o,h.push(o),o++)}let g=s.clone();for(let _ in s.attributes)g.setAttribute(_,pm(s.attributes[_],l,c));for(let _ in s.morphAttributes)g.morphAttributes[_]=s.morphAttributes[_].map(v=>pm(v,l,c));return g.setIndex(h),g}function pm(s,t,e=new Map){let i=s.isInterleavedBufferAttribute,n=i?s.data:s,r=i?n.stride:s.itemSize,o=i?e.get(n):void 0;if(o===void 0){let l=new n.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)l[c*r+h]=n.array[t[c]*r+h];o=i?new n.constructor(l,r,n.meshPerAttribute):new s.constructor(l,s.itemSize,s.normalized,s.meshPerAttribute),o.setUsage(n.usage),i&&e.set(n,o)}let a=i?new s.constructor(o,s.itemSize,s.offset,s.normalized):o;return a.name=s.name,i||(a.gpuType=s.gpuType),a}var Rc=new rt;function Re(s,t,{shadeBottom:e=0,jitter:i=0,rand:n=Math.random}={}){let r=s.attributes.position,o=new Float32Array(r.count*3);Rc.set(t);let a=1/0,l=-1/0;for(let c=0;c<r.count;c++)a=Math.min(a,r.getY(c)),l=Math.max(l,r.getY(c));for(let c=0;c<r.count;c++){let h=e?1-e*(1-(r.getY(c)-a)/Math.max(.001,l-a)):1,u=1+(n()-.5)*i;o[c*3]=Rc.r*h*u,o[c*3+1]=Rc.g*h*u,o[c*3+2]=Rc.b*h*u}return s.setAttribute("color",new te(o,3)),s}function XM(s){let t=s.index?s.toNonIndexed():s;for(let e of Object.keys(t.attributes))["position","normal","color"].includes(e)||t.deleteAttribute(e);return t}function Uu(s,t,e,i=!1){let n=s.attributes.position,r=new Map;for(let o=0;o<n.count;o++){let a=`${n.getX(o).toFixed(3)},${n.getY(o).toFixed(3)},${n.getZ(o).toFixed(3)}`,l=r.get(a);l||(l=[(e()-.5)*t,(e()-.5)*t,(e()-.5)*t],r.set(a,l)),n.setXYZ(o,n.getX(o)+l[0],n.getY(o)+l[1],n.getZ(o)+l[2])}return i&&(s.deleteAttribute("normal"),s.deleteAttribute("uv"),s=mm(s,.001)),s.computeVertexNormals(),s}function _s(s){let t=yn(s.map(XM),!1);return t.computeBoundingSphere(),t}function gm(){let s=Di(11),t=[],e=0,i=0,n=7;for(let o=0;o<n;o++){let l=.2-o*.012,c=new Ke(l-.012,l,1.05,9,1,!1),h=.06+o*.02;c.rotateZ(-h),c.translate(e+Math.sin(h)*1.05*.5,i+1.05*.5,0),e+=Math.sin(h)*1.05,i+=Math.cos(h)*1.05*.98,t.push(Re(c,o%2?"#7a6248":"#6a543d",{jitter:.1,rand:s}))}for(let o=0;o<9;o++){let a=o/9*Math.PI*2+s()*.3,l=2.6+s()*.8,c=[],h=7;for(let d=0;d<=h;d++){let p=d/h,m=Math.sin(p*Math.PI)*.42+.02,g=p*l,_=Math.sin(p*Math.PI*.7)*.7-p*p*1.5;c.push([g,_,m])}let u=[];for(let d=0;d<h;d++){let[p,m,g]=c[d],[_,v,M]=c[d+1];u.push(p,m+.06,0,_,v+.06,0,p,m,g),u.push(p,m,g,_,v+.06,0,_,v,M),u.push(p,m+.06,0,p,m,-g,_,v+.06,0),u.push(p,m,-g,_,v,-M,_,v+.06,0)}let f=new $t;f.setAttribute("position",new Dt(u,3)),f.computeVertexNormals(),f.rotateY(a),f.translate(e,i,0),t.push(Re(f,s()>.5?"#4f7a2e":"#5f8a35",{jitter:.15,rand:s}))}let r=new Hs(.28,0);return r.translate(e,i-.25,0),t.push(Re(r,"#5b4a2a",{rand:s})),_s(t)}function _m(){let s=Di(23),t=[],e=new Ke(.16,.26,2.6,8);e.translate(0,1.3,0),t.push(Re(e,"#4d3b2b",{jitter:.1,rand:s}));for(let n=0;n<3;n++){let r=new Ke(.05,.1,1.5,5);r.translate(0,.75,0).rotateZ(.7-n*.7).rotateY(n*2.1).translate(0,2.2,0),t.push(Re(r,"#4d3b2b",{rand:s}))}let i=["#3f6a2a","#4d7a31","#5a8636","#36602a"];for(let n=0;n<7;n++){let r=1+s()*.7,o=Uu(new Hs(r,1),.35,s,!0),a=s()*Math.PI*2,l=n===0?0:.8+s()*.6;o.translate(Math.cos(a)*l,3.2+s()*1.6+(n===0?.6:0),Math.sin(a)*l),t.push(Re(o,i[n%i.length],{shadeBottom:.45,jitter:.12,rand:s}))}return _s(t)}function xm(){let s=Di(37),t=[],e=new Ke(.12,.28,3,7);e.translate(0,1.5,0),t.push(Re(e,"#46352a",{rand:s}));let i=5;for(let n=0;n<i;n++){let r=2.1-n*.36,o=2.2-n*.18,a=Uu(new ks(r,o,9,2),.18,s);a.translate(0,2.2+n*1.15+o/2,0),t.push(Re(a,n%2?"#2e5232":"#2a4a2e",{shadeBottom:.5,jitter:.1,rand:s}))}return _s(t)}function vm(){let s=Di(51),t=Uu(new Hs(1,1),.55,s);return t.scale(1,.62,.85),_s([Re(t,"#8a8478",{shadeBottom:.35,jitter:.12,rand:s})])}function ym(){let s=Di(67),t=[];for(let n=0;n<9;n++){let r=s()*Math.PI*2,o=.35+s()*.45,a=.05+s()*.03,l=.15+s()*.35,c=(s()-.5)*.25,h=(s()-.5)*.25,u=Math.cos(r)*l*o,f=Math.sin(r)*l*o,d=-Math.sin(r)*a,p=Math.cos(r)*a;t.push(c-d,0,h-p,c+d,0,h+p,c+u,o,h+f)}let e=new $t;e.setAttribute("position",new Dt(t,3)),e.computeVertexNormals();let i=e.attributes.normal;for(let n=0;n<i.count;n++){let r=i.getX(n)*.4,o=i.getZ(n)*.4,a=.9,l=Math.hypot(r,a,o);i.setXYZ(n,r/l,a/l,o/l)}return Re(e,"#7d8f3e",{shadeBottom:.65,jitter:.25,rand:s}),_s([e])}function Mm(){let s=new we(.11,1,.11);s.translate(0,.5,0);let t=new we(.12,.1,.12);t.translate(0,.86,0);let e=new we(.115,.06,.115);return e.translate(0,1,0),_s([Re(s,"#e8e6dc"),Re(t,"#d63a22"),Re(e,"#2a2a2a")])}function Sm(s=4){let t=new we(.07,.34,s+.02);t.translate(0,.62,0);let e=new we(.14,.05,s+.02);e.translate(.03,.78,0);let i=new we(.14,.05,s+.02);i.translate(.03,.46,0);let n=new we(.1,.8,.14);return n.translate(-.09,.4,-s/2),_s([Re(t,"#b9bfc2"),Re(e,"#c9cfd2"),Re(i,"#a4abae"),Re(n,"#7d8487")])}function bm(){let s=new Ke(.07,.12,7.2,10);s.translate(0,3.6,0);let t=new Ke(.05,.05,2.2,8);t.rotateZ(Math.PI/2).translate(-1.05,7.05,0);let e=new we(.8,.14,.34);e.translate(-2.05,6.98,0);let i=new Ke(.22,.26,.4,10);return i.translate(0,.2,0),_s([Re(s,"#5d6266"),Re(t,"#5d6266"),Re(e,"#3a3d40"),Re(i,"#6c7074")])}var qM=`
  uniform float uTime;
  uniform float uWind;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;
  varying vec3 vTintColor;

  #include <fog_pars_vertex>

  void main() {
    vec4 localPos = vec4(position, 1.0);
    vec3 localNormal = normal;

    vTintColor = vec3(1.0);
    #ifdef USE_COLOR
      vTintColor *= color.rgb;
    #endif
    #ifdef USE_INSTANCING_COLOR
      vTintColor *= instanceColor;
    #endif

    if (uWind > 0.0) {
      float sway = max(position.y - 1.2, 0.0) * uWind;
      vec3 inst = vec3(0.0);
      #ifdef USE_INSTANCING
        inst = instanceMatrix[3].xyz;
      #endif
      float ph = uTime * 1.6 + inst.x * 0.37 + inst.z * 0.21;
      localPos.x += sin(ph) * sway * 0.06 + sin(ph * 2.7) * sway * 0.015;
      localPos.z += cos(ph * 0.8) * sway * 0.04;
    }

    #ifdef USE_INSTANCING
      localPos = instanceMatrix * localPos;
      localNormal = mat3(instanceMatrix) * localNormal;
    #endif

    vec4 worldPos = modelMatrix * localPos;
    vec4 mvPos = viewMatrix * worldPos;

    vWorldPosition = worldPos.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * localNormal);
    vViewPosition = -mvPos.xyz;
    vViewNormal = normalize(mat3(viewMatrix) * vWorldNormal);

    gl_Position = projectionMatrix * mvPos;

    vec4 mvPosition = mvPos;
    #include <fog_vertex>
  }
`,YM=`
  uniform sampler2D uMatcap;
  uniform vec3 uTint;
  uniform vec3 uBounceColor;
  uniform float uBounceHeight;
  uniform float uBounceIntensity;
  uniform float uReveal; // 0..1 optional global pop-in uniform
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uTranslucency;

  varying vec3 vViewNormal;
  varying vec3 vViewPosition;
  varying vec3 vWorldPosition;
  varying vec3 vWorldNormal;
  varying vec3 vTintColor;

  #include <fog_pars_fragment>

  void main() {
    // Distortion-free view-aligned Matcap UV projection
    vec3 viewDir = normalize(vViewPosition);
    vec3 x = normalize(vec3(viewDir.z, 0.0, -viewDir.x) + vec3(0.0, 0.0, 0.0001));
    vec3 y = cross(viewDir, x);
    vec3 n = normalize(vViewNormal) * (gl_FrontFacing ? 1.0 : -1.0);
    vec2 matcapUv = vec2(dot(x, n), dot(y, n)) * 0.495 + 0.5;

    vec3 baseColor = texture2D(uMatcap, matcapUv).rgb * uTint * vTintColor;

    // Ground bounce illumination (strongest near y = 0 on downward/side-facing surfaces)
    float heightMask = 1.0 - smoothstep(0.0, max(uBounceHeight, 0.001), vWorldPosition.y);
    float normalMask = smoothstep(0.45, -0.75, normalize(vWorldNormal).y);
    float bounce = heightMask * normalMask * uBounceIntensity;

    vec3 finalColor = mix(baseColor, uBounceColor * vTintColor, clamp(bounce, 0.0, 0.85));

    // Backlit leaves glow: light scattering through foliage when looking toward the sun
    if (uTranslucency > 0.0) {
      vec3 V = normalize(cameraPosition - vWorldPosition);
      float back = pow(clamp(dot(-V, uSunDir), 0.0, 1.0), 3.0);
      float edge = 0.55 + 0.45 * (1.0 - abs(n.z));
      finalColor += uTint * vTintColor * uSunColor * back * edge * uTranslucency;
    }

    gl_FragColor = vec4(finalColor, uReveal);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Fu({matcapTexture:s,tint:t="#ffffff",bounceColor:e="#ff5a36",bounceHeight:i=2.5,bounceIntensity:n=.55,transparent:r=!1,vertexColors:o=!1,fog:a=!1,wind:l=0}={}){return new jt({vertexShader:qM,fragmentShader:YM,transparent:r,vertexColors:o,fog:a,uniforms:Li.merge([a?mt.fog:{},{uMatcap:{value:s},uTint:{value:new rt(t)},uBounceColor:{value:new rt(e)},uBounceHeight:{value:i},uBounceIntensity:{value:n},uReveal:{value:1},uTime:{value:0},uWind:{value:l},uSunDir:{value:new D(0,1,0)},uSunColor:{value:new rt(1,1,1)},uTranslucency:{value:0}}])})}var je=96,Jo=12,Bu=2,Cc=je/Bu+1,Gn=[-7.2,-6.6,-5.4,-3.6,-1.8,0,1.8,3.6,5.4,6.6,7.2],wm=4,Ko=je/wm+1,Am=[7.12,7.7,8.5,9.6,11.2,13.5,16.5,20.5,26,33,42,54,70,92,122,165,225,310,430,600,850],xs=Am.length,Tm=1/6,Vn={palm:9,broadleaf:16,pine:22,rock:12,tuft:150,post:8,rail:24,lamp:2},ZM=.5,Wn=s=>new rt(s).multiplyScalar(1/ZM),Xn={grassA:Wn("#56743a"),grassB:Wn("#6e8b42"),grassC:Wn("#44622f"),dry:Wn("#a3925a"),verge:Wn("#867a5c"),sand:Wn("#d6c39b"),wetSand:Wn("#a08c66"),seabed:Wn("#6e6a52"),rock:Wn("#7b766c")},vs=new Ht,Ys=new pe,ys=new D,Wr=new D,Ou=new D(0,1,0),Xr=new rt,Em=new rt,qr=new Ht().makeScale(0,0,0);function qn(s,t,e){let i=Math.min(1,Math.max(0,(e-s)/(t-s)));return i*i*(3-2*i)}var Pc=class{constructor({scene:t,textures:e,matcap:i}){this.scene=t,this.group=new Je,t.add(this.group);let n=e.asphalt;this.roadMat=new ai({map:n.map,roughnessMap:n.orm,aoMap:n.orm,normalMap:n.normal,roughness:1,metalness:0,normalScale:new Mt(.9,.9),envMapIntensity:.9}),this.roadMat.aoMapIntensity=.8,this.terrainMat=new ai({map:e.terrain.map,normalMap:e.terrain.normal,vertexColors:!0,roughness:.96,metalness:0,normalScale:new Mt(1.2,1.2),envMapIntensity:.6}),this._addMacroVariation(this.roadMat,.16),this._addMacroVariation(this.terrainMat,.22),this.foliageMat=Fu({matcapTexture:i,tint:"#ffffff",bounceColor:"#4a5a2c",bounceHeight:1.6,bounceIntensity:.35,vertexColors:!0,fog:!0,wind:1}),this.foliageMat.uniforms.uTint.value.setScalar(2.4),this.foliageMat.side=Ye,this.propMat=Fu({matcapTexture:i,tint:"#ffffff",bounceColor:"#5d5a4a",bounceHeight:1.2,bounceIntensity:.3,vertexColors:!0,fog:!0}),this.propMat.uniforms.uTint.value.setScalar(2),this.chunks=[];for(let c=0;c<Jo;c++)this.chunks.push(this._createChunk(c));this.props={};let r=(c,h,u,f=0)=>{let d=Vn[c]*Jo,p=new Pi(h,u,d);p.frustumCulled=!1,p.instanceMatrix.setUsage(li);for(let m=0;m<d;m++)p.setMatrixAt(m,qr),p.setColorAt(m,Xr.setRGB(1,1,1));this.group.add(p),this.props[c]={mesh:p,per:Vn[c],blob:f}};r("palm",gm(),this.foliageMat,2.4),r("broadleaf",_m(),this.foliageMat,2.8),r("pine",xm(),this.foliageMat,2.6),r("rock",vm(),this.propMat,1.1),r("tuft",ym(),this.foliageMat),r("post",Mm(),this.propMat),r("rail",Sm(4),this.propMat),r("lamp",bm(),this.propMat);let o=(Vn.palm+Vn.broadleaf+Vn.pine+Vn.rock)*Jo,a=new yi(1,1).rotateX(-Math.PI/2);this.blobMat=new oi({color:"#0b120b",alphaMap:e.blob,transparent:!0,depthWrite:!1,opacity:.55,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),this.blobs=new Pi(a,this.blobMat,o),this.blobs.frustumCulled=!1,this.blobs.renderOrder=1;for(let c=0;c<o;c++)this.blobs.setMatrixAt(c,qr);this.group.add(this.blobs),this.blobPer=o/Jo;let l=Vn.lamp*Jo;this.bulbMat=new oi({color:new rt(1,.78,.5)}),this.bulbs=new Pi(new we(.62,.05,.24),this.bulbMat,l),this.bulbs.frustumCulled=!1,this.poolMat=new oi({color:new rt(1,.72,.42),alphaMap:e.pool,transparent:!0,depthWrite:!1,blending:nn,opacity:0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),this.pools=new Pi(new yi(1,1).rotateX(-Math.PI/2),this.poolMat,l),this.pools.frustumCulled=!1,this.pools.renderOrder=2;for(let c=0;c<l;c++)this.bulbs.setMatrixAt(c,qr),this.pools.setMatrixAt(c,qr);this.group.add(this.bulbs,this.pools),this._lastPlaced=-1/0,this.reset(0)}_addMacroVariation(t,e){t.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMacroW;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vMacroW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
          varying vec3 vMacroW;
          float mhash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
          float mnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
            return mix(mix(mhash(i),mhash(i+vec2(1,0)),f.x),mix(mhash(i+vec2(0,1)),mhash(i+vec2(1,1)),f.x),f.y); }`).replace("#include <map_fragment>",`#include <map_fragment>
          float macro = mnoise(vMacroW.xz * 0.045) * 0.6 + mnoise(vMacroW.xz * 0.17) * 0.4;
          diffuseColor.rgb *= 1.0 + (macro - 0.5) * ${e.toFixed(3)} * 2.0;`)},t.customProgramCacheKey=()=>`macro-${e}`}_createChunk(t){let e=Cc*Gn.length,i=new $t;i.setAttribute("position",new te(new Float32Array(e*3),3).setUsage(li)),i.setAttribute("normal",new te(new Float32Array(e*3),3).setUsage(li));let n=new Float32Array(e*2),r=[];for(let u=0;u<Cc;u++)for(let f=0;f<Gn.length;f++){let d=u*Gn.length+f;if(n[d*2]=(Gn[f]+Hn)/(Hn*2),n[d*2+1]=u*Bu/Du,u<Cc-1&&f<Gn.length-1){let p=d,m=d+Gn.length;r.push(p,m,p+1,p+1,m,m+1)}}i.setAttribute("uv",new te(n,2)),i.setIndex(r);let o=new Wt(i,this.roadMat);this.group.add(o);let a=Ko*xs*2,l=new $t;l.setAttribute("position",new te(new Float32Array(a*3),3).setUsage(li)),l.setAttribute("normal",new te(new Float32Array(a*3),3).setUsage(li)),l.setAttribute("color",new te(new Float32Array(a*3),3).setUsage(li)),l.setAttribute("uv",new te(new Float32Array(a*2),2).setUsage(li));let c=[];for(let u=0;u<2;u++){let f=u*Ko*xs;for(let d=0;d<Ko-1;d++)for(let p=0;p<xs-1;p++){let m=f+d*xs+p,g=m+xs;u===1?c.push(m,g,m+1,m+1,g,g+1):c.push(m,m+1,g,m+1,g+1,g)}}l.setIndex(c);let h=new Wt(l,this.terrainMat);return this.group.add(h),{index:t,start:t*je,road:o,terrain:h,slot:t}}reset(t){let e=Math.floor(t/je)*je-je;for(let i=0;i<this.chunks.length;i++)this._buildChunk(this.chunks[i],e+i*je)}update(t){let e=-1/0;for(let i of this.chunks)e=Math.max(e,i.start);for(let i of this.chunks)if(i.start+je<t-je*.9){e+=je,this._buildChunk(i,e);return}}_buildChunk(t,e){t.start=e;let i=t.road.geometry.attributes.position.array,n=t.road.geometry.attributes.normal.array;for(let h=0;h<Cc;h++){let u=e+h*Bu,f=Jt(u);for(let d=0;d<Gn.length;d++){let p=(h*Gn.length+d)*3,m=Gn[d],g=m/Hn,_=.07*(1-g*g);i[p]=f+m,i[p+1]=_,i[p+2]=u;let v=-2*.07*m/(Hn*Hn),M=Math.hypot(v,1);n[p]=-v/M,n[p+1]=1/M,n[p+2]=0}}t.road.geometry.attributes.position.needsUpdate=!0,t.road.geometry.attributes.normal.needsUpdate=!0,t.road.geometry.computeBoundingSphere();let r=t.terrain.geometry,o=r.attributes.position.array,a=r.attributes.normal.array,l=r.attributes.color.array,c=r.attributes.uv.array;for(let h=0;h<2;h++){let u=h===0?-1:1;for(let f=0;f<Ko;f++){let d=e+f*wm,p=Jt(d);for(let m=0;m<xs;m++){let g=Am[m],_=p+u*g,v=vn(_,d),M=h*Ko*xs+f*xs+m,y=M*3;o[y]=_,o[y+1]=v,o[y+2]=d;let b=Math.max(.5,g*.05),T=vn(_+b,d)-vn(_-b,d),x=vn(_,d+b)-vn(_,d-b),S=-T/(2*b),A=-x/(2*b),R=Math.hypot(S,1,A);S/=R;let I=1/R;A/=R,a[y]=S,a[y+1]=I,a[y+2]=A,this._terrainColor(_,v,d,g,u,I,Xr),l[y]=Xr.r,l[y+1]=Xr.g,l[y+2]=Xr.b,c[M*2]=_*Tm,c[M*2+1]=(d-e)*Tm}}}r.attributes.position.needsUpdate=!0,r.attributes.normal.needsUpdate=!0,r.attributes.color.needsUpdate=!0,r.attributes.uv.needsUpdate=!0,r.computeBoundingSphere(),this._placeProps(t)}_terrainColor(t,e,i,n,r,o,a){let l=ms(t*.05,i*.05,3),c=ms(t*.012+7,i*.012,2);if(a.copy(Xn.grassA).lerp(Xn.grassB,qn(.35,.65,l)).lerp(Xn.grassC,qn(.55,.75,c)*.6),a.lerp(Xn.dry,qn(.45,.75,c)*.55+qn(20,60,e)*.3),a.lerp(Xn.verge,1-qn(7.4,10.5,n)),r<0){let h=qn(11,17,n);Em.copy(Xn.sand).lerp(Xn.wetSand,qn(-1.8+.9,-1.8+.1,e)).lerp(Xn.seabed,qn(-1.8,-1.8-1.2,e)),a.lerp(Em,h)}return a.lerp(Xn.rock,qn(.86,.7,o)),a}_placeProps(t){let e=Di((t.start/je|0)*7919+17),i=t.slot,n=i*this.blobPer,r=(h,u)=>{let f=this.props[h],d=i*f.per;for(let p=0;p<f.per;p++){let m=u(p,ys,Wr);if(!m){f.mesh.setMatrixAt(d+p,qr);continue}Ys.setFromAxisAngle(Ou,e()*Math.PI*2),m==="aligned"&&Ys.setFromAxisAngle(Ou,this._yawAt),vs.compose(ys,Ys,Wr),f.mesh.setMatrixAt(d+p,vs);let g=.82+e()*.3;if(f.mesh.setColorAt(d+p,Xr.setRGB(g*(.94+e()*.12),g,g*(.92+e()*.1))),f.blob){let _=f.blob*Wr.x*1.6;vs.compose(ys.set(ys.x+.4,ys.y+.05,ys.z+.2),Ys.identity(),Wr.set(_,1,_*1.15)),this.blobs.setMatrixAt(n++,vs)}}f.mesh.instanceMatrix.needsUpdate=!0,f.mesh.instanceColor&&(f.mesh.instanceColor.needsUpdate=!0)},o=t.start,a=(h,u)=>vn(h,u);r("palm",(h,u,f)=>{let d=o+e()*je,p=10.5+e()*22,m=Jt(d)-p,g=a(m,d);if(g<-1.8+.4||e()<.15)return!1;u.set(m,g-.1,d);let _=.85+e()*.45;return f.set(_,_*(.9+e()*.25),_),!0}),r("broadleaf",(h,u,f)=>{let d=o+e()*je,p=11+Math.pow(e(),1.6)*150,m=Jt(d)+p;u.set(m,a(m,d)-.15,d);let g=.8+e()*.7;return f.set(g,g*(.85+e()*.3),g),!0}),r("pine",(h,u,f)=>{let d=o+e()*je,p=26+Math.pow(e(),1.2)*380,m=Jt(d)+p;u.set(m,a(m,d)-.2,d);let g=1+e()*.9+p*.0015;return f.set(g,g*(.9+e()*.4),g),!0}),r("rock",(h,u,f)=>{let d=o+e()*je,p=h%2===0,m=p?12+e()*40:12+e()*120,g=Jt(d)+(p?-m:m);u.set(g,a(g,d)-.25,d);let _=.5+Math.pow(e(),2)*(p?2.4:3.2);return f.set(_*(.8+e()*.5),_,_*(.8+e()*.5)),!0}),r("tuft",(h,u,f)=>{let d=o+e()*je,p=e()<.8,m=p?7.9+Math.pow(e(),1.8)*38:7.8+e()*4,g=Jt(d)+(p?m:-m);u.set(g,a(g,d)-.02,d);let _=.7+e()*1;return f.set(_,_*(.7+e()*.7),_),!0}),r("post",(h,u,f)=>{let d=o+(h>>1)*24+6,p=h%2?1:-1,m=Jt(d)+p*7.75;return u.set(m,vn(m,d)-.05,d),f.set(1,1,1),this._yawAt=xn(d),"aligned"}),r("rail",(h,u,f)=>{let d=o+h*4+2,p=Jt(d)-7.95;return u.set(p,-.15,d),f.set(1,1,1.02),this._yawAt=xn(d),"aligned"});let l=i*Vn.lamp;r("lamp",(h,u,f)=>{let d=o+h*(je/Vn.lamp)+20,p=xn(d),m=Jt(d)+8.5;u.set(m,vn(m,d)-.1,d),f.set(1,1,1),this._yawAt=p;let g=m-Math.cos(p)*2.05,_=d+Math.sin(p)*2.05;return Ys.setFromAxisAngle(Ou,p),vs.compose(ys.set(g,u.y+6.88,_),Ys,Wr.set(1,1,1)),this.bulbs.setMatrixAt(l+h,vs),vs.compose(ys.set(g-1.5,.12,_),Ys,Wr.set(15,1,15)),this.pools.setMatrixAt(l+h,vs),u.set(m,vn(m,d)-.1,d),f.set(1,1,1),"aligned"}),this.bulbs.instanceMatrix.needsUpdate=!0,this.pools.instanceMatrix.needsUpdate=!0;let c=(i+1)*this.blobPer;for(;n<c;)this.blobs.setMatrixAt(n++,qr);this.blobs.instanceMatrix.needsUpdate=!0}setConditions({lamps:t=0,wet:e=0}){this.poolMat.opacity=t*.24,this.bulbMat.color.setRGB(1+t*7,.78+t*4.6,.5+t*2.4),this.bulbs.visible=!0,this.roadMat.roughness=1-e*.62,this.roadMat.color.setScalar(1-e*.38),this.roadMat.envMapIntensity=.9+e*1.1,this.terrainMat.roughness=.96-e*.25,this.terrainMat.color.setScalar(1-e*.18)}setTime(t){this.foliageMat.uniforms.uTime.value=t}};var Yn=[{name:"APEX R",type:"TRACK COUPE",desc:"MID ENGINE \xB7 BALANCED CHASSIS",paint:"#d4ddd3",rim:[.18,.19,.2],caliper:"#e2482c",top:288,power:55e4,mass:1450,cdA:.65,accel:1,grip:1,shape:{L:4.45,W:1.96,H:1.14,c0:.34,c1:.72,nose:.56,tail:.84,belt:.9,rideH:.11,wb:2.68,wheelR:.35,aero:"wing",n:3.4}},{name:"VOLT GT",type:"ELECTRIC GT",desc:"INSTANT TORQUE \xB7 GRAND TOURER",paint:"#1f8f8c",rim:[.72,.74,.76],caliper:"#d9dde0",top:305,power:65e4,mass:1880,cdA:.62,accel:1.25,grip:.94,shape:{L:4.85,W:1.95,H:1.28,c0:.22,c1:.7,nose:.62,tail:.92,belt:.95,rideH:.13,wb:2.95,wheelR:.37,aero:"lip",n:3.2}},{name:"RALLY XR",type:"RALLY SPORT",desc:"AWD \xB7 HIGH DOWNFORCE",paint:"#e0662e",rim:[.92,.92,.9],caliper:"#f2c230",top:265,power:46e4,mass:1320,cdA:.78,accel:1.08,grip:1.23,shape:{L:4.25,W:1.9,H:1.42,c0:.16,c1:.66,nose:.74,tail:.98,belt:1,rideH:.2,wb:2.6,wheelR:.36,aero:"bigwing",n:2.8}},{name:"NIGHTFALL V12",type:"SUPERCAR",desc:"V12 \xB7 LONG GEARING",paint:"#5b2d8c",rim:[.08,.08,.09],caliper:"#c9fb61",top:332,power:6e5,mass:1510,cdA:.73,accel:.92,grip:.86,shape:{L:4.75,W:2.02,H:1.12,c0:.3,c1:.6,nose:.55,tail:.86,belt:.88,rideH:.1,wb:2.8,wheelR:.36,aero:"duck",n:3.6}}],Pm={L:4.6,W:1.82,H:1.46,c0:.2,c1:.72,nose:.78,tail:.95,belt:.98,rideH:.16,wb:2.75,wheelR:.33,aero:"none",n:2.6};function Ic(s){return t=>{let e=s.length;if(t<=s[0][0])return s[0][1];if(t>=s[e-1][0])return s[e-1][1];let i=0;for(;i<e-2&&t>s[i+1][0];)i++;let[n,r]=s[i],[o,a]=s[i+1],[l,c]=s[Math.max(0,i-1)],[h,u]=s[Math.min(e-1,i+2)],f=o-n,d=(a-c)/Math.max(1e-4,o-l)*f,p=(u-r)/Math.max(1e-4,h-n)*f,m=(t-n)/f,g=m*m,_=g*m;return(2*_-3*g+1)*r+(_-2*g+m)*d+(-2*_+3*g)*a+(_-g)*p}}var Rm=(s,t)=>Math.sign(s)*Math.pow(Math.abs(s),t);function zu(s,{seg:t=28,n:e=3,taper:i=.9,a0:n=0,a1:r=Math.PI*2,caps:o=!0,grow:a=0}={}){let l=[],c=[],h=[],u=t+1,f=2/e;for(let m=0;m<s.length;m++){let g=s[m],_=Math.max(5e-4,(g.yt-g.yb)/2),v=(g.yb+g.yt)/2;for(let M=0;M<=t;M++){let y=n+(r-n)*M/t-Math.PI/2,b=Rm(Math.sin(y),f),T=v+b*_,x=(T-g.yb)/(_*2),S=Rm(Math.cos(y),f)*(g.w+a)*(1+(i-1)*x);l.push(S,T+a*b,g.z),c.push(M/t,m/(s.length-1))}}for(let m=0;m<s.length-1;m++)for(let g=0;g<t;g++){let _=m*u+g,v=_+u;h.push(_,_+1,v,v,_+1,v+1)}let d=new $t;if(d.setAttribute("position",new Dt(l,3)),d.setAttribute("uv",new Dt(c,2)),d.setIndex(h),d.computeVertexNormals(),!o)return d;let p=[d];for(let m of[0,s.length-1]){let g=[],_=[],v=[],M=s[m],y=(M.yb+M.yt)/2;g.push(0,y,M.z),_.push(.5,.5);for(let T=0;T<=t;T++){let x=(m*u+T)*3;g.push(l[x],l[x+1],l[x+2]),_.push(.5+l[x]*.3,.5+(l[x+1]-y)*.3)}for(let T=1;T<=t;T++)m===0?v.push(0,T+1,T):v.push(0,T,T+1);let b=new $t;b.setAttribute("position",new Dt(g,3)),b.setAttribute("uv",new Dt(_,2)),b.setIndex(v),b.computeVertexNormals(),p.push(b)}return yn(p,!1)}function Si(s,t,e,i,n,r,o=0,a=0,l=0){let c=new we(s,t,e,1,1,1);return(o||a||l)&&c.rotateX(o).rotateY(a).rotateZ(l),c.translate(i,n,r)}function Cm(s,t,e,i,n,r,o=1,a=1,l=1){let c=new mn(.5,20,12);return c.scale(s*o,t*a,e*l),c.translate(i,n,r)}function ku(s,{rim:t=[.7,.72,.74]}={}){let{L:e,W:i,H:n,c0:r,c1:o,nose:a,tail:l,belt:c,rideH:h,wb:u,wheelR:f,aero:d,n:p}=s,m=i/2,g=Q=>-e/2+Q*e,_=Ic([[0,l-.16],[.035,l-.02],[.12,l+.02],[r,c],[(r+o)/2,c-.02],[o,c-.07],[.86,a+.1],[.96,a-.02],[1,a-.2]]),v=Ic([[0,h+.2],[.05,h+.05],[.16,h],[.86,h],[.95,h+.04],[1,h+.14]]),M=Ic([[0,m*.84],[.04,m*.95],[.2,m],[.38,m*.975],[.55,m*.955],[.78,m*.99],[.94,m*.94],[1,m*.8]]),y=[],b=44;for(let Q=0;Q<=b;Q++){let it=Q/b;y.push({z:g(it),w:M(it),yb:v(it),yt:_(it)})}let T=zu(y,{seg:36,n:p,taper:.9}),x=Ic([[0,0],[.28,1],[.6,1],[.72,.93],[1,0]]),S=[],A=[],R=28;for(let Q=0;Q<=R;Q++){let it=Q/R,vt=r+(o-r)*it,nt=_(vt)-.035,bt=nt+Math.max(.002,(n-nt)*x(it)),ee=M(vt)-.11;S.push({z:g(vt),w:ee,yb:nt,yt:bt}),it>.24&&it<.7&&A.push({z:g(vt),w:ee,yb:nt,yt:bt})}let I=zu(S,{seg:32,n:3,taper:.72,caps:!1}),U=zu(A,{seg:16,n:3,taper:.72,a0:Math.PI*.62,a1:Math.PI*1.38,caps:!1,grow:.006}),z=[T,U],P=[],B=[],G=[],F=[],et=[-u/2,u/2],W=[],$=m-.125;for(let Q of et){let it=(Q+e/2)/e,vt=M(it);for(let nt of[-1,1]){let bt=new Fn(f+.075,28,-.25,Math.PI+.5);bt.rotateY(nt*Math.PI/2).translate(nt*(vt*.985+.004),f+.02,Q),P.push(bt);let ee=new Po(f+.075,.028,8,28,Math.PI);ee.rotateY(nt*Math.PI/2).translate(nt*(vt*.985+.012),f+.02,Q),z.push(ee),W.push({x:nt*$,y:f,z:Q,front:Q>0,side:nt})}}let j=_(0);P.push(Si(i*.62,.11,.08,0,h+.17,e/2-.04)),P.push(Si(i*.9,.035,.22,0,h+.03,e/2-.12)),P.push(Si(i*.7,.12,.2,0,h+.1,-e/2+.08));for(let Q of[-1,1]){P.push(Si(.06,.08,u-.95,Q*(m*.955),h+.05,0));let it=o-.05;z.push(Cm(.2,.09,.12,Q*(M(it)+.07),_(it)+.1,g(it))),P.push(Si(.1,.025,.05,Q*(M(it)+0),_(it)+.07,g(it))),P.push(Si(.02,.1,.42,Q*(M(.36)*.99+.002),h+.3,g(.36)));let vt=new Ke(.048,.052,.14,18,1,!0);vt.rotateX(Math.PI/2).translate(Q*.36,h+.12,-e/2-.02),B.push(vt);let nt=new Fn(.044,16);nt.rotateY(Math.PI).translate(Q*.36,h+.12,-e/2+.03),P.push(nt);let bt=.925,ee=Cm(.36,.06,.2,Q*(M(bt)-.3),_(bt)-.005,g(bt));G.push(ee),G.push(Si(.3,.018,.04,Q*(M(.97)-.32),_(.97)-.07,g(.985),0,Q*.12,0))}F.push(Si(i*.78,.045,.05,0,j-.07,-e/2+.005));for(let Q of[-1,1])F.push(Si(.26,.07,.05,Q*(m*.66),j-.08,-e/2+.01));if(d==="wing"||d==="bigwing"){let Q=d==="bigwing",it=j+(Q?.36:.24);P.push(Si(i*(Q?.96:.86),.035,Q?.36:.28,0,it,-e/2+.3,-.08,0,0));for(let vt of[-1,1])P.push(Si(.035,it-j+.04,.12,vt*i*.3,(it+j)/2,-e/2+.3)),P.push(Si(.02,.14,Q?.42:.32,vt*i*(Q?.48:.43),it+.02,-e/2+.3))}else d==="duck"?z.push(Si(i*.84,.05,.24,0,j+.035,-e/2+.13,.3,0,0)):d==="lip"&&P.push(Si(i*.8,.02,.12,0,j+.03,-e/2+.07,.25,0,0));let _t=$M(f,t),Rt=new we(.06,.16,.12),q={paint:yn(z,!1),glass:I,trim:yn(P,!1),chrome:yn(B,!1),head:yn(G,!1),tail:yn(F,!1),wheel:_t,caliper:Rt,wheelPositions:W,dims:{L:e,W:i,H:n,wheelR:f}};for(let Q of[...z,...P,...B,...G,...F])Q.dispose();return q}function $M(s,t){let e=[],i=[],n=[],r=(y,b,T)=>{let x=y.attributes.position.count;e.push(y),i.push(new Float32Array(x).fill(b));let S=new Float32Array(x*3);for(let A=0;A<x;A++)S.set(T,A*3);n.push(S)},a=[],l=s*.7,c=[[l,-.255/2],[s-.035,-.255/2],[s-.008,-.255/2+.03],[s,-.255/2+.06],[s,.255/2-.06],[s-.008,.255/2-.03],[s-.035,.255/2],[l,.255/2]];for(let[y,b]of c)a.push(new Mt(y,b));let h=new Co(a,40);h.rotateZ(Math.PI/2),r(h,0,[.03,.032,.035]);let u=new Fn(l*.98,40);u.rotateY(Math.PI/2).translate(.255/2-.035,0,0),r(u,.6,t.map(y=>y*.35));let f=new Ke(l,l,.255-.04,40,1,!0);f.rotateZ(Math.PI/2),r(f,1,t.map(y=>y*.7));for(let y=0;y<10;y++){let b=y/10*Math.PI*2+y%2*.12,T=new we(.035,l*.92,.045);T.translate(0,l*.46,0).rotateX(b).translate(.255/2-.02,0,0),r(T,1,t)}let d=new Ke(.07,.08,.05,20);d.rotateZ(Math.PI/2).translate(.255/2-.01,0,0),r(d,1,t);let p=new Ke(l*.82,l*.82,.03,32);p.rotateZ(Math.PI/2).translate(.255/2-.09,0,0),r(p,.9,[.32,.32,.33]);let m=yn(e,!1),g=0;for(let y of i)g+=y.length;let _=new Float32Array(g),v=new Float32Array(g*3),M=0;for(let y=0;y<i.length;y++)_.set(i[y],M),v.set(n[y],M*3),M+=i[y].length;m.setAttribute("aMetal",new te(_,1)),m.setAttribute("color",new te(v,3));for(let y of e)y.dispose();return m}function JM(){let s=new ai({vertexColors:!0,roughness:.5,metalness:.5,side:Ye});return s.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aMetal;
varying float vMetal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMetal = aMetal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vMetal;`).replace("#include <roughnessmap_fragment>","float roughnessFactor = mix(0.9, 0.24, vMetal);").replace("#include <metalnessmap_fragment>","float metalnessFactor = vMetal;")},s.customProgramCacheKey=()=>"hr-wheel",s}function Hu({paint:s="#ffffff",flakes:t=null,caliper:e="#e2482c"}={}){let i=new Rr({color:s,metalness:.55,roughness:.3,clearcoat:1,clearcoatRoughness:.045,envMapIntensity:1.15});return t&&(i.normalMap=t,i.normalScale.set(.12,.12)),{paint:i,glass:new Rr({color:"#070b0e",metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.6}),trim:new ai({color:"#0d0f10",roughness:.5,metalness:.2}),chrome:new ai({color:"#e4e6e8",roughness:.16,metalness:1}),head:new ai({color:"#ffffff",emissive:"#f4f6ff",emissiveIntensity:1.6,roughness:.2}),tail:new ai({color:"#400404",emissive:"#ff1a10",emissiveIntensity:1.4,roughness:.3}),wheel:JM(),caliper:new ai({color:e,roughness:.4,metalness:.3})}}function Gu(s,t){let e=ku(s.shape,{rim:s.rim}),i=Hu({paint:s.paint,flakes:t.flakes,caliper:s.caliper}),n=new Je,r=new Je;n.add(r);for(let a of["paint","glass","trim","chrome","head","tail"]){let l=new Wt(e[a],i[a]);r.add(l)}let o=[];for(let a of e.wheelPositions){let l=new Je;l.position.set(a.x,a.y,a.z);let c=new Wt(e.wheel,i.wheel);a.side<0&&(c.scale.x=-1),l.add(c);let h=new Wt(e.caliper,i.caliper);h.position.set(a.side*.03,.1,a.front?-.16:.16),l.add(h),n.add(l),o.push({pivot:l,spin:c,front:a.front})}return{root:n,body:r,wheels:o,mats:i,geo:e,spec:s}}var Im=["#c9ccc8","#2b2f33","#8b1f1a","#2c4a6b","#d8d3c4","#5a6a55","#b8893a","#40465a","#f0f0ee","#6b2f4f"],Lc=class{constructor({count:t=14,flakes:e}){this.count=t;let i=ku(Pm,{rim:[.62,.64,.66]});this.geo=i;let n=Hu({paint:"#ffffff",flakes:e});n.paint.metalness=.35,n.paint.roughness=.38,this.mats=n,this.group=new Je,this.meshes=[];let r=new rt;for(let o of["paint","glass","trim","chrome","head","tail"]){let a=new Pi(i[o],n[o],t);if(a.frustumCulled=!1,a.instanceMatrix.setUsage(li),o==="paint")for(let l=0;l<t;l++)a.setColorAt(l,r.set(Im[l%Im.length]));this.meshes.push(a),this.group.add(a)}this.paintMesh=this.meshes[0],this.wheels=new Pi(i.wheel,n.wheel,t*4),this.wheels.frustumCulled=!1,this.wheels.instanceMatrix.setUsage(li),this.group.add(this.wheels),this.cars=[];for(let o=0;o<t;o++)this.cars.push({active:!1,s:0,laneX:0,targetLane:0,v:0,hit:!1,passed:!1,spin:0,body:{position:new D,quaternion:new pe},proxy:new ge});this._m=new Ht,this._w=new Ht,this._q=new pe,this._p=new D,this._one=new D(1,1,1),this._mirror=new D(-1,1,1),this._zero=new Ht().makeScale(0,0,0),this._ax=new D(1,0,0)}setColor(t,e){let i=new rt(e);this.paintMesh.setColorAt(t,i),this.paintMesh.instanceColor.needsUpdate=!0}render(t){let e=this.geo.wheelPositions;for(let i=0;i<this.count;i++){let n=this.cars[i];if(!n.active){for(let o of this.meshes)o.setMatrixAt(i,this._zero);for(let o=0;o<4;o++)this.wheels.setMatrixAt(i*4+o,this._zero);continue}let r=n.proxy;this._m.compose(r.position,r.quaternion,this._one);for(let o of this.meshes)o.setMatrixAt(i,this._m);n.spin+=n.v*t/this.geo.dims.wheelR;for(let o=0;o<4;o++){let a=e[o];this._q.setFromAxisAngle(this._ax,n.spin),this._w.compose(this._p.set(a.x,a.y,a.z),this._q,a.side<0?this._mirror:this._one),this._w.premultiply(this._m),this.wheels.setMatrixAt(i*4+o,this._w)}}for(let i of this.meshes)i.instanceMatrix.needsUpdate=!0;this.wheels.instanceMatrix.needsUpdate=!0}};function Zn(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function km(s,t){s.prototype=Object.create(t.prototype),s.prototype.constructor=s,s.__proto__=t}var wi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},na={duration:.5,overwrite:!1,delay:0},rf,ti,_e,$i=1e8,oe=1/$i,Ju=Math.PI*2,KM=Ju/4,QM=0,Hm=Math.sqrt,jM=Math.cos,tS=Math.sin,ke=function(t){return typeof t=="string"},Te=function(t){return typeof t=="function"},Jn=function(t){return typeof t=="number"},Wc=function(t){return typeof t>"u"},bn=function(t){return typeof t=="object"},Ei=function(t){return t!==!1},of=function(){return typeof window<"u"},Dc=function(t){return Te(t)||ke(t)},Gm=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},ui=Array.isArray,eS=/random\([^)]+\)/g,iS=/,\s*/g,Lm=/(?:-?\.?\d|\.)+/gi,af=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Vu=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,lf=/[+-]=-?[.\d]+/,nS=/[^,'"\[\]\s]+/gi,sS=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Se,Mn,Ku,cf,Ui={},Oc={},Vm,Wm=function(t){return(Oc=Zr(t,Ui))&&fi},Xc=function(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")},sa=function(t,e){return!e&&console.warn(t)},Xm=function(t,e){return t&&(Ui[t]=e)&&Oc&&(Oc[t]=e)||Ui},ra=function(){return 0},rS={suppressEvents:!0,isStart:!0,kill:!1},Nc={suppressEvents:!0,kill:!1},oS={suppressEvents:!0},hf={},Ss=[],Qu={},qm,bi={},Wu={},Dm=30,Uc=[],uf="",ff=function(t){var e=t[0],i,n;if(bn(e)||Te(e)||(t=[t]),!(i=(e._gsap||{}).harness)){for(n=Uc.length;n--&&!Uc[n].targetTest(e););i=Uc[n]}for(n=t.length;n--;)t[n]&&(t[n]._gsap||(t[n]._gsap=new gf(t[n],i)))||t.splice(n,1);return t},bs=function(t){return t._gsap||ff(Ji(t))[0]._gsap},df=function(t,e,i){return(i=t[e])&&Te(i)?t[e]():Wc(i)&&t.getAttribute&&t.getAttribute(e)||i},gi=function(t,e){return(t=t.split(",")).forEach(e)||t},Ee=function(t){return Math.round(t*1e5)/1e5||0},Me=function(t){return Math.round(t*1e7)/1e7||0},Qs=function(t,e){var i=e.charAt(0),n=parseFloat(e.substr(2));return t=parseFloat(t),i==="+"?t+n:i==="-"?t-n:i==="*"?t*n:t/n},aS=function(t,e){for(var i=e.length,n=0;t.indexOf(e[n])<0&&++n<i;);return n<i},Bc=function(){var t=Ss.length,e=Ss.slice(0),i,n;for(Qu={},Ss.length=0,i=0;i<t;i++)n=e[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},pf=function(t){return!!(t._initted||t._startAt||t.add)},Ym=function(t,e,i,n){Ss.length&&!ti&&Bc(),t.render(e,i,n||!!(ti&&e<0&&pf(t))),Ss.length&&!ti&&Bc()},Zm=function(t){var e=parseFloat(t);return(e||e===0)&&(t+"").match(nS).length<2?e:ke(t)?t.trim():t},$m=function(t){return t},Fi=function(t,e){for(var i in e)i in t||(t[i]=e[i]);return t},lS=function(t){return function(e,i){for(var n in i)n in e||n==="duration"&&t||n==="ease"||(e[n]=i[n])}},Zr=function(t,e){for(var i in e)t[i]=e[i];return t},Nm=function s(t,e){for(var i in e)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=bn(e[i])?s(t[i]||(t[i]={}),e[i]):e[i]);return t},zc=function(t,e){var i={},n;for(n in t)n in e||(i[n]=t[n]);return i},ta=function(t){var e=t.parent||Se,i=t.keyframes?lS(ui(t.keyframes)):Fi;if(Ei(t.inherit))for(;e;)i(t,e.vars.defaults),e=e.parent||e._dp;return t},cS=function(t,e){for(var i=t.length,n=i===e.length;n&&i--&&t[i]===e[i];);return i<0},Jm=function(t,e,i,n,r){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=t[n],a;if(r)for(a=e[r];o&&o[r]>a;)o=o._prev;return o?(e._next=o._next,o._next=e):(e._next=t[i],t[i]=e),e._next?e._next._prev=e:t[n]=e,e._prev=o,e.parent=e._dp=t,e},qc=function(t,e,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var r=e._prev,o=e._next;r?r._next=o:t[i]===e&&(t[i]=o),o?o._prev=r:t[n]===e&&(t[n]=r),e._next=e._prev=e.parent=null},Ts=function(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},Zs=function(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},hS=function(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t},ju=function(t,e,i,n){return t._startAt&&(ti?t._startAt.revert(Nc):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,n))},uS=function s(t){return!t||t._ts&&s(t.parent)},Um=function(t){return t._repeat?$r(t._tTime,t=t.duration()+t._rDelay)*t:0},$r=function(t,e){var i=Math.floor(t=Me(t/e));return t&&i===t?i-1:i},kc=function(t,e){return(t-e._start)*e._ts+(e._ts>=0?0:e._dirty?e.totalDuration():e._tDur)},Yc=function(t){return t._end=Me(t._start+(t._tDur/Math.abs(t._ts||t._rts||oe)||0))},Zc=function(t,e){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=Me(i._time-(t._ts>0?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Yc(t),i._dirty||Zs(i,t)),t},Km=function(t,e){var i;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(i=kc(t.rawTime(),e),(!e._dur||ca(0,e.totalDuration(),i)-e._tTime>oe)&&e.render(i,!0)),Zs(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-oe}},Sn=function(t,e,i,n){return e.parent&&Ts(e),e._start=Me((Jn(i)?i:!i&&Hc(e)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Se?Zi(t,i,e):t._time)+e._delay),e._end=Me(e._start+(e.totalDuration()/Math.abs(e.timeScale())||0)),Jm(t,e,"_first","_last",t._sort?"_start":0),Hc(e)||(t._recent=e),n||Km(t,e),t._ts<0&&Zc(t,t._tTime),t},Qm=function(t,e){return(Ui.ScrollTrigger||Xc("scrollTrigger",e))&&Ui.ScrollTrigger.create(e,t)},jm=function(t,e,i,n,r){if(vf(t,e,r),!t._initted)return 1;if(!i&&t._pt&&!ti&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&qm!==Ti.frame)return Ss.push(t),t._lazy=[r,n],1},fS=function s(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||s(e))},Hc=function(t){var e=t.data;return e==="isFromStart"||e==="isStart"},dS=function(t,e,i,n){var r=t.ratio,o=e<0||!e&&(!t._start&&fS(t)&&!(!t._initted&&Hc(t))||(t._ts<0||t._dp._ts<0)&&!Hc(t))?0:1,a=t._rDelay,l=0,c,h,u;if(a&&t._repeat&&(l=ca(0,t._tDur,e),h=$r(l,a),t._yoyo&&h&1&&(o=1-o),h!==$r(t._tTime,a)&&(r=1-o,t.vars.repeatRefresh&&t._initted&&t.invalidate())),o!==r||ti||n||t._zTime===oe||!e&&t._zTime){if(!t._initted&&jm(t,e,n,i,l))return;for(u=t._zTime,t._zTime=e||(i?oe:0),i||(i=e&&!u),t.ratio=o,t._from&&(o=1-o),t._time=0,t._tTime=l,c=t._pt;c;)c.r(o,c.d),c=c._next;e<0&&ju(t,e,i,!0),t._onUpdate&&!i&&Ni(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&Ni(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===o&&(o&&Ts(t,1),!i&&!ti&&(Ni(t,o?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)},pS=function(t,e,i){var n;if(i>e)for(n=t._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>e)return n;n=n._next}else for(n=t._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<e)return n;n=n._prev}},Jr=function(t,e,i,n){var r=t._repeat,o=Me(e)||0,a=t._tTime/t._tDur;return a&&!n&&(t._time*=o/t._dur),t._dur=o,t._tDur=r?r<0?1e10:Me(o*(r+1)+t._rDelay*r):o,a>0&&!n&&Zc(t,t._tTime=t._tDur*a),t.parent&&Yc(t),i||Zs(t.parent,t),t},Fm=function(t){return t instanceof hi?Zs(t):Jr(t,t._dur)},mS={_start:0,endTime:ra,totalDuration:ra},Zi=function s(t,e,i){var n=t.labels,r=t._recent||mS,o=t.duration()>=$i?r.endTime(!1):t._dur,a,l,c;return ke(e)&&(isNaN(e)||e in n)?(l=e.charAt(0),c=e.substr(-1)==="%",a=e.indexOf("="),l==="<"||l===">"?(a>=0&&(e=e.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(e.substr(1))||0)*(c?(a<0?r:i).totalDuration()/100:1)):a<0?(e in n||(n[e]=o),n[e]):(l=parseFloat(e.charAt(a-1)+e.substr(a+1)),c&&i&&(l=l/100*(ui(i)?i[0]:i).totalDuration()),a>1?s(t,e.substr(0,a-1),i)+l:o+l)):e==null?o:+e},ea=function(t,e,i){var n=Jn(e[1]),r=(n?2:1)+(t<2?0:1),o=e[r],a,l;if(n&&(o.duration=e[1]),o.parent=i,t){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ei(l.vars.inherit)&&l.parent;o.immediateRender=Ei(a.immediateRender),t<2?o.runBackwards=1:o.startAt=e[r-1]}return new Ce(e[0],o,e[r+1])},Es=function(t,e){return t||t===0?e(t):e},ca=function(t,e,i){return i<t?t:i>e?e:i},ei=function(t,e){return!ke(t)||!(e=sS.exec(t))?"":e[1]},gS=function(t,e,i){return Es(i,function(n){return ca(t,e,n)})},tf=[].slice,t0=function(t,e){return t&&bn(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&bn(t[0]))&&!t.nodeType&&t!==Mn},_S=function(t,e,i){return i===void 0&&(i=[]),t.forEach(function(n){var r;return ke(n)&&!e||t0(n,1)?(r=i).push.apply(r,Ji(n)):i.push(n)})||i},Ji=function(t,e,i){return _e&&!e&&_e.selector?_e.selector(t):ke(t)&&!i&&(Ku||!Kr())?tf.call((e||cf).querySelectorAll(t),0):ui(t)?_S(t,i):t0(t)?tf.call(t,0):t?[t]:[]},ef=function(t){return t=Ji(t)[0]||sa("Invalid scope")||{},function(e){var i=t.current||t.nativeElement||t;return Ji(e,i.querySelectorAll?i:i===t?sa("Invalid scope")||cf.createElement("div"):t)}},e0=function(t){return t.sort(function(){return .5-Math.random()})},i0=function(t){if(Te(t))return t;var e=bn(t)?t:{each:t},i=$s(e.ease),n=e.from||0,r=parseFloat(e.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=e.axis,h=n,u=n;return ke(n)?h=u={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],u=n[1]),function(f,d,p){var m=(p||e).length,g=o[m],_,v,M,y,b,T,x,S,A;if(!g){if(A=e.grid==="auto"?0:(e.grid||[1,$i])[1],!A){for(x=-$i;x<(x=p[A++].getBoundingClientRect().left)&&A<m;);A<m&&A--}for(g=o[m]=[],_=l?Math.min(A,m)*h-.5:n%A,v=A===$i?0:l?m*u/A-.5:n/A|0,x=0,S=$i,T=0;T<m;T++)M=T%A-_,y=v-(T/A|0),g[T]=b=c?Math.abs(c==="y"?y:M):Hm(M*M+y*y),b>x&&(x=b),b<S&&(S=b);n==="random"&&e0(g),g.max=x-S,g.min=S,g.v=m=(parseFloat(e.amount)||parseFloat(e.each)*(A>m?m-1:c?c==="y"?m/A:A:Math.max(A,m/A))||0)*(n==="edges"?-1:1),g.b=m<0?r-m:r,g.u=ei(e.amount||e.each)||0,i=i&&m<0?PS(i):i}return m=(g[f]-g.min)/g.max||0,Me(g.b+(i?i(m):m)*g.v)+g.u}},nf=function(t){var e=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var n=Me(Math.round(parseFloat(i)/t)*t*e);return(n-n%1)/e+(Jn(i)?0:ei(i))}},n0=function(t,e){var i=ui(t),n,r;return!i&&bn(t)&&(n=i=t.radius||$i,t.values?(t=Ji(t.values),(r=!Jn(t[0]))&&(n*=n)):t=nf(t.increment)),Es(e,i?Te(t)?function(o){return r=t(o),Math.abs(r-o)<=n?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=$i,h=0,u=t.length,f,d;u--;)r?(f=t[u].x-a,d=t[u].y-l,f=f*f+d*d):f=Math.abs(t[u]-a),f<c&&(c=f,h=u);return h=!n||c<=n?t[h]:o,r||h===o||Jn(o)?h:h+ei(o)}:nf(t))},s0=function(t,e,i,n){return Es(ui(t)?!e:i===!0?!!(i=0):!n,function(){return ui(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(e-t+i*.99))/i)*i*n)/n})},xS=function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];return function(n){return e.reduce(function(r,o){return o(r)},n)}},vS=function(t,e){return function(i){return t(parseFloat(i))+(e||ei(i))}},yS=function(t,e,i){return o0(t,e,0,1,i)},r0=function(t,e,i){return Es(i,function(n){return t[~~e(n)]})},MS=function s(t,e,i){var n=e-t;return ui(t)?r0(t,s(0,t.length),e):Es(i,function(r){return(n+(r-t)%n)%n+t})},SS=function s(t,e,i){var n=e-t,r=n*2;return ui(t)?r0(t,s(0,t.length-1),e):Es(i,function(o){return o=(r+(o-t)%r)%r||0,t+(o>n?r-o:o)})},Qr=function(t){return t.replace(eS,function(e){var i=e.indexOf("[")+1,n=e.substring(i||7,i?e.indexOf("]"):e.length-1).split(iS);return s0(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},o0=function(t,e,i,n,r){var o=e-t,a=n-i;return Es(r,function(l){return i+((l-t)/o*a||0)})},bS=function s(t,e,i,n){var r=isNaN(t+e)?0:function(d){return(1-d)*t+d*e};if(!r){var o=ke(t),a={},l,c,h,u,f;if(i===!0&&(n=1)&&(i=null),o)t={p:t},e={p:e};else if(ui(t)&&!ui(e)){for(h=[],u=t.length,f=u-2,c=1;c<u;c++)h.push(s(t[c-1],t[c]));u--,r=function(p){p*=u;var m=Math.min(f,~~p);return h[m](p-m)},i=e}else n||(t=Zr(ui(t)?[]:{},t));if(!h){for(l in e)_f.call(a,t,l,"get",e[l]);r=function(p){return Sf(p,a)||(o?t.p:t)}}}return Es(i,r)},Om=function(t,e,i){var n=t.labels,r=$i,o,a,l;for(o in n)a=n[o]-e,a<0==!!i&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Ni=function(t,e,i){var n=t.vars,r=n[e],o=_e,a=t._ctx,l,c,h;if(r)return l=n[e+"Params"],c=n.callbackScope||t,i&&Ss.length&&Bc(),a&&(_e=a),h=l?r.apply(c,l):r.call(c),_e=o,h},Qo=function(t){return Ts(t),t.scrollTrigger&&t.scrollTrigger.kill(!!ti),t.progress()<1&&Ni(t,"onInterrupt"),t},Yr,a0=[],l0=function(t){if(t)if(t=!t.name&&t.default||t,of()||t.headless){var e=t.name,i=Te(t),n=e&&!i&&t.init?function(){this._props=[]}:t,r={init:ra,render:Sf,add:_f,kill:kS,modifier:zS,rawVars:0},o={targetTest:0,get:0,getSetter:$c,aliases:{},register:0};if(Kr(),t!==n){if(bi[e])return;Fi(n,Fi(zc(t,r),o)),Zr(n.prototype,Zr(r,zc(t,o))),bi[n.prop=e]=n,t.targetTest&&(Uc.push(n),hf[e]=1),e=(e==="css"?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}Xm(e,n),t.register&&t.register(fi,n,_i)}else a0.push(t)},ce=255,jo={aqua:[0,ce,ce],lime:[0,ce,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ce],navy:[0,0,128],white:[ce,ce,ce],olive:[128,128,0],yellow:[ce,ce,0],orange:[ce,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ce,0,0],pink:[ce,192,203],cyan:[0,ce,ce],transparent:[ce,ce,ce,0]},Xu=function(t,e,i){return t+=t<0?1:t>1?-1:0,(t*6<1?e+(i-e)*t*6:t<.5?i:t*3<2?e+(i-e)*(2/3-t)*6:e)*ce+.5|0},c0=function(t,e,i){var n=t?Jn(t)?[t>>16,t>>8&ce,t&ce]:0:jo.black,r,o,a,l,c,h,u,f,d,p;if(!n){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),jo[t])n=jo[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),o=t.charAt(2),a=t.charAt(3),t="#"+r+r+o+o+a+a+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return n=parseInt(t.substr(1,6),16),[n>>16,n>>8&ce,n&ce,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),n=[t>>16,t>>8&ce,t&ce]}else if(t.substr(0,3)==="hsl"){if(n=p=t.match(Lm),!e)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,n.length>3&&(n[3]*=1),n[0]=Xu(l+1/3,r,o),n[1]=Xu(l,r,o),n[2]=Xu(l-1/3,r,o);else if(~t.indexOf("="))return n=t.match(af),i&&n.length<4&&(n[3]=1),n}else n=t.match(Lm)||jo.transparent;n=n.map(Number)}return e&&!p&&(r=n[0]/ce,o=n[1]/ce,a=n[2]/ce,u=Math.max(r,o,a),f=Math.min(r,o,a),h=(u+f)/2,u===f?l=c=0:(d=u-f,c=h>.5?d/(2-u-f):d/(u+f),l=u===r?(o-a)/d+(o<a?6:0):u===o?(a-r)/d+2:(r-o)/d+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},h0=function(t){var e=[],i=[],n=-1;return t.split($n).forEach(function(r){var o=r.match(Ks)||[];e.push.apply(e,o),i.push(n+=o.length+1)}),e.c=i,e},Bm=function(t,e,i){var n="",r=(t+n).match($n),o=e?"hsla(":"rgba(",a=0,l,c,h,u;if(!r)return t;if(r=r.map(function(f){return(f=c0(f,e,1))&&o+(e?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=h0(t),l=i.c,l.join(n)!==h.c.join(n)))for(c=t.replace($n,"1").split(Ks),u=c.length-1;a<u;a++)n+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:i).shift());if(!c)for(c=t.split($n),u=c.length-1;a<u;a++)n+=c[a]+r[a];return n+c[u]},$n=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in jo)s+="|"+t+"\\b";return new RegExp(s+")","gi")})(),TS=/hsl[a]?\(/,mf=function(t){var e=t.join(" "),i;if($n.lastIndex=0,$n.test(e))return i=TS.test(e),t[1]=Bm(t[1],i),t[0]=Bm(t[0],i,h0(t[1])),!0},oa,Ti=(function(){var s=Date.now,t=500,e=33,i=s(),n=i,r=1e3/240,o=r,a=[],l,c,h,u,f,d,p=function m(g){var _=s()-n,v=g===!0,M,y,b,T;if((_>t||_<0)&&(i+=_-e),n+=_,b=n-i,M=b-o,(M>0||v)&&(T=++u.frame,f=b-u.time*1e3,u.time=b=b/1e3,o+=M+(M>=r?0:r-M),y=1),v||(l=c(m)),y)for(d=0;d<a.length;d++)a[d](b,f,T,g)};return u={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(g){return f/(1e3/(g||60))},wake:function(){Vm&&(!Ku&&of()&&(Mn=Ku=window,cf=Mn.document||{},Ui.gsap=fi,(Mn.gsapVersions||(Mn.gsapVersions=[])).push(fi.version),Wm(Oc||Mn.GreenSockGlobals||!Mn.gsap&&Mn||{}),a0.forEach(l0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&u.sleep(),c=h||function(g){return setTimeout(g,o-u.time*1e3+1|0)},oa=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),oa=0,c=ra},lagSmoothing:function(g,_){t=g||1/0,e=Math.min(_||33,t)},fps:function(g){r=1e3/(g||240),o=u.time*1e3+r},add:function(g,_,v){var M=_?function(y,b,T,x){g(y,b,T,x),u.remove(M)}:g;return u.remove(g),a[v?"unshift":"push"](M),Kr(),M},remove:function(g,_){~(_=a.indexOf(g))&&a.splice(_,1)&&d>=_&&d--},_listeners:a},u})(),Kr=function(){return!oa&&Ti.wake()},Kt={},ES=/^[\d.\-M][\d.\-,\s]/,wS=/["']/g,AS=function(t){for(var e={},i=t.substr(1,t.length-3).split(":"),n=i[0],r=1,o=i.length,a,l,c;r<o;r++)l=i[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),e[n]=isNaN(c)?c.replace(wS,"").trim():+c,n=l.substr(a+1).trim();return e},RS=function(t){var e=t.indexOf("(")+1,i=t.indexOf(")"),n=t.indexOf("(",e);return t.substring(e,~n&&n<i?t.indexOf(")",i+1):i)},CS=function(t){var e=(t+"").split("("),i=Kt[e[0]];return i&&e.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[AS(e[1])]:RS(t).split(",").map(Zm)):Kt._CE&&ES.test(t)?Kt._CE("",t):i},PS=function(t){return function(e){return 1-t(1-e)}},$s=function(t,e){return t&&(Te(t)?t:Kt[t]||CS(t))||e},js=function(t,e,i,n){i===void 0&&(i=function(l){return 1-e(1-l)}),n===void 0&&(n=function(l){return l<.5?e(l*2)/2:1-e((1-l)*2)/2});var r={easeIn:e,easeOut:i,easeInOut:n},o;return gi(t,function(a){Kt[a]=Ui[a]=r,Kt[o=a.toLowerCase()]=i;for(var l in r)Kt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Kt[a+"."+l]=r[l]}),r},u0=function(t){return function(e){return e<.5?(1-t(1-e*2))/2:.5+t((e-.5)*2)/2}},qu=function s(t,e,i){var n=e>=1?e:1,r=(i||(t?.3:.45))/(e<1?e:1),o=r/Ju*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*tS((h-o)*r)+1},l=t==="out"?a:t==="in"?function(c){return 1-a(1-c)}:u0(a);return r=Ju/r,l.config=function(c,h){return s(t,c,h)},l},Yu=function s(t,e){e===void 0&&(e=1.70158);var i=function(o){return o?--o*o*((e+1)*o+e)+1:0},n=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:u0(i);return n.config=function(r){return s(t,r)},n};gi("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,t){var e=t<5?t+1:t;js(s+",Power"+(e-1),t?function(i){return Math.pow(i,e)}:function(i){return i},function(i){return 1-Math.pow(1-i,e)},function(i){return i<.5?Math.pow(i*2,e)/2:1-Math.pow((1-i)*2,e)/2})});Kt.Linear.easeNone=Kt.none=Kt.Linear.easeIn;js("Elastic",qu("in"),qu("out"),qu());(function(s,t){var e=1/t,i=2*e,n=2.5*e,r=function(a){return a<e?s*a*a:a<i?s*Math.pow(a-1.5/t,2)+.75:a<n?s*(a-=2.25/t)*a+.9375:s*Math.pow(a-2.625/t,2)+.984375};js("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);js("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});js("Circ",function(s){return-(Hm(1-s*s)-1)});js("Sine",function(s){return s===1?1:-jM(s*KM)+1});js("Back",Yu("in"),Yu("out"),Yu());Kt.SteppedEase=Kt.steps=Ui.SteppedEase={config:function(t,e){t===void 0&&(t=1);var i=1/t,n=t+(e?0:1),r=e?1:0,o=1-oe;return function(a){return((n*ca(0,o,a)|0)+r)*i}}};na.ease=Kt["quad.out"];gi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return uf+=s+","+s+"Params,"});var gf=function(t,e){this.id=QM++,t._gsap=this,this.target=t,this.harness=e,this.get=e?e.get:df,this.set=e?e.getSetter:$c},aa=(function(){function s(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,Jr(this,+e.duration,1,1),this.data=e.data,_e&&(this._ctx=_e,_e.data.push(this)),oa||Ti.wake()}var t=s.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,Jr(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,n){if(Kr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Zc(this,i),!r._dp||r.parent||Km(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&Sn(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===oe||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Ym(this,i,n)),this},t.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+Um(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},t.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+Um(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,n){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,n):this._repeat?$r(this._tTime,r)+1:1},t.timeScale=function(i,n){if(!arguments.length)return this._rts===-oe?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?kc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-oe?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ca(-Math.abs(this._delay),a,r),n!==!1),Yc(this),hS(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Kr(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==oe,o;if(r)for(this._tTime-=oe,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+oe){r=!1;break}o=o._next}this.totalTime(n,r)}return this},t.startTime=function(i){if(arguments.length){this._start=Me(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&Sn(n,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(Ei(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?kc(n.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=oS);var n=ti;return ti=i,pf(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),ti=n,this},t.globalTime=function(i){for(var n=this,r=arguments.length?i:n.rawTime();n;)r=n._start+r/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Fm(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Fm(this),n?this.time(n):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,n){return this.totalTime(Zi(this,i),Ei(n))},t.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,Ei(n)),this._dur||(this._zTime=-oe),this},t.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},t.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},t.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-oe:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-oe,this},t.isActive=function(){var i=this.parent||this._dp,n=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=n&&r<this.endTime(!0)-oe)},t.eventCallback=function(i,n,r){var o=this.vars;return arguments.length>1?(n?(o[i]=n,r&&(o[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},t.then=function(i){var n=this,r=n._prom;return new Promise(function(o){var a=Te(i)?i:$m,l=function(){var h=n.then;n.then=null,r&&r(),Te(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},t.kill=function(){Qo(this)},s})();Fi(aa.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-oe,_prom:0,_ps:!1,_rts:1});var hi=(function(s){km(t,s);function t(i,n){var r;return i===void 0&&(i={}),r=s.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=Ei(i.sortChildren),Se&&Sn(i.parent||Se,Zn(r),n),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&Qm(Zn(r),i.scrollTrigger),r}var e=t.prototype;return e.to=function(n,r,o){return ea(0,arguments,this),this},e.from=function(n,r,o){return ea(1,arguments,this),this},e.fromTo=function(n,r,o,a){return ea(2,arguments,this),this},e.set=function(n,r,o){return r.duration=0,r.parent=this,ta(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ce(n,r,Zi(this,o),1),this},e.call=function(n,r,o){return Sn(this,Ce.delayedCall(0,n,r),o)},e.staggerTo=function(n,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new Ce(n,o,Zi(this,l)),this},e.staggerFrom=function(n,r,o,a,l,c,h){return o.runBackwards=1,ta(o).immediateRender=Ei(o.immediateRender),this.staggerTo(n,r,o,a,l,c,h)},e.staggerFromTo=function(n,r,o,a,l,c,h,u){return a.startAt=o,ta(a).immediateRender=Ei(a.immediateRender),this.staggerTo(n,r,a,l,c,h,u)},e.render=function(n,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Me(n),u=this._zTime<0!=n<0&&(this._initted||!c),f,d,p,m,g,_,v,M,y,b,T,x;if(this!==Se&&h>l&&n>=0&&(h=l),h!==this._tTime||o||u){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,y=this._start,M=this._ts,_=!M,u&&(c||(a=this._zTime),(n||!r)&&(this._zTime=n)),this._repeat){if(T=this._yoyo,g=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(g*100+n,r,o);if(f=Me(h%g),h===l?(m=this._repeat,f=c):(b=Me(h/g),m=~~b,m&&m===b&&(f=c,m--),f>c&&(f=c)),b=$r(this._tTime,g),!a&&this._tTime&&b!==m&&this._tTime-b*g-this._dur<=0&&(b=m),T&&m&1&&(f=c-f,x=1),m!==b&&!this._lock){var S=T&&b&1,A=S===(T&&m&1);if(m<b&&(S=!S),a=S?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Me(m*g)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Ni(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=m),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,a=S?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=pS(this,Me(a),Me(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!r&&!b&&(Ni(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(d=this._first;d;){if(p=d._next,(d._act||f>=d._start)&&d._ts&&v!==d){if(d.parent!==this)return this.render(n,r,o);if(d.render(d._ts>0?(f-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(f-d._start)*d._ts,r,o),f!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=-oe);break}}d=p}else{d=this._last;for(var R=n<0?n:f;d;){if(p=d._prev,(d._act||R<=d._end)&&d._ts&&v!==d){if(d.parent!==this)return this.render(n,r,o);if(d.render(d._ts>0?(R-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(R-d._start)*d._ts,r,o||ti&&pf(d)),f!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=R?-oe:oe);break}}d=p}}if(v&&!r&&(this.pause(),v.render(f>=a?0:-oe)._zTime=f>=a?1:-1,this._ts))return this._start=y,Yc(this),this.render(n,r,o);this._onUpdate&&!r&&Ni(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&Ts(this,1),!r&&!(n<0&&!a)&&(h||a||!l)&&(Ni(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},e.add=function(n,r){var o=this;if(Jn(r)||(r=Zi(this,r,n)),!(n instanceof aa)){if(ui(n))return n.forEach(function(a){return o.add(a,r)}),this;if(ke(n))return this.addLabel(n,r);if(Te(n))n=Ce.delayedCall(0,n);else return this}return this!==n?Sn(this,n,r):this},e.getChildren=function(n,r,o,a){n===void 0&&(n=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-$i);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Ce?r&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},e.getById=function(n){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===n)return r[o]},e.remove=function(n){return ke(n)?this.removeLabel(n):Te(n)?this.killTweensOf(n):(n.parent===this&&qc(this,n),n===this._recent&&(this._recent=this._last),Zs(this))},e.totalTime=function(n,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Me(Ti.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),s.prototype.totalTime.call(this,n,r),this._forcing=0,this):this._tTime},e.addLabel=function(n,r){return this.labels[n]=Zi(this,r),this},e.removeLabel=function(n){return delete this.labels[n],this},e.addPause=function(n,r,o){var a=Ce.delayedCall(0,r||ra,o);return a.data="isPause",this._hasPause=1,Sn(this,a,Zi(this,n))},e.removePause=function(n){var r=this._first;for(n=Zi(this,n);r;)r._start===n&&r.data==="isPause"&&Ts(r),r=r._next},e.killTweensOf=function(n,r,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)Ms!==a[l]&&a[l].kill(n,r);return this},e.getTweensOf=function(n,r){for(var o=[],a=Ji(n),l=this._first,c=Jn(r),h;l;)l instanceof Ce?aS(l._targets,a)&&(c?(!Ms||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},e.tweenTo=function(n,r){r=r||{};var o=this,a=Zi(o,n),l=r,c=l.startAt,h=l.onStart,u=l.onStartParams,f=l.immediateRender,d,p=Ce.to(o,Fi({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||oe,onStart:function(){if(o.pause(),!d){var g=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==g&&Jr(p,g,0,1).render(p._time,!0,!0),d=1}h&&h.apply(p,u||[])}},r));return f?p.render(0):p},e.tweenFromTo=function(n,r,o){return this.tweenTo(r,Fi({startAt:{time:Zi(this,n)}},o))},e.recent=function(){return this._recent},e.nextLabel=function(n){return n===void 0&&(n=this._time),Om(this,Zi(this,n))},e.previousLabel=function(n){return n===void 0&&(n=this._time),Om(this,Zi(this,n),1)},e.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+oe)},e.shiftChildren=function(n,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Me(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=n);return Zs(this)},e.invalidate=function(n){var r=this._first;for(this._lock=0;r;)r.invalidate(n),r=r._next;return s.prototype.invalidate.call(this,n)},e.clear=function(n){n===void 0&&(n=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),Zs(this)},e.totalDuration=function(n){var r=0,o=this,a=o._last,l=$i,c,h,u;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(u=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Sn(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!u&&!o._dp||u&&u.smoothChildTiming)&&(o._start+=Me(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Jr(o,o===Se&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},t.updateRoot=function(n){if(Se._ts&&(Ym(Se,kc(n,Se)),qm=Ti.frame),Ti.frame>=Dm){Dm+=wi.autoSleep||120;var r=Se._first;if((!r||!r._ts)&&wi.autoSleep&&Ti._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||Ti.sleep()}}},t})(aa);Fi(hi.prototype,{_lock:0,_hasPause:0,_forcing:0});var IS=function(t,e,i,n,r,o,a){var l=new _i(this._pt,t,e,0,1,Mf,null,r),c=0,h=0,u,f,d,p,m,g,_,v;for(l.b=i,l.e=n,i+="",n+="",(_=~n.indexOf("random("))&&(n=Qr(n)),o&&(v=[i,n],o(v,t,e),i=v[0],n=v[1]),f=i.match(Vu)||[];u=Vu.exec(n);)p=u[0],m=n.substring(c,u.index),d?d=(d+1)%5:m.substr(-5)==="rgba("&&(d=1),p!==f[h++]&&(g=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:m||h===1?m:",",s:g,c:p.charAt(1)==="="?Qs(g,p)-g:parseFloat(p)-g,m:d&&d<4?Math.round:0},c=Vu.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(lf.test(n)||_)&&(l.e=0),this._pt=l,l},_f=function(t,e,i,n,r,o,a,l,c,h){Te(n)&&(n=n(r||0,t,o));var u=t[e],f=i!=="get"?i:Te(u)?c?t[e.indexOf("set")||!Te(t["get"+e.substr(3)])?e:"get"+e.substr(3)](c):t[e]():u,d=Te(u)?c?FS:d0:yf,p;if(ke(n)&&(~n.indexOf("random(")&&(n=Qr(n)),n.charAt(1)==="="&&(p=Qs(f,n)+(ei(f)||0),(p||p===0)&&(n=p))),!h||f!==n||sf)return!isNaN(f*n)&&n!==""?(p=new _i(this._pt,t,e,+f||0,n-(f||0),typeof u=="boolean"?BS:p0,0,d),c&&(p.fp=c),a&&p.modifier(a,this,t),this._pt=p):(!u&&!(e in t)&&Xc(e,n),IS.call(this,t,e,f,n,d,l||wi.stringFilter,c))},LS=function(t,e,i,n,r){if(Te(t)&&(t=ia(t,r,e,i,n)),!bn(t)||t.style&&t.nodeType||ui(t)||Gm(t))return ke(t)?ia(t,r,e,i,n):t;var o={},a;for(a in t)o[a]=ia(t[a],r,e,i,n);return o},xf=function(t,e,i,n,r,o){var a,l,c,h;if(bi[t]&&(a=new bi[t]).init(r,a.rawVars?e[t]:LS(e[t],n,r,o,i),i,n,o)!==!1&&(i._pt=l=new _i(i._pt,r,t,0,1,a.render,a,0,a.priority),i!==Yr))for(c=i._ptLookup[i._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Ms,sf,vf=function s(t,e,i){var n=t.vars,r=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,u=n.yoyoEase,f=n.keyframes,d=n.autoRevert,p=t._dur,m=t._startAt,g=t._targets,_=t.parent,v=_&&_.data==="nested"?_.vars.targets:g,M=t._overwrite==="auto"&&!rf,y=t.timeline,b=n.easeReverse||u,T,x,S,A,R,I,U,z,P,B,G,F,et;if(y&&(!f||!r)&&(r="none"),t._ease=$s(r,na.ease),t._rEase=b&&($s(b)||t._ease),t._from=!y&&!!n.runBackwards,t._from&&(t.ratio=1),!y||f&&!n.stagger){if(z=g[0]?bs(g[0]).harness:0,F=z&&n[z.prop],T=zc(n,hf),m&&(m._zTime<0&&m.progress(1),e<0&&h&&a&&!d?m.render(-1,!0):m.revert(h&&p?Nc:rS),m._lazy=0),o){if(Ts(t._startAt=Ce.set(g,Fi({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!m&&Ei(l),startAt:null,delay:0,onUpdate:c&&function(){return Ni(t,"onUpdate")},stagger:0},o))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ti||!a&&!d)&&t._startAt.revert(Nc),a&&p&&e<=0&&i<=0){e&&(t._zTime=e);return}}else if(h&&p&&!m){if(e&&(a=!1),S=Fi({overwrite:!1,data:"isFromStart",lazy:a&&!m&&Ei(l),immediateRender:a,stagger:0,parent:_},T),F&&(S[z.prop]=F),Ts(t._startAt=Ce.set(g,S)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(ti?t._startAt.revert(Nc):t._startAt.render(-1,!0)),t._zTime=e,!a)s(t._startAt,oe,oe);else if(!e)return}for(t._pt=t._ptCache=0,l=p&&Ei(l)||l&&!p,x=0;x<g.length;x++){if(R=g[x],U=R._gsap||ff(g)[x]._gsap,t._ptLookup[x]=B={},Qu[U.id]&&Ss.length&&Bc(),G=v===g?x:v.indexOf(R),z&&(P=new z).init(R,F||T,t,G,v)!==!1&&(t._pt=A=new _i(t._pt,R,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(W){B[W]=A}),P.priority&&(I=1)),!z||F)for(S in T)bi[S]&&(P=xf(S,T,t,G,R,v))?P.priority&&(I=1):B[S]=A=_f.call(t,R,S,"get",T[S],G,v,0,n.stringFilter);t._op&&t._op[x]&&t.kill(R,t._op[x]),M&&t._pt&&(Ms=t,Se.killTweensOf(R,B,t.globalTime(e)),et=!t.parent,Ms=0),t._pt&&l&&(Qu[U.id]=1)}I&&bf(t),t._onInit&&t._onInit(t)}t._onUpdate=c,t._initted=(!t._op||t._pt)&&!et,f&&e<=0&&y.render($i,!0,!0)},DS=function(t,e,i,n,r,o,a,l){var c=(t._pt&&t._ptCache||(t._ptCache={}))[e],h,u,f,d;if(!c)for(c=t._ptCache[e]=[],f=t._ptLookup,d=t._targets.length;d--;){if(h=f[d][e],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==e&&h.fp!==e;)h=h._next;if(!h)return sf=1,t.vars[e]="+=0",vf(t,a),sf=0,l?sa(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(d=c.length;d--;)u=c[d],h=u._pt||u,h.s=(n||n===0)&&!r?n:h.s+(n||0)+o*h.c,h.c=i-h.s,u.e&&(u.e=Ee(i)+ei(u.e)),u.b&&(u.b=h.s+ei(u.b))},NS=function(t,e){var i=t[0]?bs(t[0]).harness:0,n=i&&i.aliases,r,o,a,l;if(!n)return e;r=Zr({},e);for(o in n)if(o in r)for(l=n[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},US=function(t,e,i,n){var r=e.ease||n||"power1.inOut",o,a;if(ui(e))a=i[t]||(i[t]=[]),e.forEach(function(l,c){return a.push({t:c/(e.length-1)*100,v:l,e:r})});else for(o in e)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(t),v:e[o],e:r})},ia=function(t,e,i,n,r){return Te(t)?t.call(e,i,n,r):ke(t)&&~t.indexOf("random(")?Qr(t):t},Gc=uf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",f0={};gi(Gc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return f0[s]=1});Gc=Gc.split(",");var Ce=(function(s){km(t,s);function t(i,n,r,o){var a;typeof n=="number"&&(r.duration=n,n=r,r=null),a=s.call(this,o?n:ta(n))||this;var l=a.vars,c=l.duration,h=l.delay,u=l.immediateRender,f=l.stagger,d=l.overwrite,p=l.keyframes,m=l.defaults,g=l.scrollTrigger,_=n.parent||Se,v=(ui(i)||Gm(i)?Jn(i[0]):"length"in n)?[i]:Ji(i),M,y,b,T,x,S,A,R;if(a._targets=v.length?ff(v):sa("GSAP target "+i+" not found. https://gsap.com",!wi.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=d,p||f||Dc(c)||Dc(h)){n=a.vars;var I=n.easeReverse||n.yoyoEase;if(M=a.timeline=new hi({data:"nested",defaults:m||{},targets:_&&_.data==="nested"?_.vars.targets:v}),M.kill(),M.parent=M._dp=Zn(a),M._start=0,f||Dc(c)||Dc(h)){if(T=v.length,A=f&&i0(f),bn(f))for(x in f)~Gc.indexOf(x)&&(R||(R={}),R[x]=f[x]);for(y=0;y<T;y++)b=zc(n,f0),b.stagger=0,I&&(b.easeReverse=I),R&&Zr(b,R),S=v[y],b.duration=+ia(c,Zn(a),y,S,v),b.delay=(+ia(h,Zn(a),y,S,v)||0)-a._delay,!f&&T===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),M.to(S,b,A?A(y,S,v):0),M._ease=Kt.none;M.duration()?c=h=0:a.timeline=0}else if(p){ta(Fi(M.vars.defaults,{ease:"none"})),M._ease=$s(p.ease||n.ease||"none");var U=0,z,P,B;if(ui(p))p.forEach(function(G){return M.to(v,G,">")}),M.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||US(x,p[x],b,p.easeEach);for(x in b)for(z=b[x].sort(function(G,F){return G.t-F.t}),U=0,y=0;y<z.length;y++)P=z[y],B={ease:P.e,duration:(P.t-(y?z[y-1].t:0))/100*c},B[x]=P.v,M.to(v,B,U),U+=B.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return d===!0&&!rf&&(Ms=Zn(a),Se.killTweensOf(v),Ms=0),Sn(_,Zn(a),r),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(u||!c&&!p&&a._start===Me(_._time)&&Ei(u)&&uS(Zn(a))&&_.data!=="nested")&&(a._tTime=-oe,a.render(Math.max(0,-h)||0)),g&&Qm(Zn(a),g),a}var e=t.prototype;return e.render=function(n,r,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,u=n>l-oe&&!h?l:n<oe?0:n,f,d,p,m,g,_,v,M;if(!c)dS(this,n,r,o);else if(u!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=u,M=this.timeline,this._repeat){if(m=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(m*100+n,r,o);if(f=Me(u%m),u===l?(p=this._repeat,f=c):(g=Me(u/m),p=~~g,p&&p===g?(f=c,p--):f>c&&(f=c)),_=this._yoyo&&p&1,_&&(f=c-f),g=$r(this._tTime,m),f===a&&!o&&this._initted&&p===g)return this._tTime=u,this;p!==g&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==m&&this._initted&&(this._lock=o=1,this.render(Me(m*p),!0).invalidate()._lock=0)}if(!this._initted){if(jm(this,h?n:f,o,r,u))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==g))return this;if(c!==this._dur)return this.render(n,r,o)}if(this._rEase){var y=f<a;if(y!==this._inv){var b=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(y?-1:1)/b:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=u,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&u&&!r&&!g&&(Ni(this,"onStart"),this._tTime!==u))return this;for(d=this._pt;d;)d.r(v,d.d),d=d._next;M&&M.render(n<0?n:M._dur*M._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!r&&(h&&ju(this,n,r,o),Ni(this,"onUpdate")),this._repeat&&p!==g&&this.vars.onRepeat&&!r&&this.parent&&Ni(this,"onRepeat"),(u===this._tDur||!u)&&this._tTime===u&&(h&&!this._onUpdate&&ju(this,n,!0,!0),(n||!c)&&(u===this._tDur&&this._ts>0||!u&&this._ts<0)&&Ts(this,1),!r&&!(h&&!a)&&(u||a||_)&&(Ni(this,u===l?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom()))}return this},e.targets=function(){return this._targets},e.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),s.prototype.invalidate.call(this,n)},e.resetTo=function(n,r,o,a,l){oa||Ti.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||vf(this,c),h=this._ease(c/this._dur),DS(this,n,r,o,a,h,c,l)?this.resetTo(n,r,o,a,1):(Zc(this,0),this.parent||Jm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function(n,r){if(r===void 0&&(r="all"),!n&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Qo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ti),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,r,Ms&&Ms.vars.overwrite!==!0)._first||Qo(this),this.parent&&o!==this.timeline.totalDuration()&&Jr(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Ji(n):a,c=this._ptLookup,h=this._pt,u,f,d,p,m,g,_;if((!r||r==="all")&&cS(a,l))return r==="all"&&(this._pt=0),Qo(this);for(u=this._op=this._op||[],r!=="all"&&(ke(r)&&(m={},gi(r,function(v){return m[v]=1}),r=m),r=NS(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){f=c[_],r==="all"?(u[_]=r,p=f,d={}):(d=u[_]=u[_]||{},p=r);for(m in p)g=f&&f[m],g&&((!("kill"in g.d)||g.d.kill(m)===!0)&&qc(this,g,"_pt"),delete f[m]),d!=="all"&&(d[m]=1)}return this._initted&&!this._pt&&h&&Qo(this),this},t.to=function(n,r){return new t(n,r,arguments[2])},t.from=function(n,r){return ea(1,arguments)},t.delayedCall=function(n,r,o,a){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},t.fromTo=function(n,r,o){return ea(2,arguments)},t.set=function(n,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(n,r)},t.killTweensOf=function(n,r,o){return Se.killTweensOf(n,r,o)},t})(aa);Fi(Ce.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});gi("staggerTo,staggerFrom,staggerFromTo",function(s){Ce[s]=function(){var t=new hi,e=tf.call(arguments,0);return e.splice(s==="staggerFromTo"?5:4,0,0),t[s].apply(t,e)}});var yf=function(t,e,i){return t[e]=i},d0=function(t,e,i){return t[e](i)},FS=function(t,e,i,n){return t[e](n.fp,i)},OS=function(t,e,i){return t.setAttribute(e,i)},$c=function(t,e){return Te(t[e])?d0:Wc(t[e])&&t.setAttribute?OS:yf},p0=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e6)/1e6,e)},BS=function(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},Mf=function(t,e){var i=e._pt,n="";if(!t&&e.b)n=e.b;else if(t===1&&e.e)n=e.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+n,i=i._next;n+=e.c}e.set(e.t,e.p,n,e)},Sf=function(t,e){for(var i=e._pt;i;)i.r(t,i.d),i=i._next},zS=function(t,e,i,n){for(var r=this._pt,o;r;)o=r._next,r.p===n&&r.modifier(t,e,i),r=o},kS=function(t){for(var e=this._pt,i,n;e;)n=e._next,e.p===t&&!e.op||e.op===t?qc(this,e,"_pt"):e.dep||(i=1),e=n;return!i},HS=function(t,e,i,n){n.mSet(t,e,n.m.call(n.tween,i,n.mt),n)},bf=function(t){for(var e=t._pt,i,n,r,o;e;){for(i=e._next,n=r;n&&n.pr>e.pr;)n=n._next;(e._prev=n?n._prev:o)?e._prev._next=e:r=e,(e._next=n)?n._prev=e:o=e,e=i}t._pt=r},_i=(function(){function s(e,i,n,r,o,a,l,c,h){this.t=i,this.s=r,this.c=o,this.p=n,this.r=a||p0,this.d=l||this,this.set=c||yf,this.pr=h||0,this._next=e,e&&(e._prev=this)}var t=s.prototype;return t.modifier=function(i,n,r){this.mSet=this.mSet||this.set,this.set=HS,this.m=i,this.mt=r,this.tween=n},s})();gi(uf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return hf[s]=1});Ui.TweenMax=Ui.TweenLite=Ce;Ui.TimelineLite=Ui.TimelineMax=hi;Se=new hi({sortChildren:!1,defaults:na,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});wi.stringFilter=mf;var Js=[],Fc={},GS=[],zm=0,VS=0,Zu=function(t){return(Fc[t]||GS).map(function(e){return e()})},la=function(){var t=Date.now(),e=[];t-zm>2&&(Zu("matchMediaInit"),Js.forEach(function(i){var n=i.queries,r=i.conditions,o,a,l,c;for(a in n)o=Mn.matchMedia(n[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(i.revert(),l&&e.push(i))}),Zu("matchMediaRevert"),e.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),zm=t,Zu("matchMedia"))},m0=(function(){function s(e,i){this.selector=i&&ef(i),this.data=[],this._r=[],this.isReverted=!1,this.id=VS++,e&&this.add(e)}var t=s.prototype;return t.add=function(i,n,r){Te(i)&&(r=n,n=i,i=Te);var o=this,a=function(){var c=_e,h=o.selector,u;return c&&c!==o&&c.data.push(o),r&&(o.selector=ef(r)),_e=o,u=n.apply(o,arguments),Te(u)&&o._r.push(u),_e=c,o.selector=h,o.isReverted=!1,u};return o.last=a,i===Te?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},t.ignore=function(i){var n=_e;_e=null,i(this),_e=n},t.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof s?i.push.apply(i,n.getTweens()):n instanceof Ce&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,n){var r=this;if(i?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,u){return u.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=r.data.length;l--;)c=r.data[l],c instanceof hi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Ce)&&c.revert&&c.revert(i);r._r.forEach(function(h){return h(i,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=Js.length;o--;)Js[o].id===this.id&&Js.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(la):a.removeEventListener("change",la)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},s})(),WS=(function(){function s(e){this.contexts=[],this.scope=e,_e&&_e.data.push(this)}var t=s.prototype;return t.add=function(i,n,r){bn(i)||(i={matches:i});var o=new m0(0,r||this.scope),a=o.conditions={},l,c,h;_e&&!o.selector&&(o.selector=_e.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=Mn.matchMedia(i[c]),l&&(Js.indexOf(o)<0&&Js.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(la):l.addEventListener("change",la),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(u){return o.add(null,u)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},s})(),Vc={registerPlugin:function(){for(var t=arguments.length,e=new Array(t),i=0;i<t;i++)e[i]=arguments[i];e.forEach(function(n){return l0(n)})},timeline:function(t){return new hi(t)},getTweensOf:function(t,e){return Se.getTweensOf(t,e)},getProperty:function(t,e,i,n){ke(t)&&(t=Ji(t)[0]);var r=bs(t||{}).get,o=i?$m:Zm;return i==="native"&&(i=""),t&&(e?o((bi[e]&&bi[e].get||r)(t,e,i,n)):function(a,l,c){return o((bi[a]&&bi[a].get||r)(t,a,l,c))})},quickSetter:function(t,e,i){if(t=Ji(t),t.length>1){var n=t.map(function(h){return fi.quickSetter(h,e,i)}),r=n.length;return function(h){for(var u=r;u--;)n[u](h)}}t=t[0]||{};var o=bi[e],a=bs(t),l=a.harness&&(a.harness.aliases||{})[e]||e,c=o?function(h){var u=new o;Yr._pt=0,u.init(t,i?h+i:h,Yr,0,[t]),u.render(1,u),Yr._pt&&Sf(1,Yr)}:a.set(t,l);return o?c:function(h){return c(t,l,i?h+i:h,a,1)}},quickTo:function(t,e,i){var n,r=fi.to(t,Fi((n={},n[e]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return r.resetTo(e,l,c,h)};return o.tween=r,o},isTweening:function(t){return Se.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=$s(t.ease,na.ease)),Nm(na,t||{})},config:function(t){return Nm(wi,t||{})},registerEffect:function(t){var e=t.name,i=t.effect,n=t.plugins,r=t.defaults,o=t.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!bi[a]&&!Ui[a]&&sa(e+" effect requires "+a+" plugin.")}),Wu[e]=function(a,l,c){return i(Ji(a),Fi(l||{},r),c)},o&&(hi.prototype[e]=function(a,l,c){return this.add(Wu[e](a,bn(l)?l:(c=l)&&{},this),c)})},registerEase:function(t,e){Kt[t]=$s(e)},parseEase:function(t,e){return arguments.length?$s(t,e):Kt},getById:function(t){return Se.getById(t)},exportRoot:function(t,e){t===void 0&&(t={});var i=new hi(t),n,r;for(i.smoothChildTiming=Ei(t.smoothChildTiming),Se.remove(i),i._dp=0,i._time=i._tTime=Se._time,n=Se._first;n;)r=n._next,(e||!(!n._dur&&n instanceof Ce&&n.vars.onComplete===n._targets[0]))&&Sn(i,n,n._start-n._delay),n=r;return Sn(Se,i,0),i},context:function(t,e){return t?new m0(t,e):_e},matchMedia:function(t){return new WS(t)},matchMediaRefresh:function(){return Js.forEach(function(t){var e=t.conditions,i,n;for(n in e)e[n]&&(e[n]=!1,i=1);i&&t.revert()})||la()},addEventListener:function(t,e){var i=Fc[t]||(Fc[t]=[]);~i.indexOf(e)||i.push(e)},removeEventListener:function(t,e){var i=Fc[t],n=i&&i.indexOf(e);n>=0&&i.splice(n,1)},utils:{wrap:MS,wrapYoyo:SS,distribute:i0,random:s0,snap:n0,normalize:yS,getUnit:ei,clamp:gS,splitColor:c0,toArray:Ji,selector:ef,mapRange:o0,pipe:xS,unitize:vS,interpolate:bS,shuffle:e0},install:Wm,effects:Wu,ticker:Ti,updateRoot:hi.updateRoot,plugins:bi,globalTimeline:Se,core:{PropTween:_i,globals:Xm,Tween:Ce,Timeline:hi,Animation:aa,getCache:bs,_removeLinkedListItem:qc,reverting:function(){return ti},context:function(t){return t&&_e&&(_e.data.push(t),t._ctx=_e),_e},suppressOverwrites:function(t){return rf=t}}};gi("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Vc[s]=Ce[s]});Ti.add(hi.updateRoot);Yr=Vc.to({},{duration:0});var XS=function(t,e){for(var i=t._pt;i&&i.p!==e&&i.op!==e&&i.fp!==e;)i=i._next;return i},qS=function(t,e){var i=t._targets,n,r,o;for(n in e)for(r=i.length;r--;)o=t._ptLookup[r][n],o&&(o=o.d)&&(o._pt&&(o=XS(o,n)),o&&o.modifier&&o.modifier(e[n],t,i[r],n))},$u=function(t,e){return{name:t,headless:1,rawVars:1,init:function(n,r,o){o._onInit=function(a){var l,c;if(ke(r)&&(l={},gi(r,function(h){return l[h]=1}),r=l),e){l={};for(c in r)l[c]=e(r[c]);r=l}qS(a,r)}}}},fi=Vc.registerPlugin({name:"attr",init:function(t,e,i,n,r){var o,a,l;this.tween=i;for(o in e)l=t.getAttribute(o)||"",a=this.add(t,"setAttribute",(l||0)+"",e[o],n,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(t,e){for(var i=e._pt;i;)ti?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,e){for(var i=e.length;i--;)this.add(t,i,t[i]||0,e[i],0,0,0,0,0,1)}},$u("roundProps",nf),$u("modifiers"),$u("snap",n0))||Vc;Ce.version=hi.version=fi.version="3.15.1";Vm=1;of()&&Kr();var YS=Kt.Power0,ZS=Kt.Power1,$S=Kt.Power2,JS=Kt.Power3,KS=Kt.Power4,QS=Kt.Linear,jS=Kt.Quad,tb=Kt.Cubic,eb=Kt.Quart,ib=Kt.Quint,nb=Kt.Strong,sb=Kt.Elastic,rb=Kt.Back,ob=Kt.SteppedEase,ab=Kt.Bounce,lb=Kt.Sine,cb=Kt.Expo,hb=Kt.Circ;var g0,ws,to,Cf,nr,ub,_0,Pf,fb=function(){return typeof window<"u"},Qn={},ir=180/Math.PI,eo=Math.PI/180,jr=Math.atan2,x0=1e8,If=/([A-Z])/g,db=/(left|right|width|margin|padding|x)/i,pb=/[\s,\(]\S/,Tn={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ef=function(t,e){return e.set(e.t,e.p,Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},mb=function(t,e){return e.set(e.t,e.p,t===1?e.e:Math.round((e.s+e.c*t)*1e4)/1e4+e.u,e)},gb=function(t,e){return e.set(e.t,e.p,t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},_b=function(t,e){return e.set(e.t,e.p,t===1?e.e:t?Math.round((e.s+e.c*t)*1e4)/1e4+e.u:e.b,e)},xb=function(t,e){var i=e.s+e.c*t;e.set(e.t,e.p,~~(i+(i<0?-.5:.5))+e.u,e)},w0=function(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)},A0=function(t,e){return e.set(e.t,e.p,t!==1?e.b:e.e,e)},vb=function(t,e,i){return t.style[e]=i},yb=function(t,e,i){return t.style.setProperty(e,i)},Mb=function(t,e,i){return t._gsap[e]=i},Sb=function(t,e,i){return t._gsap.scaleX=t._gsap.scaleY=i},bb=function(t,e,i,n,r){var o=t._gsap;o.scaleX=o.scaleY=i,o.renderTransform(r,o)},Tb=function(t,e,i,n,r){var o=t._gsap;o[e]=i,o.renderTransform(r,o)},be="transform",Ai=be+"Origin",Eb=function s(t,e){var i=this,n=this.target,r=n.style,o=n._gsap;if(t in Qn&&r){if(this.tfm=this.tfm||{},t!=="transform")t=Tn[t]||t,~t.indexOf(",")?t.split(",").forEach(function(a){return i.tfm[a]=Kn(n,a)}):this.tfm[t]=o.x?o[t]:Kn(n,t),t===Ai&&(this.tfm.zOrigin=o.zOrigin);else return Tn.transform.split(",").forEach(function(a){return s.call(i,a,e)});if(this.props.indexOf(be)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(Ai,e,"")),t=be}(r||e)&&this.props.push(t,e,r[t])},R0=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},wb=function(){var t=this.props,e=this.target,i=e.style,n=e._gsap,r,o;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?e[t[r]](t[r+2]):e[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(If,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),e.setAttribute("data-svg-origin",this.svgo||"")),r=Pf(),(!r||!r.isStart)&&!i[be]&&(R0(i),n.zOrigin&&i[Ai]&&(i[Ai]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},C0=function(t,e){var i={target:t,props:[],revert:wb,save:Eb};return t._gsap||fi.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(n){return i.save(n)}),i},P0,wf=function(t,e){var i=ws.createElementNS?ws.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):ws.createElement(t);return i&&i.style?i:ws.createElement(t)},Oi=function s(t,e,i){var n=getComputedStyle(t);return n[e]||n.getPropertyValue(e.replace(If,"-$1").toLowerCase())||n.getPropertyValue(e)||!i&&s(t,io(e)||e,1)||""},v0="O,Moz,ms,Ms,Webkit".split(","),io=function(t,e,i){var n=e||nr,r=n.style,o=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);o--&&!(v0[o]+t in r););return o<0?null:(o===3?"ms":o>=0?v0[o]:"")+t},Af=function(){fb()&&window.document&&(g0=window,ws=g0.document,to=ws.documentElement,nr=wf("div")||{style:{}},ub=wf("div"),be=io(be),Ai=be+"Origin",nr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",P0=!!io("perspective"),Pf=fi.core.reverting,Cf=1)},y0=function(t){var e=t.ownerSVGElement,i=wf("svg",e&&e.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0),r;n.style.display="block",i.appendChild(n),to.appendChild(i);try{r=n.getBBox()}catch{}return i.removeChild(n),to.removeChild(i),r},M0=function(t,e){for(var i=e.length;i--;)if(t.hasAttribute(e[i]))return t.getAttribute(e[i])},I0=function(t){var e,i;try{e=t.getBBox()}catch{e=y0(t),i=1}return e&&(e.width||e.height)||i||(e=y0(t)),e&&!e.width&&!e.x&&!e.y?{x:+M0(t,["x","cx","x1"])||0,y:+M0(t,["y","cy","y1"])||0,width:0,height:0}:e},L0=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&I0(t))},Rs=function(t,e){if(e){var i=t.style,n;e in Qn&&e!==Ai&&(e=be),i.removeProperty?(n=e.substr(0,2),(n==="ms"||e.substr(0,6)==="webkit")&&(e="-"+e),i.removeProperty(n==="--"?e:e.replace(If,"-$1").toLowerCase())):i.removeAttribute(e)}},As=function(t,e,i,n,r,o){var a=new _i(t._pt,e,i,0,1,o?A0:w0);return t._pt=a,a.b=n,a.e=r,t._props.push(i),a},S0={deg:1,rad:1,turn:1},Ab={grid:1,flex:1},Cs=function s(t,e,i,n){var r=parseFloat(i)||0,o=(i+"").trim().substr((r+"").length)||"px",a=nr.style,l=db.test(e),c=t.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),u=100,f=n==="px",d=n==="%",p,m,g,_;if(n===o||!r||S0[n]||S0[o])return r;if(o!=="px"&&!f&&(r=s(t,e,i,"px")),_=t.getCTM&&L0(t),(d||o==="%")&&(Qn[e]||~e.indexOf("adius")))return p=_?t.getBBox()[l?"width":"height"]:t[h],Ee(d?r/p*u:r/100*p);if(a[l?"width":"height"]=u+(f?o:n),m=n!=="rem"&&~e.indexOf("adius")||n==="em"&&t.appendChild&&!c?t:t.parentNode,_&&(m=(t.ownerSVGElement||{}).parentNode),(!m||m===ws||!m.appendChild)&&(m=ws.body),g=m._gsap,g&&d&&g.width&&l&&g.time===Ti.time&&!g.uncache)return Ee(r/g.width*u);if(d&&(e==="height"||e==="width")){var v=t.style[e];t.style[e]=u+n,p=t[h],v?t.style[e]=v:Rs(t,e)}else(d||o==="%")&&!Ab[Oi(m,"display")]&&(a.position=Oi(t,"position")),m===t&&(a.position="static"),m.appendChild(nr),p=nr[h],m.removeChild(nr),a.position="absolute";return l&&d&&(g=bs(m),g.time=Ti.time,g.width=m[h]),Ee(f?p*r/u:p&&r?u/p*r:0)},Kn=function(t,e,i,n){var r;return Cf||Af(),e in Tn&&e!=="transform"&&(e=Tn[e],~e.indexOf(",")&&(e=e.split(",")[0])),Qn[e]&&e!=="transform"?(r=fa(t,n),r=e!=="transformOrigin"?r[e]:r.svg?r.origin:Kc(Oi(t,Ai))+" "+r.zOrigin+"px"):(r=t.style[e],(!r||r==="auto"||n||~(r+"").indexOf("calc("))&&(r=Jc[e]&&Jc[e](t,e,i)||Oi(t,e)||df(t,e)||(e==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Cs(t,e,r,i)+i:r},Rb=function(t,e,i,n){if(!i||i==="none"){var r=io(e,t,1),o=r&&Oi(t,r,1);o&&o!==i?(e=r,i=o):e==="borderColor"&&(i=Oi(t,"borderTopColor"))}var a=new _i(this._pt,t.style,e,0,1,Mf),l=0,c=0,h,u,f,d,p,m,g,_,v,M,y,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Oi(t,n.substring(4,n.indexOf(")")))),n==="auto"&&(m=t.style[e],t.style[e]=n,n=Oi(t,e)||n,m?t.style[e]=m:Rs(t,e)),h=[i,n],mf(h),i=h[0],n=h[1],f=i.match(Ks)||[],b=n.match(Ks)||[],b.length){for(;u=Ks.exec(n);)g=u[0],v=n.substring(l,u.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),g!==(m=f[c++]||"")&&(d=parseFloat(m)||0,y=m.substr((d+"").length),g.charAt(1)==="="&&(g=Qs(d,g)+y),_=parseFloat(g),M=g.substr((_+"").length),l=Ks.lastIndex-M.length,M||(M=M||wi.units[e]||y,l===n.length&&(n+=M,a.e+=M)),y!==M&&(d=Cs(t,e,m,M)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:d,c:_-d,m:p&&p<4||e==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=e==="display"&&n==="none"?A0:w0;return lf.test(n)&&(a.e=0),this._pt=a,a},b0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Cb=function(t){var e=t.split(" "),i=e[0],n=e[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(t=i,i=n,n=t),e[0]=b0[i]||i,e[1]=b0[n]||n,e.join(" ")},Pb=function(t,e){if(e.tween&&e.tween._time===e.tween._dur){var i=e.t,n=i.style,r=e.u,o=i._gsap,a,l,c;if(r==="all"||r===!0)n.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Qn[a]&&(l=1,a=a==="transformOrigin"?Ai:be),Rs(i,a);l&&(Rs(i,be),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",fa(i,1),o.uncache=1,R0(n)))}},Jc={clearProps:function(t,e,i,n,r){if(r.data!=="isFromStart"){var o=t._pt=new _i(t._pt,e,i,0,0,Pb);return o.u=n,o.pr=-10,o.tween=r,t._props.push(i),1}}},ua=[1,0,0,1,0,0],D0={},N0=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},T0=function(t){var e=Oi(t,be);return N0(e)?ua:e.substr(7).match(af).map(Ee)},Lf=function(t,e){var i=t._gsap||bs(t),n=t.style,r=T0(t),o,a,l,c;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?ua:r):(r===ua&&!t.offsetParent&&t!==to&&!i.svg&&(l=n.display,n.display="block",o=t.parentNode,(!o||!t.offsetParent&&!t.getBoundingClientRect().width)&&(c=1,a=t.nextElementSibling,to.appendChild(t)),r=T0(t),l?n.display=l:Rs(t,"display"),c&&(a?o.insertBefore(t,a):o?o.appendChild(t):to.removeChild(t))),e&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Rf=function(t,e,i,n,r,o){var a=t._gsap,l=r||Lf(t,!0),c=a.xOrigin||0,h=a.yOrigin||0,u=a.xOffset||0,f=a.yOffset||0,d=l[0],p=l[1],m=l[2],g=l[3],_=l[4],v=l[5],M=e.split(" "),y=parseFloat(M[0])||0,b=parseFloat(M[1])||0,T,x,S,A;i?l!==ua&&(x=d*g-p*m)&&(S=y*(g/x)+b*(-m/x)+(m*v-g*_)/x,A=y*(-p/x)+b*(d/x)-(d*v-p*_)/x,y=S,b=A):(T=I0(t),y=T.x+(~M[0].indexOf("%")?y/100*T.width:y),b=T.y+(~(M[1]||M[0]).indexOf("%")?b/100*T.height:b)),n||n!==!1&&a.smooth?(_=y-c,v=b-h,a.xOffset=u+(_*d+v*m)-_,a.yOffset=f+(_*p+v*g)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=b,a.smooth=!!n,a.origin=e,a.originIsAbsolute=!!i,t.style[Ai]="0px 0px",o&&(As(o,a,"xOrigin",c,y),As(o,a,"yOrigin",h,b),As(o,a,"xOffset",u,a.xOffset),As(o,a,"yOffset",f,a.yOffset)),t.setAttribute("data-svg-origin",y+" "+b)},fa=function(t,e){var i=t._gsap||new gf(t);if("x"in i&&!e&&!i.uncache)return i;var n=t.style,r=i.scaleX<0,o="px",a="deg",l=getComputedStyle(t),c=Oi(t,Ai)||"0",h,u,f,d,p,m,g,_,v,M,y,b,T,x,S,A,R,I,U,z,P,B,G,F,et,W,$,j,_t,Rt,q,Q;return h=u=f=m=g=_=v=M=y=0,d=p=1,i.svg=!!(t.getCTM&&L0(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[be]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[be]!=="none"?l[be]:"")),n.scale=n.rotate=n.translate="none"),x=Lf(t,i.svg),i.svg&&(i.uncache?(et=t.getBBox(),c=i.xOrigin-et.x+"px "+(i.yOrigin-et.y)+"px",F=""):F=!e&&t.getAttribute("data-svg-origin"),Rf(t,F||c,!!F||i.originIsAbsolute,i.smooth!==!1,x)),b=i.xOrigin||0,T=i.yOrigin||0,x!==ua&&(I=x[0],U=x[1],z=x[2],P=x[3],h=B=x[4],u=G=x[5],x.length===6?(d=Math.sqrt(I*I+U*U),p=Math.sqrt(P*P+z*z),m=I||U?jr(U,I)*ir:0,v=z||P?jr(z,P)*ir+m:0,v&&(p*=Math.abs(Math.cos(v*eo))),i.svg&&(h-=b-(b*I+T*z),u-=T-(b*U+T*P))):(Q=x[6],Rt=x[7],$=x[8],j=x[9],_t=x[10],q=x[11],h=x[12],u=x[13],f=x[14],S=jr(Q,_t),g=S*ir,S&&(A=Math.cos(-S),R=Math.sin(-S),F=B*A+$*R,et=G*A+j*R,W=Q*A+_t*R,$=B*-R+$*A,j=G*-R+j*A,_t=Q*-R+_t*A,q=Rt*-R+q*A,B=F,G=et,Q=W),S=jr(-z,_t),_=S*ir,S&&(A=Math.cos(-S),R=Math.sin(-S),F=I*A-$*R,et=U*A-j*R,W=z*A-_t*R,q=P*R+q*A,I=F,U=et,z=W),S=jr(U,I),m=S*ir,S&&(A=Math.cos(S),R=Math.sin(S),F=I*A+U*R,et=B*A+G*R,U=U*A-I*R,G=G*A-B*R,I=F,B=et),g&&Math.abs(g)+Math.abs(m)>359.9&&(g=m=0,_=180-_),d=Ee(Math.sqrt(I*I+U*U+z*z)),p=Ee(Math.sqrt(G*G+Q*Q)),S=jr(B,G),v=Math.abs(S)>2e-4?S*ir:0,y=q?1/(q<0?-q:q):0),i.svg&&(F=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!N0(Oi(t,be)),F&&t.setAttribute("transform",F))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(d*=-1,v+=m<=0?180:-180,m+=m<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),e=e||i.uncache,i.x=h-((i.xPercent=h&&(!e&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-h)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+o,i.y=u-((i.yPercent=u&&(!e&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-u)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=Ee(d),i.scaleY=Ee(p),i.rotation=Ee(m)+a,i.rotationX=Ee(g)+a,i.rotationY=Ee(_)+a,i.skewX=v+a,i.skewY=M+a,i.transformPerspective=y+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!e&&i.zOrigin||0)&&(n[Ai]=Kc(c)),i.xOffset=i.yOffset=0,i.force3D=wi.force3D,i.renderTransform=i.svg?Lb:P0?U0:Ib,i.uncache=0,i},Kc=function(t){return(t=t.split(" "))[0]+" "+t[1]},Tf=function(t,e,i){var n=ei(e);return Ee(parseFloat(e)+parseFloat(Cs(t,"x",i+"px",n)))+n},Ib=function(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,U0(t,e)},tr="0deg",ha="0px",er=") ",U0=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,u=i.rotationX,f=i.skewX,d=i.skewY,p=i.scaleX,m=i.scaleY,g=i.transformPerspective,_=i.force3D,v=i.target,M=i.zOrigin,y="",b=_==="auto"&&t&&t!==1||_===!0;if(M&&(u!==tr||h!==tr)){var T=parseFloat(h)*eo,x=Math.sin(T),S=Math.cos(T),A;T=parseFloat(u)*eo,A=Math.cos(T),o=Tf(v,o,x*A*-M),a=Tf(v,a,-Math.sin(T)*-M),l=Tf(v,l,S*A*-M+M)}g!==ha&&(y+="perspective("+g+er),(n||r)&&(y+="translate("+n+"%, "+r+"%) "),(b||o!==ha||a!==ha||l!==ha)&&(y+=l!==ha||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+er),c!==tr&&(y+="rotate("+c+er),h!==tr&&(y+="rotateY("+h+er),u!==tr&&(y+="rotateX("+u+er),(f!==tr||d!==tr)&&(y+="skew("+f+", "+d+er),(p!==1||m!==1)&&(y+="scale("+p+", "+m+er),v.style[be]=y||"translate(0, 0)"},Lb=function(t,e){var i=e||this,n=i.xPercent,r=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,u=i.scaleX,f=i.scaleY,d=i.target,p=i.xOrigin,m=i.yOrigin,g=i.xOffset,_=i.yOffset,v=i.forceCSS,M=parseFloat(o),y=parseFloat(a),b,T,x,S,A;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=eo,c*=eo,b=Math.cos(l)*u,T=Math.sin(l)*u,x=Math.sin(l-c)*-f,S=Math.cos(l-c)*f,c&&(h*=eo,A=Math.tan(c-h),A=Math.sqrt(1+A*A),x*=A,S*=A,h&&(A=Math.tan(h),A=Math.sqrt(1+A*A),b*=A,T*=A)),b=Ee(b),T=Ee(T),x=Ee(x),S=Ee(S)):(b=u,S=f,T=x=0),(M&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(M=Cs(d,"x",o,"px"),y=Cs(d,"y",a,"px")),(p||m||g||_)&&(M=Ee(M+p-(p*b+m*x)+g),y=Ee(y+m-(p*T+m*S)+_)),(n||r)&&(A=d.getBBox(),M=Ee(M+n/100*A.width),y=Ee(y+r/100*A.height)),A="matrix("+b+","+T+","+x+","+S+","+M+","+y+")",d.setAttribute("transform",A),v&&(d.style[be]=A)},Db=function(t,e,i,n,r){var o=360,a=ke(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?ir:1),c=l-n,h=n+c+"deg",u,f;return a&&(u=r.split("_")[1],u==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),u==="cw"&&c<0?c=(c+o*x0)%o-~~(c/o)*o:u==="ccw"&&c>0&&(c=(c-o*x0)%o-~~(c/o)*o)),t._pt=f=new _i(t._pt,e,i,n,c,mb),f.e=h,f.u="deg",t._props.push(i),f},E0=function(t,e){for(var i in e)t[i]=e[i];return t},Nb=function(t,e,i){var n=E0({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,u,f,d,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[be]=e,a=fa(i,1),Rs(i,be),i.setAttribute("transform",c)):(c=getComputedStyle(i)[be],o[be]=e,a=fa(i,1),o[be]=c);for(l in Qn)c=n[l],h=a[l],c!==h&&r.indexOf(l)<0&&(d=ei(c),p=ei(h),u=d!==p?Cs(i,l,c,p):parseFloat(c),f=parseFloat(h),t._pt=new _i(t._pt,a,l,u,f-u,Ef),t._pt.u=p||0,t._props.push(l));E0(a,n)};gi("padding,margin,Width,Radius",function(s,t){var e="Top",i="Right",n="Bottom",r="Left",o=(t<3?[e,i,n,r]:[e+r,e+i,n+i,n+r]).map(function(a){return t<2?s+a:"border"+a+s});Jc[t>1?"border"+s:s]=function(a,l,c,h,u){var f,d;if(arguments.length<4)return f=o.map(function(p){return Kn(a,p,c)}),d=f.join(" "),d.split(f[0]).length===5?f[0]:d;f=(h+"").split(" "),d={},o.forEach(function(p,m){return d[p]=f[m]=f[m]||f[(m-1)/2|0]}),a.init(l,d,u)}});var Df={name:"css",register:Af,targetTest:function(t){return t.style&&t.nodeType},init:function(t,e,i,n,r){var o=this._props,a=t.style,l=i.vars.startAt,c,h,u,f,d,p,m,g,_,v,M,y,b,T,x,S,A;Cf||Af(),this.styles=this.styles||C0(t),S=this.styles.props,this.tween=i;for(m in e)if(m!=="autoRound"&&(h=e[m],!(bi[m]&&xf(m,e,i,n,t,r)))){if(d=typeof h,p=Jc[m],d==="function"&&(h=h.call(i,n,t,r),d=typeof h),d==="string"&&~h.indexOf("random(")&&(h=Qr(h)),p)p(this,t,m,h,i)&&(x=1);else if(m.substr(0,2)==="--")c=(getComputedStyle(t).getPropertyValue(m)+"").trim(),h+="",$n.lastIndex=0,$n.test(c)||(g=ei(c),_=ei(h),_?g!==_&&(c=Cs(t,m,c,_)+_):g&&(h+=g)),this.add(a,"setProperty",c,h,n,r,0,0,m),o.push(m),S.push(m,0,a[m]);else if(d!=="undefined"){if(l&&m in l?(c=typeof l[m]=="function"?l[m].call(i,n,t,r):l[m],ke(c)&&~c.indexOf("random(")&&(c=Qr(c)),ei(c+"")||c==="auto"||(c+=wi.units[m]||ei(Kn(t,m))||""),(c+"").charAt(1)==="="&&(c=Kn(t,m))):c=Kn(t,m),f=parseFloat(c),v=d==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),u=parseFloat(h),m in Tn&&(m==="autoAlpha"&&(f===1&&Kn(t,"visibility")==="hidden"&&u&&(f=0),S.push("visibility",0,a.visibility),As(this,a,"visibility",f?"inherit":"hidden",u?"inherit":"hidden",!u)),m!=="scale"&&m!=="transform"&&(m=Tn[m],~m.indexOf(",")&&(m=m.split(",")[0]))),M=m in Qn,M){if(this.styles.save(m),A=h,d==="string"&&h.substring(0,6)==="var(--"){if(h=Oi(t,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var R=t.style.perspective;t.style.perspective=h,h=Oi(t,"perspective"),R?t.style.perspective=R:Rs(t,"perspective")}u=parseFloat(h)}if(y||(b=t._gsap,b.renderTransform&&!e.parseTransform||fa(t,e.parseTransform),T=e.smoothOrigin!==!1&&b.smooth,y=this._pt=new _i(this._pt,a,be,0,1,b.renderTransform,b,0,-1),y.dep=1),m==="scale")this._pt=new _i(this._pt,b,"scaleY",b.scaleY,(v?Qs(b.scaleY,v+u):u)-b.scaleY||0,Ef),this._pt.u=0,o.push("scaleY",m),m+="X";else if(m==="transformOrigin"){S.push(Ai,0,a[Ai]),h=Cb(h),b.svg?Rf(t,h,0,T,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==b.zOrigin&&As(this,b,"zOrigin",b.zOrigin,_),As(this,a,m,Kc(c),Kc(h)));continue}else if(m==="svgOrigin"){Rf(t,h,1,T,0,this);continue}else if(m in D0){Db(this,b,m,f,v?Qs(f,v+h):h);continue}else if(m==="smoothOrigin"){As(this,b,"smooth",b.smooth,h);continue}else if(m==="force3D"){b[m]=h;continue}else if(m==="transform"){Nb(this,h,t);continue}}else m in a||(m=io(m)||m);if(M||(u||u===0)&&(f||f===0)&&!pb.test(h)&&m in a)g=(c+"").substr((f+"").length),u||(u=0),_=ei(h)||(m in wi.units?wi.units[m]:g),g!==_&&(f=Cs(t,m,c,_)),this._pt=new _i(this._pt,M?b:a,m,f,(v?Qs(f,v+u):u)-f,!M&&(_==="px"||m==="zIndex")&&e.autoRound!==!1?xb:Ef),this._pt.u=_||0,M&&A!==h?(this._pt.b=c,this._pt.e=A,this._pt.r=_b):g!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=gb);else if(m in a)Rb.call(this,t,m,c,v?v+h:h);else if(m in t)this.add(t,m,c||t[m],v?v+h:h,n,r);else if(m!=="parseTransform"){Xc(m,h);continue}M||(m in a?S.push(m,0,a[m]):typeof t[m]=="function"?S.push(m,2,t[m]()):S.push(m,1,c||t[m])),o.push(m)}}x&&bf(this)},render:function(t,e){if(e.tween._time||!Pf())for(var i=e._pt;i;)i.r(t,i.d),i=i._next;else e.styles.revert()},get:Kn,aliases:Tn,getSetter:function(t,e,i){var n=Tn[e];return n&&n.indexOf(",")<0&&(e=n),e in Qn&&e!==Ai&&(t._gsap.x||Kn(t,"x"))?i&&_0===i?e==="scale"?Sb:Mb:(_0=i||{})&&(e==="scale"?bb:Tb):t.style&&!Wc(t.style[e])?vb:~e.indexOf("-")?yb:$c(t,e)},core:{_removeProperty:Rs,_getMatrix:Lf}};fi.utils.checkPrefix=io;fi.core.getStyleSaver=C0;(function(s,t,e,i){var n=gi(s+","+t+","+e,function(r){Qn[r]=1});gi(t,function(r){wi.units[r]="deg",D0[r]=1}),Tn[n[13]]=s+","+t,gi(i,function(r){var o=r.split(":");Tn[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");gi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){wi.units[s]="px"});fi.registerPlugin(Df);var xi=fi.registerPlugin(Df)||fi,uA=xi.core.Tween;var Ub=`
  uniform float uProgress;
  uniform float uMaxHeight;

  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // Anchor bottom edge at y = 0; extrude upward cleanly via uProgress (0 -> 1)
    pos.y *= uProgress * uMaxHeight;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,Fb=`
  uniform float uTime;
  uniform float uProgress;
  uniform vec3 uColor;
  uniform float uStripeCount;
  uniform float uStripeSpeed;

  varying vec2 vUv;

  void main() {
    if (uProgress <= 0.001) discard;

    // Soft translucent body fading toward the top
    float bodyAlpha = mix(0.28, 0.05, vUv.y);

    // Crisp bottom floor seam + top animated diagonal stripe band
    float bottomRim = 1.0 - smoothstep(0.0, 0.06, vUv.y);
    float topBand = smoothstep(0.84, 0.88, vUv.y);

    float stripePattern = step(
      0.5,
      fract((vUv.x * uStripeCount) + (vUv.y * 1.5) - (uTime * uStripeSpeed))
    );
    float topTrim = topBand * mix(0.35, 1.0, stripePattern);

    float alpha = max(bodyAlpha, max(bottomRim * 0.85, topTrim)) * smoothstep(0.0, 0.25, uProgress);

    gl_FragColor = vec4(uColor, alpha);
    #include <colorspace_fragment>
  }
`;function Nf({width:s=4,depth:t=2.5,maxHeight:e=1.1,color:i="#ffffff",stripeCount:n=24,stripeSpeed:r=.6}={}){let o=s*.5,a=t*.5,l=2*(s+t),c=[[-o,-a],[o,-a],[o,a],[-o,a],[-o,-a]],h=[],u=[],f=[],d=0;for(let _=0;_<4;_++){let[v,M]=c[_],[y,b]=c[_+1],T=Math.hypot(y-v,b-M),x=d/l,S=(d+T)/l;d+=T;let A=_*4;h.push(v,0,M,y,0,b,y,1,b,v,1,M),u.push(x,0,S,0,S,1,x,1),f.push(A,A+1,A+2,A,A+2,A+3)}let p=new $t;p.setAttribute("position",new Dt(h,3)),p.setAttribute("uv",new Dt(u,2)),p.setIndex(f);let m=new jt({vertexShader:Ub,fragmentShader:Fb,transparent:!0,depthWrite:!1,side:Ye,uniforms:{uTime:{value:0},uProgress:{value:0},uMaxHeight:{value:e},uColor:{value:new rt(i)},uStripeCount:{value:n},uStripeSpeed:{value:r}}});return{mesh:new Wt(p,m),material:m,geometry:p}}var Uf=new D(0,1,0),ln=3.6,Qc=[.27,.42,.57,.71,.86,1],Ob=["#c4321f","#1d5f8a","#c9a23a"],jc={"FREE DRIVE":{finish:0,traffic:10,rivals:0,desc:"OPEN COAST \xB7 NO FINISH LINE"},"COAST SPRINT":{finish:2400,traffic:12,rivals:0,desc:"2.4 KM \xB7 TRAFFIC \xB7 BEAT YOUR TIME"},"TIME ATTACK":{finish:1600,traffic:5,rivals:0,checkpoints:400,desc:"1.6 KM \xB7 CHECKPOINT SPLITS"},"RIVAL RUN":{finish:2400,traffic:7,rivals:3,desc:"2.4 KM \xB7 THREE AI DRIVERS"}},F0="hr06-settings",O0="hr06-records";function B0(s,t){try{return{...t,...JSON.parse(localStorage.getItem(s)||"{}")}}catch{return{...t}}}var th=class{constructor({engine:t,director:e,world:i,atmosphere:n,post:r,traffic:o,particles:a,rain:l,shadows:c,flames:h,audio:u,shared:f,ui:d}){Object.assign(this,{engine:t,director:e,world:i,atmosphere:n,post:r,traffic:o,particles:a,rain:l,shadows:c,flames:h,audio:u,shared:f,ui:d});let p=t.scene;this.settings=B0(F0,{manual:!1,cameraMode:"CHASE",weather:"CLEAR",timeOfDay:"GOLDEN HOUR",quality:"HIGH",assist:!0,muted:!1,car:0,paints:{}}),this.records=B0(O0,{}),this.heroes=Yn.map(m=>{let g=Gu(m,f);return g.root.visible=!1,p.add(g.root),g});for(let[m,g]of Object.entries(this.settings.paints))this.heroes[m]&&this.heroes[m].mats.paint.color.set(g);this.selected=Fe.clamp(this.settings.car|0,0,this.heroes.length-1),this.hero=this.heroes[this.selected],this.hero.root.visible=!0,this.hero.body.add(h.group),this._placeFlames(),this.headSpots=[];for(let m of[-1,1]){let g=new No("#fff4e0",0,140,.48,.55,1.35);g.position.set(m*.62,.7,2),g.target.position.set(m*.8,0,26),this.headSpots.push(g)}this.playerBody={position:new D,quaternion:new pe},this.playerProxy=new ge,p.add(this.playerProxy);for(let m of this.headSpots)this.playerProxy.add(m,m.target);t.registerDynamic(this.playerProxy,this.playerBody),this.rivals=[0,1,2].map(m=>{let g={...Yn[(m+1)%Yn.length],paint:Ob[m]},_=Gu(g,f);_.root.visible=!1,p.add(_.root);let v={car:_,active:!1,s:0,laneX:0,targetLane:0,v:0,base:0,hit:0,body:{position:new D,quaternion:new pe},proxy:_.root,spin:0,name:["VEGA","KOVA","RENN"][m]};return t.registerDynamic(v.proxy,v.body),v});for(let m of o.cars)t.registerDynamic(m.proxy,m.body);p.add(o.group),this.finishGate=Nf({width:15.4,depth:2.2,maxHeight:3.2,color:"#c9fb61",stripeCount:40,stripeSpeed:.8}),this.checkGate=Nf({width:15.4,depth:1.6,maxHeight:2.2,color:"#7fe3ff",stripeCount:34,stripeSpeed:1.2}),p.add(this.finishGate.mesh,this.checkGate.mesh),this.finishGate.mesh.visible=this.checkGate.mesh.visible=!1,this._finishRaised=!1,this._checkRaised=!1,this.state="intro",this.menuOpen=!1,this.keys=new Set,this.mode="FREE DRIVE",this._resetRun(),this.roll=0,this.rollV=0,this.pitch=0,this.pitchV=0,this.wheelSpin=0,this.displayRpm=900,this.brake=0,this._prevLatV=0,this._prevSpeed=0,this._emitTimer=0,this._flash=0,this._boostVis=0,t.onFixedUpdate(m=>this.fixed(m)),t.onRender((m,g)=>this.render(m,g)),this._bindInput(),this._syncBody(),t.snapDynamic(this.playerBody),e.setTarget(this.playerProxy),e.mode=this.settings.cameraMode}_resetRun(){this.s=0,this.lateral=-ln*0,this.latV=0,this.speed=0,this.steer=0,this.nitro=1,this.damage=0,this.score=0,this.combo=1,this.comboTimer=0,this.nearMisses=0,this.collisions=0,this.gear=1,this.rpm=900,this.time=0,this.countdown=0,this.nextCheckpoint=0,this.splits=[],this.nextTrafficCheck=0,this.boosting=!1,this.throttle=0,this.skid=0}_placeFlames(){let t=this.hero.geo.dims,e=this.hero.spec.shape.rideH;this.flames.group.position.set(0,e+.12,-t.L/2-.05)}get spec(){return this.hero.spec}saveSettings(){try{localStorage.setItem(F0,JSON.stringify(this.settings))}catch{}}_bindInput(){let t={arrowup:"w",arrowdown:"s",arrowleft:"a",arrowright:"d"};addEventListener("keydown",e=>{let i=e.key.toLowerCase(),n=t[i]||i;if(["arrowup","arrowdown","arrowleft","arrowright"," "].includes(i)&&!this.menuOpen&&e.preventDefault(),!e.repeat&&(this.keys.add(n),n==="escape"&&this.ui.togglePause(),!(this.menuOpen||this.state==="intro"))){if(n==="r"&&this.restart(),n==="c"){let r=["CHASE","FAR","HOOD"];this.settings.cameraMode=r[(r.indexOf(this.settings.cameraMode)+1)%r.length],this.director.mode=this.settings.cameraMode,this.ui.toast(`CAMERA \xB7 ${this.settings.cameraMode}`),this.saveSettings()}n==="m"&&this.setMuted(!this.settings.muted),this.settings.manual&&(n==="e"||n==="q")&&(this.gear=Fe.clamp(this.gear+(n==="e"?1:-1),1,6))}}),addEventListener("keyup",e=>{let i=e.key.toLowerCase();this.keys.delete(t[i]||i)}),addEventListener("blur",()=>this.keys.clear())}setMuted(t){this.settings.muted=t,this.audio.setMuted(t),this.saveSettings(),this.ui.toast(t?"SOUND OFF":"SOUND ON")}enterDrive(){this.audio.start(),this.audio.setMuted(this.settings.muted),this.state="drive",this.setMenu(!1)}setMenu(t,{shift:e=1}={}){this.menuOpen=t,this.keys.clear(),xi.to(this.engine,{timeScale:t?0:1,duration:t?.7:.9,ease:t?"power2.out":"power2.in",overwrite:!0}),xi.to(this.director,{blend:t?0:1,duration:t?1.3:1.5,ease:"power3.inOut",overwrite:!0}),xi.to(this.director,{frameShift:t?e:0,duration:1.2,ease:"power3.inOut"}),xi.to(this.post.uniforms.uSaturation,{value:t?1:1.14,duration:1})}selectCar(t){if(t===this.selected)return;let e=this.hero;e.root.visible=!1,e.body.remove(this.flames.group),this.selected=t,this.hero=this.heroes[t],this.hero.root.visible=!0,this.hero.body.add(this.flames.group),this._placeFlames(),this.settings.car=t,this.saveSettings(),this.hero.body.position.y=.55,xi.to(this.hero.body.position,{y:0,duration:.9,ease:"bounce.out",overwrite:!0}),this.director.addShake(.15)}setPaint(t){let e=new rt(t);xi.to(this.hero.mats.paint.color,{r:e.r,g:e.g,b:e.b,duration:.7,ease:"power2.out"}),this.settings.paints[this.selected]=t,this.saveSettings()}repair(){this.damage=0}applySettings(){let t=this.settings;this.director.mode=t.cameraMode,this.atmosphere.transition(t.timeOfDay,t.weather),this.saveSettings()}startEvent(t){this.mode=t,this.restart(),this.state="countdown",this.countdown=3.6,this._lastCount=3,this.ui.countdown(3)}restart(){let t=jc[this.mode]||jc["FREE DRIVE"];this._resetRun(),this.world.reset(0),this.particles.clear();for(let e of this.traffic.cars)e.active=!1;this.maxTraffic=t.traffic;for(let e=0;e<t.traffic;e++)this._spawnTraffic(this.traffic.cars[e],60+e*55+Math.random()*30);this.rivals.forEach((e,i)=>{e.active=i<t.rivals,e.car.root.visible=e.active,e.s=14+i*12,e.targetLane=[-1,1,0][i],e.laneX=e.targetLane*ln,e.v=0,e.base=71+i*2.2,e.hit=0,this._syncRival(e),this.engine.snapDynamic(e.body)}),this.finishAt=t.finish,this.checkEvery=t.checkpoints||0,this.nextCheckpoint=this.checkEvery,this._placeGate(this.finishGate,this.finishAt,!!this.finishAt),this._placeGate(this.checkGate,this.nextCheckpoint,!!this.checkEvery),this._finishRaised=this._checkRaised=!1,this.finishGate.material.uniforms.uProgress.value=0,this.checkGate.material.uniforms.uProgress.value=0,this._syncBody(),this.engine.snapDynamic(this.playerBody),this.state!=="intro"&&(this.state="drive"),this.ui.onRestart(this.mode)}_placeGate(t,e,i){t.mesh.visible=i,i&&(t.mesh.position.set(Jt(e),0,e),t.mesh.rotation.y=xn(e),t.zone={x:Jt(e),z:e,hw:8,hd:1.4})}_spawnTraffic(t,e){t.active=!0,t.s=this.s+e,t.targetLane=[-1,0,1][Math.random()*3|0];for(let i of this.traffic.cars)i!==t&&i.active&&Math.abs(i.s-t.s)<22&&Math.abs(i.laneX-t.targetLane*ln)<1&&(t.s+=26);t.laneX=t.targetLane*ln,t.v=19+Math.random()*12,t.cruise=t.v,t.hit=!1,t.passed=!1,this._syncTraffic(t),this.engine.snapDynamic(t.body)}fixed(t){let e=this.spec,i=this.keys,n=this.state==="drive"&&!this.menuOpen,r=n&&i.has("w"),o=n&&i.has("s"),a=n&&i.has("a"),l=n&&i.has("d"),c=n&&i.has("shift"),h=n&&i.has(" "),u=(a?1:0)-(l?1:0);if(this.state==="countdown"){this.countdown-=t;let A=Math.ceil(this.countdown-.6);A!==this._lastCount&&(this._lastCount=A,A>=1&&A<=3&&this.ui.countdown(A),A===0&&(this.ui.countdown(0),this.state="drive")),this.rpm=1800+Math.sin(this.countdown*9)*900+(i.has("w")?3e3:0)}this.state==="drive"&&this.finishAt&&!this.menuOpen&&(this.time+=t);let f=this.settings.weather==="RAIN",d=r?Math.min(7.2*e.accel,e.power*(1-this.damage*.0035)/(e.mass*Math.max(this.speed,12))):0,p=.5*1.225*e.cdA*this.speed*this.speed/e.mass;this.boosting=c&&this.nitro>.01&&this.speed>8,this.boosting?(d+=3.6,this.nitro=Math.max(0,this.nitro-t*.23)):this.nitro=Math.min(1,this.nitro+t*.055);let m=e.top*Qc[this.gear-1]/3.6,g=(this.settings.manual?m:e.top/3.6)+(this.boosting?6:0);this.speed=Math.max(0,this.speed+(d-p-.16-(o?10.5:0))*t),this.speed>g&&(this.speed=Math.max(g,this.speed-6*t)),this.throttle=r?1:0;let _=this.speed*3.6;if(!this.settings.manual){let A=e.top*Qc[this.gear-1],R=this.gear>1?e.top*Qc[this.gear-2]:0;_>A*.96&&this.gear<6?this.gear++:this.gear>1&&_<R*.78&&this.gear--}if(this.state!=="countdown"){let A=e.top*Qc[this.gear-1];this.rpm=Fe.clamp(900+_/A*7300,900,8300)}let v=e.grip*(1+Math.min(.28,this.speed*.003))*(f?.7:1)*(h?.37:1)*(this.settings.assist?1.08:1);this.latV+=u*(2.6+this.speed*.13)*v*t,this.latV*=Math.pow(h?.992:this.settings.assist?.962:.972,t*60),this.latV=Fe.clamp(this.latV,-20,20),this.lateral+=this.latV*t,this.steer+=(u*(.25+Math.min(this.speed/100,1)*.45)-this.steer)*Math.min(1,t*5.5);let M=Math.abs(this.lateral);M>6.4&&(this.speed=Math.max(0,this.speed-(f?20:15)*t),this.damage=Math.min(100,this.damage+t*(M-6)*.5),this.latV*=.985,M>10.5&&(this.lateral=Math.sign(this.lateral)*10.5,this.latV*=-.3,this.speed*=.985)),this.s+=this.speed*t,this.score+=Math.max(0,this.speed*t*.18);let y=h&&Math.abs(this.steer)>.45&&this.speed>40;if(y?(this.comboTimer=2.5,this.score+=this.speed*t*2*this.combo):this.comboTimer=Math.max(0,this.comboTimer-t),this.combo=this.comboTimer>0?Math.min(8,this.combo+t*.3):1,this.skid=Math.min(1,(y?1:0)+(o&&this.speed>25?.5:0)+Math.max(0,Math.abs(this.latV)-9)*.06),this._emitTimer-=t,this._emitTimer<=0){this._emitTimer=1/40;let A=Jt(this.s)+this.lateral,R=xn(this.s),I=this.hero.geo.dims.L;if(this.skid>.35)for(let U of[-1,1]){let z=U*.8;this.particles.emit(A+z*Math.cos(R)-Math.sin(R)*I*.3,.25,this.s-I*.33+z*Math.sin(R)*0,(Math.random()-.5)*2,.6+Math.random(),this.speed*.55,1.4+Math.random()*.8,.82,.82,.84)}M>6.6&&this.speed>6&&this.particles.emit(A+(Math.random()-.5)*1.6,.2,this.s-I*.4,(Math.random()-.5)*3,1.2,this.speed*.6,1.1,.62,.52,.38),this.damage>55&&Math.random()<.5&&this.particles.emit(A,1.1,this.s+I*.3,0,1.6,this.speed*.85,1.6,.32,.33,.34)}this._updateTraffic(t),this._updateRivals(t),this._updateEvent(),this._syncBody();let b=(this.latV-this._prevLatV)/t,T=(this.speed-this._prevSpeed)/t;this._prevLatV=this.latV,this._prevSpeed=this.speed;let x=Fe.clamp(b*.0065+this.steer*this.speed*9e-4,-.075,.075),S=Fe.clamp(-T*.0045,-.045,.05);this.rollV+=((x-this.roll)*90-this.rollV*11)*t,this.roll+=this.rollV*t,this.pitchV+=((S-this.pitch)*80-this.pitchV*10)*t,this.pitch+=this.pitchV*t,this.brake=o||this.state==="drive"&&!r&&this.speed>2&&i.has("s")?1:0}_syncBody(){let t=this.s;this.playerBody.position.set(Jt(t)+this.lateral,0,t),this.yaw=xn(t)+Math.atan2(this.latV,Math.max(8,this.speed))*.6+this.steer*.12,this.playerBody.quaternion.setFromAxisAngle(Uf,this.yaw)}_syncTraffic(t){t.body.position.set(Jt(t.s)+t.laneX,0,t.s);let e=(t.targetLane*ln-t.laneX)*.04;t.body.quaternion.setFromAxisAngle(Uf,xn(t.s)+e)}_syncRival(t){t.body.position.set(Jt(t.s)+t.laneX,0,t.s);let e=(t.targetLane*ln-t.laneX)*.03;t.body.quaternion.setFromAxisAngle(Uf,xn(t.s)+e)}_crash(t){this.collisions++,this.damage=Math.min(100,this.damage+22),this.speed*=.5,this.latV+=t*5,this.combo=1,this.comboTimer=0,this.director.addShake(1),this._flash=1,this.audio.impact(),this.ui.toast("CONTACT \xB7 SPEED LOST","bad");let e=Jt(this.s)+this.lateral;for(let i=0;i<10;i++)this.particles.emit(e+(Math.random()-.5)*2,.6,this.s+2,(Math.random()-.5)*6,2+Math.random()*2,this.speed*.7,1,.55,.55,.56)}_updateTraffic(t){let e=this.traffic.cars;for(let i=0;i<e.length;i++){let n=e[i];if(!n.active){i<this.maxTraffic&&this.state!=="intro"&&this._spawnTraffic(n,260+Math.random()*200);continue}let r=1/0;for(let l=0;l<e.length;l++){let c=e[l];if(c===n||!c.active)continue;let h=c.s-n.s;h>0&&h<r&&Math.abs(c.laneX-n.laneX)<2.4&&(r=h)}let o=r<20?Math.min(n.cruise,n.v-4*t):n.cruise;if(n.v+=Fe.clamp(o-n.v,-6*t,2.5*t),Math.random()<.0015&&Math.abs(n.laneX-n.targetLane*ln)<.1){let l=Fe.clamp(n.targetLane+(Math.random()<.5?-1:1),-1,1),c=!0;for(let h of e)h!==n&&h.active&&Math.abs(h.s-n.s)<16&&Math.abs(h.laneX-l*ln)<2&&(c=!1);c&&(n.targetLane=l)}let a=n.targetLane*ln;if(n.laneX+=Fe.clamp(a-n.laneX,-1.4*t,1.4*t),n.s+=n.v*t,!n.hit&&Math.abs(n.s-this.s)<4.5&&Math.abs(n.laneX-this.lateral)<2&&this.state==="drive"&&(n.hit=!0,n.v=Math.max(n.v,this.speed+6),this._crash(Math.sign(this.lateral-n.laneX)||1)),n.hit&&Math.abs(n.s-this.s)>8&&(n.hit=!1),!n.passed&&n.s<this.s-4.5&&(n.passed=!0,!n.hit&&Math.abs(n.laneX-this.lateral)<3.3&&this.speed>25&&this.state==="drive"&&(this.nearMisses++,this.score+=150*Math.round(this.combo),this.ui.toast(`CLEAN PASS \xB7 +${150*Math.round(this.combo)}`,"good"))),n.s<this.s-60||n.s>this.s+700){n.active=!1;continue}this._syncTraffic(n)}}_updateRivals(t){for(let e of this.rivals){if(!e.active)continue;let i=this.state==="drive"&&!(this.finishAt&&e.s>this.finishAt+400),n=e.s-this.s,r=i?e.base+(n<-60?7:0)-(n>140?6:0):0;for(let a of this.traffic.cars){if(!a.active)continue;let l=a.s-e.s;if(l>0&&l<38&&Math.abs(a.laneX-e.laneX)<2.4){let c=e.targetLane;for(let h of[-1,0,1]){let u=!0;for(let f of this.traffic.cars)f.active&&Math.abs(f.s-e.s-15)<26&&Math.abs(f.laneX-h*ln)<2.2&&(u=!1);if(u){c=h;break}}c===e.targetLane&&(r=Math.min(r,a.v)),e.targetLane=c}}let o=r>e.v?6.5:-11;e.v=Math.max(0,e.v+Fe.clamp(r-e.v,-Math.abs(o)*t,Math.abs(o)*t)),e.laneX+=Fe.clamp(e.targetLane*ln-e.laneX,-3*t,3*t),e.s+=e.v*t,e.hit=Math.max(0,e.hit-t),!e.hit&&Math.abs(e.s-this.s)<4.4&&Math.abs(e.laneX-this.lateral)<2&&this.state==="drive"&&(e.hit=1.2,e.v+=4,this._crash(Math.sign(this.lateral-e.laneX)||1)),this._syncRival(e)}}_updateEvent(){if(!this.finishAt||this.state==="intro")return;let t=this.playerBody.position.x,e=this.playerBody.position.z;if(!this._finishRaised&&this.finishAt-this.s<260&&(this._finishRaised=!0,xi.to(this.finishGate.material.uniforms.uProgress,{value:1,duration:1.1,ease:"power3.out"})),this.checkEvery&&this.nextCheckpoint<this.finishAt){!this._checkRaised&&this.nextCheckpoint-this.s<220&&(this._checkRaised=!0,xi.to(this.checkGate.material.uniforms.uProgress,{value:1,duration:.9,ease:"power3.out"}));let i=this.checkGate.zone;if(i&&Math.abs(t-i.x)<i.hw&&Math.abs(e-i.z)<i.hd&&this.state==="drive"){this.splits.push(this.time),this.ui.toast(`CHECKPOINT ${this.splits.length} \xB7 ${Ps(this.time)}`,"good"),this.nextCheckpoint+=this.checkEvery,this._checkRaised=!1;let n=this.checkGate.material.uniforms.uProgress;xi.to(n,{value:0,duration:.35,ease:"power2.in",onComplete:()=>this._placeGate(this.checkGate,this.nextCheckpoint,this.nextCheckpoint<this.finishAt)})}}if(this.state==="drive"&&this.s>=this.finishAt){this.state="finished";let i=1+this.rivals.filter(a=>a.active&&a.s>this.s).length,n=this.mode,r=this.records[n],o=!r||this.time<r;if(o){this.records[n]=this.time;try{localStorage.setItem(O0,JSON.stringify(this.records))}catch{}}xi.to(this.finishGate.material.uniforms.uProgress,{value:0,duration:1.4,delay:.6}),this.ui.toast("FINISH","good"),setTimeout(()=>this.ui.showResults({mode:this.mode,time:this.time,best:this.records[n],isBest:o,place:i,rivals:this.rivals.filter(a=>a.active).length,score:this.score,nearMisses:this.nearMisses,collisions:this.collisions}),1100)}}render(t,e){let i=this.engine.timeScale,n=t*i,r=this.hero,o=this.playerProxy;r.root.position.copy(o.position),r.root.quaternion.copy(o.quaternion),r.body.rotation.set(this.pitch,0,this.roll),this.wheelSpin+=this.speed*n/r.geo.dims.wheelR;for(let p of r.wheels)p.spin.rotation.x=this.wheelSpin,p.pivot.rotation.y=p.front?this.steer*.55:0;let a=this.atmosphere.current.lamps;r.mats.tail.emissiveIntensity=1.2+a*1.6+this.brake*5,r.mats.head.emissiveIntensity=1.4+a*5;for(let p of this.headSpots)p.intensity=a*170;if(this.traffic.mats.tail.emissiveIntensity=1+a*2.2,this.traffic.mats.head.emissiveIntensity=1.2+a*4,this._boostVis+=((this.boosting?1:0)-this._boostVis)*Math.min(1,t*12),this.flames.group.visible=this._boostVis>.02,this.flames.group.visible)for(let p=0;p<this.flames.cones.length;p++){let m=this.flames.cones[p],g=this._boostVis*(.75+Math.sin(e*60+p*2.1)*.15+Math.random()*.2);m.scale.z=(p%2?.6:1)*g}for(let p of this.rivals)if(p.active){p.spin+=p.v*n/p.car.geo.dims.wheelR;for(let m of p.car.wheels)m.spin.rotation.x=p.spin;p.car.mats.tail.emissiveIntensity=1.2+a*1.6,p.car.mats.head.emissiveIntensity=1.4+a*5}this.traffic.render(n);let l=0;this.shadows.set(l++,r.root,r.geo.dims.W,r.geo.dims.L);for(let p of this.rivals)p.active&&this.shadows.set(l++,p.car.root,p.car.geo.dims.W,p.car.geo.dims.L);for(let p of this.traffic.cars)p.active&&l<this.shadows.count&&this.shadows.set(l++,p.proxy,this.traffic.geo.dims.W,this.traffic.geo.dims.L);for(;l<this.shadows.count;)this.shadows.hide(l++);this.shadows.commit(),this.particles.update(n),this.particles.material.uniforms.uLight.value.copy(this.atmosphere.lights.hemi.color).lerp(this.atmosphere.lights.sun.color,.5);let c=this.atmosphere.current.rain;if(this.rain.mesh.visible=c>.01,this.rain.mesh.visible){let p=this.rain.material.uniforms;p.uTime.value=e,p.uAmount.value=c,p.uCenter.value.copy(this.director.instance.position),p.uVel.value.set(Math.sin(this.yaw)*this.speed,0,Math.cos(this.yaw)*this.speed)}let h=2*Math.atan2(o.quaternion.y,o.quaternion.w);this.director.update(t,h,this.speed,this.boosting&&!this.menuOpen),this.world.update(this.s),this.world.setTime(e),this.atmosphere.update(t,e,this.director.instance.position),this.finishGate.material.uniforms.uTime.value=e,this.checkGate.material.uniforms.uTime.value=e;let u=this.speed*3.6,f=this.post.uniforms,d=this.menuOpen?0:Math.max(0,(u-150)/220)+this._boostVis*.45;f.uSpeedBlur.value+=(d-f.uSpeedBlur.value)*Math.min(1,t*4),this._flash=Math.max(0,this._flash-t*3),f.uFlash.value=this._flash,this.displayRpm+=(this.rpm-this.displayRpm)*Math.min(1,t*10),this.audio.update({rpm:this.displayRpm,throttle:this.menuOpen?0:this.throttle,speed:this.speed*i,skid:this.menuOpen?0:this.skid,boost:this.boosting&&!this.menuOpen,active:this.state!=="intro"}),this.ui.hud(this,t)}};function Ps(s){if(s==null||!isFinite(s))return"--:--.--";let t=Math.floor(s/60),e=s-t*60;return`${String(t).padStart(2,"0")}:${e.toFixed(2).padStart(5,"0")}`}var eh=class{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.resume();return}try{let t=window.AudioContext||window.webkitAudioContext,e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.55;let i=e.createDynamicsCompressor();this.master.connect(i).connect(e.destination),this.engGain=e.createGain(),this.engGain.gain.value=0,this.lp=e.createBiquadFilter(),this.lp.type="lowpass",this.lp.frequency.value=800,this.lp.Q.value=3;let n=e.createWaveShaper(),r=new Float32Array(1024);for(let u=0;u<1024;u++){let f=u/1023*2-1;r[u]=Math.tanh(f*2.2)}n.curve=r,this.oscs=[{type:"sawtooth",mul:1,gain:.5},{type:"square",mul:.5,gain:.32},{type:"sawtooth",mul:2.01,gain:.16}].map(({type:u,mul:f,gain:d})=>{let p=e.createOscillator();p.type=u;let m=e.createGain();return m.gain.value=d,p.connect(m).connect(n),p.start(),{o:p,mul:f}}),n.connect(this.lp).connect(this.engGain).connect(this.master);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),a=o.getChannelData(0),l=0;for(let u=0;u<a.length;u++)l=.97*l+.03*(Math.random()*2-1),a[u]=l*6+(Math.random()*2-1)*.15;let c=e.createBufferSource();c.buffer=o,c.loop=!0,c.start();let h=(u,f,d)=>{let p=e.createBiquadFilter();p.type=u,p.frequency.value=f,p.Q.value=d;let m=e.createGain();return m.gain.value=0,c.connect(p).connect(m).connect(this.master),{flt:p,g:m}};this.road=h("lowpass",420,.7),this.wind=h("bandpass",1200,.5),this.skid=h("bandpass",1900,6),this.boost=h("highpass",2400,.7),this.hit=h("lowpass",300,1)}catch{this.ctx=null}}setMuted(t){this.muted=t,this.ctx&&this.master.gain.setTargetAtTime(t?0:.55,this.ctx.currentTime,.05)}update({rpm:t,throttle:e,speed:i,skid:n,boost:r,active:o}){if(!this.ctx)return;let a=this.ctx.currentTime,l=t/60*2;for(let{o:h,mul:u}of this.oscs)h.frequency.setTargetAtTime(l*u*.5,a,.03);this.lp.frequency.setTargetAtTime(500+e*2600+t*.12,a,.05),this.engGain.gain.setTargetAtTime(o?.08+e*.11:.03,a,.08);let c=Math.min(i/90,1);this.road.g.gain.setTargetAtTime(c*.22,a,.1),this.wind.g.gain.setTargetAtTime(c*c*.12,a,.1),this.skid.g.gain.setTargetAtTime(n*.16,a,.05),this.boost.g.gain.setTargetAtTime(r?.09:0,a,.08)}impact(){if(!this.ctx)return;let t=this.ctx.currentTime;this.hit.g.gain.cancelScheduledValues(t),this.hit.g.gain.setValueAtTime(1.4,t),this.hit.g.gain.exponentialRampToValueAtTime(.001,t+.45)}};var Bt=s=>document.querySelector(s),Bb=["#d4ddd3","#1f8f8c","#e0662e","#5b2d8c","#b3121b","#f2c230","#1b2a44","#0e0f10","#f4f4f0","#3c6e3a"],zb={garage:{eyebrow:"01 \xB7 VEHICLE COLLECTION",title:"THE GARAGE"},events:{eyebrow:"02 \xB7 FESTIVAL EVENTS",title:"CHOOSE A RUN"},map:{eyebrow:"03 \xB7 SUNCOAST REGION",title:"WORLD MAP"},setup:{eyebrow:"04 \xB7 DRIVING SETUP",title:"TUNE THE ROAD"},pause:{eyebrow:"SESSION TELEMETRY",title:"PAUSED"},results:{eyebrow:"EVENT COMPLETE",title:"FINISH"}},ih=class{constructor(){this.game=null,this.menuOpen=!1,this.tab=null,this.cache={},this._mapT=0,this._toastTimer=0,this.body=document.body,this.el={speed:Bt("#speed"),gear:Bt("#gear"),gearMode:Bt("#gearMode"),needle:Bt("#needle"),nitro:Bt("#nitro"),damage:Bt("#damage"),damageText:Bt("#damageText"),distance:Bt("#distance"),score:Bt("#score"),combo:Bt("#combo"),comboBox:Bt("#comboBox"),eventName:Bt("#eventName"),eventInfo:Bt("#eventInfo"),eventTimer:Bt("#eventTimer"),toast:Bt("#toast"),countdown:Bt("#countdown"),minimap:Bt("#minimap"),menuBody:Bt("#menuBody"),menuFoot:Bt("#menuFoot"),menuTitle:Bt("#menuTitle"),menuEyebrow:Bt("#menuEyebrow")},this.mini=this.el.minimap.getContext("2d"),this._buildTach()}progress(t,e){Bt("#loadBar").style.transform=`scaleX(${t})`,e&&(Bt("#loadStatus").textContent=e)}reveal(){this.body.classList.remove("is-loading")}bind(t){this.game=t,Bt("#startDrive").onclick=()=>this.startFreeDrive(),document.querySelectorAll("[data-open]").forEach(e=>e.onclick=()=>this.openMenu(e.dataset.open)),document.querySelectorAll("#tabs [data-tab]").forEach(e=>e.onclick=()=>this.openMenu(e.dataset.tab)),Bt("#menuClose").onclick=()=>this.closeMenu(),document.querySelectorAll(".mobile [data-key]").forEach(e=>{let i=e.dataset.key,n=o=>{o.preventDefault(),t.keys.add(i),e.setPointerCapture?.(o.pointerId)},r=o=>{o.preventDefault(),t.keys.delete(i)};e.addEventListener("pointerdown",n);for(let o of["pointerup","pointercancel","pointerleave"])e.addEventListener(o,r)})}startFreeDrive(){let t=this.game;(t.mode!=="FREE DRIVE"||t.state==="finished")&&(t.mode="FREE DRIVE",t.restart()),this.body.classList.remove("is-intro"),this.menuOpen=!1,this.body.classList.remove("menu-open"),t.enterDrive(),setTimeout(()=>Bt("#keysHint").classList.add("fade"),100)}togglePause(){this.menuOpen?this.closeMenu():this.game.state!=="intro"&&this.openMenu("pause")}openMenu(t){let e=this.game;this.menuOpen||(this.menuOpen=!0,this.body.classList.add("menu-open"),Bt("#menu").setAttribute("aria-hidden","false"),e.setMenu(!0)),this.showTab(t)}closeMenu(){let t=this.game;this.menuOpen&&(this.menuOpen=!1,this.body.classList.remove("menu-open"),Bt("#menu").setAttribute("aria-hidden","true"),t.state==="intro"?(t.menuOpen=!1,xi.to(t.engine,{timeScale:1,duration:.6,overwrite:!0}),xi.to(t.post.uniforms.uSaturation,{value:1.14,duration:1})):t.state==="finished"?this.startFreeDrive():t.setMenu(!1))}showTab(t){this.tab=t;let e=zb[t];this.el.menuEyebrow.textContent=e.eyebrow,this.el.menuTitle.textContent=e.title,document.querySelectorAll("#tabs [data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===t));let i=this.el.menuBody;i.classList.remove("stagger"),i.offsetWidth,i.classList.add("stagger"),this[`_tab_${t}`](),[...i.children].forEach((n,r)=>n.style.setProperty("--i",r)),i.scrollTop=0}_foot(t){this.el.menuFoot.innerHTML=t}_tab_garage(){let t=this.game,e=340;this.el.menuBody.innerHTML=Yn.map((i,n)=>`
      <article class="card ${n===t.selected?"selected":""}" data-car="${n}">
        <div class="row1"><strong>${i.name}</strong><span class="tag">${i.type}</span></div>
        <small>${i.desc}</small>
        <div class="stat">TOP SPEED<div class="bar"><i data-w="${i.top/e}"></i></div><span class="v">${i.top} KM/H</span></div>
        <div class="stat">POWER<div class="bar"><i data-w="${i.power/68e4}"></i></div><span class="v">${Math.round(i.power/745.7)} HP</span></div>
        <div class="stat">GRIP<div class="bar"><i data-w="${i.grip/1.25}"></i></div><span class="v">${Math.round(i.grip*80)}/100</span></div>
      </article>`).join("")+`
      <div class="section-label">PAINT \xB7 ${Yn[t.selected].name}</div>
      <div class="swatches">${Bb.map(i=>`<button class="swatch" data-paint="${i}" style="background:${i}" aria-label="Paint ${i}"></button>`).join("")}</div>`,requestAnimationFrame(()=>this.el.menuBody.querySelectorAll("[data-w]").forEach(i=>i.style.transform=`scaleX(${Math.min(1,+i.dataset.w)})`)),this.el.menuBody.querySelectorAll("[data-car]").forEach(i=>i.onclick=()=>{t.selectCar(+i.dataset.car),this.el.menuBody.querySelectorAll("[data-car]").forEach(n=>n.classList.toggle("selected",n===i)),this.el.menuBody.querySelector(".section-label").textContent=`PAINT \xB7 ${Yn[t.selected].name}`,this._markPaint()}),this.el.menuBody.querySelectorAll("[data-paint]").forEach(i=>i.onclick=()=>{t.setPaint(i.dataset.paint),this._markPaint(i.dataset.paint)}),this._markPaint(),this._foot(`<span class="grow" id="bodyStatus">${t.damage>1?`BODY DAMAGE ${Math.round(t.damage)}%`:"BODY CONDITION \xB7 CLEAN"}</span>
      <button class="btn" id="repairBtn">PIT SERVICE</button><button class="btn cta" id="driveBtn">DRIVE <b>\u2197</b></button>`),Bt("#repairBtn").onclick=()=>{t.repair(),Bt("#bodyStatus").textContent="BODY RESTORED \xB7 PIT SERVICE COMPLETE"},Bt("#driveBtn").onclick=()=>t.state==="intro"?this.startFreeDrive():this.closeMenu()}_markPaint(t){let e=t||this.game.settings.paints[this.game.selected]||Yn[this.game.selected].paint;this.el.menuBody.querySelectorAll("[data-paint]").forEach(i=>i.classList.toggle("on",i.dataset.paint.toLowerCase()===e.toLowerCase()))}_tab_events(){let t=this.game,e=t.mode==="FINISHED"?"FREE DRIVE":t.mode;this.el.menuBody.innerHTML=Object.entries(jc).map(([n,r])=>`
      <article class="card ${n===e?"selected":""}" data-mode="${n}">
        <div class="row1"><strong>${n}</strong><span class="tag">${r.finish?`${(r.finish/1e3).toFixed(1)} KM`:"OPEN"}</span></div>
        <small>${r.desc}</small>
        <div class="stat">PERSONAL BEST<span></span><span class="v">${r.finish?Ps(t.records[n]):"\u2014"}</span></div>
      </article>`).join("");let i=this.el.menuBody.querySelectorAll("[data-mode]");i.forEach(n=>n.onclick=()=>{e=n.dataset.mode,i.forEach(r=>r.classList.toggle("selected",r===n)),Bt("#evName").textContent=e}),this._foot(`<span class="grow">SELECTED \xB7 <b id="evName" style="color:var(--lime)">${e}</b></span><button class="btn cta" id="launchBtn">START EVENT <b>\u2197</b></button>`),Bt("#launchBtn").onclick=()=>this.launch(e)}launch(t){let e=this.game;if(this.body.classList.remove("is-intro"),this.menuOpen=!1,this.body.classList.remove("menu-open"),e.audio.start(),e.audio.setMuted(e.settings.muted),setTimeout(()=>Bt("#keysHint").classList.add("fade"),100),t==="FREE DRIVE"){e.mode=t,e.restart(),e.state="drive",e.setMenu(!1);return}e.startEvent(t),e.setMenu(!1)}_tab_map(){this.el.menuBody.innerHTML=`<div class="mapwrap"><canvas id="bigMap"></canvas></div>
      <div class="legend"><span><i style="background:var(--lime)"></i>YOU</span><span><i style="background:#ff6a50"></i>RIVALS</span><span><i style="background:#fff"></i>FINISH</span><span><i style="background:#2a7d8c"></i>PACIFIC</span></div>`,this._foot(`<span class="grow">${(this.game.s/1e3).toFixed(2)} KM COVERED \xB7 ${this.game.mode}</span><button class="btn" id="backBtn">BACK TO ROAD</button>`),Bt("#backBtn").onclick=()=>this.closeMenu(),requestAnimationFrame(()=>this._drawBigMap())}_drawBigMap(){let t=Bt("#bigMap");if(!t)return;let e=this.game,i=t.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,2);t.width=i.width*n,t.height=i.height*n;let r=t.getContext("2d");r.scale(n,n);let o=i.width,a=i.height,l=Math.max(0,e.s-600),c=Math.max(l+3e3,e.finishAt?e.finishAt+300:0),h=d=>a-20-(d-l)/(c-l)*(a-40),u=d=>o*.5-d*2.6,f=r.createLinearGradient(0,0,o,0);f.addColorStop(0,"#2c4a35"),f.addColorStop(1,"#1d3328"),r.fillStyle=f,r.fillRect(0,0,o,a),r.fillStyle="#1d5866",r.beginPath(),r.moveTo(o,0);for(let d=c;d>=l;d-=30)r.lineTo(u(Jt(d)-45),h(d));r.lineTo(o,a),r.fill(),r.strokeStyle="#d9c99a55",r.lineWidth=10,r.beginPath();for(let d=l;d<=c;d+=30)r.lineTo(u(Jt(d)-30),h(d));r.stroke();for(let[d,p]of[["#0008",9],["#e8e2c4",6],["#3b4442",4]]){r.strokeStyle=d,r.lineWidth=p,r.beginPath();for(let m=l;m<=c;m+=15)r.lineTo(u(Jt(m)),h(m));r.stroke()}r.font="10px Consolas, monospace",r.fillStyle="#ffffffaa",r.fillText("PACIFIC",o-80,24),r.fillText("SUNCOAST HILLS",16,24),e.finishAt&&(r.fillStyle="#fff",r.fillRect(u(Jt(e.finishAt))-12,h(e.finishAt)-2,24,4),r.fillText("FINISH",u(Jt(e.finishAt))+16,h(e.finishAt)+4));for(let d of e.rivals)d.active&&(r.fillStyle="#ff6a50",r.beginPath(),r.arc(u(Jt(d.s)+d.laneX),h(d.s),4,0,Math.PI*2),r.fill());r.fillStyle="#c9fb61",r.shadowColor="#c9fb61",r.shadowBlur=14,r.beginPath(),r.arc(u(Jt(e.s)+e.lateral),h(e.s),6,0,Math.PI*2),r.fill(),r.shadowBlur=0}_tab_setup(){let t=this.game,e=t.settings,i=(n,r,o,a)=>`<div class="setting"><label>${n}</label><div class="seg" data-key="${r}">${o.map(l=>`<button data-v="${l}" class="${l===a?"on":""}">${l}</button>`).join("")}</div></div>`;this.el.menuBody.innerHTML=[i("TIME OF DAY","timeOfDay",["GOLDEN HOUR","NOON","NIGHT"],e.timeOfDay),i("WEATHER","weather",["CLEAR","OVERCAST","RAIN"],e.weather),i("CAMERA","cameraMode",["CHASE","FAR","HOOD"],e.cameraMode),i("TRANSMISSION","manual",["AUTOMATIC","MANUAL"],e.manual?"MANUAL":"AUTOMATIC"),i("STEER ASSIST","assist",["ON","OFF"],e.assist?"ON":"OFF"),i("GRAPHICS","quality",["PERFORMANCE","HIGH","ULTRA"],e.quality),i("SOUND","muted",["ON","OFF"],e.muted?"OFF":"ON")].join(""),this.el.menuBody.querySelectorAll(".seg").forEach(n=>{n.querySelectorAll("button").forEach(r=>r.onclick=()=>{n.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l===r));let o=n.dataset.key,a=r.dataset.v;if(o==="manual")e.manual=a==="MANUAL";else if(o==="assist")e.assist=a==="ON";else if(o==="muted"){t.setMuted(a==="OFF");return}else o==="quality"?(e.quality=a,t.onQuality?.(a)):e[o]=a;t.applySettings(),Bt("#setupStatus").textContent=o==="timeOfDay"||o==="weather"?"ATMOSPHERE BLENDING LIVE\u2026":"SETUP SAVED"})}),this._foot('<span class="grow" id="setupStatus">CHANGES APPLY INSTANTLY</span><button class="btn cta" id="doneBtn">DONE <b>\u2197</b></button>'),Bt("#doneBtn").onclick=()=>this.closeMenu()}_tab_pause(){let t=this.game,e=[["SPEED",`${Math.round(t.speed*3.6)} <small>KM/H</small>`],["DISTANCE",`${(t.s/1e3).toFixed(2)} <small>KM</small>`],["STYLE SCORE",Math.round(t.score).toLocaleString(),"hi"],["CAR CONDITION",`${Math.round(100-t.damage)}%`],["CLEAN PASSES",t.nearMisses],["COLLISIONS",t.collisions]];t.finishAt&&e.push(["EVENT TIME",Ps(t.time),"hi"],["PERSONAL BEST",Ps(t.records[t.mode])]),this.el.menuBody.innerHTML=`<div class="telemetry">${e.map(([i,n,r])=>`<div><label>${i}</label><b class="${r||""}">${n}</b></div>`).join("")}</div>`,this._foot('<button class="btn" id="restartBtn">RESTART</button><span class="grow"></span><button class="btn cta" id="resumeBtn">RESUME <b>\u2197</b></button>'),Bt("#restartBtn").onclick=()=>{t.mode==="FREE DRIVE"?(t.restart(),this.closeMenu()):this.launch(t.mode)},Bt("#resumeBtn").onclick=()=>this.closeMenu()}showResults(t){this._result=t,this.openMenu("results")}_tab_results(){let t=this._result,e=this.game,i=[["TIME",Ps(t.time),"hi"],["PERSONAL BEST",`${Ps(t.best)}${t.isBest?" \u2605":""}`],...t.rivals?[["POSITION",`${t.place} / ${t.rivals+1}`,t.place===1?"hi":""]]:[],["STYLE SCORE",Math.round(t.score).toLocaleString()],["CLEAN PASSES",t.nearMisses],["COLLISIONS",t.collisions]];this.el.menuTitle.textContent=t.isBest?"NEW RECORD":t.place===1&&t.rivals?"VICTORY":"FINISH",this.el.menuEyebrow.textContent=`${t.mode} \xB7 COMPLETE`,this.el.menuBody.innerHTML=`<div class="telemetry">${i.map(([n,r,o])=>`<div><label>${n}</label><b class="${o||""}">${r}</b></div>`).join("")}</div>`,this._foot('<button class="btn" id="evBtn">EVENTS</button><span class="grow"></span><button class="btn" id="freeBtn">FREE DRIVE</button><button class="btn cta" id="retryBtn">RETRY <b>\u2197</b></button>'),Bt("#retryBtn").onclick=()=>this.launch(t.mode),Bt("#evBtn").onclick=()=>this.showTab("events"),Bt("#freeBtn").onclick=()=>this.launch("FREE DRIVE")}toast(t,e=""){let i=this.el.toast;i.textContent=t,i.className=`toast on ${e}`,clearTimeout(this._toastTimer),this._toastTimer=setTimeout(()=>i.className=`toast ${e}`,1300)}countdown(t){let e=this.el.countdown;e.textContent=t===0?"GO":String(t),e.classList.toggle("go",t===0),e.classList.remove("pop"),e.offsetWidth,e.classList.add("pop")}onRestart(t){this._set("eventName",t),this.el.eventTimer.textContent="",this.cache.timer=""}_set(t,e){this.cache[t]!==e&&(this.cache[t]=e,this.el[t].textContent=e)}_buildTach(){let t=Bt("#tachSvg"),e=[],i=100,n=100,r=(c,h,u)=>{let f=[i+c*Math.sin(h),n-c*Math.cos(h)],d=[i+c*Math.sin(u),n-c*Math.cos(u)];return`M${f[0].toFixed(2)} ${f[1].toFixed(2)} A${c} ${c} 0 ${u-h>Math.PI?1:0} 1 ${d[0].toFixed(2)} ${d[1].toFixed(2)}`},o=-135*Math.PI/180,a=135*Math.PI/180,l=o+(a-o)*(7/9);e.push('<circle cx="100" cy="100" r="94" fill="#081013" fill-opacity=".62" stroke="#ffffff18"/>'),e.push(`<path d="${r(86,o,a)}" stroke="#ffffff30" stroke-width="2" fill="none"/>`),e.push(`<path d="${r(86,l,a)}" stroke="#ff5a45" stroke-width="4" fill="none"/>`);for(let c=0;c<=45;c++){let h=o+(a-o)*c/45,u=c%5===0,f=u?74:80;e.push(`<line x1="${(i+f*Math.sin(h)).toFixed(2)}" y1="${(n-f*Math.cos(h)).toFixed(2)}" x2="${(i+86*Math.sin(h)).toFixed(2)}" y2="${(n-86*Math.cos(h)).toFixed(2)}" stroke="${h>=l?"#ff5a45":"#ffffff"}" stroke-opacity="${u?.9:.35}" stroke-width="${u?2:1}"/>`),u&&e.push(`<text x="${(i+63*Math.sin(h)).toFixed(2)}" y="${(n-63*Math.cos(h)+3).toFixed(2)}" fill="#ffffffaa" font-size="8" font-family="Consolas,monospace" text-anchor="middle">${c/5}</text>`)}e.push('<text x="100" y="168" fill="#ffffff66" font-size="6.5" font-family="Consolas,monospace" letter-spacing="1.5" text-anchor="middle">RPM \xD71000</text>'),t.innerHTML=e.join("")}hud(t,e){if(this.body.classList.contains("is-intro"))return;let i=Math.round(t.speed*3.6);this._shownSpeed=(this._shownSpeed??i)+(i-(this._shownSpeed??i))*Math.min(1,e*14),this._set("speed",String(Math.round(this._shownSpeed))),this._set("gear",String(t.gear)),this._set("gearMode",t.settings.manual?"MANUAL":"AUTO");let n=-135+Math.min(9e3,t.displayRpm)/9e3*270;this.el.needle.style.transform=`rotate(${n.toFixed(1)}deg)`,this.el.nitro.style.transform=`scaleX(${t.nitro.toFixed(3)})`,this.el.damage.style.transform=`scaleX(${(t.damage/100).toFixed(3)})`,this._set("damageText",t.damage>75?"CRITICAL":t.damage>30?"DAMAGED":"CLEAN"),this._set("distance",(t.s/1e3).toFixed(2)),this._set("score",Math.round(t.score).toLocaleString());let r=t.combo>1.05?`x${t.combo.toFixed(1)}`:"x1";this._set("combo",r);let o=t.combo>1.05;this.cache.comboOn!==o&&(this.cache.comboOn=o,this.el.comboBox.classList.toggle("on",o));let a=t.settings,l=`${a.timeOfDay} \xB7 ${a.weather}`;t.finishAt?(l=`${(Math.max(0,t.finishAt-t.s)/1e3).toFixed(2)} KM TO FINISH`,t.rivals.some(h=>h.active)&&(l=`P${1+t.rivals.filter(u=>u.active&&u.s>t.s).length} / ${1+t.rivals.filter(u=>u.active).length} \xB7 ${l}`),this._set("eventTimer",Ps(t.time))):this._set("eventTimer",""),this._set("eventInfo",l),this._set("eventName",t.mode),this._mapT-=e,this._mapT<=0&&(this._mapT=1/24,this._drawMini(t))}_drawMini(t){let e=this.mini,i=200,n=.32;e.save(),e.clearRect(0,0,i,i),e.beginPath(),e.arc(100,100,99,0,Math.PI*2),e.clip(),e.fillStyle="#1b2f26",e.fillRect(0,0,i,i);let r=Jt(t.s)+t.lateral,o=t.s,a=t.yaw||0,l=Math.cos(a),c=Math.sin(a),h=(f,d)=>{let p=f-r,m=d-o,g=p*l-m*c,_=p*c+m*l;return[100-g*n,138-_*n]};e.fillStyle="#1f5a68",e.beginPath();let u=h(Jt(o-200)-48,o-200);e.moveTo(u[0],u[1]);for(let f=o-200;f<=o+500;f+=20)u=h(Jt(f)-48,f),e.lineTo(u[0],u[1]);e.lineTo(260,-60),e.lineTo(260,260),e.fill();for(let[f,d]of[["#e9e3c5",9],["#39423f",6]]){e.strokeStyle=f,e.lineWidth=d,e.beginPath();for(let p=o-200;p<=o+500;p+=10)u=h(Jt(p),p),p===o-200?e.moveTo(u[0],u[1]):e.lineTo(u[0],u[1]);e.stroke()}t.finishAt&&t.finishAt-o<500&&(u=h(Jt(t.finishAt),t.finishAt),e.fillStyle="#fff",e.fillRect(u[0]-8,u[1]-1.5,16,3)),e.fillStyle="#e5e8e6";for(let f of t.traffic.cars)!f.active||Math.abs(f.s-o)>400||(u=h(Jt(f.s)+f.laneX,f.s),e.fillRect(u[0]-1.5,u[1]-2.5,3,5));e.fillStyle="#ff6a50";for(let f of t.rivals)f.active&&(u=h(Jt(f.s)+f.laneX,f.s),e.beginPath(),e.arc(u[0],u[1],3.5,0,Math.PI*2),e.fill());e.fillStyle="#c9fb61",e.beginPath(),e.moveTo(100,130),e.lineTo(106,145),e.lineTo(100,141),e.lineTo(94,145),e.closePath(),e.fill(),e.restore()}};var Ff={PERFORMANCE:{dpr:1,tex:512,samples:0},HIGH:{dpr:1.5,tex:1024,samples:4},ULTRA:{dpr:2,tex:2048,samples:4}},sr=()=>new Promise(s=>requestAnimationFrame(()=>setTimeout(s,0)));async function kb(){let s=new ih,t=document.querySelector("#view"),e={};try{e=JSON.parse(localStorage.getItem("hr06-settings")||"{}")}catch{e={}}let i=Ff[e.quality]?e.quality:"HIGH",n=Ff[i],r;try{r=new pc({canvas:t,fixedStep:1/60,maxDelta:.05,maxDpr:n.dpr,antialias:!1,toneMapping:Oo,toneMappingExposure:1})}catch(F){s.progress(0,"WEBGL IS UNAVAILABLE IN THIS BROWSER"),console.error(F);return}let{renderer:o,scene:a}=r,l=new gc;l.attachControls(t),r.setCamera(l);let c=new yc(o,a,l.instance,{samples:n.samples});c.setQuality(i),r.setComposer(c);let h=Math.min(o.capabilities.getMaxAnisotropy(),i==="PERFORMANCE"?4:12);s.progress(.08,"MIXING ASPHALT"),await sr();let u=am(n.tex,h);s.progress(.28,"GROWING GRASS"),await sr();let f=lm(i==="PERFORMANCE"?256:512,h),d=cm(256),p=hm(),m=um(),g=fm();s.progress(.4,"LIGHTING THE SKY"),await sr();let _=new fs("#ffffff",3),v=new Gs("#ffffff","#444444",.5);a.add(_,v);let M=Jp(),y=new Ec({renderer:o,scene:a,lights:{sun:_,hemi:v},world:null,ocean:null,mountains:null,post:c,floor:M.setColors?M:null}),b=jp(y.skyUniforms),T=tm(y.skyUniforms);y.ocean=b,y.mountains=T,a.add(b.mesh,T.mesh,M.mesh);let x=F=>{M.mesh.visible=F==="PERFORMANCE",y.sky.mesh.visible=F!=="PERFORMANCE"};x(i),s.progress(.5,"BUILDING THE COAST ROAD"),await sr();let S=new Pc({scene:a,textures:{asphalt:u,terrain:f,blob:p,pool:g},matcap:y.matcap});y.world=S,s.progress(.66,"ROLLING CARS OUT"),await sr();let A=new Lc({count:14,flakes:d}),R=new Mc(m,180),I=Zp(3200),U=new Sc(p,24),z=$p();a.add(R.points,I.mesh,U.mesh);let P=new eh,B=new th({engine:r,director:l,world:S,atmosphere:y,post:c,traffic:A,particles:R,rain:I,shadows:U,flames:z,audio:P,ui:s,shared:{flakes:d}});s.bind(B),P.muted=B.settings.muted,y.set(B.settings.timeOfDay,B.settings.weather),B.restart(),B.onQuality=F=>{let et=Ff[F];r.setMaxDpr(et.dpr),c.setQuality(F),x(F)},l.blend=0,l.frameShift=1,l.update(.016,B.yaw,0,!1),s.progress(.8,"COMPILING SHADERS"),await sr();let G=[];a.traverse(F=>{F.visible||(G.push(F),F.visible=!0)}),I.material.uniforms.uAmount.value=0;try{await r.prewarmAsync([u.map,u.orm,u.normal,f.map,f.normal,d,p,m,g])}catch{r.prewarm([])}c.render(0);for(let F of G)F.visible=!1;B.finishGate.mesh.visible=!!B.finishAt,B.checkGate.mesh.visible=!!B.checkEvery,x(i),s.progress(1,"READY"),r.start(),await sr(),setTimeout(()=>s.reveal(),250),/^(localhost|127\.0\.0\.1)$/.test(location.hostname)&&(window.__hr={engine:r,game:B,renderer:o,scene:a})}kb();})();
